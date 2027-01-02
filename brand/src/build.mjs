// Print-ready files for Restaurant Repair USA, in the owner's brand kit.
// Text is converted to outlines (no fonts needed). The official logo exists only as a
// 1140 x 350 px PNG, so it is embedded as an image; every use stays at 300 dpi or more.
// Usage: node src/build.mjs   (contact details below come from the confirmed brand facts)
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(import.meta.url);
const opentype = require('opentype.js');

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > -1 ? process.argv[i + 1] : d; };
const PHONE = arg('phone', '(866) 627-7889');
const EMAIL = arg('email', 'Support@RestaurantRepairUSA.com');
const WEB = arg('web', 'www.restaurantrepairusa.com');
const PEOPLE = [
  { slug: 'john-luke', name: 'John Luke', title: 'Operations Manager' },
  { slug: 'jeffery-mathis', name: 'Jeffery Mathis', title: 'Operations Manager' },
];
// Generic equipment names only (owner's rule: no manufacturer names).
const UNITS = ['Ice Machines', 'Walk-In Coolers & Freezers', 'Reach-In Coolers & Freezers', 'Blast Freezers & Chillers',
  'Gelato Machines', 'Wine Coolers', 'Refrigerated Showcases', 'Exhaust Hood Repair'];
const TRUST1 = 'Licensed, Manufacturer Certified & Insured';
const TRUST2 = 'EPA 608 Certified  ·  24/7 Emergency Service';
const AREA = 'Broward  ·  Palm Beach  ·  Martin Counties';

// Brand kit colours (brand/README.md in the Restaurant-Repair-USA repo)
const C = { blue: '#003087', navy: '#00205B', red: '#C8102E', silver: '#A2AAAD', white: '#FFFFFF', line: '#8D969B', steel: '#EEF0F2' };
const CUT = '#EC008C';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const fnt = w => opentype.loadSync(path.join(root, 'node_modules/@fontsource/archivo/files', `archivo-latin-${w}.woff`));
const F = { a5: fnt('500-normal'), a6: fnt('600-normal'), a7: fnt('700-normal'), a8: fnt('800-normal'),
  a7i: fnt('700-italic'), a8i: fnt('800-italic'), a9i: fnt('900-italic') };
const n = v => +v.toFixed(2);

// ---------- official logo (raster) ----------
const LOGO_PX = 1140, LOGO_AR = 1140 / 350;
// Official logo: the owner's original (Jan 2027 decision: keep the original swoosh-and-star flag).
// The flag alternatives explored in flag-options.mjs stay in out/flag-options/ for reference only.
const LOGO = 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'assets/logo-full.png')).toString('base64');
const FLAG = '';
// Logo profile badge only (owner's choice): the original flag swapped for speed stripes into a star badge.
const NOFLAG = 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'assets/logo-noflag.png')).toString('base64');
const SPEED_BADGE = fs.readFileSync(path.join(root, 'assets/flag-speed-badge.frag.svg'), 'utf8').trim();
const dpiLog = {};
const logo = (x, y, w, where) => { dpiLog[where] = Math.round(LOGO_PX / (w / 72));
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${+(w / LOGO_PX).toFixed(5)})"><image href="${LOGO}" width="1140" height="350"/>${FLAG}</g>`; };

// ---------- text to outlines ----------
const o = tr => ({ kerning: true, tracking: tr || 0 });
const width = (s, f, size, tr = 0) => F[f].getAdvanceWidth(s, size, o(tr)) - (s.length ? (tr / 1000) * size : 0);
function T(s, { f = 'a6', size = 10, x = 0, y = 0, anchor = 'start', tr = 0, fill = C.navy, maxW }) {
  if (maxW && width(s, f, size, tr) > maxW) size = size * maxW / width(s, f, size, tr);
  const w = width(s, f, size, tr);
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  return `<path fill="${fill}" d="${F[f].getPath(s, x0, y, size, o(tr)).toPathData(2)}"/>`;
}
function ring(s, { f, size, cx, cy, r, pos = 'top', tr = 0, fill }) {
  const font = F[f]; const gl = [...s]; const sp = tr / 1000 * size;
  const adv = gl.map(g => font.getAdvanceWidth(g, size) + sp); const total = adv.reduce((a, b) => a + b, 0) - sp;
  let at = 0, out = '';
  gl.forEach((g, i) => {
    const mid = at + (adv[i] - sp) / 2; at += adv[i];
    if (g === ' ') return;
    const gw = font.getAdvanceWidth(g, size);
    const deg = n((mid - total / 2) / r * 180 / Math.PI);
    const tf = pos === 'top' ? `translate(${cx} ${cy}) rotate(${deg}) translate(0 ${-r})` : `translate(${cx} ${cy}) rotate(${-deg}) translate(0 ${r})`;
    out += `<path fill="${fill}" transform="${tf}" d="${font.getPath(g, -gw / 2, 0, size).toPathData(2)}"/>`;
  });
  return out;
}
// "SALES • PARTS • SERVICE" with red dots
function sps(x, y, size, fill, anchor = 'start') {
  const words = ['SALES', 'PARTS', 'SERVICE']; const gap = size * 1.5; const tr = 60;
  const total = words.reduce((a, w) => a + width(w, 'a8i', size, tr), 0) + gap * 2;
  let cx = anchor === 'middle' ? x - total / 2 : anchor === 'end' ? x - total : x; let s = '';
  words.forEach((w, i) => {
    s += T(w, { f: 'a8i', size, x: cx, y, tr, fill }); cx += width(w, 'a8i', size, tr);
    if (i < 2) { s += `<circle cx="${n(cx + gap / 2)}" cy="${n(y - size * 0.36)}" r="${n(size * 0.17)}" fill="${C.red}"/>`; cx += gap; }
  });
  return s;
}
const star = (cx, cy, R, r, fill, extra = '') => {
  let d = ''; for (let k = 0; k < 10; k++) { const a = (k * 36 - 90) * Math.PI / 180, rr = k % 2 ? r : R; d += (k ? 'L' : 'M') + n(cx + Math.cos(a) * rr) + ' ' + n(cy + Math.sin(a) * rr); }
  return `<path d="${d}Z" fill="${fill}"${extra}/>`;
};
const para = (x, y, w, h, skew, fill) => `<path d="M${n(x + skew)} ${n(y)}H${n(x + w + skew)}L${n(x + w)} ${n(y + h)}H${n(x)}Z" fill="${fill}"/>`;

// ---------- SVG wrappers ----------
const doc = (wPt, hPt, body, layers = '') => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${n(wPt / 72)}in" height="${n(hPt / 72)}in" viewBox="0 0 ${n(wPt)} ${n(hPt)}">
<g id="Artwork" inkscape:groupmode="layer" inkscape:label="Artwork">${body}</g>${layers}
</svg>
`;
const cutLayer = (x, y, w, h, r) => `
<g id="CutContour" inkscape:groupmode="layer" inkscape:label="CutContour"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="${CUT}" stroke-width="0.5"/></g>`;
const guides = (B, w, h) => `
<g id="Guides" inkscape:groupmode="layer" inkscape:label="Guides (hidden: trim and safe area)" style="display:none"><rect x="${B}" y="${B}" width="${w}" height="${h}" fill="none" stroke="#00AEEF" stroke-width="0.4"/><rect x="${B * 2}" y="${B * 2}" width="${w - 2 * B}" height="${h - 2 * B}" fill="none" stroke="#00AEEF" stroke-width="0.4" stroke-dasharray="2 2"/></g>`;

const B = 9; // 0.125 in bleed
const files = {}; const put = (rel, s) => { files[rel] = s; };

// ---------- business cards ----------
const CW = 252 + 2 * B, CH = 144 + 2 * B;
// QR code (error correction H, so the emblem can cover its centre) as vector modules.
const QRLib = require('qrcode');
const QR_URL = arg('qr', 'https://www.restaurantrepairusa.com/');
const QR_STICKER = arg('qr-sticker', 'https://www.restaurantrepairusa.com/contact/');
const EMBLEM = 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'assets/emblem.png')).toString('base64');
function qr(x, y, size, url = QR_URL) {
  const q = QRLib.create(url, { errorCorrectionLevel: 'H' }); const k = q.modules.size, m = size / k;
  let d = '';
  for (let r = 0; r < k; r++) for (let c = 0; c < k; c++) if (q.modules.get(r, c)) d += `M${n(x + c * m)} ${n(y + r * m)}h${n(m)}v${n(m)}h${n(-m)}z`;
  const pw = size * 0.31, ph = pw, px = x + (size - pw) / 2, py = y + (size - ph) / 2;
  const ew = ph * 0.82 * 306 / 350, eh = ph * 0.82;
  dpiLog['QR emblem'] = Math.round(350 / (eh / 72));
  return `<rect x="${n(x - 4 * m)}" y="${n(y - 4 * m)}" width="${n(size + 8 * m)}" height="${n(size + 8 * m)}" fill="${C.white}"/>`
    + `<path fill="${C.navy}" d="${d}"/>`
    + `<rect x="${n(px)}" y="${n(py)}" width="${n(pw)}" height="${n(ph)}" rx="${n(m * 1.5)}" fill="${C.white}"/>`
    + `<image href="${EMBLEM}" x="${n(px + (pw - ew) / 2)}" y="${n(py + (ph - eh) / 2)}" width="${n(ew)}" height="${n(eh)}"/>`;
}
// ---------- business cards: brand side (shared) + person side ----------
function brandSide() {
  let s = `<rect width="${CW}" height="${CH}" fill="${C.white}"/>`;
  s += logo((CW - 186) / 2, 17, 186, 'card brand side');
  s += T('Keeping Your Kitchen Running.', { f: 'a9i', size: 11, x: CW / 2, y: 89, anchor: 'middle', fill: C.navy });
  s += T(`${AREA}  ·  Se habla español`, { f: 'a6', size: 6.4, x: CW / 2, y: 100.5, anchor: 'middle', fill: C.blue });
  s += `<rect y="107" width="${CW}" height="3" fill="${C.red}"/><rect y="110" width="${CW}" height="${CH - 110}" fill="${C.navy}"/>`;
  s += sps(CW / 2, 123.5, 8.4, C.white, 'middle');
  s += T(TRUST1, { f: 'a7', size: 6.6, x: CW / 2, y: 134, anchor: 'middle', fill: C.white });
  s += T(TRUST2, { f: 'a7', size: 6.6, x: CW / 2, y: 143.5, anchor: 'middle', fill: C.white });
  return s;
}
function personSide(p) {
  let s = `<rect width="${CW}" height="${CH}" fill="${C.white}"/>`;
  s += T(p.name.toUpperCase(), { f: 'a9i', size: 18, x: 22, y: 39, fill: C.blue, maxW: 158 });
  s += T(p.title.toUpperCase(), { f: 'a7i', size: 7.6, x: 22.5, y: 51, tr: 110, fill: C.red });
  [[PHONE, 'a8', 11.5], [EMAIL, 'a6', 8.2], [WEB, 'a6', 8.2]].forEach(([v, f, size], i) => {
    const y = 72 + i * 12.5;
    s += para(22, y - 6.4, 3.8, 6.4, 1.6, i ? C.blue : C.red);
    s += T(v, { f, size, x: 31.5, y, fill: C.navy, maxW: 152 });
    if (i === 0) { const tx = 31.5 + width(v, f, size) + 6;
      s += para(tx, y - 8.4, 24, 10.4, 2.4, C.red) + T('24/7', { f: 'a9i', size: 7.4, x: tx + 13.2, y: y - 0.6, anchor: 'middle', fill: C.white }); }
  });
  const Q = 62, qx = 252 - Q, qy = 20;
  s += qr(qx, qy, Q);
  s += T('SCAN TO VISIT', { f: 'a8i', size: 5.8, x: qx + Q / 2, y: qy + Q + 9.5, anchor: 'middle', tr: 100, fill: C.red });
  s += `<rect y="107" width="${CW}" height="2.5" fill="${C.red}"/><rect y="109.5" width="${CW}" height="${CH - 109.5}" fill="${C.navy}"/>`;
  s += T('EQUIPMENT WE SELL, SERVICE & REPAIR', { f: 'a7', size: 5.6, x: CW / 2, y: 119.5, anchor: 'middle', tr: 130, fill: C.silver });
  const rows = [['Ice Machines', 'Walk-Ins', 'Reach-Ins', 'Blast Freezers'], ['Gelato Machines', 'Wine Coolers', 'Showcases', 'Exhaust Hoods']];
  // Equipment list: bold, as large as fits the safe area (max 8.2 pt)
  const gap = 9, maxW = 252 - 2 * B - 4;
  const rowW = (items, size) => items.reduce((a, t) => a + width(t, 'a7', size), 0) + gap * (items.length - 1);
  const size = Math.min(8.2, ...rows.map(r => 8.2 * maxW / rowW(r, 8.2)));
  rows.forEach((items, ri) => {
    const y = 131.5 + ri * 11;
    let x = CW / 2 - rowW(items, size) / 2;
    items.forEach((t, i) => {
      s += T(t, { f: 'a7', size, x, y, fill: C.white }); x += width(t, 'a7', size);
      if (i < items.length - 1) { s += `<circle cx="${n(x + gap / 2)}" cy="${n(y - size * 0.36)}" r="1.35" fill="${C.red}"/>`; x += gap; }
    });
  });
  dpiLog['equipment list size (pt)'] = +size.toFixed(2);
  return s;
}
put('cards/card-brand-side.svg', doc(CW, CH, brandSide(), guides(B, 252, 144)));
for (const p of PEOPLE) put(`cards/card-${p.slug}-person-side.svg`, doc(CW, CH, personSide(p), guides(B, 252, 144)));


// ---------- maintenance punch sticker, 3 x 4 in ----------
{
  const W = 216 + 2 * B, H = 288 + 2 * B, x0 = B + 12, x1 = W - B - 12, iw = x1 - x0;
  let s = `<rect width="${W}" height="${H}" fill="${C.white}"/>`;
  s += logo((W - 150) / 2, 16, 150, 'maintenance sticker');
  s += `<rect y="66" width="${W}" height="27" fill="${C.navy}"/>`;
  s += T('PREVENTIVE MAINTENANCE', { f: 'a9i', size: 13.5, x: W / 2, y: 84.5, anchor: 'middle', fill: C.white, maxW: iw });
  s += para(x0 + 20, 93, iw - 40, 11, 3, C.red);
  s += T('PUNCH RECORD  ·  KEEP ON UNIT', { f: 'a8i', size: 6.4, x: W / 2 + 1.5, y: 100.8, anchor: 'middle', tr: 100, fill: C.white });
  const label = (t, y) => T(t, { f: 'a8i', size: 6.6, x: x0, y, tr: 100, fill: C.blue });
  let y = 116; s += label('YEAR', y);
  const yw = iw / 6;
  [2026, 2027, 2028, 2029, 2030, 2031].forEach((yr, i) => {
    const cx = x0 + yw * i + yw / 2;
    s += `<rect x="${n(cx - yw / 2 + 2)}" y="${y + 4}" width="${n(yw - 4)}" height="16" rx="2.5" fill="none" stroke="${C.navy}" stroke-width="0.8"/>`;
    s += T(String(yr), { f: 'a8', size: 8.6, x: cx, y: y + 15.2, anchor: 'middle', fill: C.navy });
  });
  y = 148; s += label('MONTH', y);
  ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'].forEach((m, i) => {
    const cx = x0 + yw * (i % 6) + yw / 2, cy = y + 13 + Math.floor(i / 6) * 21;
    s += `<circle cx="${n(cx)}" cy="${n(cy)}" r="9" fill="none" stroke="${C.blue}" stroke-width="1"/>`;
    s += T(m, { f: 'a8', size: 6.4, x: cx, y: cy + 2.3, anchor: 'middle', fill: C.blue });
  });
  y = 202; s += label('WORK DONE', y);
  ['Clean', 'Sanitize', 'Coils', 'Filters', 'Gaskets', 'Drain'].forEach((c, i) => {
    const cx = x0 + (i % 3) * (iw / 3), cy = y + 11.5 + Math.floor(i / 3) * 11;
    s += `<rect x="${n(cx)}" y="${n(cy - 6.6)}" width="7.5" height="7.5" fill="none" stroke="${C.navy}" stroke-width="0.8"/>`;
    s += T(c, { f: 'a5', size: 7.2, x: cx + 11, y: cy, fill: C.navy });
  });
  y = 240;
  [['Date', 'Tech'], ['Next due', 'Unit']].forEach((pair, ri) => pair.forEach((lab, ci) => {
    const lx = x0 + ci * (iw / 2 + 4), ly = y + ri * 14, lw = iw / 2 - 4;
    s += T(lab, { f: 'a6', size: 6.8, x: lx, y: ly, fill: C.navy });
    const tx = lx + width(lab, 'a6', 6.8) + 4;
    s += `<rect x="${n(tx)}" y="${ly + 1}" width="${n(lw - (tx - lx))}" height="0.6" fill="${C.line}"/>`;
  }));
  const fy = 263;
  s += `<rect y="${fy}" width="${W}" height="${H - fy}" fill="${C.red}"/>`;
  s += T('24/7 SERVICE CALL', { f: 'a8i', size: 6, x: x0, y: fy + 11, tr: 100, fill: C.white });
  s += T(EMAIL, { f: 'a6', size: 6, x: x1, y: fy + 11, anchor: 'end', fill: C.white });
  s += T(PHONE, { f: 'a9i', size: 17, x: W / 2, y: fy + 26, anchor: 'middle', fill: C.white });
  put('stickers/maintenance-punch-3x4in.svg', doc(W, H, s, cutLayer(B, B, 216, 288, 9)));
}

// ---------- parts & service sticker, 3.5 x 2 in ----------
{
  const W = 252 + 2 * B, H = 144 + 2 * B, x0 = B + 10, x1 = W - B - 10;
  let s = `<rect width="${W}" height="${H}" fill="${C.white}"/>`;
  s += logo(16, 16, 118, 'parts & service sticker');
  const Q = 52, qx = x1 - Q + 2, qy = 16;
  s += qr(qx, qy, Q, QR_STICKER);
  s += T('SCAN FOR SERVICE', { f: 'a8i', size: 5.2, x: qx + Q / 2, y: qy + Q + 8, anchor: 'middle', tr: 80, fill: C.red });
  const fp = 'FOR PARTS '; const ts = 12.5;
  s += T(fp, { f: 'a9i', size: ts, x: x0, y: 67, fill: C.blue });
  s += T('& SERVICE', { f: 'a9i', size: ts, x: x0 + width(fp, 'a9i', ts), y: 67, fill: C.red });
  s += T(`${TRUST1}  ·  EPA 608 Certified`, { f: 'a6', size: 5.6, x: x0, y: 76.5, fill: C.blue, maxW: qx - x0 - 8 });
  s += `<rect y="80" width="${W}" height="30" fill="${C.navy}"/>`;
  s += para(0, 80, 60, 30, 8, C.red);
  s += T('CALL', { f: 'a9i', size: 9.5, x: x0 + 2, y: 93, fill: C.white });
  s += T('24/7', { f: 'a9i', size: 9.5, x: x0 + 2, y: 104, fill: C.white });
  s += T(PHONE, { f: 'a9i', size: 21, x: x1, y: 102.5, anchor: 'end', fill: C.white, maxW: x1 - x0 - 60 });
  s += T(`${EMAIL}   ·   ${WEB}`, { f: 'a6', size: 6.9, x: W / 2, y: 122, anchor: 'middle', fill: C.navy, maxW: x1 - x0 });
  const mid = W / 2;
  [['Model', x0, mid - 4], ['Serial', mid + 4, x1]].forEach(([lab, a, b]) => {
    s += T(lab, { f: 'a6', size: 6.8, x: a, y: 139, fill: C.navy });
    const tx = a + width(lab, 'a6', 6.8) + 4;
    s += `<rect x="${n(tx)}" y="140" width="${n(b - tx)}" height="0.6" fill="${C.line}"/>`;
  });
  put('stickers/parts-and-service-3.5x2in.svg', doc(W, H, s, cutLayer(B, B, 252, 144, 9)));
}

// ---------- shirts ----------
put('shirts/front-left-chest-3.75in-light-shirts.svg', doc(270, 270 / LOGO_AR, logo(0, 0, 270, 'chest logo, light shirts')));
{
  const pad = 9, w = 270 - 2 * pad, h = w / LOGO_AR + 2 * pad;
  put('shirts/front-left-chest-3.75in-dark-shirts-white-plate.svg',
    doc(270, h, `<rect width="270" height="${n(h)}" rx="10" fill="${C.white}"/>` + logo(pad, pad, w, 'chest logo, dark shirts (white plate)')));
}
// Sleeve emblem: vector, built from the logo's own star-and-swoosh motif.
function sleeve(D, mode) {
  const r = D / 2, c = r, one = mode === 'navy';
  const ink = one ? C.navy : C.white;
  let s = '';
  s += one ? `<circle cx="${c}" cy="${c}" r="${n(r - D * 0.018)}" fill="none" stroke="${C.navy}" stroke-width="${n(D * 0.036)}"/>`
    : `<circle cx="${c}" cy="${c}" r="${r}" fill="${C.navy}"/><circle cx="${c}" cy="${c}" r="${n(r * 0.93)}" fill="none" stroke="${C.silver}" stroke-width="${n(D * 0.012)}"/>`;
  s += ring('RESTAURANT REPAIR USA', { f: 'a8', size: D * 0.07, cx: c, cy: c, r: r * 0.71, pos: 'top', tr: 10, fill: ink });
  s += ring('SALES • PARTS • SERVICE', { f: 'a8', size: D * 0.06, cx: c, cy: c, r: r * 0.71 + D * 0.06 * 0.72, pos: 'bottom', tr: 30, fill: ink });
  for (const sx of [-1, 1]) s += star(c + sx * r * 0.78, c, D * 0.032, D * 0.013, one ? C.navy : C.red);
  const ir = r * 0.54;
  s += `<clipPath id="inner${mode}"><circle cx="${c}" cy="${c}" r="${n(ir)}"/></clipPath>`;
  s += one ? `<circle cx="${c}" cy="${c}" r="${n(ir)}" fill="none" stroke="${C.navy}" stroke-width="${n(D * 0.012)}"/>`
    : `<circle cx="${c}" cy="${c}" r="${n(ir)}" fill="${C.blue}"/>`;
  const sw = (dy, col, w) => `<path d="M${n(c - ir * 1.1)} ${n(c + ir * 0.55 + dy)}Q${n(c)} ${n(c + ir * 0.05 + dy)} ${n(c + ir * 1.1)} ${n(c - ir * 0.05 + dy)}" fill="none" stroke="${col}" stroke-width="${n(w)}" stroke-linecap="round"/>`;
  s += `<g clip-path="url(#inner${mode})">` + (one
    ? sw(0, C.navy, D * 0.03) + sw(D * 0.06, C.navy, D * 0.03)
    : sw(0, C.red, D * 0.034) + sw(D * 0.045, C.white, D * 0.018) + sw(D * 0.085, C.red, D * 0.034)) + '</g>';
  s += star(c + ir * 0.1, c - ir * 0.22, ir * 0.55, ir * 0.22, one ? C.navy : C.white);
  return s;
}
put('shirts/sleeve-emblem-3in-full-color.svg', doc(216, 216, sleeve(216, 'color')));
put('shirts/sleeve-emblem-3in-1color-navy.svg', doc(216, 216, sleeve(216, 'navy')));

// ---------- round profile pictures (square files, circle-safe) ----------
// 810 pt = 11.25 in = 1080 px at 96 px/in. Platforms crop to the inscribed circle,
// so everything that matters stays inside 85% of the radius.
const EMBLEM2 = 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'assets/emblem@2x.png')).toString('base64');
function profileLogo(S) {
  const c = S / 2; let s = '';
  s += `<defs><radialGradient id="steel" cx="50%" cy="38%" r="60%"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.75" stop-color="#EEF1F3"/><stop offset="1" stop-color="#DCE1E5"/></radialGradient></defs>`;
  s += `<rect width="${S}" height="${S}" fill="${C.navy}"/>`;
  s += `<circle cx="${c}" cy="${c}" r="${n(S * 0.452)}" fill="${C.red}"/><circle cx="${c}" cy="${c}" r="${n(S * 0.443)}" fill="url(#steel)"/>`;
  const w = S * 0.835, lx = c - w / 2, ly = c - w / LOGO_AR / 2;
  dpiLog['profile picture, logo badge'] = Math.round(LOGO_PX / (w / 72));
  s += `<g transform="translate(${n(lx)} ${n(ly)}) scale(${+(w / LOGO_PX).toFixed(5)})"><image href="${NOFLAG}" width="1140" height="350"/>${SPEED_BADGE}</g>`;
  return s;
}
function profileEmblem(S) {
  const c = S / 2; let s = `<rect width="${S}" height="${S}" fill="${C.navy}"/>`;
  s += `<circle cx="${c}" cy="${c}" r="${n(S * 0.455)}" fill="none" stroke="${C.silver}" stroke-width="${n(S * 0.01)}"/>`;
  const ts = S * 0.066, rt = S * 0.345;
  s += ring('RESTAURANT REPAIR USA', { f: 'a9i', size: ts, cx: c, cy: c, r: rt, pos: 'top', tr: 20, fill: C.white });
  s += ring('SALES • PARTS • SERVICE', { f: 'a8i', size: ts * 0.8, cx: c, cy: c, r: rt + ts * 0.8 * 0.72, pos: 'bottom', tr: 50, fill: C.white });
  for (const sx of [-1, 1]) s += star(c + sx * S * 0.372, c, S * 0.026, S * 0.0105, C.red);
  // White disk; the source emblem's damaged lower-right corner is hidden: the swoosh tip is
  // placed on the disk edge so it runs into the red ring, and a navy band covers the bottom.
  const ir = S * 0.29;
  s += `<circle cx="${c}" cy="${c}" r="${n(ir + S * 0.012)}" fill="${C.red}"/><circle cx="${c}" cy="${c}" r="${n(ir)}" fill="${C.white}"/>`;
  s += `<clipPath id="disk"><circle cx="${c}" cy="${c}" r="${n(ir)}"/></clipPath>`;
  const k = S * 0.5617 / 350, ew = 306 * k, eh = 350 * k;      // emblem units -> pt
  const ex = c - 150 * k, tipX = ex + 306 * k, dy = Math.sqrt(ir * ir - (tipX - c) ** 2);
  const ey = c + dy - 250 * k;                                  // swoosh tip (306, 250) on the circle
  const bandY = ey + 275 * k;                                   // covers the cut corner (y > 280)
  dpiLog['profile emblem (px tall at 1080)'] = Math.round(eh / S * 1080) + ' from 700 px source';
  s += `<g clip-path="url(#disk)"><image href="${EMBLEM2}" x="${n(ex)}" y="${n(ey)}" width="${n(ew)}" height="${n(eh)}"/>`;
  // Curved blue cradle: edges rise so the cut corner (right side) stays covered, centre dips under the bulb.
  const dip = S * 0.018, rise = S * 0.02, L = c - ir, R = c + ir;
  const top = `M${n(L)} ${n(bandY - rise)}Q${c} ${n(bandY + dip * 2)} ${n(R)} ${n(bandY - rise)}`;
  s += `<path d="${top}L${n(R)} ${S}L${n(L)} ${S}Z" fill="${C.blue}"/>`;
  s += `<path d="${top}" fill="none" stroke="${C.red}" stroke-width="${n(S * 0.009)}"/>`;
  const sy = bandY + S * 0.068;
  [-1, 0, 1].forEach(i => { s += star(c + i * S * 0.07, sy + Math.abs(i) * -S * 0.006, S * 0.022, S * 0.009, C.white); });
  s += '</g>';
  return s;
}
put('profile/profile-logo-badge.svg', doc(810, 810, profileLogo(810)));
put('profile/profile-emblem-badge.svg', doc(810, 810, profileEmblem(810)));

// ---------- logo files with the waving flag ----------
put('logo/logo-official.svg', doc(1140 * 0.75, 350 * 0.75, logo(0, 0, 1140 * 0.75, 'logo file')));

// ---------- write ----------
const out = path.join(root, 'out');
fs.rmSync(out, { recursive: true, force: true });
for (const [rel, s] of Object.entries(files)) { const p = path.join(out, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); }
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify({ phone: PHONE, email: EMAIL, web: WEB, logoDpi: dpiLog, files: Object.keys(files) }, null, 2));
console.log(`wrote ${Object.keys(files).length} SVGs`); console.log('logo dpi by use:', dpiLog);
