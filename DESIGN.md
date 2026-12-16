# Portfolio design system — Field Notes

## Direction

**Field Notes, 2026.** A warm, editorial portfolio built around evidence of work.
It reads like a hand-set field notebook: cream paper, one sienna accent, hairline
rules, margin notes, and real screenshots. Dark mode is the same notebook after
dusk, not a different theme.

No gradients, glass, glow, emoji icons, stock illustrations, generic blobs, or
template cards. No portrait, fake loading screen, custom cursor, or scroll
hijacking.

## Audience

Recruiters, hiring managers, and collaborators who need to understand three things
in under a minute:

1. What Tauseef builds.
2. What he has shipped.
3. How to contact him.

## Principles

- **Proof over adjectives.** A live link, repository, release, or screenshot beats a claim.
- **One hierarchy.** Name → positioning → four featured projects → archive → services.
- **Editorial restraint.** Hairline rules, generous whitespace, deliberate type sizes.
- **Human detail.** First-person copy, real project names, dated entries, and credits.
- **Motion is a courtesy.** One-time intro, one ambient hero element, useful transitions,
  and full reduced-motion support.

## Palette

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--paper` | `#f4f0e8` | `#141210` | Page background |
| `--paper-raised` | `#fbf8f2` | `#1c1916` | Quiet surfaces and sticky header |
| `--ink` | `#171512` | `#f1ebe0` | Primary text |
| `--ink-soft` | `#514b43` | `#c6bbab` | Secondary text |
| `--ink-muted` | `#6b6358` | `#a19585` | Metadata and captions (AA contrast) |
| `--rule` | `#d8d0c2` | `#2f2a24` | Hairlines and borders |
| `--rule-strong` | `#b9ae9c` | `#4b4238` | Emphasised rules |
| `--accent` | `#a8492a` | `#d97757` | Links, focus, selected states |
| `--accent-deep` | `#7b3119` | `#f0a184` | Hover and pressed states |
| `--forest` | `#2f4a3c` | `#8fb29d` | Status and secondary emphasis |

The paper grain is a tiny SVG dot pattern, not a CSS gradient. Depth comes from
type, rules, and spacing.

## Typography

- **Display:** Newsreader, self-hosted variable serif. Name, section titles, project names.
- **Body:** Inter, self-hosted variable sans. Paragraphs, navigation, controls.
- **Metadata:** IBM Plex Mono, self-hosted. Dates, indexes, labels, measurements.

Rules:

- Body measure: 54–58 characters for hero/section ledes.
- Hero display: `clamp(2.85rem, 6.6vw, 6.15rem)`, line-height 0.97.
- Tracking floor: `-0.048em` for display, `-0.035em` for section titles.
- Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- No gradient text, no all-caps body copy.

## Layout

- Max content width: `1180px`.
- Gutters: `clamp(1.25rem, 5vw, 4rem)`, with safe-area insets.
- Section rhythm: `clamp(4.5rem, 10vw, 8rem)`.
- Single column below `760px`; two-column editorial grids on desktop.
- Sticky header is solid paper with a bottom rule, not blurred glass.
- Hero uses `100svh` with a `100dvh` override.

## Page structure

1. **Intro** — one-time "Field notes" overlay, under 1.2s, skippable; hidden for reduced motion.
2. **Header** — wordmark, section links, theme toggle, email action, mobile menu.
3. **Hero** — positioning, availability, Bahraich, View work / Hire me, GitHub/LinkedIn/email, ambient orbit, live GitHub counts.
4. **Featured work** — Space Research Platform, CyberSec Hub, Noorul Quran, Python Learn App in a horizontal snap rail with browser/phone frames and real screenshots.
5. **Archive** — filterable list of 18 curated projects plus auto-listed original repositories; native `<details>` disclosures; forks and private work excluded.
6. **Services** — four-step process (Brief, Scope, Build, Test & hand over); no price list.
7. **Skills** — five capabilities with proof links, marquee, languages and grouped toolkit.
8. **About** — short first-person note, at-a-glance facts, colophon.
9. **Build log** — dated 2026 timeline plus recent commits from `data/github.json`.
10. **Credentials** — BTEUP Diploma CSE education line plus 12 certificate documents in four groups.
11. **Contact** — dark closing block with email, GitHub, LinkedIn, and focus list.
12. **Footer** — navigation, source, updated month, back to top.

## Data

- `data/projects.json` — single source for featured and curated archive projects.
- `data/github.json` — daily snapshot committed by `.github/workflows/refresh-github.yml`.
- `src/data/profile.ts` — non-project site copy, services, toolkit, build log, certificates.
- `scripts/refresh-github.mjs` — read-only GitHub API fetch, excludes forks, profile repo, `ig-media`, and `register`.

## Motion

- Intro: 850ms hold + 260ms fade, skippable; skipped with `prefers-reduced-motion`.
- Hero: ambient orbit rotates slowly; one magnetic primary CTA; count-up stats.
- Featured rail: CSS scroll snap, drag/swipe, arrows, and scroll progress.
- Sections: reveal pass via `IntersectionObserver`; marquee for the toolkit strip.
- Filter and theme changes: short opacity/translate transitions.
- Animate `transform`, `opacity`, and `translate` only.
- `prefers-reduced-motion: reduce` disables intro, marquee, orbit spin, reveal motion, and smooth scroll.

## Technical rules

- React 19 + TypeScript + Vite 8.
- No GSAP, Three.js, Lenis, Framer Motion, or animation libraries.
- Hand-written CSS custom properties; native `<details>` and smooth scrolling.
- Self-host fonts; preload Newsreader and Inter.
- Lazy-load screenshots below the fold with explicit dimensions; WebP assets.
- PWA manifest, service worker, offline page, maskable icons; network-first pages,
  stale-while-revalidate assets, network-only certificate PDFs.
- Budgets: animation JS 0 KB (CSS/IO); initial JS under 150 KB gzip (currently ~86 KB);
  CSS ~12 KB gzip.
- Target: no horizontal scroll at 320px, keyboard-accessible throughout, 48px primary
  touch targets on small screens, Lighthouse 95+ performance/accessibility/SEO, WCAG AA.
