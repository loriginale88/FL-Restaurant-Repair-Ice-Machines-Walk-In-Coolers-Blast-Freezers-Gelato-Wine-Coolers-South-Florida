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
| Maintenance plans (Quarterly, Monthly) and the member perk | `src/data/plans.ts` |
| Real-time monitoring page (`/equipment-monitoring/`) | `src/data/monitoring.ts`, `src/pages/equipment-monitoring.astro` |
| Request forms (service, plan quote, monitoring; English and Spanish) | `src/components/RequestForm.astro` |
| Styles | `src/styles/global.css` |
| Logo, favicon, PM tag artwork | `public/img/` (from the owner's brand kit; the official logo is generated in this repo's `brand/`: `node brand/src/web-logo.mjs <dir> 400 800`, then convert to WebP) |
| Share image | `public/og.jpg` |

## Forms

Every service page, the contact page, the maintenance plans, the monitoring page, the wine cooler page and the Spanish pages have a request form (`src/components/RequestForm.astro`). Every one posts to **one Formspree form, `formspreeId` in `src/data/business.ts`** (`https://formspree.io/f/mzegqbed`). Formspree emails each request to the address set on that form in the Formspree dashboard and keeps a copy there. To send requests to a different form, change only `formspreeId`.

- With JavaScript, the form is sent in the background (`fetch` with `Accept: application/json`, no Formspree script on the page) and the result shows in place. If Formspree sends a field back (an email address it can't accept, say), that field is marked and focused.
- Without JavaScript, the form posts straight to Formspree, which takes the visitor on to `/request-sent/` (the `_next` field; noindex, kept out of the sitemap). If the Formspree plan doesn't include custom redirects, the visitor sees Formspree's own thank-you page instead.
- Fields are named the same in English and Spanish (`name`, `business`, `phone`, `email`, `city`, `equipment`, `urgency`, `model`, `details`, `language`, plus `plan`, `locations`, `monitoring`, `brand`, `bottles`, `zones`, `units` and `interest` on the quote forms), so the Formspree dashboard and its CSV export keep one set of columns. `form` says which form was used (`service`, `plan`, `monitoring`, `wine`) and `page` is the path it was sent from.
- `email` becomes the reply-to, `_subject` sets the subject line and `_gotcha` is Formspree's hidden spam trap.
- **If visitors see "That didn't go through":** the browser console shows the reason Formspree gave. Then check the form's settings in the Formspree dashboard: reCAPTCHA (Formspree's own challenge page can't appear on a background submission, so it needs to be off or on a custom key), any domain restriction (it has to include `www.restaurantrepairusa.com`) and the plan's monthly submission limit.

## Brand

Restaurant Repair USA brand kit: logo (with the owner-chosen curved flying star beside "USA", mirroring the left-hand swoosh, Jan 2027) on white (or on a white plate over navy), Brand Blue PMS 287 C `#003087` with deep navy `#00205b` for large areas, Brand Red PMS 186 C `#c8102e`, Silver Gray PMS 429 C `#a2aaad`, brushed-steel light sections, Archivo heavy italic headlines. Colour tokens are at the top of `src/styles/global.css`; the brand layer is the last block in that file.

## Content rules

Read these before writing or changing any copy.

- Contact details come only from `src/data/business.ts`: (866) 627-7889 and Support@RestaurantRepairUSA.com.
- Production domain: **https://www.restaurantrepairusa.com** is canonical. Other domains redirect to it.
- The standing trust line (owner-confirmed, Dec 2026) is **"Licensed, Manufacturer Certified & Insured"** (Spanish: "Con licencia, certificados por el fabricante y asegurados"). No license number is shown on the site yet; add it to the footer when the owner supplies it. In general safety advice (gas, refrigerant, electrical) say "certified technician".
- Don't overstate scope: electrical work is low-voltage on the appliance only, and gas work is on the equipment itself only.
- **No manufacturer names, logos or emblems** anywhere: copy, images or structured data. Use generic equipment names. One owner-approved exception (Dec 22, 2026): the wine cooler sales page (`/wine-coolers/`, content in `src/data/wine-coolers.ts`) and its links name **Infrico** and **Enofrigo** in visible page text only: no logos or images, nothing in JSON-LD or FAQ text, and no "authorized dealer" wording until the owner confirms it. The sales page is quote-only (no prices, model numbers, specs or warranty terms unless the owner supplies sourced ones).
- This is an HVAC business: structured data uses the `HVACBusiness` type. Technicians hold EPA 608 certification, Types I, II and III (say "EPA 608 certified").
- Confirmed claims: 24/7 emergency service with a technician answering, Licensed, Manufacturer Certified & Insured, EPA 608 certified (Types I, II & III), same-day service for most emergency calls, Spanish spoken (se habla español).
- Service-area business: no street address anywhere. Service area: Broward, Palm Beach and Martin counties only.
- Maintenance plans: Quarterly and Monthly, no prices on the site (quote on request). The only member incentive confirmed is **priority dispatch**.
- Real-time monitoring (proprietary system) is available now: chefs see cooler temperatures live; technicians also see compressor, condenser and evaporator temperatures and are alerted to signs of pre-failure. Don't add hardware, alert-channel, price or compatibility details unless confirmed.
- Don't add warranty, brand-authorization claims, other certifications or memberships, pricing, offers, reviews or years in business unless the owner confirms them.
- Content merged from palmbeachrestaurantrepair.com was rewritten rather than copied, because that site is still live and identical text would compete in search.

## Measurement

Cloudflare Web Analytics runs from the beacon in `src/layouts/Base.astro` and records visits to www.restaurantrepairusa.com only. Page titles and descriptions must stay unique; run the build and check before merging.

## Run locally

```bash
npm ci
npm run dev
```

## Deploy

Pushes to `main` run `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. In the repository's **Settings → Pages**, **Source** must be set to **GitHub Actions**.

The workflow passes the live Pages address to the build, so canonical URLs, Open Graph tags and `sitemap-index.xml` follow whatever address the site is served from, including a custom domain set in **Settings → Pages**.
