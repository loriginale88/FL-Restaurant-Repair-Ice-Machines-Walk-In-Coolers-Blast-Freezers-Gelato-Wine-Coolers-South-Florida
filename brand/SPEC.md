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

## Files (`out/`)

| Item | Finished size | Send to the printer | Logo resolution |
|---|---|---|---|
| Business card, Gianluca Apa | 3.5 × 2 in + 0.125 in bleed | `cards/business-card-gianluca-apa-print.pdf` (page 1 front, page 2 back) | 540 dpi |
| Business card, Jeffer Matthis | same | `cards/business-card-jeffer-matthis-print.pdf` | 540 dpi |
| Maintenance punch sticker | 3 × 4 in, 0.125 in rounded corners | `stickers/maintenance-punch-3x4in.pdf` / `.svg` | 547 dpi |
| Parts & Service sticker | 3.5 × 2 in, 0.125 in rounded corners | `stickers/parts-and-service-3.5x2in.pdf` / `.svg` | 673 dpi |
| Shirt front, left chest | 3.75 in wide | `shirts/front-left-chest-3.75in-light-shirts.svg` / `.pdf` | 304 dpi |
| Shirt front, dark shirts | 3.75 in wide, logo on a white plate | `shirts/front-left-chest-3.75in-dark-shirts-white-plate.svg` / `.pdf` | 326 dpi |
| Sleeve emblem | 3 in round | `shirts/sleeve-emblem-3in-full-color.svg`, `-1color-navy.svg` | fully vector |

The PNG files are previews only. Don't send them to a printer.

## Business cards
- **Two layouts.** Option A (`cards/`) has the person, logo and QR code on the front, and the equipment list on the back. Option B (`cards-b/`) has a brand side with the logo large and centered, and a person side with the contact details, QR code and equipment list. Send the printer only the option you choose: one 2-page PDF per person.
- **QR code (front):** opens https://www.restaurantrepairusa.com/. It uses high error correction, so the logo emblem can sit in its center and the code still scans. `node src/verify-qr.mjs` re-checks it. It's printed in navy on white at 0.83 in square; don't print it smaller or in a lighter color. To point it at another page, rebuild with `--qr <url>`.
- Each person has their own front, and both share one back. The back lists:
  - the equipment sold, serviced and repaired (generic names only, per the owner's rule against manufacturer names)
  - Broward, Palm Beach and Martin counties
  - "Se habla español"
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

## Colours

The files are in RGB. Ask for a physical proof before a large run.

| Name | PMS | HEX |
|---|---|---|
| Brand Blue | 287 C | #003087 |
| Deep navy (large dark areas) | — | #00205B |
| Brand Red | 186 C | #C8102E |
| Silver Gray | 429 C | #A2AAAD |

## What's deliberately left off
- **24/7, licensed, insured, certified and authorized:** none of these appear. The brand repo's rules say not to use them unless the owner confirms them, and the two repos disagree on 24/7. Add them only once the owner confirms.
- **Manufacturer names and logos.**
- **Grease-duct cleaning and fire-suppression work:** only "Exhaust Hood Repair" is listed.

## Rebuild
```sh
cd brand && npm install
node src/build.mjs     # optional: --phone, --email, --web
node src/render.mjs
```
