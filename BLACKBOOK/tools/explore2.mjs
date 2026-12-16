import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const BASE = 'http://127.0.0.1:3100/';
const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
await page.goto(BASE + '#/login', { waitUntil: 'networkidle0' });
await page.evaluate(() => [...document.querySelectorAll('button')].find(x => x.textContent.includes('Rajesh Sharma'))?.click());
await sleep(300);
await page.evaluate(() => [...document.querySelectorAll('button[type=submit]')].find(x => /log in/i.test(x.textContent))?.click());
await sleep(2000);

const clickText = async (txt, sel = 'button') => page.evaluate((t, s) => {
  const el = [...document.querySelectorAll(s)].find(x => x.textContent.trim().includes(t));
  if (el) { el.click(); return true; } return false;
}, txt, sel);
const dump = async label => {
  const t = await page.evaluate(() => {
    const m = document.querySelector('[role=dialog]') || document.body;
    return m.innerText.replace(/\s+/g, ' ').slice(0, 1200);
  });
  console.log('##', label, '::', t);
};

// 1. workflow modal
await page.goto(BASE + '#/compliance', { waitUntil: 'networkidle0' }); await sleep(800);
console.log('click View Procedure:', await clickText('View Procedure'));
await sleep(1000);
await dump('workflow-open');
await page.screenshot({ path: `${OUT}/wf0.png` });
for (let i = 1; i <= 3; i++) {
  const ok = await clickText('Next');
  console.log('next', i, ok); await sleep(600);
}
await dump('workflow-step4');
await page.screenshot({ path: `${OUT}/wf3.png` });

// 2. assistant
await page.goto(BASE + '#/', { waitUntil: 'networkidle0' }); await sleep(600);
console.log('assistant:', await clickText('Ask MyCA'));
await sleep(800); await dump('assistant');
await page.screenshot({ path: `${OUT}/assistant.png` });
await browser.close();
