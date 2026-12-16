// Second capture pass for the final content draft. Drives the public UI of the running application
// (demo accounts only) and saves full-page screenshots; nothing in the application is modified.
// Usage: node capture_final.mjs <outDir> [baseUrl]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const OUT = process.argv[2];
const BASE = process.argv[3] || 'http://127.0.0.1:3100/';
fs.mkdirSync(OUT, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--lang=en-US'],
  defaultViewport: { width: 1280, height: 800, deviceScaleFactor: 2 },
});

async function newSession(viewport) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  if (viewport) await page.setViewport(viewport);
  await page.goto(BASE + '#/login', { waitUntil: 'networkidle0' });
  await sleep(600);
  return { ctx, page };
}
const clickText = (page, txt, sel = 'button') => page.evaluate((t, s) => {
  const el = [...document.querySelectorAll(s)].find(x => x.textContent.trim().includes(t));
  if (el) { el.scrollIntoView({ block: 'center' }); el.click(); return true; }
  return false;
}, txt, sel);
async function loginDemo(page, name) {
  await clickText(page, name);
  await sleep(300);
  await page.evaluate(() => [...document.querySelectorAll('button[type=submit]')].find(x => /log in/i.test(x.textContent))?.click());
  await sleep(2200);
}
async function loginEmail(page, email, password) {
  await page.click('input[type=email]', { clickCount: 3 });
  await page.type('input[type=email]', email);
  await page.type('input[type=password]', password);
  await page.evaluate(() => [...document.querySelectorAll('button[type=submit]')].find(x => /log in/i.test(x.textContent))?.click());
  await sleep(2200);
}
const go = async (page, route) => { await page.goto(BASE + '#/' + route, { waitUntil: 'networkidle0' }); await sleep(1300); };
const shot = async (page, name, full = false) => {
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: full });
  console.log('saved', name);
};
const text = page => page.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
const clickCardTitle = async (page, re) => {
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

// 1. Validation: invalid e-mail and empty password on the sign-in form
{
  const { ctx, page } = await newSession();
  await page.type('input[type=email]', 'rajesh.sharma');
  await page.evaluate(() => [...document.querySelectorAll('button[type=submit]')].find(x => /log in/i.test(x.textContent))?.click());
  await sleep(900);
  await shot(page, 'f01_login_validation');
  console.log('validation text:', (await text(page)).slice(0, 600));
  await ctx.close();
}

// 2. Owner session
{
  const { ctx, page } = await newSession();
  await loginDemo(page, 'Rajesh Sharma');
  await go(page, '');
  await shot(page, 'f02_home_full', true);
  await go(page, 'calendar');
  await shot(page, 'f03_calendar_full', true);
  await go(page, 'compliance');
  console.log('payroll filter', await clickText(page, 'Payroll'));
  await sleep(900);
  await shot(page, 'f04_compliance_payroll_full', true);
  await go(page, 'notices');
  await shot(page, 'f05_notices_full', true);
  console.log('epfo notice', JSON.stringify(await clickCardTitle(page, /ECR wage difference/)));
  await sleep(1200);
  await shot(page, 'f06_notice_epfo');
  await page.keyboard.press('Escape'); await sleep(400);
  await go(page, 'documents');
  console.log('recon tab', await clickText(page, 'Reconciliation & Cross-Checks'));
  await sleep(1000);
  await shot(page, 'f07_reconciliation_full', true);
  console.log('ledger tab', await clickText(page, 'Transaction Ledger'));
  await sleep(900);
  await shot(page, 'f08_ledger_full', true);
  console.log('schedule tab', await clickText(page, 'Collection Schedule'));
  await sleep(900);
  await shot(page, 'f09_schedule_full', true);
  await go(page, '');
  const bell = await page.$('button[aria-label=Notifications]');
  if (bell) { await bell.click(); await sleep(700); }
  await shot(page, 'f10_notifications');
  await page.keyboard.press('Escape'); await sleep(300);
  await go(page, '');
  console.log('quick action', await clickText(page, 'Quick Action'));
  await sleep(800);
  await shot(page, 'f11_quick_action');
  await page.keyboard.press('Escape'); await sleep(300);
  await go(page, 'integrations');
  await shot(page, 'f12_integrations_full', true);
  await go(page, 'business');
  await shot(page, 'f13_profile_full', true);
  await go(page, 'settings');
  console.log('export', await clickText(page, 'Data Export'));
  await sleep(900);
  await shot(page, 'f14_export');
  await ctx.close();
}

// 3. Employee session: the same business seen through a restricted role
{
  const { ctx, page } = await newSession();
  await loginEmail(page, 'rohan.verma@sharmaeng.in', 'demo-password');
  await go(page, '');
  await shot(page, 'f15_employee_home');
  console.log('employee text:', (await text(page)).slice(0, 500));
  await go(page, 'integrations');
  await shot(page, 'f16_employee_integrations');
  console.log('employee integrations:', (await text(page)).slice(0, 500));
  await ctx.close();
}

// 4. Mobile viewport (responsive layout)
{
  const { ctx, page } = await newSession({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await loginDemo(page, 'Rajesh Sharma');
  await go(page, 'compliance');
  await shot(page, 'f17_mobile_compliance');
  await go(page, 'calendar');
  await shot(page, 'f18_mobile_calendar');
  await ctx.close();
}
await browser.close();
