// Third capture pass: tall viewport so that inner scroll areas are captured whole. Public UI only.
// Usage: node capture_final2.mjs <outDir> [baseUrl]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const OUT = process.argv[2];
const BASE = process.argv[3] || 'http://127.0.0.1:3100/';
fs.mkdirSync(OUT, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new', args: ['--lang=en-US'],
  defaultViewport: { width: 1280, height: 2000, deviceScaleFactor: 2 },
});
const ctx = await browser.createBrowserContext();
const page = await ctx.newPage();
await page.goto(BASE + '#/login', { waitUntil: 'networkidle0' }); await sleep(600);
const clickText = (txt, sel = 'button') => page.evaluate((t, s) => {
  const el = [...document.querySelectorAll(s)].find(x => x.textContent.trim().includes(t));
  if (el) { el.scrollIntoView({ block: 'center' }); el.click(); return true; }
  return false;
}, txt, sel);
const go = async route => { await page.goto(BASE + '#/' + route, { waitUntil: 'networkidle0' }); await sleep(1300); };
const shot = async name => { await page.screenshot({ path: `${OUT}/${name}.png` }); console.log('saved', name); };
const clickLeaf = async re => {
  const box = await page.evaluate(src => {
    const r = new RegExp(src, 'i');
    const el = [...document.querySelectorAll('h2,h3,h4,p,span,div')].find(x => x.children.length === 0 && r.test(x.textContent));
    if (!el) return null;
    el.scrollIntoView({ block: 'center' });
    const b = el.getBoundingClientRect();
    return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
  }, re.source);
  if (box) await page.mouse.click(box.x, box.y);
  return box;
};

await clickText('Rajesh Sharma'); await sleep(300);
await page.evaluate(() => [...document.querySelectorAll('button[type=submit]')].find(x => /log in/i.test(x.textContent))?.click());
await sleep(2200);

await go(''); await page.evaluate(() => window.scrollTo(0, 0)); await shot('g01_home_tall');
await go('compliance'); console.log('mca', await clickText('MCA')); await sleep(900); await page.evaluate(() => window.scrollTo(0, 0)); await shot('g02_compliance_mca');
await go('notices'); console.log('all', await clickText('All 5')); await sleep(800);
console.log('epfo', JSON.stringify(await clickLeaf(/ECR wage difference/))); await sleep(1300); await shot('g03_notice_epfo');
await page.keyboard.press('Escape'); await sleep(400);
await go('documents'); console.log('recon', await clickText('Reconciliation & Cross-Checks')); await sleep(1000);
await page.evaluate(() => window.scrollTo(0, 0)); await shot('g04_reconciliation_tall');
const resolve = await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find(x => /record (a )?decision|resolve|decide/i.test(x.textContent));
  if (b) { b.scrollIntoView({ block: 'center' }); b.click(); return b.textContent.trim(); } return null;
});
console.log('resolve button', resolve); await sleep(1000); await shot('g05_resolve_modal');
await page.keyboard.press('Escape'); await sleep(400);
await go(''); console.log('ask', await clickText('Ask MyCA')); await sleep(800);
const asked = await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find(x => /Why does|why/i.test(x.textContent) && x.textContent.length < 90);
  if (b) { b.click(); return b.textContent.trim(); } return null;
});
console.log('asked', asked); await sleep(2000); await shot('g06_assistant');
await browser.close();
