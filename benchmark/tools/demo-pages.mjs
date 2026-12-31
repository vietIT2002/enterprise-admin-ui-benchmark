#!/usr/bin/env node
/**
 * Makes the pages that visitors can use on the home page (try/*.html) out of pages of the blind v0.7.0 run.
 *
 * Two things change, and nothing else:
 *   1. The clock starts at Tuesday 15 December 2026, 10:12, because some pages build their data around today.
 *   2. The Tailwind script from the CDN becomes the styles that this script makes for the page, saved as a file and
 *      linked at the end of the head, which is where the script puts them. The order of the rules matters: a page may
 *      carry two border colours on one button, and the later rule wins. So the styles are taken from the script itself.
 *
 *   node benchmark/tools/demo-pages.mjs           write try/ and compare every copy with its original, as pictures
 *   node benchmark/tools/demo-pages.mjs --check   write nothing; fail when a file is out of date or a picture differs
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const SIDES = { without: '2026-12-10-v070-claude-red', with: '2026-12-10-v070-claude-green' };
const BRIEFS = ['22-room-booking-calendar', '28-shift-roster', '30-product-category-tree', '31-user-access-admin'];
const PAGES = BRIEFS.flatMap((brief) => Object.entries(SIDES).map(([side, run]) => ({ name: `${brief.slice(0, 2)}-${side}`, source: `benchmark/runs/${run}/${brief}/run-1.html` })));
const CDN = '<script src="https://cdn.tailwindcss.com"></script>';
const CLOCK = '<script data-demo="clock">{const R=Date,o=new R(2026,11,15,10,12)-R.now(),now=()=>R.now()+o;Date=new Proxy(R,{construct:(t,a,n)=>Reflect.construct(t,a.length?a:[now()],n),apply:()=>new R(now()).toString(),get:(t,k)=>k==="now"?now:Reflect.get(t,k)})}</script>';
const START = new Date(2026, 11, 15, 10, 12);

const check = process.argv.includes('--check');
const same = (a, b) => a.replace(/\r\n/g, '\n') === b.replace(/\r\n/g, '\n');
const read = (file) => (existsSync(join(ROOT, file)) ? readFileSync(join(ROOT, file), 'utf8') : '');

function copyOf({ name, source }) {
  const html = readFileSync(join(ROOT, source), 'utf8');
  if (html.split(CDN).length !== 2 || html.split('</head>').length !== 2 || !/<head>\r?\n/.test(html)) throw new Error(`${source}: not the shape this tool knows`);
  const nl = html.includes('\r\n') ? '\r\n' : '\n';
  return html
    .replace(/<head>\r?\n/, () => `<head>${nl}<!-- Demo copy of ${source}: fixed clock, compiled styles, nothing else. See benchmark/tools/demo-pages.mjs -->${nl}${CLOCK}${nl}`)
    .replace(CDN, () => '')
    .replace('</head>', () => `<link rel="stylesheet" href="css/${name}.css" data-demo="styles">${nl}</head>`);
}

/** The original page with the clock at START, once the Tailwind script has styled it. */
async function original(browser, source) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.clock.install({ time: START });
  await page.goto(pathToFileURL(join(ROOT, source)).href);
  await page.clock.runFor(2500);
  await page.waitForFunction(() => [...document.head.querySelectorAll('style')].some((e) => e.textContent.includes('tailwindcss v')));
  await page.waitForTimeout(600);
  return page;
}

/** The styles that the Tailwind script makes: first for the page as it opens, then for every other class in its source. */
async function stylesOf(browser, { source }) {
  const page = await original(browser, source);
  const words = [...new Set(readFileSync(join(ROOT, source), 'utf8').match(/[^<>"'`\s]*[^<>"'`\s:]/g))].join(' ');
  const css = await page.evaluate(async (classes) => {
    const text = () => [...document.head.querySelectorAll('style')].map((e) => e.textContent).find((t) => t.includes('tailwindcss v'));
    const before = text();
    const all = document.createElement('i');
    all.hidden = true;
    all.className = classes;
    document.body.append(all);
    for (let last = ''; last !== text() || last === before;) { last = text(); await new Promise((done) => requestAnimationFrame(() => queueMicrotask(done))); if (performance.now() > 20000) break; }
    return text();
  }, words);
  await page.close();
  return `${css.trim()}\n`;
}

/** Share of pixels that differ between the original and its copy at 1440×900. */
async function difference(browser, { name, source }) {
  const copy = async () => {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(pathToFileURL(join(ROOT, `try/${name}.html`)).href);
    await page.waitForTimeout(2700);
    return page;
  };
  const pictures = await Promise.all([original(browser, source), copy()].map(async (opening) => {
    const page = await opening, png = await page.screenshot({ animations: 'disabled' });
    await page.close();
    return `data:image/png;base64,${png.toString('base64')}`;
  }));
  const page = await browser.newPage();
  const share = await page.evaluate(async (urls) => {
    const [a, b] = await Promise.all(urls.map(async (src) => {
      const img = new Image(); img.src = src; await img.decode();
      const c = new OffscreenCanvas(img.width, img.height).getContext('2d'); c.drawImage(img, 0, 0);
      return c.getImageData(0, 0, img.width, img.height).data;
    }));
    let n = 0;
    for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 60) n++;
    return n / (a.length / 4);
  }, pictures);
  await page.close();
  return share;
}

const browser = await chromium.launch();
let failed = false;
if (!check) mkdirSync(join(ROOT, 'try/css'), { recursive: true });
const files = (await Promise.all(PAGES.map(async (page) => [[`try/${page.name}.html`, copyOf(page)], [`try/css/${page.name}.css`, await stylesOf(browser, page)]]))).flat();
for (const [file, text] of files) {
  if (same(read(file), text)) continue;
  if (check) { failed = true; console.error(`${file} is out of date`); } else { writeFileSync(join(ROOT, file), text); console.log(`${file} written`); }
}
const shares = await Promise.all(PAGES.map((page) => difference(browser, page)));
await browser.close();
PAGES.forEach(({ name }, i) => {
  const ok = shares[i] <= 0.0001;
  if (!ok) failed = true;
  console.log(`${ok ? 'same picture' : 'DIFFERENT   '} ${name}  ${(shares[i] * 100).toFixed(3)}% of the pixels differ`);
});
process.exitCode = failed ? 1 : 0;
