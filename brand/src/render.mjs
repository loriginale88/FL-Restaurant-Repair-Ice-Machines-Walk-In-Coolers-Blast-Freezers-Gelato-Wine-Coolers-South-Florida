// Turns out/**/*.svg into vector PDFs (print) and PNG previews.
// Business cards become one 2-page PDF per person: page 1 front, page 2 back.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(root, 'out');
const { files } = JSON.parse(fs.readFileSync(path.join(out, 'manifest.json'), 'utf8'));
const read = rel => fs.readFileSync(path.join(out, rel), 'utf8').replace(/^<\?xml[^>]*>\s*/, '');
const size = svg => { const m = svg.match(/width="([\d.]+)in" height="([\d.]+)in"/); return [+m[1], +m[2]]; };

const browser = await chromium.launch();
const page = await browser.newPage();
async function pdf(svgs, dest) {
  const [w, h] = size(svgs[0]);
  const body = svgs.map((s, i) => `<div class="pg">${s}</div>`).join('');
  await page.setContent(`<!doctype html><style>@page{size:${w}in ${h}in;margin:0}html,body{margin:0}.pg{width:${w}in;height:${h}in;overflow:hidden;break-after:page}.pg:last-child{break-after:auto}svg{display:block;width:${w}in;height:${h}in}</style>${body}`);
  await page.pdf({ path: dest, width: `${w}in`, height: `${h}in`, printBackground: true, preferCSSPageSize: true });
}
async function png(svg, dest, bg = '#fff') {
  const [w, h] = size(svg); const px = 300; // 300 dpi preview
  await page.setViewportSize({ width: Math.round(w * 96), height: Math.round(h * 96) });
  await page.setContent(`<!doctype html><style>html,body{margin:0;background:${bg}}svg{display:block;width:${w * 96}px;height:${h * 96}px}</style>${svg}`);
  await page.screenshot({ path: dest, scale: 'device', clip: { x: 0, y: 0, width: w * 96, height: h * 96 } });
}

let count = 0;
for (const rel of files) {
  const svg = read(rel); const base = path.join(out, rel.replace(/\.svg$/, ''));
  if (rel.startsWith('profile/')) {
    for (const px of [1080, 400]) {
      await page.setViewportSize({ width: px, height: px });
      await page.setContent(`<!doctype html><style>html,body{margin:0}svg{display:block;width:${px}px;height:${px}px}</style>${svg}`);
      await page.screenshot({ path: `${base}-${px}px.png`, clip: { x: 0, y: 0, width: px, height: px } }); count++;
    }
    continue;
  }
  if (rel.startsWith('logo/')) {  // transparent PNG of the logo
    const [w, h] = size(svg);
    await page.setViewportSize({ width: Math.round(w * 96), height: Math.round(h * 96) });
    await page.setContent(`<!doctype html><style>html,body{margin:0;background:transparent}svg{display:block;width:${w * 96}px;height:${h * 96}px}</style>${svg}`);
    await page.screenshot({ path: base + '.png', omitBackground: true, clip: { x: 0, y: 0, width: w * 96, height: h * 96 } }); count++;
    await pdf([svg], base + '.pdf'); count++;
    continue;
  }
  await png(svg, base + '.png', /reverse|white|dark/.test(rel) ? '#0E1B2E' : '#fff'); count++;
  if (!rel.startsWith('cards/')) { await pdf([svg], base + '.pdf'); count++; }
}
const brand = read('cards/card-brand-side.svg');
for (const rel of files.filter(f => /cards\/card-.*-person-side\.svg$/.test(f))) {
  const name = rel.replace(/^cards\/card-/, '').replace(/-person-side\.svg$/, '');
  await pdf([brand, read(rel)], path.join(out, 'cards', `business-card-${name}-print.pdf`)); count++;
}
await browser.close();
console.log(`rendered ${count} files`);
