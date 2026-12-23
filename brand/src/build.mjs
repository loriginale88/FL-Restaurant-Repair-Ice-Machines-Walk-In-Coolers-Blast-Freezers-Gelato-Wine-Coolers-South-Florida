// Print-ready brand files for Restaurant Repair USA.
// All text is converted to outlines, so printers need no fonts.
// Usage: node src/build.mjs --phone "(305) 555-0100"
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(import.meta.url);
const opentype = require('opentype.js');

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > -1 ? process.argv[i + 1] : d; };
const PHONE = arg('phone', '(XXX) XXX-XXXX');
const EMAIL = arg('email', 'Support@restaurantrepairusa.com');
const WEB = arg('web', 'restaurantrepairfl.com');
const PEOPLE = [
  { slug: 'gianluca-apa', name: 'Gianluca Apa', title: 'Operations Manager' },
  { slug: 'jeffer-matthis', name: 'Jeffer Matthis', title: 'Operations Manager' },
];
const UNITS = ['Ice Machines', 'Walk-In Coolers', 'Walk-In Freezers', 'Reach-In Coolers & Freezers',
  'Blast Freezers', 'Gelato Equipment', 'Wine Coolers', 'Kitchen Exhaust Hoods'];

// Brand colours (RGB for screen; CMYK/Pantone guidance in SPEC.md)
const C = { blue: '#0B47B8', navy: '#0E1B2E', ice: '#BFE0FF', orange: '#FF5A1F', white: '#FFFFFF', line: '#9AA6B5' };
const CUT = '#EC008C';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const fdir = (p, f) => path.join(root, 'node_modules/@fontsource', p, 'files', f);
const F = {
  c6: opentype.loadSync(fdir('barlow-condensed', 'barlow-condensed-latin-600-normal.woff')),
  c7: opentype.loadSync(fdir('barlow-condensed', 'barlow-condensed-latin-700-normal.woff')),
  c8: opentype.loadSync(fdir('barlow-condensed', 'barlow-condensed-latin-800-normal.woff')),
  b5: opentype.loadSync(fdir('barlow', 'barlow-latin-500-normal.woff')),
  b6: opentype.loadSync(fdir('barlow', 'barlow-latin-600-normal.woff')),
  b7: opentype.loadSync(fdir('barlow', 'barlow-latin-700-normal.woff')),
};
const n = v => +v.toFixed(2);

// ---------- text to outlines ----------
const opts = tr => ({ kerning: true, tracking: tr || 0 });
const width = (s, f, size, tr = 0) => F[f].getAdvanceWidth(s, size, opts(tr)) - (s.length ? (tr / 1000) * size : 0);
function T(s, { f = 'b6', size = 10, x = 0, y = 0, anchor = 'start', tr = 0, fill = C.navy }) {
  const w = width(s, f, size, tr);
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  const d = F[f].getPath(s, x0, y, size, opts(tr)).toPathData(2);
  return `<path fill="${fill}" d="${d}"/>`;
}
// size that makes a string exactly `w` wide
const fit = (s, f, w, tr = 0) => w / (width(s, f, 100, tr) / 100);
// tracking that makes a string exactly `w` wide at `size`
const fitTr = (s, f, size, w) => {
  const nat = width(s, f, size, 0);
  return ((w - nat) / Math.max(1, s.length - 1)) / size * 1000;
};
// letters around a circle. pos 'top' reads clockwise over the top, 'bottom' reads left to right under.
function ring(s, { f, size, cx, cy, r, pos = 'top', tr = 0, fill }) {
  const font = F[f]; const glyphs = [...s]; const adv = glyphs.map(g => font.getAdvanceWidth(g, size) + tr / 1000 * size);
  const total = adv.reduce((a, b) => a + b, 0) - tr / 1000 * size;
  let at = 0; let out = '';
  glyphs.forEach((g, i) => {
    const mid = at + adv[i] / 2 - (tr / 1000 * size) / 2; at += adv[i];
    if (g === ' ') return;
    const gw = font.getAdvanceWidth(g, size);
    const d = font.getPath(g, -gw / 2, 0, size).toPathData(2);
    const rad = (mid - total / 2) / r; const deg = n(rad * 180 / Math.PI);
    const tf = pos === 'top' ? `translate(${cx} ${cy}) rotate(${deg}) translate(0 ${-r})`
      : `translate(${cx} ${cy}) rotate(${-deg}) translate(0 ${r})`;
    out += `<path fill="${fill}" transform="${tf}" d="${d}"/>`;
  });
  return out;
}

// ---------- the mark: snowflake built around a hex nut ----------
function flake(cx, cy, R, col) {
  const sw = n(R * 0.1); let s = `<g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">`;
  for (let k = 0; k < 6; k++) {
    const a = (k * 60 - 90) * Math.PI / 180; const ux = Math.cos(a), uy = Math.sin(a);
    const p = t => [n(cx + ux * R * t), n(cy + uy * R * t)];
    const [x1, y1] = p(0.42), [x2, y2] = p(0.96), [bx, by] = p(0.68);
    s += `<path d="M${x1} ${y1}L${x2} ${y2}"/>`;
    for (const side of [-1, 1]) {
      const b = a + side * 45 * Math.PI / 180;
      s += `<path d="M${bx} ${by}L${n(bx + Math.cos(b) * R * 0.24)} ${n(by + Math.sin(b) * R * 0.24)}"/>`;
    }
  }
  // hex nut with bore
  const hr = R * 0.34; let hp = '';
  for (let k = 0; k < 6; k++) { const a = (k * 60) * Math.PI / 180; hp += (k ? 'L' : 'M') + n(cx + Math.cos(a) * hr) + ' ' + n(cy + Math.sin(a) * hr); }
  s += `<path d="${hp}Z"/><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R * 0.13)}"/></g>`;
  return s;
}
// disk badge: filled disk + flake, or (oneColor) outline ring + flake
const badge = (cx, cy, R, disk, ink, oneColor = false) => oneColor
  ? `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R * 0.95)}" fill="none" stroke="${ink}" stroke-width="${n(R * 0.08)}"/>` + flake(cx, cy, R * 0.72, ink)
  : `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R)}" fill="${disk}"/>` + flake(cx, cy, R * 0.74, ink);

// ---------- horizontal lockup ----------
// returns {svg, w, h} drawn at origin; W = text block width
function lockup(W, v = 'color', tag = true) {
  const pal = {
    color: { word: C.navy, usa: C.blue, tag: C.blue, disk: C.blue, flake: C.white, one: false },
    reverse: { word: C.white, usa: C.ice, tag: C.ice, disk: C.blue, flake: C.white, one: false },
    navy: { word: C.navy, usa: C.navy, tag: C.navy, disk: C.navy, flake: C.navy, one: true },
    white: { word: C.white, usa: C.white, tag: C.white, disk: C.white, flake: C.white, one: true },
  }[v];
  const s1 = fit('RESTAURANT', 'c8', W); const cap1 = s1 * 0.70;
  const s2a = fit('REPAIR USA', 'c8', W); const cap2 = s2a * 0.70;
  const gap = W * 0.045; const y1 = cap1; const y2 = y1 + gap + cap2;
  const tagT = 'COMMERCIAL REFRIGERATION'; const ts = W * 0.072; const ttr = fitTr(tagT, 'b6', ts, W);
  const y3 = y2 + gap * 1.3 + ts * 0.7;
  const H = tag ? y3 : y2; const R = H / 2; const mx = R; const tx = 2 * R + W * 0.09;
  const rx = tx + width('REPAIR ', 'c8', s2a);
  let svg = badge(mx, H / 2, R, pal.disk, pal.flake, pal.one);
  svg += T('RESTAURANT', { f: 'c8', size: s1, x: tx, y: y1, fill: pal.word });
  svg += T('REPAIR', { f: 'c8', size: s2a, x: tx, y: y2, fill: pal.word });
  svg += T('USA', { f: 'c8', size: s2a, x: rx, y: y2, fill: pal.usa });
  if (tag) svg += T(tagT, { f: 'b6', size: ts, x: tx, y: y3, tr: ttr, fill: pal.tag });
  return { svg, w: tx + W, h: H };
}

// ---------- round sleeve emblem ----------
function emblem(D, v = 'color') {
  const r = D / 2, c = r;
  const pal = v === 'color'
    ? { outer: C.navy, text: C.white, dot: C.orange, inner: C.blue, flake: C.white, keyline: C.ice }
    : { outer: C.white, text: C.navy, dot: C.navy, inner: C.navy, flake: C.white, keyline: C.navy };
  const ts = D * 0.085; const rt = r * 0.735; const rb = r * 0.735 + ts * 0.7;
  let s = '';
  if (v === 'color') s += `<circle cx="${c}" cy="${c}" r="${r}" fill="${pal.outer}"/>`;
  else s += `<circle cx="${c}" cy="${c}" r="${n(r - D * 0.02)}" fill="none" stroke="${pal.keyline}" stroke-width="${n(D * 0.04)}"/>`;
  s += `<circle cx="${c}" cy="${c}" r="${n(r * 0.92)}" fill="none" stroke="${pal.keyline}" stroke-width="${n(D * 0.008)}"/>`;
  s += ring('RESTAURANT REPAIR USA', { f: 'c8', size: ts, cx: c, cy: c, r: rt, pos: 'top', tr: 60, fill: pal.text });
  s += ring('SOUTH FLORIDA', { f: 'c8', size: ts, cx: c, cy: c, r: rb, pos: 'bottom', tr: 140, fill: pal.text });
  for (const sx of [-1, 1]) s += `<circle cx="${n(c + sx * r * 0.8)}" cy="${c}" r="${n(D * 0.022)}" fill="${pal.dot}"/>`;
  s += badge(c, c, r * 0.55, pal.inner, pal.flake, false);
  return s;
}

// ---------- SVG wrappers ----------
const doc = (wPt, hPt, body, layers = '') => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${n(wPt / 72)}in" height="${n(hPt / 72)}in" viewBox="0 0 ${n(wPt)} ${n(hPt)}">
<g id="Artwork" inkscape:groupmode="layer" inkscape:label="Artwork">${body}</g>${layers}
</svg>
`;
const cutLayer = (x, y, w, h, r) => `
<g id="CutContour" inkscape:groupmode="layer" inkscape:label="CutContour"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="${CUT}" stroke-width="0.5"/></g>`;
const guides = (B, w, h) => `
<g id="Guides" inkscape:groupmode="layer" inkscape:label="Guides (hidden: trim and safe area)" style="display:none"><rect x="${B}" y="${B}" width="${w}" height="${h}" fill="none" stroke="#00AEEF" stroke-width="0.4"/><rect x="${B * 2}" y="${B * 2}" width="${w - 2 * B}" height="${h - 2 * B}" fill="none" stroke="#00AEEF" stroke-width="0.4" stroke-dasharray="2 2"/></g>`;

const B = 9; // 0.125in bleed, in points
const files = {};
const put = (rel, s) => { files[rel] = s; };

// ---------- logos ----------
for (const v of ['color', 'reverse', 'navy', 'white']) {
  const L = lockup(200, v); const pad = 6;
  const bg = v === 'reverse' || v === 'white' ? '' : '';
  put(`logo/logo-${v}.svg`, doc(L.w + pad * 2, L.h + pad * 2, `${bg}<g transform="translate(${pad} ${pad})">${L.svg}</g>`));
}
// stacked mark alone
put('logo/mark-color.svg', doc(144, 144, badge(72, 72, 70, C.blue, C.white)));
put('logo/mark-navy-1color.svg', doc(144, 144, badge(72, 72, 70, C.navy, C.navy, true)));

// ---------- shirts ----------
// Left-chest: 3.75in wide overall.
for (const [v, label] of [['color', 'full-color-light-shirts'], ['reverse', 'full-color-dark-shirts'], ['navy', '1color-navy'], ['white', '1color-white']]) {
  const L0 = lockup(100, v); const scale = 270 / L0.w;
  const L = lockup(100 * scale, v);
  put(`shirts/front-left-chest-3.75in-${label}.svg`, doc(L.w, L.h, L.svg));
}
for (const [v, label] of [['color', 'light-shirts'], ['reverse', 'dark-shirts']]) {
  const L0 = lockup(100, v, false); const L = lockup(100 * 270 / L0.w, v, false);
  put(`shirts/front-left-chest-3.75in-EMBROIDERY-${label}.svg`, doc(L.w, L.h, L.svg));
}
put('shirts/sleeve-emblem-3in-full-color.svg', doc(216, 216, emblem(216, 'color')));
put('shirts/sleeve-emblem-3in-1color-navy.svg', doc(216, 216, emblem(216, 'one')));

// ---------- business cards (3.5 x 2 in + 0.125in bleed) ----------
const CW = 252 + 2 * B, CH = 144 + 2 * B;
function cardFront(p) {
  let s = `<rect width="${CW}" height="${CH}" fill="${C.white}"/>`;
  // right band with cropped flake
  const bx = 196;
  s += `<rect x="${bx}" width="${CW - bx}" height="${CH}" fill="${C.blue}"/>`;
  s += `<clipPath id="bandclip"><rect x="${bx}" width="${CW - bx}" height="${CH}"/></clipPath><g clip-path="url(#bandclip)" opacity="0.9">${flake(bx + 52, CH / 2, 62, C.white)}</g>`;
  const L = lockup(92, 'color');
  s += `<g transform="translate(24 24)">${L.svg}</g>`;
  s += T(p.name.toUpperCase(), { f: 'c8', size: 21, x: 24, y: 94, fill: C.navy, tr: 10 });
  s += T(p.title.toUpperCase(), { f: 'b6', size: 7.4, x: 24.5, y: 106, tr: 140, fill: C.blue });
  const rows = [['T', PHONE], ['E', EMAIL], ['W', WEB]];
  rows.forEach(([k, val], i) => {
    const y = 124 + i * 10.5;
    s += T(k, { f: 'b7', size: 7, x: 24.5, y, fill: C.orange });
    s += T(val, { f: k === 'T' ? 'b7' : 'b5', size: k === 'T' ? 8.6 : 7.6, x: 34, y, fill: C.navy });
  });
  return s;
}
function cardBack() {
  let s = `<rect width="${CW}" height="${CH}" fill="${C.blue}"/>`;
  s += `<g opacity="0.14">${flake(CW - 30, 40, 70, C.white)}</g>`;
  s += T('SALES  ·  SERVICE  ·  MAINTENANCE', { f: 'b6', size: 7, x: 24, y: 34, tr: 120, fill: C.ice });
  s += T('Equipment we service', { f: 'c7', size: 17, x: 24, y: 54, fill: C.white });
  const colX = [24, 150];
  UNITS.forEach((u, i) => {
    const col = i < 4 ? 0 : 1; const row = i % 4; const y = 74 + row * 13;
    s += `<rect x="${colX[col]}" y="${y - 5.2}" width="4" height="4" fill="${C.orange}"/>`;
    s += T(u, { f: 'b6', size: 7.8, x: colX[col] + 8, y, fill: C.white });
  });
  s += `<rect x="24" y="${CH - 42}" width="${CW - 48}" height="0.6" fill="${C.ice}" opacity="0.6"/>`;
  s += T('Restaurants  ·  Bakeries  ·  Hotels  ·  Country Clubs', { f: 'b5', size: 7.2, x: 24, y: CH - 28, fill: C.ice });
  s += T('SOUTH FLORIDA', { f: 'b7', size: 7, x: CW - 24, y: CH - 28, anchor: 'end', tr: 140, fill: C.white });
  return s;
}
for (const p of PEOPLE) put(`cards/card-${p.slug}-front.svg`, doc(CW, CH, cardFront(p), guides(B, 252, 144)));
put('cards/card-back-shared.svg', doc(CW, CH, cardBack(), guides(B, 252, 144)));

// ---------- maintenance punch sticker (3 x 4 in, portrait) ----------
{
  const W = 216 + 2 * B, H = 288 + 2 * B, x0 = B + 12, x1 = W - B - 12, iw = x1 - x0;
  let s = `<rect width="${W}" height="${H}" fill="${C.white}"/>`;
  s += `<rect width="${W}" height="${B + 56}" fill="${C.blue}"/>`;
  s += badge(x0 + 16, B + 28, 16, C.white, C.blue);
  s += T('PREVENTIVE', { f: 'c8', size: 19, x: x0 + 40, y: B + 27, fill: C.white });
  s += T('MAINTENANCE RECORD', { f: 'b6', size: 7.4, x: x0 + 40.5, y: B + 39, tr: 120, fill: C.ice });
  // year row
  let y = 80;
  s += T('YEAR', { f: 'b7', size: 6.8, x: x0, y, tr: 140, fill: C.navy });
  const years = [2026, 2027, 2028, 2029, 2030, 2031]; const yw = iw / 6;
  years.forEach((yr, i) => {
    const cx = x0 + yw * i + yw / 2;
    s += `<rect x="${n(cx - yw / 2 + 2)}" y="${y + 4}" width="${n(yw - 4)}" height="18" rx="3" fill="none" stroke="${C.navy}" stroke-width="0.8"/>`;
    s += T(String(yr), { f: 'c7', size: 10, x: cx, y: y + 16.6, anchor: 'middle', fill: C.navy });
  });
  // month grid
  y = 116;
  s += T('MONTH', { f: 'b7', size: 6.8, x: x0, y, tr: 140, fill: C.navy });
  const M = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']; const mw = iw / 6;
  M.forEach((m, i) => {
    const cx = x0 + mw * (i % 6) + mw / 2, cy = y + 15 + Math.floor(i / 6) * 24;
    s += `<circle cx="${n(cx)}" cy="${n(cy)}" r="10" fill="none" stroke="${C.blue}" stroke-width="1"/>`;
    s += T(m, { f: 'c7', size: 7.6, x: cx, y: cy + 2.7, anchor: 'middle', fill: C.blue });
  });
  // checklist
  y = 180;
  s += T('WORK DONE', { f: 'b7', size: 6.8, x: x0, y, tr: 140, fill: C.navy });
  const checks = ['Clean', 'Sanitize', 'Coils', 'Filters', 'Gaskets', 'Drain'];
  checks.forEach((c, i) => {
    const cx = x0 + (i % 3) * (iw / 3), cy = y + 12 + Math.floor(i / 3) * 12;
    s += `<rect x="${n(cx)}" y="${n(cy - 7)}" width="8" height="8" fill="none" stroke="${C.navy}" stroke-width="0.8"/>`;
    s += T(c, { f: 'b5', size: 7.6, x: cx + 12, y: cy, fill: C.navy });
  });
  // write-in lines
  y = 222;
  [['Date', 'Tech'], ['Next due', 'Unit']].forEach((pair, ri) => {
    pair.forEach((lab, ci) => {
      const lx = x0 + ci * (iw / 2 + 4), ly = y + ri * 17, lw = iw / 2 - 4;
      s += T(lab, { f: 'b6', size: 7, x: lx, y: ly, fill: C.navy });
      const tx = lx + width(lab, 'b6', 7) + 4;
      s += `<rect x="${n(tx)}" y="${ly + 1}" width="${n(lw - (tx - lx))}" height="0.6" fill="${C.line}"/>`;
    });
  });
  // footer
  const fy = H - B - 44;
  s += `<rect y="${fy}" width="${W}" height="${B + 44}" fill="${C.navy}"/>`;
  s += T('SERVICE CALL', { f: 'b6', size: 6.6, x: x0, y: fy + 13, tr: 140, fill: C.ice });
  s += T(EMAIL, { f: 'b5', size: 6.4, x: x1, y: fy + 13, anchor: 'end', fill: C.ice });
  s += T(PHONE, { f: 'c8', size: 18, x: x0, y: fy + 32, fill: C.white });
  put('stickers/maintenance-punch-3x4in.svg', doc(W, H, s, cutLayer(B, B, 216, 288, 9)));
}

// ---------- parts & service sticker (3.5 x 2 in, landscape) ----------
{
  const W = 252 + 2 * B, H = 144 + 2 * B;
  let s = `<rect width="${W}" height="${H}" fill="${C.white}"/>`;
  const px = B + 74;
  s += `<rect width="${px}" height="${H}" fill="${C.blue}"/>`;
  s += badge((px + B) / 2 + 2, H / 2 - 10, 28, C.white, C.blue);
  s += T('RESTAURANT', { f: 'c8', size: 11.5, x: (px + B) / 2 + 2, y: H / 2 + 34, anchor: 'middle', fill: C.white });
  s += T('REPAIR USA', { f: 'c8', size: 11.5, x: (px + B) / 2 + 2, y: H / 2 + 46, anchor: 'middle', fill: C.white });
  const x0 = px + 12, x1 = W - B - 12;
  s += T('FOR PARTS & SERVICE', { f: 'c8', size: 16.5, x: x0, y: B + 30, fill: C.navy });
  s += T('CALL', { f: 'b7', size: 7, x: x0, y: B + 46, tr: 140, fill: C.orange });
  s += T(PHONE, { f: 'c8', size: 23, x: x0, y: B + 68, fill: C.blue });
  s += T(EMAIL, { f: 'b6', size: 7.2, x: x0, y: B + 82, fill: C.navy });
  s += T(WEB, { f: 'b5', size: 7.2, x: x0, y: B + 92, fill: C.navy });
  [['Model', B + 112], ['Serial', B + 126]].forEach(([lab, ly]) => {
    s += T(lab, { f: 'b6', size: 6.8, x: x0, y: ly, fill: C.navy });
    s += `<rect x="${x0 + 24}" y="${ly + 1}" width="${n(x1 - x0 - 24)}" height="0.6" fill="${C.line}"/>`;
  });
  put('stickers/parts-and-service-3.5x2in.svg', doc(W, H, s, cutLayer(B, B, 252, 144, 9)));
}

// ---------- write ----------
const out = path.join(root, 'out');
fs.rmSync(out, { recursive: true, force: true });
for (const [rel, s] of Object.entries(files)) {
  const p = path.join(out, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s);
}
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify({ phone: PHONE, email: EMAIL, web: WEB, files: Object.keys(files) }, null, 2));
console.log(`wrote ${Object.keys(files).length} SVGs (phone: ${PHONE})`);
