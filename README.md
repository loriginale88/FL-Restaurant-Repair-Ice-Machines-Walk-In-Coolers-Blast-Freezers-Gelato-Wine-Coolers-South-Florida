# Restaurant Repair USA — South Florida

Website for commercial kitchen equipment and refrigeration repair in Broward, Palm Beach and Martin counties: ice machines, walk-in coolers and freezers, reach-ins, blast chillers, gelato machines, wine coolers, ovens, pizza ovens, fryers, dish machines, espresso machines, steamers, mixers and slicers, with 24/7 emergency service, preventive maintenance and installation.

Built with [Astro](https://astro.build) as a fully static site. Pushing to `main` deploys it to GitHub Pages.

## Edit content

| What | File |
| --- | --- |
| Business name, phone, email, counties | `src/data/business.ts` |
| Content types shared by every data file | `src/data/types.ts` |
| Services (refrigeration, ice) and display order/categories | `src/data/services.ts` |
| Services (refrigeration, emergency, ovens, pizza ovens, fryers) | `src/data/services-extra-1.ts` |
| Services (dish machines, espresso, mixers/slicers, steamers, installation, maintenance) | `src/data/services-extra-2.ts` |
| Cities and neighborhoods | `src/data/cities.ts`, `src/data/cities-palm-beach.ts`, `src/data/cities-martin.ts` |
| Troubleshooting guides (`/guides/`) | `src/data/guides.ts` |
| Maintenance checklist (`/maintenance-checklist/`) | `src/data/checklist.ts` |
| About page | `src/data/about.ts` |
| Spanish pages (`/es/`) | `src/data/es.ts` |
| Styles | `src/styles/global.css` |
| Logo, favicon, PM tag artwork | `public/img/` (cut from the owner's brand kit; source files live in the Restaurant-Repair-USA repo's `brand/`) |
| Share image | `public/og.jpg` |

## Brand

Restaurant Repair USA brand kit: logo on white (or on a white plate over navy), Brand Blue PMS 287 C `#003087` with deep navy `#00205b` for large areas, Brand Red PMS 186 C `#c8102e`, Silver Gray PMS 429 C `#a2aaad`, brushed-steel light sections, Archivo heavy italic headlines. Colour tokens are at the top of `src/styles/global.css`; the brand layer is the last block in that file.

## Content rules

- Contact details come only from `src/data/business.ts`: (866) 627-7889 and Support@RestaurantRepairUSA.com.
- **No manufacturer names, logos or emblems** anywhere: copy, images or structured data. Use generic equipment names.
- Confirmed claims: 24/7 emergency service with a technician answering, licensed and insured (no license number shown yet), same-day service for most emergency calls, Spanish spoken (se habla español).
- Service area: Broward, Palm Beach and Martin counties only.
- Don't add warranty, "authorized", "certified", pricing, offers, reviews or years in business unless the owner confirms them.
- Content merged from palmbeachrestaurantrepair.com was rewritten rather than copied, because that site is still live and identical text would compete in search.

## Run locally

```bash
npm ci
npm run dev
```

## Deploy

Pushes to `main` run `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. In the repository's **Settings → Pages**, **Source** must be set to **GitHub Actions**.

The workflow passes the live Pages address to the build, so canonical URLs, Open Graph tags and `sitemap-index.xml` follow whatever address the site is served from, including a custom domain set in **Settings → Pages**.
