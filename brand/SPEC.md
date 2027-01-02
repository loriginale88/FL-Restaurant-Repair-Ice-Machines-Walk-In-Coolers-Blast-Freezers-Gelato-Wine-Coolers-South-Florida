# Restaurant Repair USA: print and apparel files

These files are in the owner's brand kit:
- the official logo
- Brand Blue PMS 287 C, Brand Red PMS 186 C, Silver PMS 429 C
- Archivo heavy italic headlines

The contact details are the confirmed ones: **(866) 627-7889**, **Support@RestaurantRepairUSA.com** and **www.restaurantrepairusa.com**.

All text is converted to outlines, so the printer doesn't need any fonts installed.

**About the logo:** the official logo exists only as a 1140 × 350 px PNG (`assets/logo-full.png`, copied from the `brand/` folder of the Restaurant-Repair-USA repo). The owner has confirmed there is no vector original.
- It's embedded as an image at 300 dpi or more everywhere it appears. The exact figures are in `out/manifest.json`.
- Everything apart from the logo is vector.
- **For screen printing, embroidery or anything larger than about 3.75 in wide,** have the print or embroidery shop redraw the logo as vector, or digitize it for embroidery, from this PNG. This is a routine job. Ask them to send you the finished vector file (AI, EPS or SVG) and the stitch file (DST), and keep both: every later order, sign or vehicle wrap can use them.

**Logo (owner's decision, Jan 2027): the original.** Every printed piece, the profile badge and the website use the owner's original logo with its own red swoosh-and-star beside "USA" (`assets/logo-full.png`). The standalone file is `out/logo/logo-official.{svg,pdf,png}`: a transparent PNG at 1140 × 350 px. The alternative flags and colourway mock-ups explored along the way are in `out/flag-options/` and `out/colorways/`, for reference only.

## Files (`out/`)

| Item | Finished size | Send to the printer | Logo resolution |
|---|---|---|---|
| Business card, John Luke | 3.5 × 2 in + 0.125 in bleed | `cards/business-card-john-luke-print.pdf` (page 1 brand side, page 2 person side) | 419 dpi |
| Business card, Jeffery Mathis | same | `cards/business-card-jeffery-mathis-print.pdf` | 419 dpi |
| Maintenance punch sticker | 3 × 4 in, 0.125 in rounded corners | `stickers/maintenance-punch-3x4in.pdf` / `.svg` | 547 dpi |
| Parts & Service sticker | 3.5 × 2 in, 0.125 in rounded corners | `stickers/parts-and-service-3.5x2in.pdf` / `.svg` | 673 dpi |
| Shirt front, left chest | 3.75 in wide | `shirts/front-left-chest-3.75in-light-shirts.svg` / `.pdf` | 304 dpi |
| Shirt front, dark shirts | 3.75 in wide, logo on a white plate | `shirts/front-left-chest-3.75in-dark-shirts-white-plate.svg` / `.pdf` | 326 dpi |
| Sleeve emblem | 3 in round | `shirts/sleeve-emblem-3in-full-color.svg`, `-1color-navy.svg` | fully vector |

The PNG files are previews only. Don't send them to a printer.

## Business cards
- **QR code (person side):** opens https://www.restaurantrepairusa.com/. It uses high error correction, so the logo emblem can sit in its center and the code still scans. `node src/verify-qr.mjs` re-checks it. It's printed in navy on white at 0.86 in square; don't print it smaller or in a lighter color. To point it at another page, rebuild with `--qr <url>`.
- Both cards share the brand side: the logo large and centered, "Keeping Your Kitchen Running.", the counties served, "Se habla español" and a "Sales • Parts • Service" band. Each person side has the name, title, phone, email, website, the logo QR code, and the equipment list in bold. The list uses generic equipment names only, following the owner's rule against manufacturer names.
- The artwork extends 0.125 in past the trim on every side (bleed). Keep all text at least 0.125 in inside the trim. The SVG files have a hidden **Guides** layer that shows the trim and safe area if you turn it on.
- Suggested stock: 16 pt matte or soft-touch.

## Stickers
- Each sticker file has a **CutContour** layer: a magenta (#EC008C) 0.5 pt line. It marks the die cut and doesn't print.
- **Maintenance punch sticker:** a small companion to the existing PM service tag. Technicians punch or mark the year and month, tick the work done, and write in the date, technician, next due date and unit.
  - Print on white matte write-on vinyl with no gloss laminate.
  - Use freezer-grade adhesive for walk-ins.
- **Parts & Service sticker:** goes on the unit. Its QR code (logo in the center, 0.72 in square) opens the website's equipment repair request page, https://www.restaurantrepairusa.com/contact/. To point it at another page, rebuild with `--qr-sticker <url>`.
  - Use outdoor vinyl with a matte laminate. The Model and Serial lines can be written on with a paint marker.

## Shirts
- **The chest logo is a raster image,** which suits DTF transfer or DTG printing at the size given.
  - For **screen printing or embroidery**, the shop must redraw it: vectorize it for screen print, or digitize it for embroidery. Most shops do this from the PNG. The owner's embroidery spec sheet, if it's still available, is the best source.
  - **Dark shirts:** the logo is designed for light backgrounds, so the dark-shirt file puts it on a white plate, following the brand kit. On navy shirts, a white embroidered patch carrying the logo is a common alternative.
- **The sleeve emblem is fully vector,** so it's ready for screen print, DTF or patches. It uses the logo's own star and red/white swoosh with "Restaurant Repair USA" and "Sales • Parts • Service". The ring lettering is about 0.15 in tall, so for embroidery ask the digitizer to check it, or sew it at 3.5 in.
- Typical placement:
  - **Chest logo:** left chest, about 7–8 in below the shoulder seam.
  - **Sleeve emblem:** centered on the sleeve, about 2 in above the hem.

## Profile pictures (`out/profile/`)
Square PNGs for round profile crops: upload the **1080 px** file (the 400 px files are for sites that ask for a smaller upload). Everything important sits inside the circle, and the corners are solid navy, so they also work where a platform shows the square.
- **`profile-logo-badge`:** the full logo on brushed steel inside a navy and red ring. On this badge only, the flag beside "USA" is three red speed stripes driving into a round star badge (the owner's choice; `assets/flag-speed-badge.frag.svg`). Every other piece keeps the original flag. Use it where the picture shows large: Google Business Profile, LinkedIn, the website.
- **`profile-emblem-badge`:** the gear-and-chef-hat emblem on a white disk in a navy ring reading "Restaurant Repair USA" and "Sales • Parts • Service". It reads best small: Instagram, Facebook, YouTube, app icons.
- The emblem source (`emblem.png` in the brand repo) has its lower-right corner cut off, where it was separated from the logo text. In this badge the swoosh tip runs into the red ring, and a curved brand-blue base (with a red line and three white stars) covers that corner. The emblem is upscaled from a 306 × 350 px source, so it's slightly soft at 1080 px and sharp at the sizes platforms display.

## Colours

The files are in RGB. Ask for a physical proof before a large run.

| Name | PMS | HEX |
|---|---|---|
| Brand Blue | 287 C | #003087 |
| Deep navy (large dark areas) | — | #00205B |
| Brand Red | 186 C | #C8102E |
| Silver Gray | 429 C | #A2AAAD |

## Claims on the printed pieces
Only owner-confirmed claims are used, matching the website's content rules (README, Dec 2026):
- **Licensed, Manufacturer Certified & Insured**, the standing trust line: on the card's brand side and the Parts & Service sticker.
- **EPA 608 Certified** (Types I, II & III): on the card's brand side and the Parts & Service sticker.
- **24/7 Emergency Service**: on the card's brand side, as a red "24/7" tag next to the phone on the person side, as "Call 24/7" on the Parts & Service sticker, and as "24/7 Service Call" on the maintenance sticker.

Still left off, because they aren't confirmed:
- **License number:** not supplied yet.
- **Warranty or guarantee terms.**
- **"Authorized" dealer wording, and manufacturer names or logos.** The website's Infrico and Enofrigo exception covers only its wine cooler sales page.
- **Grease-duct cleaning and fire-suppression work:** only "Exhaust Hood Repair" is listed.

## Rebuild
```sh
cd brand && npm install
node src/build.mjs     # optional: --phone, --email, --web
node src/render.mjs
```
