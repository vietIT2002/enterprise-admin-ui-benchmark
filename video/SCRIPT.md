# Video script

[Watch the video](https://vietit2002.github.io/enterprise-admin-ui-benchmark/video/) · [MP4](enterprise-admin-ui.mp4) · [Subtitles (SRT)](enterprise-admin-ui.srt)

Length 5:06. Language: English. The spoken text and the subtitles are the same sentences.

## 0:00 Three screens, three designs

Coding agents build admin screens quickly. But ask for three of them, one at a time, and you may get three different designs.

Claude Sonnet 5.6 built these pages. Each page had its own agent and a one-line request.

Two of them filter by tabs, the third by a drop-down. One shows large figures on top. Two write their table headers in capitals.

Here are the same requests again, with the skill. One agent added a sidebar. The title, the filters and the pager are the same on all three.

That is what enterprise-admin-ui is for. It is a free, open-source skill for the screens behind a login.

## 0:43 What is inside

A skill is a folder that a coding agent reads when a task fits it. This one starts with SKILL.md.

It holds a recipe for each kind of page: lists, records, forms, dashboards, wizards, reports, calendars and more.

Each recipe says what the screen contains, and what happens when data is missing, loading or wrong.

Nineteen reference files go deeper. The agent opens one only when the task needs it.

Next to them are page templates to start from, and scripts that check the result.

## 1:19 Install

To install it, open a terminal in your project and run one command.

The installer copies the folder to the place where your agent looks for skills.

It also shows what three security scanners think. Two of them see no problem.

Snyk reports a medium risk, because the audit opens a page that you choose. The documentation explains this.

On Windows PowerShell, type npx.cmd instead of npx, and add --copy.

## 1:50 Ask for a screen

Then ask for a screen in your own words. This was the request for the orders page. The agent also got the data.

The agent reads the skill, writes the page, and tells you what it assumed and what is still missing.

Here is the page. Search for something that is not there. It says so, and offers a way back.

Select the rows on this page, and it offers all 128 orders.

Cancelling them asks first. It says how many orders change, how many are skipped, and that nobody gets a refund.

Filters are part of the address. Reload the page, or send the link to a colleague, and the list stays the same.

And when the orders cannot be loaded, the page says that too.

## 2:41 Your design stays

The skill does not bring its own look into your project. It tells the agent to keep your components, colors and icons.

If the project has several screens, the agent writes down the shared decisions in DESIGN.md. The next screen starts from there.

## 2:59 Check the source

The first tool is a source scan. You can try it on your own project now, without installing anything.

This is a first draft of an orders page. The scan names the line and the fix.

A Delete button that asks nothing. A table without an error state. An icon button without a name.

If a line is right as it is, keep it, and write down why.

## 3:23 Check the page

The second tool opens the finished page in Chrome or Edge, and measures it.

This is the invoices page from the beginning, without the skill. It gets 82 out of 100.

Some text is too pale to read, headers are in capitals, and cards have shadows.

The audit also uses the page. This is the orders page with the skill: it searches, reads the Export button, and opens each state.

A hundred does not mean that a screen is right. It means that nothing measurable is wrong.

Give it several pages, and it compares them. Without the skill, the customers page stands out. With it, no page differs.

## 4:06 In every pull request

Both tools also run as a GitHub Action, so every pull request is checked in the same way.

## 4:14 Does it help?

We measured it: twelve screens, three pages of each, and a reviewer who did not know which page was which.

On Claude Sonnet 5.5, the pages passed 27% of the checklist without the skill, and 60% with it.

So four checks in ten still failed. The skill does not know your business, and it does not replace a review.

Newer models need less help. On Sonnet 5.6, seven screens passed 44 of 70 checks without the skill, and 58 with it.

Each screen was built once, and four of them had helped to improve the skill, so take it as a hint. Every page, prompt and review is public.

## 4:57 Try it

Install it, build one screen, and compare. If something is wrong or missing, please open an issue.

## Credits

- The pages were built by Claude Sonnet 5.6 in Claude Code on 27 December 2026. They are in [2026-12-27-sonnet56-check/three-lists](../benchmark/runs/2026-12-27-sonnet56-check/three-lists).
- The orders page with the skill is the second build, `orders-rebuilt.html`. The first one showed black shapes instead of icons, and the skill got a rule against that.
- The tool output is real. The terminal in the video replays it, with the folder names shortened.
- Companies, people and amounts are fictional.
- The voice is synthetic: [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), Apache-2.0, voice af_heart, through [kokoro-js](https://www.npmjs.com/package/kokoro-js). No music and no stock pictures.
- Claude is a trademark of Anthropic. This project is not affiliated with Anthropic.
