# A small blind check on Claude Sonnet 5.6

27 December 2026. Seven screens, each built once without and once with the skill, reviewed blind. It was made to find gaps in the skill, not to replace the [benchmark](../2026-12-10-v070-claude-green/V070.md), which has three pages per screen and side.

## Results

| Screen | Without the skill | v0.8.0 | After the changes | Reviewer preferred |
|---|---|---|---|---|
| 36 Expense claim | 8 of 10 | 8 | 9 | without |
| 37 Month-end dashboard | 3 | 6 | 6 | with |
| 38 Supplier onboarding | 8 | 8 | 9 | with |
| 39 Purchase approval | 7 | 8 | 10 | with |
| **Screens used to improve the skill** | **26 of 40** | **30 of 40** | **34 of 40** | 3 of 4 |
| 40 Timesheet approvals | 6 | | 9 | with |
| 41 Stock count | 6 | | 8 | with |
| 42 Support queue dashboard | 6 | | 7 | with |
| **New screens** | **18 of 30** | | **24 of 30** | 3 of 3 |
| **All seven** | **44 of 70** | | **58 of 70** | 6 of 7 |

The last two columns and "Without the skill" are from round 2. The v0.8.0 column is from round 1, where another model reviewed the pages. The four pages without the skill are the same files in both rounds. They got 28 of 40 in round 1 and 26 of 40 in round 2, so the two reviewers judged about alike.

In round 1, the reviewer preferred two of the four pages built with v0.8.0. That result is why the skill was changed.

**The audit** (0.9.0) gave the seven pages with the skill 100 each, and the pages without it 58 to 96, 79 on average. The skill teaches the rules that the audit measures, so this says that agents follow them. It is not independent proof that the pages are better. The checklists are.

## How it was done

- **Briefs.** `briefs/`. An agent that had not seen the skill wrote 36 to 39, and another one wrote 40 to 42. Each has a prompt and ten things to check. The first four guided the changes. The last three were not used for any change before round 2.
- **Pages.** Claude Sonnet 5.6 in Claude Code, one agent per page, a single HTML file, no browser and no second try. The agent without the skill was told to use no skills. The agent with it was told where the skill is. The prompts are in [prompts.md](prompts.md).
- **The skill.** Round 1: v0.8.0. Round 2: the main branch at `d0a600f` with the template fixes of [#180](https://github.com/vietIT2002/enterprise-admin-ui/pull/180).
- **Reviews.** One agent per screen got both pages as `k1.html` and `k2.html`, without knowing which is which, and used them in Chrome with its own scripts. Claude Opus 5.6 reviewed round 1, Claude Sonnet 5.6 round 2. Each `review.json` has the evidence for every item, and `key` says which page was which. The instructions are in [review-instructions.md](review-instructions.md).

## What the pages with the skill still got wrong

Twelve of 70 items: amounts only in Vietnamese dong, units gained and lost not added up, no age on some differences, no refresh button, an approval without a question, two changes that a screen reader does not hear about, no mark on completed steps, failed records not named, a refresh that empties the page, two tiles that lead nowhere, and figures without a definition.

The reviewers also found mistakes that no checklist asks about. The worst: "1,000" typed as a count was read as 1, on the page with the skill and on the one without. `problems` in each `review.json` has the list.

[#183](https://github.com/vietIT2002/enterprise-admin-ui/pull/183) adds rules for most of these. With them, two pages were built again (`after-round-2/`): 10.10 and 20.20 add up to $30.30, and "1,000" is read as 1,000. Nobody reviewed these two pages against the checklist, so they are not in the table.

## Three list pages, three separate agents

`three-lists/`. Orders, customers and invoices of one fictional shop, each built by an agent that did not know about the other two. The data files are the same on both sides.

| | Without the skill | With the skill |
|---|---|---|
| `--consistency` | 1 of 3 pages differs, in the filter bar and the page header | no page differs |
| Audit scores | 100, 92, 82 | 100, 100, 100 |
| `?state=error` and `?state=loading` | none | all three |
| `?state=empty` with an action of its own | none | 2 of 3 |
| Tokens and time per page | about 50,000 and 50 s | 88,000 to 116,000 and 100 to 117 s |

- `?state=` is a convention of this skill, so an agent without the skill cannot know it. The row says that these states can be shown and checked, not that the other pages have no error handling.
- The orders page built without the skill is a good page. It passes the audit, keeps its filters in the URL and selects all 128 orders.
- The first orders page with the skill (`orders.html`) shows black shapes instead of icons, because the line attributes sat on the outer `<svg>`. The skill now says where they belong, and `orders-rebuilt.html` was built with that sentence added. The outputs in `consistency-with-skill.txt` and `audit-with-skill.txt` are from the rebuilt page and the other two.
- With the skill, the customers page has no action of its own in the empty state. The audit reports that.
- The invoices page with the skill also has a sidebar, the other two do not. `--consistency` compares the pager, the filter bar and the page header, not the frame around the page.
- The outputs are from the tools as of [#183](https://github.com/vietIT2002/enterprise-admin-ui/pull/183). This comparison showed two mistakes in them, which that change fixes: tabs in a `<nav>` were not read as a status filter, and a tab that went from "All 52" to "All 0" counted as an action.

## Limits

- One page per screen and side. Another run of the same prompt gives another page, and a difference of one or two items on one screen means little.
- One reviewer per screen, and it is a language model.
- The same person's agent changed the skill, chose the screens to compare and set up the review. The reviewers did not know which page was which.
- One model. Older models gain more from the skill ([benchmark](../2026-12-10-v070-claude-green/V070.md): 27% to 60% on Claude Sonnet 5.5), because they get less right on their own.
