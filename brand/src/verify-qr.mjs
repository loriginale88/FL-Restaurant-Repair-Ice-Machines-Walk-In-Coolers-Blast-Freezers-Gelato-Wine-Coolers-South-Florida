// Renders each card front at high resolution and decodes its QR code.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright'); const jsQR = require('jsqr'); const { PNG } = require('pngjs');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const b = await chromium.launch();
for (const scale of [3, 1]) {
  const p = await b.newPage({ viewport: { width: 360, height: 216 }, deviceScaleFactor: scale });
  for (const f of fs.readdirSync(path.join(root, 'out/cards')).filter(f => f.endsWith('-front.svg'))) {
    const svg = fs.readFileSync(path.join(root, 'out/cards', f), 'utf8').replace(/^<\?xml[^>]*>\s*/, '');
    await p.setContent(`<style>body{margin:0}svg{width:360px;height:216px;display:block}</style>${svg}`);
    const png = PNG.sync.read(await p.screenshot());
    const r = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
    console.log(`${f} @${scale}x (${png.width}px):`, r ? r.data : 'NOT DECODED');
  }
}
await b.close();
