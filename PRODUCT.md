# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite 8 + React 19 + TypeScript static site with build-time prerender, self-hosted fonts, PWA manifest/service worker, and a daily GitHub Action that refreshes `data/github.json`. Deployed to GitHub Pages at `https://tauseef-khan.is-a.dev/`.

## Users

Recruiters, hiring managers, freelance clients, and developer collaborators who want to judge Tauseef Khan's shipped work and contact him quickly. Primary evaluation happens on a phone from a shared link, then on desktop for a closer look.

## Product Purpose

A personal portfolio for Tauseef Khan that proves what he builds through real screenshots, live links, repositories, releases, and tests rather than adjectives. Success is a visitor understanding what he builds, seeing evidence, and emailing or connecting within a minute.

## Positioning

A student developer in Bahraich who ships complete, public web, Android, and desktop products and tests them until they hold up. Everything shown is verifiable on GitHub or a live URL.

## Operating Context

Visitors arrive from a résumé, GitHub, LinkedIn, or a direct share. They scan on mobile, check one or two project links, and look for availability and contact details. The site is static-hosted and works offline after a first visit.

## Capabilities and Constraints

- Featured projects (fixed four): Space Research Platform, CyberSec Hub, Noorul Quran, Python Learn App.
- Archive: curated original projects plus original repositories auto-added from GitHub; filters by Web, Android, Desktop, Learning. Forks, private work, `ig-media`, the profile repo, and `register` are excluded from original-work claims; forks are labelled if shown.
- Services: four-step process (Brief, Scope, Build, Test & hand over) with no published prices.
- Live GitHub snapshot in `data/github.json`; never invent metrics, clients, testimonials, prices, or an internship.
- Real screenshots in browser/phone frames; Python Learn App is APK-first because it has no web demo.
- Dark mode and reduced-motion support are required. Touch targets at least 48px on mobile, WCAG AA contrast, keyboard-friendly.
- Certificates: 12 preserved files (10 PDF, 1 PNG, 1 JPG) at existing paths; BTEUP Diploma CSE education line included.
- External links and project names are verified against live repositories/pages. CAT Command is repository-only because its Vercel demo returns 404.
- Undecided / awaited from owner: résumé file, education institution name and start/expected years, GitHub contributions count (needs a read-only PAT).
- Keep the existing CSS/lightweight JS stack; no GSAP or animation libraries. Initial JS under 150 KB gzip and animation JS under 60 KB gzip.

## Brand Commitments

- Name: Tauseef Khan. Location: Bahraich, Uttar Pradesh, India. Availability: "Open to freelance work".
- Links: `tauseefbrh11@gmail.com`, `https://github.com/Tauseef666-ctrl`, `https://www.linkedin.com/in/tauseef-khan-91a47142b`.
- First-person, specific, no hype, no fake claims. No Funngro mention.
- A prior brief pinned a warm cream, sienna-accent editorial look; the owner has now rejected that UI as looking AI-generated and asked for a redesign that feels impressive, animated, and current. Visual world is open for replacement.

## Evidence on Hand

- Real project screenshots in `public/projects/screens/` for Space Research Platform, CyberSec Hub, Noorul Quran, and a terminal cover for Python Learn App.
- Current copy, project data, and links in `src/data/profile.ts`, `data/projects.json`, and `data/github.json`.
- 12 certificate files in `public/certificates/`.
- Live site at `https://tauseef-khan.is-a.dev/`; GitHub Pages workflow in `.github/workflows/deploy.yml`.

## Product Principles

1. Proof over adjectives: every claim links to code, a live page, a release, or a screenshot.
2. One clear hierarchy: identity and availability → four featured projects → everything else.
3. Show the person behind the work: plain first-person copy, real dates, real names.
4. Motion should express craft and state, never delay access or hide content.
5. Fast on a mid-range phone, usable without a mouse, readable in both themes.

## Accessibility & Inclusion

WCAG AA contrast, keyboard-operable controls with visible focus, 48px minimum touch targets on small screens, `prefers-reduced-motion` alternatives, no horizontal scroll from 320px up, and accessible names that match visible labels.
