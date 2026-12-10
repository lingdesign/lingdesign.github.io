# Ling-Hsuan Wang · Product design portfolio

**[lingdesign.github.io](https://lingdesign.github.io)**

This is the source of my portfolio site. I'm a senior product designer in healthcare, based in New York. I design for every side of care: the people receiving it, the people delivering it, and the business that makes it possible.

---

## About my work

I own projects from setting product strategy to crafting the final details in production. Over six years, I've designed for mental health, physical health, sports, sleep and nutrition, on iOS, Android and web.

- **Domain:** consumer, healthcare, clinician tools
- **Platforms:** iOS, Android, web
- **Strengths:** problem framing, simplifying complex flows, end-to-end craft

My recent work spans patient onboarding, the core patient experience and clinician tools. Alongside it, I set up a research practice from zero and put its findings where teams already work, so anyone can ask AI about patient pain points and what drives acquisition and retention.

## How I design

These are the habits that run through every case study on the site.

**Reframe the ask before designing it.** Each case study opens with two cards: the ask I was given, and the approach I took instead. Asked to make daily goals more engaging, I found patients were checking off goals to enter a prize draw, which lifts daily use but not retention, so I designed goals around the patient's relationship with their dietitian. Asked for one more nudge for providers, I designed one notification system so the next ask reuses it instead of adding another one-off.

**Stay close to the signals.** I start from data, research and interviews, and I check the numbers before I commit to a design. Before building a follow-up to-do, I counted how many each provider would see at once: up to 36 for the busiest. That changed the logic, not just the layout.

**Design for the whole product and the whole journey.** I trace a problem across the user's lifecycle and across every side of the product: from the dietitian writing a goal, to the patient practicing it, to the progress the dietitian sees at the next visit.

**Simplify complexity, one action at a time.** Healthcare flows carry real constraints: insurance, payment, licensing, sensitive health questions. My job is to make them clear without hiding what matters. Across four rounds of usability testing, one treatment selection screen went from a 33.3% fail rate to 0%.

**Prototype in the real medium.** I build working prototypes, often with AI, so product managers and engineers react to something real, not a static mockup. When a redesign was moved to a later version, I built it in the codebase myself and merged it to production.

**Find where the cost really is.** When good work is at risk of being cut, I look for what actually makes it expensive. Moving one animation out of a native bottom sheet and onto an overlay turned it into a one-day build, in time for the release.

**Measure the outcome that matters.** I measure success by the closest sign of real value, like first appointments completed rather than sign-ups, or goals from a dietitian rather than taps on a default list.

## Selected work

### Goals redesign · Fay Nutrition, 2026
*Patient and dietitian apps · iOS, Android, Web*

From a dopamine hit to strengthening the patient–provider relationship. Patients used to check off the same three default goals to enter a prize draw. I redesigned goals around the care plan: dietitians send goals from the appointment, onboarding gives each patient starter goals for their condition, and dietitians see progress since the last visit. I prototyped AI-assisted goal writing for dietitians, directed the onboarding motion with a Rive contractor, and worked with mobile engineers to build it.

Lead designer · 3 months · 1 PM, 6 engineers, 1 Rive motion contractor
**Outcome:** 1 in 2 patients who checked off a goal checked off one from their dietitian, within five weeks of launch.

[Read the case study](https://lingdesign.github.io/goals.html)

### Designing for what providers need next · Fay Nutrition, 2026
*Provider web app · Notifications · Design system*

From one-off nudges to one pattern providers can act on, wherever they work. I redesigned the appointment blade around each provider's main task at every moment of an appointment, built it in the codebase and merged it to production. I used our data to define what is and isn't a to-do, lobbied for a To-dos center instead of one more item, and coded the pattern into our design system. Self-service license management, designed live with a platform engineer, launched in a day.

Lead designer · 1 month · 2 PMs, 2 platform engineers
**Outcome:** 100% of providers compliant, and every appointment submitted within 72 hours, in time for claims.

[Read the case study](https://lingdesign.github.io/provider.html)

### Onboarding redesign for alcohol recovery treatment · Monument, 2024–2025
*Health and wellness · Consumer product*

From signup to treatment in 2 days, down from 11. As the only designer, I traced the three biggest drop-offs in the funnel to the experience behind each one, brought five teams together to find the causes, and designed every fix: a landing page rebuilt around what performed, a shorter start, simpler treatment selection, separate insurance paths, and scheduling before payment.

Lead designer · 6 weeks · 1 PM, 3 engineers, marketing lead
**Outcome:** 2.1x sign-ups paying for care, one week after launch · 157% visitors completing a first appointment, three months on · 11 → 2 days average time from sign-up to treatment

[Read the case study](https://lingdesign.github.io/monument.html)

### Stories
Shorter moments from the work, on the home page:
- **Research and AI tools:** building a research practice from zero, from recruiting and patient interviews to the first patient journeys, then putting the findings into the AI tools and feedback tracker teams already use.
- **Provider research:** interviewing top providers at the Food & Nutrition Conference & Expo, 2025.
- **Payment page:** one crucial change in an onboarding redesign helped 25% more covered new patients reach their first visit.
- **Pricing and brand:** helping launch a $25 visit with insurance, and designing the launch-day billboard in Times Square.
- **Provider workshop:** turning a team's known problems into a plan in one afternoon, with ideas to ship now and ideas for work already planned.

### Beyond healthcare
- **[Athleo.ai](https://athleo.ai)** (design consultant, 2025–present): a sports video editing app for youth athletes, parents and coaches, designed from prototype to paid launch with a three-person team.
- **[Glasswork](https://glasswork.vercel.app/)** (side project, built with AI): put any photo behind glass, from reeded and frosted to Haitang and azulejo. Free in the browser, and your photos stay with you.

### Archive
- **Support groups platform** (2025): one peer support platform designed as a system for three roles, members, moderators and admins, built with engineering in four weeks.
- **Enterprise security monitoring, [Umbo Computer Vision](https://umbocv.ai/)** (2019): a SaaS console for security operators handling camera alerts in real time. I owned the UI across web and mobile and led the company's first design system.

---

## How the site is built

I designed the site and built it with Claude. It is hand-written HTML, CSS and JavaScript, with no framework, served by GitHub Pages.

**Structure**
- The home page is written by hand. The three case studies are generated by a small Python builder from content files, so every case study shares the same structure: the ask, my approach, numbered sections, and the outcome.
- Every section has two depths. **TLDR** gives the short version; **Dive in** gives the full story. The switch crossfades in place, so the heading you're reading never moves.

**Design system**
- **Type:** Idealist for titles, Instrument Sans for everything else, on a fluid modular scale. The ratio grows from 1.2 on phones to 1.333 on large screens, so small screens get gentler contrast. Reading text stays within 62 characters per line.
- **Grid and spacing:** a 4, 8 and 12-column grid by breakpoint, and an 8-point spacing ladder chosen by relationship, never by eye: space inside a group is always smaller than space between groups.
- **Color:** a cool, lilac-biased palette with full light and dark modes. The page follows the system setting until you pick one.
- **Marks:** small details, like separator dots, the location pin and the inline icons, come from my own balance icon set, so the whole site speaks one visual language.

**Craft details**
- **The hero sculpture** is a live 3D piece from Equipoise, a kinetic sculpture generator I built, rendered in WebGL with three.js and set in a painted world that stays joined to it as you orbit.
- **Liquid light:** on project covers and case study title images, a soft light follows the cursor and stirs the colors behind the screens. It runs only with a mouse and turns off for reduced motion.
- **Calm motion:** the site should feel meditative, not jumpy. Nothing animates unless something changes, every animation eases in and out, and everything respects reduced-motion settings.
- **Images:** WebP throughout, with a blurred preview while each loads, except where an image has transparent rounded corners, so nothing square ever shows behind them.

**Workflow**
- Every change goes to a private preview first and is published only after I review it.
- The public site is published from a private source repo, so notes, tools and drafts are never served.
- I also built a set of agents that generate tailored landing pages from this site, kept in step by a nightly sync.

---

## Contact me

I am self-driven, curious, and always on the lookout for opportunities to learn and grow. I look forward to connecting and learning from each other!

[linghsuanwang@gmail.com](mailto:linghsuanwang@gmail.com)

© 2026 Ling-Hsuan Wang. The design, writing and images are my own. Please ask before reusing them.
