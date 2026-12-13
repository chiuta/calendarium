// CALENDARIUM — chip-ul „Față de azi” din rezultatele convertorului, în mai multe limbi. Rulare: PW_ROOT=<dir cu playwright> node test/ui-relative.e2e.mjs
import {createRequire} from 'node:module'; import path from 'node:path'; import {fileURLToPath, pathToFileURL} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
let pass = 0, fail = 0; const ok = (n, c, x) => { if (c) { pass++; console.log('  ok   ' + n); } else { fail++; console.log('  FAIL ' + n + (x !== undefined ? '  -> ' + JSON.stringify(x) : '')); } };
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined});
for (const [loc, lab, unit] of [['en-US', 'Relative to today', 'days'], ['de-DE', 'Relativ zu heute', 'Tage'], ['ro-RO', 'Față de azi', 'zile']]) {
  const ctx = await browser.newContext({locale: loc, serviceWorkers: 'block'}); await ctx.route(/^https?:/, r => r.abort());
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto(URL_); await page.waitForSelector('#cal-chips li');
  const t = await page.textContent('#cal-chips');
  ok(loc + ': eticheta „' + lab + '”', t.includes(lab), t);
  ok(loc + ': „0 ' + unit + '” pentru ziua de azi (data implicită)', new RegExp('0 ' + unit).test(t), t);
  ok(loc + ': fără erori JS', errs.length === 0, errs);
  await ctx.close();
}
await browser.close(); console.log(`\n${pass} reușite, ${fail} eșuate`); process.exit(fail ? 1 : 0);
