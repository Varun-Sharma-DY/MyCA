// Rasterises every SVG in diagrams/src to a ~2400 px wide PNG (≈380 dpi at 16 cm) in diagrams/png.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SRC = path.resolve('../diagrams/src');
const OUT = path.resolve('../diagrams/png');
fs.mkdirSync(OUT, { recursive: true });
const only = process.argv[2];

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
});
const page = await browser.newPage();
for (const f of fs.readdirSync(SRC).filter(n => n.endsWith('.svg'))) {
  if (only && !f.includes(only)) continue;
  const svg = fs.readFileSync(path.join(SRC, f), 'utf8');
  const w = Number(/width="(\d+)"/.exec(svg)[1]);
  const h = Number(/height="(\d+)"/.exec(svg)[1]);
  const scale = 2400 / w;
  await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
  await page.goto(pathToFileURL(path.join(SRC, f)).href);
  const out = path.join(OUT, f.replace('.svg', '.png'));
  await page.screenshot({ path: out, omitBackground: false });
  console.log('rendered', f, `${w}x${h} @${scale.toFixed(2)}x`);
}
await browser.close();
