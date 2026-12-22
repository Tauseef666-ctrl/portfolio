# Tauseef Khan — Chromatic Press

A hand-built print-sheet portfolio for Tauseef Khan, a web, Android, and desktop developer in Bahraich, India. Cobalt, coral, and black ink on warm newsprint, oversized grotesque type, halftone dots, and offset plates. It leads with four projects in depth, keeps the rest in a filterable archive, publishes a dated build log with recent commits from GitHub, and stays readable in light and dark mode.

Live: **https://tauseef-khan.is-a.dev/**

## Stack

- React 19 + TypeScript
- Vite 8
- Hand-written CSS, native `<details>` interactions, no animation libraries
- Self-hosted Bricolage Grotesque (display), Archivo (body), and JetBrains Mono (metadata) variable WOFF2 subsets
- PWA: manifest, service worker, offline page, PNG icons

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check, build, SSR-build, and prerender to dist/
npm run preview  # preview the production build
npm run lint     # oxlint
npm run data:refresh  # refresh data/github.json from the GitHub API
```

Node 20.19+ or 22.12+ is required by Vite 8.

## Edit content

Project data and site copy are split across three files:

| What to change                                                                                    | Where                 |
| ------------------------------------------------------------------------------------------------- | --------------------- |
| Featured four and curated archive                                                                 | `data/projects.json`  |
| Live GitHub snapshot (counts, repos, recent commits)                                              | `data/github.json`    |
| Identity, contact, education, services, capabilities, languages, toolkit, build log, certificates | `src/data/profile.ts` |

`data/projects.json` stores the four featured projects and 18 curated archive
projects, including screenshots, links, status, focus category, proof points, and
stack tags. `src/lib/projects.ts` is the typed loader for that file.

`data/github.json` is refreshed daily by `.github/workflows/refresh-github.yml`
(03:17 UTC). It powers the hero repository counts, the build-log totals, the recent
commit list, and auto-listing: any public original repository that is not curated
is appended to the archive with an "Auto-listed" label. Forks, archives, private
repositories, `ig-media`, the profile repository, and `register` are excluded from
original-work claims.

Screenshots live in `public/projects/screens/`; certificate documents live in
`public/certificates/` and are linked unchanged. Asset paths in the JSON files are
relative to the site root.

## Structure

```
index.html                 SEO, Open Graph, Twitter card, JSON-LD, theme bootstrap, font preloads
data/
  projects.json            curated featured and archive project records
  github.json              daily GitHub snapshot
scripts/
  refresh-github.mjs       builds the GitHub snapshot
  prerender.mjs            injects the SSR build into dist/index.html
.github/workflows/
  deploy.yml               builds and deploys to GitHub Pages on push to main
  refresh-github.yml       refreshes data/github.json daily and commits changes
public/
  certificates/            original certificate documents (10 PDF, 2 image)
  fonts/                   Bricolage Grotesque, Archivo, JetBrains Mono WOFF2 subsets
  icons/                   PWA icons (192, 512, maskable, Apple touch)
  projects/                project preview images and real screenshots
  manifest.webmanifest     installable app metadata
  sw.js                    offline shell service worker (`tk-press-v5` cache)
  offline.html             offline fallback page
  robots.txt, sitemap.xml  crawler metadata
  favicon.svg, og.png      identity and social preview
src/
  App.tsx                  page composition
  components/              Ticker, Header, Hero, FeaturedWork, ArchiveWork, Services, Skills,
                           About, BuildLog, Credentials, Contact, Footer, Intro, LocalClock,
                           PressCursor, motion helpers
  data/profile.ts          site copy, certificates, services, toolkit, build log
  hooks/                   theme, reveal, marquee pause, press motion (spotlight, parallax, tilt)
  index.css                design tokens, fields, dark mode, layout, motion, responsive rules
  lib/github.ts            snapshot types, curated-repo filter, auto-listing, commits
  lib/projects.ts          typed loader for data/projects.json
  lib/links.ts             external-link helpers
  main.tsx                 app entry and service-worker registration
```

## Motion and accessibility

- One-time intro curtain under 1.2 seconds, skippable by click, key, or the Skip intro button; skipped for reduced-motion users.
- Hero name rises on load with an offset coral ghost plate, a slowly spinning circular text badge, magnetic primary CTA, count-up stats, and a live IST clock on the specimen slip. Fine pointers add a soft coral spotlight, shallow ghost/slip/badge parallax, and a trailing registration ring that never hides the native cursor.
- Featured rail: CSS scroll snap, mouse drag and swipe, arrows, keyboard arrows/Home/End, live count, and a scroll-linked progress bar. Desktop plates tilt subtly with pointer-following glare.
- Archive filter changes morph items with same-document View Transitions where supported (instant fallback), enter with a capped stagger, expand `<details>` smoothly through `::details-content`, and mark open items with an accent edge. Theme toggles use a circular View Transition from the button; rapid toggles cancel safely and commit the latest intent.
- Ticker and skills marquee use dual-copy CSS loops, paused on interaction by `useMarqueePause`. Build log timeline and contact blocks stagger in on reveal.
- CSS reveal pass via `IntersectionObserver`; scroll-driven About word reveal as a progressive tier only where `animation-timeline: view()` is supported.
- Only `transform`, `opacity`, `translate`, `clip-path`, and color/border transitions are animated. `prefers-reduced-motion: reduce` disables the intro, marquees, spin, reveals, magnetic/pointer effects, trailing cursor, tilt, View Transitions, and smooth scrolling, opens details instantly, and shows all content.
- Light and dark themes persist in `localStorage`; contrast is AA in both themes and across the blue, coral, and ink fields.
- Touch targets are 48px for primary controls on small screens; safe-area insets and `dvh` are handled.
- JS budget: ~85 KB gzip for the whole app; CSS ~13.4 KB gzip. No animation libraries.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site,
prerenders it, and publishes `dist/` to GitHub Pages. The custom domain is configured
through `public/CNAME`. The build also copies `data/projects.json` and
`data/github.json` to `dist/data/`.

Repository settings: **Settings → Pages → Source: GitHub Actions**. The refresh
workflow uses the default `GITHUB_TOKEN` with `contents: write` and commits
`data/github.json` directly to `main` when it changes.

## Accuracy notes

- No invented metrics, clients, testimonials, prices, or internship claims.
- NP Desktop is a rebuilt fork of NewPipe and credits the original project and the PipePipeExtractor fork.
- DevFlow AI was a two-person IBM Bob 2.0 Hackathon build; the site credits Hifza Irfan for frontend/UI.
- CyberSec Hub figures use the verified repository and release data: 7 tracks, 39 lessons, 25 sections, 200 quiz questions, 430 KB APK.
- Python Learn App has no public web deployment; the install path is the 5.5 MB Android APK.
- Project display names follow the live app or repo README where they differ from the repo slug: BTEUP CSE Hub (`2nd-year-lateral`) and CAT Command (`CAT-PREP`). CAT Command's old Vercel demo returns 404, so it is marked repository-only.
- Original project repository counts exclude forks, the profile repo, `ig-media`, and `register`.
- Education is shown as BTEUP Diploma in Computer Science & Engineering, 3rd semester, lateral entry. The institution name, start year, and expected completion have not been supplied.
- LinkedIn and email are current. The résumé is not published until a PDF is supplied.
- All 12 original certificate files are preserved at their existing paths.
