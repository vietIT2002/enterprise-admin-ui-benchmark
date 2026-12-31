# enterprise-admin-ui benchmark

This repository holds the data behind the benchmark of [enterprise-admin-ui](https://github.com/vietIT2002/enterprise-admin-ui), an Agent Skill that teaches AI coding agents to build management screens (admin, ERP, CRM, HRM).

Each screen was built twice by the same model from the same brief: once as the agent normally would, and once after reading the skill's `SKILL.md`. Every page was then scored with an automated audit and an acceptance checklist.

**Try the skill in two live screens:** <https://vietit2002.github.io/enterprise-admin-ui-benchmark/>. This is the home page of the skill, with a short video, the install command and open issues.

**Browse the pages side by side:** <https://vietit2002.github.io/enterprise-admin-ui-benchmark/benchmark/>. This page shows each screen without and with the skill, with the audit's findings drawn on the screenshots, the checklist item by item with the reviewer's evidence, and links to the live page.

Start with [benchmark/REPORT.md](benchmark/REPORT.md) for the results and their limitations. The latest measurement, of v0.7.0, is in [V070.md](benchmark/runs/2026-12-10-v070-claude-green/V070.md). v0.7.1, which fixes printed documents, is measured in [V071.md](benchmark/runs/2026-12-10-v071-docs-claude-green/V071.md). Codex compatibility, from install to the audit, is in [COMPAT.md](benchmark/runs/2026-12-10-codex-compat/COMPAT.md).

A smaller blind check on Claude Sonnet 5.6, seven screens built once with and once without the skill, is in [2026-12-27-sonnet56-check](benchmark/runs/2026-12-27-sonnet56-check/README.md). It also compares three list pages that separate agents built.

## Contents

| Path | What it is |
|---|---|
| `benchmark/REPORT.md` | Results, setup and limitations |
| `benchmark/GENERATION.md`, `benchmark/REVIEW.md` | The exact generation and review prompts |
| `benchmark/briefs/`, `benchmark/briefs-heldout/` | The briefs: an English and a Vietnamese prompt plus an acceptance checklist each |
| `benchmark/runs/<date>-<condition>/<brief>/` | One folder per brief and condition. `run-N.html` is the generated page. `.png` is the first 1440×900 screen, `.full.png` the whole page. `.audit.json` holds the audit result and `.review.json` the checklist review. `.boxes.json` places the audit's examples on the first screen, as percentages of 1440×900, for the site. `.rendered.html` is the settled DOM without scripts |
| `benchmark/runs/*/summary.md`, `COMPARE.md` | Aggregates per folder and RED-vs-GREEN comparisons |
| `benchmark/tools/` | Audit runner, aggregation, comparison, trigger-rate and Codex runners. `boxes.mjs` measures where each audit finding sits on the page and `gallery.mjs` builds `gallery.json`, the data of the benchmark page. `demo-pages.mjs` makes the pages in `try/`, and `github-copy.mjs` saves the open issues and contributors |
| `index.html`, `site/` | The home page, its scripts, styles, pictures and video |
| `try/` | The eight pages of the home page's live screens: four pairs from `benchmark/runs/`, with a fixed date and their styles in `try/css/` |
| `skills/enterprise-admin-ui/scripts/audit.js` | The browser audit the scores come from |

Conditions: `red` means without the skill, `green` with it, and `refactor` means a re-run after a fix to the skill. `heldout` folders use briefs written after the skill.

## Reproduce

```bash
npm install
npx playwright install chromium
node benchmark/tools/audit-page.mjs --run benchmark/runs/2026-11-04-green
node benchmark/tools/aggregate.mjs benchmark/runs/2026-11-04-green
node benchmark/tools/compare.mjs benchmark/runs/2026-11-04-red benchmark/runs/2026-11-04-green
```

To generate new pages with the skill (`codex-run.mjs`, GREEN prompts), clone the [skill repository](https://github.com/vietIT2002/enterprise-admin-ui) and copy its `skills/enterprise-admin-ui` folder into this one.

Re-auditing writes new `.audit.json` files next to the pages. Scores can differ from the stored ones when the audit version differs: each `.audit.json` records the version it was made with. After a re-audit, run `node benchmark/tools/boxes.mjs` and then `node benchmark/tools/gallery.mjs .` to bring the benchmark page up to date.

## Keep the home page fresh

The home page reads open issues from GitHub. When GitHub does not answer, it shows the copy in `site/github.json`, with its date, and the list of contributors always comes from that copy. Refresh it now and then, and at every release of the skill:

```bash
node benchmark/tools/github-copy.mjs
```

The wanted countries in `index.html` are for visitors without JavaScript. Change them by hand when those issues close.

## Notes

- **Paths.** These placeholders replace real paths in prompts, logs and usage files:
  - `<repo>`: the folder of the skill's development repository;
  - `<scratch>`: a temporary working folder;
  - `<home>`: the user's home folder;
  - `{RUN_ROOT}`: a run folder outside the repository.
- **Redaction.** `scripts/export-benchmark.mjs` removes private strings from generated pages before they are audited. It reads those strings on the machine when it runs, and none is stored in the file.
- **Left out.** The raw session logs of the trigger-rate runs are not included. `runs/2026-11-05-trigger/results.json` holds the per-prompt outcomes.
- **Samples.** They are small, and most reviews were open: the reviewer knew the condition. A blind re-review of the 12 held-out 2 pages agreed on 97% of items ([BLIND.md](benchmark/runs/2026-11-05-blind-heldout2/BLIND.md)). See the Limitations section of the report.

## License

MIT, the same as the skill.
