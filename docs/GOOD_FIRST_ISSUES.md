# Good first issues

Five small, self-contained starter tasks grounded in the current repo. None require touching
the site's visual design or adding runtime dependencies to the shipped bundle.

## 1. Run lint in CI

`npm run lint` (oxlint) passes locally, but `.github/workflows/deploy.yml` only runs `npm ci`
and `npm run build`. Add a lint step or a small pull-request workflow so lint failures are
caught before deploy.

- Files: `.github/workflows/`
- Check: `npm run lint`

## 2. Link-check project and profile URLs

External links live in `data/projects.json` and `src/data/profile.ts` (live demos, repos,
certificates, social links). There is no automated check that they still return 200. Add a
script under `scripts/` that extracts URLs and reports non-200 responses, and optionally run
it on a schedule.

- Files: `scripts/`, `data/projects.json`, `src/data/profile.ts`
- Check: all reported failures are real dead links, not bot-blocked 403s.

## 3. Validate JSON data at build time

`src/lib/projects.ts` and `src/lib/github.ts` cast imported JSON to TypeScript types without
runtime validation (`as FeaturedProject[]`, `as GithubSnapshot`). A malformed edit to
`data/projects.json` or `data/github.json` would only surface at runtime. Add a small runtime
shape check that fails the build with a useful message.

- Files: `src/lib/projects.ts`, `src/lib/github.ts`, `scripts/prerender.mjs`
- Check: `npm run build` still passes on current data and fails on a deliberately broken copy.

## 4. Add an automated accessibility smoke check

The site documents reduced-motion handling, theme contrast, keyboard-friendly controls, and
48px touch targets, but there is no automated accessibility test. Add an axe-core (or
Lighthouse) check against `npm run preview` that covers the home page in light and dark themes.

- Files: new test/script outside the shipped bundle
- Check: report zero critical/serious violations or document accepted exceptions.

## 5. Add unit tests for link and project helpers

There is no test runner or test script yet. Add one and cover `isExternal` /
`externalLinkProps` in `src/lib/links.ts` plus the curated-repo filtering and auto-listing in
`src/lib/github.ts` using the existing snapshot fixture.

- Files: `package.json`, `src/lib/links.ts`, `src/lib/github.ts`
- Check: `npm test` passes and does not add to the client bundle.
