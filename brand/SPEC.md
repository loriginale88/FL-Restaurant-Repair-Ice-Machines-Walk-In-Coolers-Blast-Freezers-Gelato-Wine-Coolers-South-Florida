# Restaurant Repair USA: print and apparel files

**Status: PROOF.** The phone number is a placeholder, `(XXX) XXX-XXXX`, on the cards and stickers. Don't send anything with a phone number to print until it's rebuilt with the real one (see "Rebuild" below).

All text in every file has been converted to outlines, so the printer doesn't need any fonts installed. The artwork is vector, so it can be scaled to any size without losing quality.

## Files (`out/`)

| Item | Finished size | Files to send |
|---|---|---|
| Business card, Gianluca Apa | 3.5 × 2 in, 0.125 in bleed (3.75 × 2.25 artboard) | `cards/business-card-gianluca-apa-print.pdf` (page 1 front, page 2 back) |
| Business card, Jeffer Matthis | same | `cards/business-card-jeffer-matthis-print.pdf` |
| Maintenance punch sticker | 3 × 4 in, rounded corners 0.125 in | `stickers/maintenance-punch-3x4in.pdf` / `.svg` |
| Parts & Service sticker | 3.5 × 2 in, rounded corners 0.125 in | `stickers/parts-and-service-3.5x2in.pdf` / `.svg` |
| Shirt front, left chest | 3.75 in wide | `shirts/front-left-chest-3.75in-*.svg` |
| Shirt sleeve emblem | 3 in round | `shirts/sleeve-emblem-3in-*.svg` |
| Logo, all colorways | vector | `logo/*.svg` |

The PNG files are 1× previews for checking on screen. Never send them to a printer.

## Business cards
- Both cards share one back, which lists the equipment you service. Each card has its own front.
- The artwork extends past the trim line by 0.125 in on every side (bleed). Keep all text at least 0.125 in inside the trim. The SVG files have a hidden **Guides** layer that shows the trim and safe area if you turn it on.
- Suggested stock: 16 pt matte or soft-touch, with an uncoated back if you want to write appointment times on it.

## Stickers
- Each sticker file has a separate **CutContour** layer: a magenta (#EC008C) 0.5 pt line. Sticker printers use it as the die cut line, and it doesn't print. If your printer asks, it's a spot color named `CutContour`.
- **Maintenance punch sticker:** technicians punch or mark the year and month circles and tick the work done.
  - Print it on **white matte, write-on vinyl without a gloss laminate**, so ballpoint and Sharpie both write on it.
  - If it goes inside walk-ins or freezers, ask for a freezer-grade (low-temperature) adhesive.
- **Parts & Service sticker:** goes on the unit itself.
  - Use outdoor-grade vinyl with a matte laminate, which resists grease and cleaning chemicals.
  - The Model and Serial lines can be written on with a paint marker.

## Shirts
- **Screen print or heat transfer (DTF):** use the `full-color-light-shirts` or `full-color-dark-shirts` files. On a white or light shirt you can also use `1color-navy`, and on a dark shirt `1color-white`.
- **Embroidery:** use the `EMBROIDERY-*` chest files. They leave out the small "Commercial Refrigeration" line, which is only 0.12 in tall and too small to stitch.
  - The lettering around the sleeve emblem is about 0.18 in tall. That's at the lower limit for embroidery, so ask the digitizer to check it, or sew the emblem at 3.5 in.
  - For embroidery, the snowflake lines may need to be thickened slightly. Most digitizers do this as standard.
- Typical placement:
  - **Chest logo:** left chest, centered about 7–8 in below the shoulder seam.
  - **Sleeve emblem:** centered on the left or right sleeve, about 2 in above the hem.

## Colors

The files are in RGB. These are the nearest Pantone matches; confirm against a physical swatch book before a large run.

| Name | HEX | CMYK (approx.) | Nearest Pantone |
|---|---|---|---|
| Freezer Blue | #0B47B8 | 100 70 0 0 | 2728 C |
| Navy | #0E1B2E | 90 75 45 65 | 5395 C |
| Ice | #BFE0FF | 25 5 0 0 | 277 C |
| Safety Orange | #FF5A1F | 0 75 95 0 | 1655 C |

Fonts (already outlined in every file): Barlow Condensed and Barlow, both under the SIL Open Font License.

## Rebuild with the real details
```sh
cd brand
npm install
node src/build.mjs --phone "(305) 555-0100"   # also takes --email and --web
node src/render.mjs
```
