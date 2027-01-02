// Alternative flag marks for the space beside "USA" in the logo.
// The original flag is erased from the logo (assets/logo-noflag.png) and each option is drawn
// as vector in the brand colours, in the logo's own pixel coordinates (1140 x 350).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(root, 'out/flag-options');
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'assets', f)).toString('base64');
const LOGO = b64('logo-full.png'), NOFLAG = b64('logo-noflag.png');
const C = { blue: '#003087', navy: '#0B2A6B', red: '#C8102E', white: '#FFFFFF', silver: '#A2AAAD' };
const n = v => +v.toFixed(2);

const starD = (cx, cy, R, r = R * 0.4, rot = 0) => {
  let d = ''; for (let k = 0; k < 10; k++) { const a = (k * 36 - 90 + rot) * Math.PI / 180, rr = k % 2 ? r : R; d += (k ? 'L' : 'M') + n(cx + Math.cos(a) * rr) + ' ' + n(cy + Math.sin(a) * rr); }
  return d + 'Z';
};
const star = (cx, cy, R, fill, extra = '', rot = 0) => `<path d="${starD(cx, cy, R, R * 0.4, rot)}" fill="${fill}"${extra}/>`;

// 1. Waving flag: stripes and canton on a sine wave, tilted with the italic lettering.
function waving() {
  const W = 104, H = 70, x0 = 1016, y0 = 146, A = 5, rows = 7, sh = H / rows;
  const wave = x => A * Math.sin((x / W) * Math.PI * 2 - 0.6);
  const band = (yTop, yBot, xa = 0, xb = W) => {
    let d = ''; const N = 24;
    for (let i = 0; i <= N; i++) { const x = xa + (xb - xa) * i / N; d += (i ? 'L' : 'M') + n(x0 + x) + ' ' + n(y0 + yTop + wave(x)); }
    for (let i = N; i >= 0; i--) { const x = xa + (xb - xa) * i / N; d += 'L' + n(x0 + x) + ' ' + n(y0 + yBot + wave(x)); }
    return d + 'Z';
  };
  let s = `<g transform="rotate(-10 ${x0 + W / 2} ${y0 + H / 2})">`;
  s += `<path d="${band(0, H)}" fill="${C.white}" stroke="${C.navy}" stroke-width="5" stroke-linejoin="round"/>`;
  for (let r = 0; r < rows; r += 2) s += `<path d="${band(r * sh, (r + 1) * sh)}" fill="${C.red}"/>`;
  s += `<path d="${band(0, sh * 4, 0, W * 0.44)}" fill="${C.navy}"/>`;
  const cw = W * 0.44;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
    const x = (c + 0.5) * cw / 3, y = (r + 0.5) * sh * 2;
    s += star(x0 + x, y0 + y + wave(x), 5, C.white);
  }
  return s + '</g>';
}
// 2. Speed stripes: three tapered red stripes driving into a bold navy star.
function speedStar() {
  let s = '';
  [[150, 70], [176, 82], [202, 64]].forEach(([y, len], i) => {
    const xr = 1080, xl = xr - len, h = 13;
    s += `<path d="M${xl} ${y + h * 0.15}L${xr + 6} ${y - h / 2}L${xr - 2} ${y + h / 2}L${xl} ${y + h * 0.45}Z" fill="${C.red}"/>`;
  });
  s += star(1094, 176, 37, C.navy, ` stroke="${C.white}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"`, -8);
  return s;
}
// 2b. Flying star, vertical: the star rises with three tapered speed stripes trailing below it,
// leaning with the italic lettering.
function flyingStarVertical() {
  const cx = 1075, pivotY = 190;
  let s = `<g transform="translate(0 16) translate(${cx} ${pivotY}) scale(1.2) translate(${-cx} ${-pivotY}) rotate(12 ${cx} ${pivotY})">`;
  [[-19, 52], [0, 66], [19, 48]].forEach(([dx, len]) => {
    const x = cx + dx, top = 150, w = 16;
    s += `<path d="M${x - w / 2} ${top}L${x + w / 2} ${top}L${x + 1.8} ${top + len + 20}L${x - 1.8} ${top + len + 20}Z" fill="${C.red}"/>`;
  });
  s += star(cx, 146, 35, C.navy, ` stroke="${C.white}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"`);
  return s + '</g>';
}
// 2c. Curved flying star: three tapered red stripes mirror the left-hand swoosh (which curls up
// under the thermometer, stopwatch and chef hat). They start as fine tips near the right end of the
// red underline, bow out to the lower right and sweep up to vertical into the star, like the
// original flag's tail.
function curvedFlyingStar({ stripe: SC = C.red, top = 'star', ink = C.navy } = {}) {
  const P0 = [1006, 284], P1 = top === 'florida' ? [1118, 282] : [1106, 280], P2 = top === 'florida' ? [1124, 174] : [1104, 176];
  const q = t => [0, 1].map(i => (1 - t) ** 2 * P0[i] + 2 * (1 - t) * t * P1[i] + t * t * P2[i]);
  const dq = t => [0, 1].map(i => 2 * (1 - t) * (P1[i] - P0[i]) + 2 * t * (P2[i] - P1[i]));
  const stripe = (off, t0, wMax) => {
    const N = 40, L = [], R = [];
    for (let i = 0; i <= N; i++) {
      const t = t0 + (1 - t0) * i / N, [x, y] = q(t), [dx, dy] = dq(t), len = Math.hypot(dx, dy);
      const nx = -dy / len, ny = dx / len, hw = 0.4 + (wMax / 2 - 0.4) * ((t - t0) / (1 - t0)) ** 0.8;
      const cx = x + nx * off, cy = y + ny * off;
      L.push(`${n(cx + nx * hw)} ${n(cy + ny * hw)}`); R.push(`${n(cx - nx * hw)} ${n(cy - ny * hw)}`);
    }
    return `<path d="M${L.join('L')}L${R.reverse().join('L')}Z" fill="${SC}"/>`;
  };
  let s = '';
  s += stripe(17, 0.34, 13);   // inner (upper-left) stripe starts later, clear of the registered mark
  s += stripe(0, 0.0, 15);
  s += stripe(-17, 0.18, 13);  // outer (lower-right) stripe
  s += top === 'florida' ? florida(1059, 105, 0.8, ink)
    : star(1105, 150, 36, ink, ` stroke="${C.white}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"`, 8);
  return s;
}
// Simplified Florida silhouette (panhandle, Big Bend, peninsula), drawn in a 100 x 100 box.
function florida(x, y, k, fill) {
  const pts = [[0,0],[47,3],[50,8],[66,8],[68,12],[72,24],[78,38],[85,52],[91,66],[95,80],[94,90],[90,97],[85,98],[80,94],[74,88],[68,80],[62,70],[57,60],[54,50],[52,42],[50,34],[45,28],[38,25],[30,25],[22,22],[14,19],[6,18],[0,18]];
  const d = 'M' + pts.map(([px, py]) => `${n(x + px * k)} ${n(y + py * k)}`).join('L') + 'Z';
  return `<path d="${d}" fill="${fill}" stroke="${C.white}" stroke-width="6" stroke-linejoin="round" paint-order="stroke"/>`;
}
// 3. Star badge: white star on a navy disk inside a red ring, with two speed lines.
function starBadge() {
  const cx = 1086, cy = 182, r = 38;
  let s = '';
  s += `<path d="M1004 166L1046 160L1044 170L1004 174Z" fill="${C.red}"/><path d="M1010 190L1044 186L1043 195L1010 197Z" fill="${C.red}"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="${C.red}"/><circle cx="${cx}" cy="${cy}" r="${r + 1.5}" fill="${C.white}"/><circle cx="${cx}" cy="${cy}" r="${r - 2}" fill="${C.navy}"/>`;
  s += star(cx, cy + 2, 28, C.white);
  return s;
}
// 3b. Speed stripes into a star badge (final mark for the logo profile badge): the three tapered
// stripes of option 2 drive into the round star badge of option 3.
function speedStarBadge() {
  const cx = 1094, cy = 178, r = 34;
  let s = '';
  [[150, 60], [176, 74], [202, 56]].forEach(([y, len]) => {
    const xr = cx - r - 2, xl = xr - len, h = 12;
    s += `<path d="M${xl} ${y + h * 0.15}L${xr + 6} ${y - h / 2}L${xr - 2} ${y + h / 2}L${xl} ${y + h * 0.45}Z" fill="${C.red}"/>`;
  });
  s += `<circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="${C.red}"/><circle cx="${cx}" cy="${cy}" r="${r + 1.5}" fill="${C.white}"/><circle cx="${cx}" cy="${cy}" r="${r - 2}" fill="${C.navy}"/>`;
  s += star(cx, cy + 2, 24, C.white);
  return s;
}
// 4. Shooting-star ribbon: a red-white-red banner sweeping up into a navy star.
function ribbon() {
  const P = 'M1036 278Q1080 256 1098 172';
  let s = '';
  s += `<path d="${P}" fill="none" stroke="${C.navy}" stroke-width="32" stroke-linecap="butt"/>`;
  s += `<path d="${P}" fill="none" stroke="${C.red}" stroke-width="27"/>`;
  s += `<path d="${P}" fill="none" stroke="${C.white}" stroke-width="17"/>`;
  s += `<path d="${P}" fill="none" stroke="${C.red}" stroke-width="7"/>`;
  s += star(1100, 152, 33, C.navy, ` stroke="${C.white}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"`, 10);
  return s;
}
// 5. Minimal star: one navy star with a red outline, leaning with the lettering.
function minimalStar() {
  return star(1074, 184, 50, C.navy, ` stroke="${C.red}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"`, -10)
    + star(1074, 184, 50, 'none', ` stroke="${C.white}" stroke-width="3" stroke-linejoin="round"`, -10);
}
// 6. Shield: navy chief with three stars over red and white stripes.
function shield() {
  const x = 1032, y = 128, w = 84, h = 104;
  const outline = `M${x} ${y}H${x + w}V${y + h * 0.55}Q${x + w} ${y + h * 0.88} ${x + w / 2} ${y + h}Q${x} ${y + h * 0.88} ${x} ${y + h * 0.55}Z`;
  let s = `<g transform="rotate(-8 ${x + w / 2} ${y + h / 2})"><clipPath id="sh"><path d="${outline}"/></clipPath><g clip-path="url(#sh)">`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.white}"/>`;
  for (let i = 0; i < 7; i += 2) s += `<rect x="${x + i * w / 7}" y="${y}" width="${w / 7}" height="${h}" fill="${C.red}"/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h * 0.32}" fill="${C.navy}"/>`;
  [0.22, 0.5, 0.78].forEach(f => { s += star(x + w * f, y + h * 0.16, 9.5, C.white); });
  s += `</g><path d="${outline}" fill="none" stroke="${C.navy}" stroke-width="5" stroke-linejoin="round"/></g>`;
  return s;
}

const OPTIONS = [
  ['0-current', 'Current flag', null],
  ['1-waving-flag', 'Waving flag', waving],
  ['2-speed-star', 'Speed stripes and star', speedStar],
  ['2b-flying-star-vertical', 'Flying star, vertical', flyingStarVertical],
  ['2c-curved-flying-star', 'Curved flying star', curvedFlyingStar],
  ['3-star-badge', 'Star badge', starBadge],
  ['3b-speed-star-badge', 'Speed stripes and star badge', speedStarBadge],
  ['4-shooting-star-ribbon', 'Shooting-star ribbon', ribbon],
  ['5-minimal-star', 'Minimal star', minimalStar],
  ['6-shield', 'Shield', shield],
];
const svgFor = fn => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1140" height="350" viewBox="0 0 1140 350">`
  + (fn ? `<image href="${NOFLAG}" width="1140" height="350"/>${fn()}` : `<image href="${LOGO}" width="1140" height="350"/>`) + '</svg>\n';

fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1140, height: 350 } });
for (const [slug, , fn] of OPTIONS) {
  const svg = svgFor(fn); fs.writeFileSync(path.join(out, `logo-flag-${slug}.svg`), svg);
  await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block}</style>${svg}`);
  await page.screenshot({ path: path.join(out, `logo-flag-${slug}.png`), omitBackground: true });
}
// comparison sheet
const cells = OPTIONS.map(([slug, label]) => `<figure><div class="logo"><img src="logo-flag-${slug}.png"></div><div class="zoom"><img src="logo-flag-${slug}.png"></div><figcaption><b>${label}</b></figcaption></figure>`).join('');
fs.writeFileSync(path.join(out, 'sheet.html'), `<!doctype html><style>body{margin:0;padding:28px;background:#eceff2;font:16px Arial,sans-serif;color:#0b1a33;width:1500px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}figure{margin:0;background:#fff;border-radius:8px;padding:18px;box-shadow:0 1px 4px rgba(0,0,0,.12);display:grid;grid-template-columns:1fr 190px;gap:14px;align-items:center}
.logo img{width:100%;display:block}.zoom{width:190px;height:150px;overflow:hidden;border:1px solid #dde2e7;border-radius:6px;position:relative}
.zoom img{position:absolute;width:1100px;left:-900px;top:-80px}figcaption{grid-column:1/-1;font-size:17px}</style><div class="grid">${cells}</div>`);
await page.setViewportSize({ width: 1556, height: 1000 });
await page.goto('file://' + path.join(out, 'sheet.html')); await page.waitForTimeout(400);
await page.screenshot({ path: path.join(out, 'flag-options-sheet.png'), fullPage: true });
// ---------- colourway mock-ups ----------
const cw = path.join(root, 'out/colorways'); fs.rmSync(cw, { recursive: true, force: true }); fs.mkdirSync(cw, { recursive: true });
const ORANGE = '#F26A1B', BLACK = '#141414';
const WAYS = [
  ['black-orange-star', 'Black and orange', 'logo-noflag-blackorange.png', { stripe: ORANGE, ink: BLACK }],
  ['black-orange-florida', 'Black and orange, Florida', 'logo-noflag-blackorange.png', { stripe: ORANGE, ink: BLACK, top: 'florida' }],
  ['blue-left-red-right-star', 'Blue left curve, red right curve', 'logo-noflag-blueleft.png', { stripe: C.red, ink: C.navy }],
  ['blue-left-red-right-florida', 'Blue left, red right, Florida', 'logo-noflag-blueleft.png', { stripe: C.red, ink: C.navy, top: 'florida' }],
];
for (const [slug, , base, o] of WAYS) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1140" height="350" viewBox="0 0 1140 350"><image href="${b64(base)}" width="1140" height="350"/>${curvedFlyingStar(o)}</svg>\n`;
  fs.writeFileSync(path.join(cw, `logo-${slug}.svg`), svg);
  await page.setViewportSize({ width: 1140, height: 350 });
  await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block}</style>${svg}`);
  await page.screenshot({ path: path.join(cw, `logo-${slug}.png`), omitBackground: true });
}
const wcells = WAYS.map(([slug, label]) => `<figure><img src="logo-${slug}.png"><figcaption>${label}</figcaption></figure>`).join('');
fs.writeFileSync(path.join(cw, 'sheet.html'), `<!doctype html><style>body{margin:0;padding:28px;background:#eceff2;font:600 17px Arial,sans-serif;color:#141414;width:1500px}.g{display:grid;grid-template-columns:1fr 1fr;gap:24px}figure{margin:0;background:#fff;border-radius:8px;padding:20px;box-shadow:0 1px 4px rgba(0,0,0,.12)}img{width:100%;display:block}figcaption{margin-top:10px}</style><div class="g">${wcells}</div>`);
await page.setViewportSize({ width: 1556, height: 800 });
await page.goto('file://' + path.join(cw, 'sheet.html')); await page.waitForTimeout(400);
await page.screenshot({ path: path.join(cw, 'colorways-sheet.png'), fullPage: true });

fs.writeFileSync(path.join(root, 'assets', 'flag-speed-badge.frag.svg'), speedStarBadge() + '\n');  // logo profile badge
// The official flag (curved flying star, original colours), as an SVG fragment in logo pixel coordinates, for build.mjs
fs.writeFileSync(path.join(root, 'assets', 'flag-official.frag.svg'), curvedFlyingStar() + '\n');  // owner's choice, Jan 2027
await browser.close();
console.log('wrote', OPTIONS.length, 'options');
