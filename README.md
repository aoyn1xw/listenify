# listenify.github.io

The Listenify website. It is a React and TypeScript app built with Vite.

Live site: https://dylans2010.github.io/listenify.github.io/

## Develop

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

The build writes the static site to `docs/`, and GitHub Pages serves that folder from `main`.

## Downloads

The download buttons point straight at the release assets, not the release pages:

- iOS: `https://github.com/dylans2010/Opentune/releases/download/v2.0.2/Listenify-2.0.2.ipa`
- macOS: `https://github.com/dylans2010/Opentune/releases/download/v2.0.2/Listenify-2.0.2-macOS.zip`

The links live in `src/assets.ts`. Change the version there when a new release is uploaded.

## Structure

- `index.html` — Vite entry
- `src/` — React components and styles
- `public/assets/` — app icons copied from the Listenify app
- `docs/` — built site, committed for GitHub Pages
