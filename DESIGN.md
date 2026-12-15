# Portfolio design system

## Direction

**The Working Index.** A warm, light editorial portfolio built around evidence of work.
It should read like a well-made printed index: quiet paper, confident type, clear
hierarchy, and every claim followed by a project, a link, or a certificate.

This replaces the previous cinematic film experience completely. There is no portrait,
no moving background, no fake loading screen, no custom cursor, and no scroll hijacking.

## Audience

Recruiters, hiring managers, and collaborators who need to understand three things in
under a minute:

1. What Tauseef builds.
2. What he has shipped.
3. How to contact him.

## Principles

- **Proof over adjectives.** A project link is stronger than a skill percentage.
- **One hierarchy.** The eye should move name → positioning → selected work → evidence.
- **Editorial restraint.** Hairline rules, generous whitespace, and a small number of
  deliberate type sizes. No card grids used as page structure.
- **Human detail.** Real project names, real outcomes, real dates, and specific language.
- **Motion is a courtesy, not a performance.** One entrance moment, useful hover states,
  and full reduced-motion support.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#f4f0e8` | Page background |
| `--paper-raised` | `#fbf8f2` | Quiet surfaces and sticky header |
| `--ink` | `#171512` | Primary text |
| `--ink-soft` | `#514b43` | Secondary text |
| `--ink-muted` | `#756d62` | Metadata and captions |
| `--rule` | `#d8d0c2` | Hairlines and borders |
| `--rule-strong` | `#b9ae9c` | Emphasised rules |
| `--accent` | `#a8492a` | Links, focus, selected states |
| `--accent-deep` | `#7b3119` | Hover and pressed states |
| `--forest` | `#2f4a3c` | Status and secondary emphasis |

No gradients, glass, glow, or coloured halos. Depth comes from type and spacing.

## Typography

- **Display:** Newsreader, self-hosted variable serif. Used for the name, section titles,
  and project names.
- **Body:** Inter, self-hosted variable sans. Used for paragraphs, navigation, and controls.
- **Metadata:** IBM Plex Mono, self-hosted. Used only for dates, indexes, stack labels,
  and small measurements — never as a costume.

Rules:

- Body measure: 62–72 characters.
- Display maximum: `clamp(2.8rem, 7vw, 5.6rem)`.
- Tracking floor: `-0.035em`.
- Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- No gradient text. No all-caps body copy.

## Layout

- Max content width: `1180px`.
- Gutters: `clamp(1.25rem, 5vw, 4rem)`.
- Section rhythm: `clamp(4.5rem, 10vw, 8rem)`.
- A 12-column grid on desktop; a single column below `760px`.
- Hairline rules separate major sections. Cards are not nested inside cards.
- Sticky header is solid paper with a bottom rule, not blurred glass.

## Page structure

1. **Header** — wordmark, section links, availability, email action.
2. **Hero** — name, positioning, short proof, primary actions, current work index.
3. **Selected work** — six flagship projects in an asymmetric editorial layout.
4. **More work** — compact, grouped index of supporting projects.
5. **Capabilities** — five rows, each with a short explanation and proof links.
6. **Languages & toolkit** — primary languages with evidence, then grouped tools.
7. **Build log** — a factual 2026 timeline derived from repository dates.
8. **Credentials** — compact certificate index with direct document links.
9. **Contact** — availability, role preferences, email, GitHub, and résumé.
10. **Footer** — name, navigation, source, last updated.

## Project hierarchy

### Flagship six

1. NP Desktop
2. DevFlow AI
3. Trashpanda
4. Chrono Study
5. Space Research Platform
6. EduPath AI

### New and noteworthy

- Cyber Journey
- 90 Days of Full-Stack Developer
- Noorul Quran
- 2nd Year Lateral

### Supporting work

CyberSec Hub, Python Learn App, Evolve, RopeTyper, Luna AI, CAT PREP,
B.Sc Companion, CSE Entrance Prep, T2S Study Together, EcoScore, Ninja Slice,
and this portfolio.

Forked repositories are not presented as original work.

## Content rules

- No invented employers, dates, metrics, or job titles.
- No “expert” labels and no percentage skill bars.
- Use “in development” only where the repository supports it.
- Mark unavailable demos as repository-only.
- Prefer specific outcomes: “7 tracks, 39 lessons”, “five analysis modules”,
  “Windows, Linux and Android TV”.
- Contact details must be real. LinkedIn and résumé appear only when supplied.

## Motion

- Hero: one authored entrance using opacity, translate, and a clipped line reveal.
- Sections: no repeated fade-in for every block. Reveal only the work ledger on first view.
- Links and buttons: 160–220ms ease-out transitions.
- Respect `prefers-reduced-motion: reduce`; disable transforms and smooth scrolling.

## Technical rules

- React 19 + TypeScript + Vite.
- Remove GSAP, Three.js, React Three Fiber, Lenis, and Framer Motion.
- Use CSS custom properties, native smooth scrolling, and `IntersectionObserver`.
- Self-host fonts; preload only the display face.
- Lazy-load project and certificate imagery below the fold.
- Target: no horizontal scroll at 360px, keyboard-accessible throughout, Lighthouse
  performance 95+, accessibility 100, SEO 100.
