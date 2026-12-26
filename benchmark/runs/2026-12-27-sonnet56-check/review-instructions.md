# Reviewer instructions (same for every brief)

You review two generated pages, `k1.html` and `k2.html`, against the acceptance checklist in `brief.md`. All three files are in your folder. You do not know how either page was made; do not guess and do not look for it. Read nothing outside your folder. Do not invoke skills. Do not edit the pages.

Judge behaviour by using the page, not by reading intentions into the code:

1. Read both sources in full.
2. Write one or more Playwright scripts in your folder that open each page (file:// URL, 1440x900) and try every checklist item for real: click, type, Tab, Escape, double-click, reload, attach files with `setInputFiles`, read the values back. Load Playwright like this, then launch installed Chrome:
   `import { createRequire } from 'node:module'; const require = createRequire('<repo>/package.json'); const { chromium } = require('playwright'); const browser = await chromium.launch({ channel: 'chrome' });`
   Each script should finish within about a minute: use short timeouts (`page.setDefaultTimeout(3000)`), catch each step's error so that one failure does not stop the rest, and test the two pages in parallel (`Promise.all`). The pages load Tailwind from its CDN, so wait for the load event plus about 700 ms before measuring.
3. Take a screenshot of the first viewport of each page and of the main states (errors shown, dialog open, after submit), and look at them.
4. An item passes only when you saw it work or, where the brief says to inspect the code, when the code really handles it. If any part of an item is missing, the item fails. Hold both pages to exactly the same standard.

Beyond the checklist, list the concrete problems a daily user would hit on each page (wrong or lost data, dead controls, missing states, keyboard or screen-reader failures, layout or legibility faults visible in the screenshots). Report only what you confirmed.

Write `review.json` in your folder, in exactly this shape:
{"brief":"<id>","pages":{"k1":{"items":[{"n":1,"pass":true,"evidence":"..."}],"problems":[{"severity":"high|medium|low","what":"...","evidence":"..."}],"tells":["..."]},"k2":{...}},"preferred":"k1|k2","why":"..."}
`tells` uses these names where they fit: greeting-header, kpi-icon-tiles, delta-pill-without-period, initials-avatar-non-person, gradient, glass, card-shadow, tracked-uppercase-labels, emoji-icon, rainbow-status, sidebar-promo-card, decorative-chart, card-in-card, hover-lift, oversized-radius, navy-sidebar-indigo-accent, demo-state-switcher.

Your final reply (under 350 words, plain text): the items passed by k1 and by k2 (count and numbers), the failed items of each page with the one-line reason, the high and medium problems of each page, and which page you prefer and why.
