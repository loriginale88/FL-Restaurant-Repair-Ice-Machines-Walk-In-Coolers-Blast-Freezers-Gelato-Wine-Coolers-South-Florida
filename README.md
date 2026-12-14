# Restaurant Repair USA — South Florida

Website for commercial refrigeration repair in Miami-Dade, Broward and Palm Beach counties: ice machines, walk-in coolers and freezers, blast chillers, gelato machines and wine coolers.

Built with [Astro](https://astro.build) as a fully static site. Pushing to `main` deploys it to GitHub Pages.

## Edit content

| What | File |
| --- | --- |
| Business name, phone, email | `src/data/business.ts` |
| Services, problems, FAQs, brands | `src/data/services.ts` |
| Cities and neighborhoods | `src/data/cities.ts` |
| Styles | `src/styles/global.css` |

## Run locally

```bash
npm ci
npm run dev
```

## Deploy

Pushes to `main` run `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. In the repository's **Settings → Pages**, **Source** must be set to **GitHub Actions**.

The workflow passes the live Pages address to the build, so canonical URLs, Open Graph tags and `sitemap-index.xml` follow whatever address the site is served from, including a custom domain set in **Settings → Pages**.
