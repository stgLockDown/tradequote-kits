# TradeQuote Kits

Static Next.js site for free trade pricing calculators and one-time quote kits.

Live site: [https://stglockdown.github.io/tradequote-kits/](https://stglockdown.github.io/tradequote-kits/)

## Local development

```bash
npm install
npm run dev
```

The app is served under the GitHub Pages base path `/tradequote-kits`.

## Production build

```bash
npm run build
```

This writes a static export to `out/`, including kit ZIPs in `out/kits/`.

## GitHub Pages

Pushes to `main` run `.github/workflows/deploy-pages.yml`. In the repository settings, set Pages to deploy from GitHub Actions.
