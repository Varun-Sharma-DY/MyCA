// Captures genuine screenshots of the running MyCA application for the blackbook.
// Usage: node capture_screenshots.mjs <outDir> [baseUrl]
// The dev server must already be running (e.g. `npx vite --port=3100`). Nothing in the app is modified;
// the script only drives the public UI (demo accounts) exactly as a user would.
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

async function newSession() {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.goto(BASE + '#/login', { waitUntil: 'networkidle0' });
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
const topOfModal = page => page.evaluate(() => { document.querySelectorAll('[role=dialog] *').forEach(e => { if (e.scrollHeight > e.clientHeight + 4) e.scrollTop = 0; }); });
const go = async (page, route) => { await page.goto(BASE + '#/' + route, { waitUntil: 'networkidle0' }); await sleep(1300); };
const shot = async (page, name, clip) => {
  const opts = { path: `${OUT}/${name}.png` };
  if (clip) opts.clip = clip;
  await page.screenshot(opts);
  console.log('saved', name);
};

// ---- Fig: login (unauthenticated) ----
{
  const { ctx, page } = await newSession();
  await sleep(800);
  await shot(page, 's01_login', { x: 280, y: 60, width: 720, height: 720 });
  await ctx.close();
}

// ---- Fig: onboarding (incomplete demo account resumes the wizard) ----
{
  const { ctx, page } = await newSession();
  await loginDemo(page, 'Amit Patel');
  await sleep(800);
  console.log('onboarding url', page.url());
  console.log((await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 500))));
  await shot(page, 's02_onboarding');
  await ctx.close();
}

// ---- Owner session: main application screens ----
{
  const { ctx, page } = await newSession();
  await loginDemo(page, 'Rajesh Sharma');

  await go(page, '');
  await shot(page, 's03_home');

  await go(page, 'compliance');
  await shot(page, 's04_compliance');

  // 10-stage workflow: open GSTR-1 and advance to stage 6 (gaps & conflicts)
  await clickText(page, 'View Procedure');
  await sleep(1000);
  await shot(page, 's05a_workflow_stage1');
  for (let i = 0; i < 4; i++) { await clickText(page, 'Continue'); await sleep(700); }
  await topOfModal(page); await sleep(300);
  await shot(page, 's05b_workflow_stage5');
  await clickText(page, 'Continue'); await sleep(700);
  console.log('workflow text:', (await page.evaluate(() => (document.querySelector('[role=dialog]') || document.body).innerText.replace(/\s+/g, ' ').slice(0, 300))));
  await topOfModal(page); await sleep(300);
  await shot(page, 's05_workflow_stage6');
  await page.keyboard.press('Escape'); await sleep(400);

  await go(page, 'documents');
  await shot(page, 's06_records_repository');
  console.log('recon tab', await clickText(page, 'Reconciliation & Cross-Checks'));
  await sleep(900);
  await shot(page, 's07_reconciliation');
  console.log('audit tab', await clickText(page, 'Statutory Audit Trail'));
  await sleep(900);
  await shot(page, 's07b_record_audit_trail');

  await go(page, 'notices');
  await shot(page, 's08a_notices');
  // open the GST scrutiny notice (click the card's title text by its on-screen position)
  const box = await page.evaluate(() => {
    const el = [...document.querySelectorAll('h2,h3,h4,p,span,div')].find(x => x.children.length === 0 && /ITC difference for March 2025/i.test(x.textContent));
    if (!el) return null;
    el.scrollIntoView({ block: 'center' });
    const r = el.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  });
  console.log('notice card at', JSON.stringify(box));
  if (box) await page.mouse.click(box.x, box.y);
  await sleep(1200);
  await shot(page, 's08_notice_detail');
  await page.keyboard.press('Escape'); await sleep(300);

  await go(page, 'integrations');
  await shot(page, 's09_integrations');

  await go(page, 'settings');
  console.log('users', await clickText(page, 'Users & Access'));
  await sleep(900);
  await shot(page, 's10_users_access');
  console.log('activity', await clickText(page, 'Activity History'));
  await sleep(1200);
  console.log('verify', await clickText(page, 'Verify integrity'));
  await sleep(1500);
  await shot(page, 's11_activity_history');
  console.log((await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(-700))));

  await go(page, '');
  await clickText(page, 'Ask MyCA');
  await sleep(700);
  // ask a preset question so the answer shows citations
  const asked = await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find(x => /GSTR-1 this month|Do I need to file GSTR-1/i.test(x.textContent));
    if (b) { b.click(); return true; } return false;
  });
  console.log('asked', asked);
  await sleep(1800);
  await shot(page, 's12_assistant');
  await ctx.close();
}
await browser.close();
