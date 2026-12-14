// Justified case study text, set with fast-justify (Knuth–Plass line breaking, the way TeX sets a book page).
// A progressive enhancement: the page is complete without it. If the library does not load, the font is not
// ready, a column is too narrow or anything fails, the paragraph keeps its original ragged text.
//
// How a paragraph is set: the plain text is kept aside; the library picks the line breaks for the column width;
// each line becomes an inline <span class="jl"> with its own word-spacing (and a hair of letter-spacing), joined by
// a normal space. Words are never broken across lines: no hyphenation, and a word that has its own hyphen
// ("insurance-covered") stays whole (Ling, Dec 14: "hyphens make it hard to read"). Both TLDR and Dive in
// are set upfront, so the switch's crossfade measures final heights. A resize re-sets the column; a font that finishes loading late re-sets all.
import { prepare, addKerning, breakLines, getLineText } from './vendor/fast-justify/index.js';

const state = {
  selector: '.cs-body > p',
  mode: 'wide',          // 'off' | 'wide' (columns at least minWidth) | 'all'
  minWidth: 520,         // px of column: phones (about 350–390px) stay ragged
  hang: true,            // closing punctuation and opening quotes hang a little into the margins
};

const ORIG = new WeakMap();   // p → its original text
const SET = new WeakMap();    // p → { key, w, lines, fixed }
const PREP = new Map();       // font | text → prepared paragraph
const seen = new Set();       // every paragraph we have touched, to re-set or restore

const ctx = document.createElement('canvas').getContext('2d');
let ctxFont = '';
const measureFor = font => s => { if (ctxFont !== font) { ctx.font = font; ctxFont = font; } return ctx.measureText(s).width; };

const fontOf = cs => `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;

// the column width a paragraph is set to, also while it is hidden (the other depth of TLDR / Dive in)
const widthOf = p => {
  if (p.offsetParent) return p.clientWidth;
  const host = p.parentElement, box = host && host.parentElement;
  if (!box || !box.offsetParent) return 0;
  const max = parseFloat(getComputedStyle(host).maxWidth);
  return Math.min(box.clientWidth, Number.isFinite(max) ? max : Infinity);
};

const restore = p => {
  if (!ORIG.has(p)) return;
  if (SET.has(p)) { p.textContent = ORIG.get(p); p.classList.remove('jx'); }
  SET.delete(p);
};

// a word with its own hyphen becomes an unbreakable run, so no line ends inside it
const runsOf = t => {
  const out = [];
  let i = 0;
  for (const x of t.matchAll(/\S*[\p{L}\p{N}][-\u2010][\p{L}\p{N}]\S*/gu)) {
    if (x.index > i) out.push({ text: t.slice(i, x.index) });
    out.push({ text: x[0], kind: 'unbreakable' });
    i = x.index + x[0].length;
  }
  if (i < t.length) out.push({ text: t.slice(i) });
  return out;
};

const prepared = (text, font) => {
  const key = `${font}|${text}`;
  let pr = PREP.get(key);
  if (!pr) {
    const m = measureFor(font);
    pr = prepare(runsOf(text), m);
    pr = addKerning(pr, m);
    PREP.set(key, pr);
  }
  return [pr, key];
};

const render = (p, pr, lines) => {
  const f = document.createDocumentFragment();
  lines.forEach((ln, i) => {
    const s = document.createElement('span');
    s.className = 'jl';
    s.textContent = getLineText(pr, ln);
    if (!ln.isLast) {
      if (ln.wordSpacing) s.style.wordSpacing = ln.wordSpacing.toFixed(3) + 'px';
      if (ln.letterSpacing) s.style.letterSpacing = ln.letterSpacing.toFixed(3) + 'px';
    }
    if (ln.startHang) s.style.marginLeft = (-ln.startHang).toFixed(3) + 'px';
    f.append(s);
    if (i < lines.length - 1) f.append(' ');
  });
  p.replaceChildren(f);
  p.classList.add('jx');
};

const setOne = p => {
  if (!ORIG.has(p)) {
    if (p.children.length) return;        // only plain-text paragraphs
    ORIG.set(p, p.textContent);
  }
  seen.add(p);
  const w = Math.floor(widthOf(p) * 100) / 100;
  const on = w > 0 && (state.mode === 'all' || (state.mode === 'wide' && w >= state.minWidth));
  if (!on) { if (state.mode === 'off' || w > 0) restore(p); return; }   // w = 0: not laid out, leave as is
  const font = fontOf(getComputedStyle(p));
  const [pr, key] = prepared(ORIG.get(p).replace(/[ \t\n\r\f]+/g, ' ').trim(), font);
  const k = `${key}|${state.hang ? 1 : 0}`, cur = SET.get(p);
  if (cur && cur.key === k && cur.w === w) return;
  const lines = breakLines(pr, w, state.hang ? {} : { hangPunctuation: 0, hangQuotes: 0 }).lines;
  if (lines.some(ln => ln.endOffset !== undefined)) { restore(p); return; }   // never break inside a word
  render(p, pr, lines);
  SET.set(p, { key: k, w, lines, fixed: false });
};

// Canvas and the page can differ by a fraction of a pixel per line. On paragraphs that are showing, read where each
// line really ends, then nudge its word spacing so the right edge lands exactly. If a line wrapped or ran far over,
// put the paragraph back to ragged text.
const correct = () => {
  const jobs = [];
  for (const p of seen) {
    const st = SET.get(p);
    if (!st || st.fixed || !p.isConnected || !p.offsetParent) continue;
    const left = p.getBoundingClientRect().left, spans = p.querySelectorAll('.jl');
    if (spans.length !== st.lines.length) { jobs.push({ p, bad: true }); continue; }
    const rows = [];
    let bad = false, prevTop = -Infinity;
    spans.forEach((s, i) => {
      const rs = s.getClientRects(), r = rs[0];
      if (rs.length !== 1 || r.top <= prevTop + 1) bad = true;
      prevTop = r ? r.top : prevTop;
      const ln = st.lines[i];
      if (r && !ln.isLast) rows.push({ s, ln, delta: left + st.w + ln.endHang - r.right });
    });
    jobs.push({ p, st, rows, bad });
  }
  for (const j of jobs) {
    if (j.bad) { restore(j.p); continue; }
    for (const { s, ln, delta } of j.rows) {
      if (Math.abs(delta) > j.st.w * 0.06) { restore(j.p); break; }
      const gaps = (s.textContent.match(/ /g) || []).length;
      if (gaps && Math.abs(delta) > 0.2) s.style.wordSpacing = (ln.wordSpacing + delta / gaps).toFixed(3) + 'px';
    }
    if (SET.has(j.p)) j.st.fixed = true;
  }
};

let running = false, again = false, queued = false;
const run = async () => {
  if (running) { again = true; return; }
  running = true;
  try {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    for (const p of document.querySelectorAll(state.selector)) {
      try { setOne(p); } catch (e) { restore(p); }
    }
    for (const p of seen) if (!p.isConnected) seen.delete(p);
    try { correct(); } catch (e) { /* the set text stays; only the fine nudge is skipped */ }
    document.documentElement.dataset.justify = state.mode;
  } finally {
    running = false;
    if (again) { again = false; schedule(); }
  }
};
const schedule = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; run(); }); };

export const configure = opts => { Object.assign(state, opts); schedule(); };
export const options = () => ({ ...state });

export const start = opts => {
  Object.assign(state, opts || {});
  if (!('ResizeObserver' in window)) return;
  const widths = new WeakMap();
  const ro = new ResizeObserver(es => {
    let changed = false;
    for (const e of es) { const w = Math.round(e.contentRect.width); if (widths.get(e.target) !== w) { widths.set(e.target, w); changed = true; } }
    if (changed) schedule();
  });
  const boxes = new Set([...document.querySelectorAll(state.selector)].map(p => p.parentElement && p.parentElement.parentElement).filter(Boolean));
  boxes.forEach(b => ro.observe(b));
  // a font that arrives late changes every width: start over
  if (document.fonts) document.fonts.addEventListener('loadingdone', () => { PREP.clear(); for (const p of seen) { const s = SET.get(p); if (s) s.key = ''; } schedule(); });
  // TLDR ⇄ Dive in shows paragraphs that were set while hidden: give them their fine nudge once they show
  new MutationObserver(() => requestAnimationFrame(() => { try { correct(); } catch (e) {} }))
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-depth'] });
  schedule();
};
