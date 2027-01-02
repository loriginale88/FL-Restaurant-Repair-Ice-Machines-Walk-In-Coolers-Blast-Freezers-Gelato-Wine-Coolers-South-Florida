// Renders the waving-flag logo (out/logo/logo-waving-flag.svg) as transparent PNGs at given widths.
// Usage: node src/web-logo.mjs <outdir> 400 800 ...
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const [dir, ...widths] = process.argv.slice(2);
const svg = fs.readFileSync(path.join(root, 'out/logo/logo-waving-flag.svg'), 'utf8').replace(/^<\?xml[^>]*>\s*/, '');
const b = await chromium.launch(); const p = await b.newPage();
for (const w of widths.map(Number)) {
  const h = Math.round(w * 350 / 1140);
  await p.setViewportSize({ width: w, height: h });
  await p.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${w}px;height:${h}px}</style>${svg}`);
  await p.screenshot({ path: path.join(dir, `logo-${w}.png`), omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
}
await b.close(); console.log('rendered', widths.join(', '));
