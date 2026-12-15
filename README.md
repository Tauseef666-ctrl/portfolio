# Tauseef Khan — Portfolio

A warm, editorial portfolio for a full-stack developer, designer, and software tester. The site leads with shipped work, then newer builds, supporting projects, languages with evidence, a build log, and credentials.

Live: **https://tauseef-khan.is-a.dev/**

## Stack

- React 19 + TypeScript
- Vite 8
- Hand-written CSS, native `<details>` interactions, no animation libraries
- Self-hosted Newsreader, Inter, and IBM Plex Mono

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run preview  # preview the production build
npm run lint     # oxlint
```

Node 20.19+ or 22.12+ is required by Vite 8.

## Edit content

All copy, project links, dates, certificates, and contact details live in one file:

```
src/data/profile.ts
```

| What to change | Export |
| --- | --- |
| Name, role, hero intro, stats, contact | `site` |
| Six flagship projects | `projects` |
| New and in-development projects | `newProjects` |
| Supporting project index | `supportingProjects` |
| Capability groups and proof links | `capabilities` |
| Languages and evidence | `languages` |
| Build timeline and totals | `buildLog`, `buildStats` |
| Certificates and documents | `certificates` |
| Toolkit groups | `toolkit` |
| Contact details | `contact` |

Project screenshots live in `public/projects/`; certificate files live in `public/certificates/`. Paths in `profile.ts` are relative to the site root (for example `projects/np-desktop.webp`).

## Structure

```
index.html                 SEO, Open Graph, font preloads, JSON-LD
public/
  certificates/            certificate documents
  fonts/                   self-hosted WOFF2 files
  projects/                project preview images
  favicon.svg, og.png      identity and social preview
src/
  App.tsx                  page composition
  components/              one component per section + shared cards
  data/profile.ts          all editable content
  index.css                design tokens, layout, responsive rules
  lib/links.ts             external-link helpers
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. The custom domain is configured through `public/CNAME`.

Repository settings: **Settings → Pages → Source: GitHub Actions**.

## Accuracy notes

- NP Desktop is a rebuilt fork of NewPipe; the site credits NewPipe and the PipePipeExtractor fork.
- DevFlow AI was a two-person hackathon build; the site credits Hifza Irfan for the frontend/UI.
- No LinkedIn, résumé, education, location, or availability is shown because those details have not been supplied.
- Project status and links in `profile.ts` reflect the public repositories at the time of writing.
