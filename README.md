# Listenify website

Listenify is a music player for iPhone, iPad and Mac. This site uses React, TypeScript and Vite.

- Published site: https://dylans2010.github.io/listenify/
- Application and releases: https://github.com/dylans2010/Opentune

## Develop

```sh
npm ci
npm run dev
```

## Verify and build

```sh
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

The browser tests serve the production build at `/listenify/`. To use an installed Google Chrome instead of Playwright's Chromium, set `LISTENIFY_CHROME=1` before running the tests.

The build writes the static site to `docs/`. GitHub Pages serves upstream's `main:/docs`. Keep the relative Vite base, `public/.nojekyll`, and the committed `docs/` output in sync with the source. The verification workflow checks this contract without deploying.

## Update a release

Edit the version, filenames or package formats as needed, reported sizes, and minimum platform requirements in `src/release.ts`. Check the release's filenames and attachment responses on GitHub, then update the browser assertions that pin the expected download destinations. Confirm installation guidance, recreate `docs/` and run the checks above.

The landing page uses original record artwork built around the native Listenify mark. No native screenshots are included. The source PNG icons remain available at their existing paths. The site uses right-sized local WebP copies, and the landing page's dedicated social image is in `public/assets/`.
