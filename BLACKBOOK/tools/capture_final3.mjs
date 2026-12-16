// Decision dialog of the reconciliation centre (public UI, demo owner account). Usage: node capture_final3.mjs <outDir>
import puppeteer from 'puppeteer-core';
const OUT = process.argv[2]; const BASE = 'http://127.0.0.1:3100/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--lang=en-US'], defaultViewport: { width: 1280, height: 1600, deviceScaleFactor: 2 } });
const page = await (await browser.createBrowserContext()).newPage();
await page.goto(BASE + '#/login', { waitUntil: 'networkidle0' }); await sleep(600);
const clickText = (t, s = 'button') => page.evaluate((t, s) => { const el = [...document.querySelectorAll(s)].find(x => x.textContent.trim().includes(t)); if (el) { el.scrollIntoView({ block: 'center' }); el.click(); return true; } return false; }, t, s);
await clickText('Rajesh Sharma'); await sleep(300);
await page.evaluate(() => [...document.querySelectorAll('button[type=submit]')].find(x => /log in/i.test(x.textContent))?.click()); await sleep(2200);
await page.goto(BASE + '#/documents', { waitUntil: 'networkidle0' }); await sleep(1300);
await clickText('Reconciliation & Cross-Checks'); await sleep(1000);
console.log('decision', await clickText('Record my decision')); await sleep(1100);
await page.screenshot({ path: `${OUT}/h01_decision_modal.png` });
console.log((await page.evaluate(() => (document.querySelector('[role=dialog]') || document.body).innerText.replace(/\s+/g, ' '))).slice(0, 1200));
await browser.close();
