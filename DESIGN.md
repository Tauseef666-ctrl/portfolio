# Portfolio design system — Chromatic Press

## Direction

**Chromatic Press, 2026.** A bold print-sheet portfolio that reads like a risograph
proof pulled in three inks: cobalt blue, vermillion coral, and black on warm newsprint.
Oversized grotesque display type, offset ink plates, halftone dots, crop and registration
marks, flat chromatic fields, and hard offset shadows replace soft gradient panels and
generic card grids. Dark mode is the same press after hours: deep blue-black paper with
lifted chromatic fields.

No decorative color gradients, glass, glow, emoji icons, stock illustrations, generic
blobs, or template cards. No portrait, fake loading spinner, cursor replacement, or scroll
hijacking. A fine-pointer registration ring may trail the native cursor without hiding it.
Halftone dot patterns are hard-stop radial repeats, not washes.

## Audience

Recruiters, hiring managers, and collaborators who need to understand three things
in under a minute:

1. What Tauseef builds.
2. What he has shipped.
3. How to contact him.

## Principles

- **Proof over adjectives.** A live link, repository, release, or screenshot beats a claim.
- **One hierarchy.** Name → positioning → four featured projects → archive → services.
- **Print logic, not decoration.** Every border, tick, crop mark, and offset plate earns its
  place by separating or indexing real content.
- **Alternating fields.** Paper, cobalt, coral, ink, and raised paper sections give each part
  of the page its own voice without changing the type system.
- **Motion is a courtesy.** One-time intro, a ticker, useful transitions, and a complete
  reduced-motion exit. Nothing moves to delay reading.

## Palette

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--paper` | `#f2eadb` | `#0d0f15` | Newsprint page background |
| `--paper-raised` | `#fbf5e9` | `#151a25` | Slips, build log, quiet raised surfaces |
| `--paper-deep` | `#e6dbc6` | `#1b2231` | Deep paper tone |
| `--ink` | `#121318` | `#f3eddf` | Primary text on paper |
| `--ink-soft` | `#3f3c37` | `#ccc6b8` | Secondary text |
| `--ink-muted` | `#615b51` | `#a4a8b7` | Metadata, captions, source lines |
| `--line` | `#c7bba6` | `#2b3345` | Hairlines and dashed dividers |
| `--line-strong` | `#121318` | `#f3eddf` | Heavy rules and outlines |
| `--blue` | `#1f37e0` | `#93a4ff` | Links and emphasis on paper |
| `--blue-field` | `#1f37e0` | `#2238c9` | Cobalt sections and ink plates |
| `--coral-field` | `#ff5b3a` | `#ff6e4e` | Coral sections, badges, offset shadows |
| `--coral-ink` | `#cc381b` | `#ff6e4e` | Coral text decorations on paper |
| `--ink-field` | `#121318` | `#07080c` | Ink sections and ticker |
| `--on-blue` | `#fbf5e9` | `#fbf5e9` | Text on cobalt |
| `--blue-muted` | `#d5dbff` | `#d5dbff` | Secondary text on cobalt |
| `--on-ink` | `#f3eddf` | `#f3eddf` | Text on ink |
| `--ink-muted-on` | `#b9b2a4` | `#b9b2a4` | Metadata on ink |
| `--on-coral` | `#121318` | `#121318` | Text on coral |
| `--coral-muted` | `#2b1a14` | `#2b1a14` | Secondary text on coral |

Featured case cards are self-contained mini-pages with their own local token set:
`--card-bg` (`#fbf5e9` / `#10131b`), `--card-fg` (`#121318` / `#f3eddf`),
`--card-muted` (`#5c564b` / `#b0ab9f`), `--card-accent` (`#1f37e0` / `#9fb0ff`),
`--card-visual` (`#e4d9c3` / `#0b0e16`), and `--card-chrome` (`#fffdf7` / `#161b27`).

All text/background pairs pass WCAG AA in both themes. Section fields override the
semantic tokens (`--bg`, `--fg`, `--soft`, `--muted`, `--rule`, `--strong`, `--surface`,
`--accent`, `--focus`) on `body`, `.panel--blue`, `.panel--coral`, `.panel--ink`, and
`.case-card` so components stay field-agnostic.

## Typography

- **Display:** Bricolage Grotesque, self-hosted variable grotesque (weight 200–800, optical
  size pinned at 32). Name, section titles, project names, numbers.
- **Body:** Archivo, self-hosted variable sans (weight 100–900, width pinned at 100).
  Paragraphs, navigation, controls.
- **Metadata:** JetBrains Mono, self-hosted variable mono (weight 400–800). Dates, indexes,
  labels, tags, buttons.

Rules:

- Body measure: 46–56 characters for ledes and supporting copy.
- Hero name: `clamp(3.65rem, 19.6vw, 18.5rem)`, line-height 0.8, tracking -0.06em.
- Section headings: `clamp(2.25rem, 5.3vw, 4.55rem)`, line-height 0.88, tracking -0.055em.
- Contact title: `clamp(2.65rem, 7.2vw, 6.3rem)`, line-height 0.87.
- Card titles: `clamp(1.65rem, 2.8vw, 2.35rem)`.
- Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- No gradient text, no all-caps body copy. Mono labels are uppercase by design.

## Layout

- Max content width: `1220px`.
- Gutters: `clamp(1.15rem, 4.5vw, 3.5rem)`, with safe-area insets.
- Header: 68px desktop / 64px mobile, sticky newsprint with a 2px ink bottom rule.
- Section rhythm: `clamp(4.25rem, 8.5vw, 7.25rem)`.
- Field order: paper hero → cobalt featured rail → paper archive → coral services →
  ink skills → paper about → raised build log → cobalt credentials → ink contact →
  paper footer. A black ticker sits above the header.
- Desktop case cards are two-column plates (visual left, case notes right) inside a
  horizontal scroll-snap rail; they stack below 960px.
- Hero is two-column below the title (copy left, specimen slip right) and stacks at 760px;
  stats go 4-up → 2×2 at 760px.
- Archive summaries are a 5-column row on desktop and collapse to a two-row grid below 700px;
  archive details and controls are full-width.
- Single-column footer below 700px. Primary touch targets are 48px on small screens.
- Breakpoints: 960px, 760px, 700px, 680px, 560px, 380px.

## Page structure

1. **Intro** — one-time cobalt curtain with oversized "Tauseef / Khan" and coral rule;
   under 1.2s, skippable by click, key, or button; hidden for reduced motion.
2. **Ticker** — ink marquee of availability, discipline, location, and edition.
3. **Header** — TK brand mark, section links, theme toggle, email action, mobile menu with
   Escape/outside-click dismissal.
4. **Hero** — oversized two-line name with coral ghost misregistration, rotating circular
   "open to freelance work" badge, statement, intro, See the work / Hire me, GitHub /
   LinkedIn / email links, specimen-sheet facts with a live IST clock, live GitHub counts,
   snapshot source.
5. **Featured work** — cobalt field; four case-file plates (Space Research Platform,
   CyberSec Hub, Noorul Quran, Python Learn App) in a horizontal snap rail with browser and
   phone frames, real screenshots, problem / built / proof / stack / links, and arrow controls
   with progress bar.
6. **Archive** — paper field; filterable list of curated builds plus auto-listed original
   repositories; native `<details>` disclosures; forks and private work excluded.
7. **Services** — coral field; sticky intro, focus tags, four-step process (Brief, Scope,
   Build, Test & hand over), no price list.
8. **Skills** — ink field; five capabilities with proof links, oversized outlined marquee,
   languages with proof links, grouped toolkit.
9. **About** — paper field; first-person note with scroll-driven word statement, at-a-glance
   facts slip, colophon.
10. **Build log** — raised paper; live totals, dated 2026 timeline, recent commits from
    `data/github.json` in an ink feed panel.
11. **Credentials** — cobalt field; BTEUP Diploma CSE education line plus 12 certificate
    documents in four groups.
12. **Contact** — ink field with coral asterisk; heading, underlined email, note, links,
    focus list, location.
13. **Footer** — paper field; identity, availability, navigation, social/source links,
    updated month, back to top.

## Data

- `data/projects.json` — single source for featured and curated archive projects.
- `data/github.json` — daily snapshot committed by `.github/workflows/refresh-github.yml`.
- `src/data/profile.ts` — non-project site copy, services, toolkit, build log, certificates.
- `scripts/refresh-github.mjs` — read-only GitHub API fetch, excludes forks, profile repo,
  `ig-media`, and `register`.

## Motion

- Intro: 850ms hold plus 260ms exit (slide up), skippable; skipped with reduced motion.
- Ticker and skills marquee: seamless dual-copy CSS `translateX(-50%)` loops; paused on
  hover/focus/touch via `useMarqueePause`.
- Hero: lines rise on load; ghost "Khan" plate sits offset behind the solid blue word;
  circular text badge spins slowly; one magnetic primary CTA; count-up stats. Fine pointers
  get a soft coral spotlight, shallow ghost/slip/badge parallax, and a trailing registration
  ring that never replaces the native cursor. A live IST clock ticks on the specimen slip.
- Featured rail: CSS scroll snap, mouse drag, swipe, keyboard arrows/Home/End, arrows with
  live count swap, and a scroll-linked progress bar. Desktop plates tilt subtly with a soft
  glare following the pointer.
- Archive: filter changes morph items with same-document View Transitions where supported
  (instant swap fallback); items enter with a capped stagger; `<details>` opens with smooth
  height/opacity via `::details-content` where supported; an open item gets an accent edge.
- Theme: toggle uses a circular View Transition reveal from the button when supported;
  rapid toggles invert live state and clean up the in-flight transition.
- About: scroll-driven word reveal via `animation-timeline: view()` only where supported
  and only when motion is allowed; otherwise fully visible.
- Sections: reveal pass via `IntersectionObserver`; hidden state only after
  `html.reveal-ready`, so prerendered/no-JS content is never stuck invisible. Build log
  timeline and contact blocks stagger in.
- Animate `transform`, `opacity`, `translate`, `clip-path`, and color/border transitions only.
- Reduced-motion tiers:
  1. Default: full motion.
  2. `prefers-reduced-motion: reduce`: intro and marquee hidden, spin/loop/reveal animations
     off, magnetic/pointer/cursor effects off, View Transitions skipped, details open
     instantly, all content visible, smooth scroll disabled.
  3. Scroll-driven word reveal is a progressive tier gated by
     `@supports (animation-timeline: view())` and `no-preference`.

## Technical rules

- React 19 + TypeScript + Vite 8.
- No GSAP, Three.js, Lenis, Framer Motion, or animation libraries.
- Hand-written CSS custom properties; native `<details>` and smooth scrolling.
- Self-host fonts; preload Bricolage Grotesque and Archivo.
- Lazy-load screenshots below the fold with explicit dimensions; WebP assets.
- PWA manifest, service worker (`tk-press-v5` cache, precaching the shell and hashed bundles on
  install), offline page, maskable icons; network-first pages, stale-while-revalidate assets,
  network-only certificate PDFs.
- Budgets: animation libraries 0 KB; initial JS under 150 KB gzip (currently ~85 KB); CSS
  ~13.4 KB gzip.
- Target: no horizontal scroll at 320px, keyboard-accessible throughout, 48px primary
  touch targets on small screens, Lighthouse 95+ performance/accessibility/SEO, WCAG AA.
