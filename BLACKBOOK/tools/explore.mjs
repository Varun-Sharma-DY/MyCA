// Exploration helper (not used for final figures): logs in as the demo owner and
// captures each tab so selectors and layout can be inspected before the real capture script is written.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const BASE = process.env.BASE || 'http://127.0.0.1:3100/';
const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
await page.goto(BASE + '#/login', { waitUntil: 'networkidle0' });
// one-click demo account
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find(x => x.textContent.includes('Rajesh Sharma'));
  b && b.click();
});
await new Promise(r => setTimeout(r, 400));
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button[type=submit]')].find(x => /log in/i.test(x.textContent));
  b && b.click();
});
await new Promise(r => setTimeout(r, 2500));
console.log('URL after login:', page.url());
for (const r of ['', 'compliance', 'notices', 'calendar', 'documents', 'integrations', 'business', 'settings', 'more']) {
  await page.goto(BASE + '#/' + r, { waitUntil: 'networkidle0' });
  await new Promise(res => setTimeout(res, 1200));
  const info = await page.evaluate(() => ({
    h: [...document.querySelectorAll('h1,h2')].map(e => e.textContent.trim()).slice(0, 8),
    btn: [...document.querySelectorAll('button')].map(e => e.textContent.trim()).filter(t => t).slice(0, 25),
  }));
  console.log('==', r || 'home', JSON.stringify(info));
  await page.screenshot({ path: `${OUT}/${r || 'home'}.png` });
}
await browser.close();
