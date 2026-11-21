# Tally Counter

A touch-friendly tally counter for keeping game scores. Add players, bump scores by 1 or 5,
reset one counter or all of them.

It started life as a Claude artifact and is now a small installable PWA, built with
Vite, Preact and Tailwind CSS. There's no backend: scores live only in the open page.

## Development

```sh
npm install
npm run dev
```

`npm run build` type-checks and builds to `dist/`.

## Deployment

Every push to `main` builds the app and deploys it to GitHub Pages via
`.github/workflows/deploy.yml`. In the repository's Settings → Pages, the source must be
set to **GitHub Actions**.
