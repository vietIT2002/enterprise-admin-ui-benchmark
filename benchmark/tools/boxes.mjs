// Records where the audit's findings are on each page's first screen, so the gallery can draw them on the screenshot.
// For every violation example in run-N.audit.json, it loads run-N.html in Chromium at 1440×900 (the audit's and the
// screenshot's viewport) and writes the element's box as a percentage of that screen to run-N.boxes.json.
// Usage: node benchmark/tools/boxes.mjs [benchmark/runs/<folder> ...]   (no folder: every suite folder in gallery.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { SUITES } from './gallery.mjs';

const W = 1440, H = 900;

// Measures one page. `page` is a Playwright page with a 1440×900 viewport; `audit` is the parsed run-N.audit.json.
export async function measurePage(page, htmlPath, audit) {
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  const rules = [];
  for (const v of audit.violations || []) {
    const selectors = (v.examples || []).map((e) => e.selector || null);
    const boxes = await page.evaluate(([list, w, h]) => list.map((sel) => {
      if (!sel) return null;
      let el = null;
      try { el = document.querySelector(sel); } catch { return null; }
      if (!el) return null;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height || r.top >= h || r.bottom <= 0 || r.left >= w || r.right <= 0) return null;
      const top = Math.max(0, r.top), bottom = Math.min(h, r.bottom), left = Math.max(0, r.left), right = Math.min(w, r.right);
      const pct = (n, d) => Math.round((n / d) * 10000) / 100;
      return { x: pct(left, w), y: pct(top, h), w: pct(right - left, w), h: pct(bottom - top, h) };
    }), [selectors, W, H]);
    rules.push({
      rule: v.rule,
      severity: v.severity,
      count: v.count,
      message: v.message,
      examples: (v.examples || []).map((e, i) => ({ actual: e.actual ?? null, expected: e.expected ?? null, box: boxes[i] })),
    });
  }
  return { tool: 'boxes', auditVersion: audit.version || null, viewport: { width: W, height: H }, rules };
}

function pagesIn(folderDir) {
  const out = [];
  for (const brief of fs.readdirSync(folderDir, { withFileTypes: true })) {
    if (!brief.isDirectory()) continue;
    const dir = path.join(folderDir, brief.name);
    for (const f of fs.readdirSync(dir)) {
      const m = f.match(/^run-(\d+)\.audit\.json$/);
      if (m && fs.existsSync(path.join(dir, `run-${m[1]}.html`))) out.push({ dir, brief: brief.name, run: Number(m[1]) });
    }
  }
  return out.sort((a, b) => (a.brief < b.brief ? -1 : a.brief > b.brief ? 1 : a.run - b.run));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
  const args = process.argv.slice(2);
  const folders = args.length
    ? args.map((a) => path.resolve(a))
    : [...new Set(SUITES.flatMap((s) => [s.red, s.green]))].map((f) => path.join(root, 'benchmark', 'runs', f));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  let total = 0;
  for (const folder of folders) {
    if (!fs.existsSync(folder)) { console.log(`${path.basename(folder)}: not found, skipped`); continue; }
    for (const p of pagesIn(folder)) {
      const audit = JSON.parse(fs.readFileSync(path.join(p.dir, `run-${p.run}.audit.json`), 'utf8'));
      const result = await measurePage(page, path.join(p.dir, `run-${p.run}.html`), audit);
      fs.writeFileSync(path.join(p.dir, `run-${p.run}.boxes.json`), JSON.stringify(result, null, 1) + '\n');
      const placed = result.rules.reduce((n, r) => n + r.examples.filter((e) => e.box).length, 0);
      console.log(`${path.basename(folder)}/${p.brief}/run-${p.run}: ${result.rules.length} rules, ${placed} boxes`);
      total++;
    }
  }
  await browser.close();
  console.log(`boxes: ${total} pages`);
}
