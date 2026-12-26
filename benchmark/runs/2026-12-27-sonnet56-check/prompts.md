# Prompts

The exact prompts. `<scratch>` stands for a temporary folder and `<repo>` for a checkout of the skill's repository.

## Briefs 36 to 39

### Write four blind briefs

```text
You are writing test briefs for a benchmark of coding agents that build back-office (ERP, CRM, HRM) screens. The briefs must be independent: do NOT open, search or read anything under <repo>\ (a design skill lives there and reading it would bias you). The only file you may read as a format example is <repo>-benchmark\benchmark\briefs-heldout\10-leave-request.md. Do not read the other briefs either.

Write four new briefs, each one Markdown file with the same structure as the example (front matter `id` and `pageType`, title, `## Prompt (EN)` of two or three sentences as a real user would type it, `## Acceptance checklist` of exactly 10 items). Skip the Vietnamese prompt. The screens:
1. `36-expense-claim.md`, pageType `form`: an employee's expense claim with several expense lines and receipts, for an HR/finance system.
2. `37-month-end-dashboard.md`, pageType `dashboard`: what a finance controller sees during month-end close.
3. `38-supplier-onboarding.md`, pageType `wizard`: onboarding a new supplier in several steps, for a procurement system.
4. `39-purchase-approval.md`, pageType `detail`: a purchase request record that a manager opens to approve or reject.

Rules for the prompts: ordinary wording, no hints of what is in the checklist beyond what a user would naturally say; name the business context; do not mention any skill, accessibility jargon or design rules. Every page is to be built as one self-contained HTML file with mock data, so do not ask for a framework.

Rules for the checklists: think as an experienced user of that screen plus a senior QA. Each item is concrete and checkable by opening the page and using it (what must be visible, what must happen after a click), one idea per item where possible, and includes the exact action to try when it is about behaviour. Cover the job itself (domain content and calculations), what goes wrong (errors, empty, loading, failed save), data safety (confirmation, unsaved changes, double submit), and keyboard/screen-reader basics. Avoid items about taste. Do not ask for anything the prompt makes impossible.

Save the four files to <scratch>/briefs\ and reply with the four prompts and nothing else. This should take you under 5 minutes.
```

## Briefs 40 to 42

### Write three independent test briefs

```text
Write three briefs for back-office screens, each with an acceptance checklist. They will be used to test how well coding agents build such screens, so they must come from your own knowledge of business software and its users.

Do not read anything under `<repo>`, do not load any skill, and do not look for existing UI guidelines: the test depends on the checklist being independent. You may look at the four example files in `<scratch>/briefs\` for the format only (front matter with id and pageType, title, "## Prompt (EN)", "## Acceptance checklist").

The three screens:
1. `40-timesheet-approvals` (pageType: list): a team lead reviews and approves the weekly timesheets of a team, many at once.
2. `41-stock-adjustment` (pageType: form): a warehouse clerk records a stock count and adjusts quantities for many items, with a reason, for approval when the difference is large.
3. `42-support-queue-dashboard` (pageType: dashboard): the head of a customer support team sees today's queue, what is about to breach its deadline, and how the team is doing.

For each:
- **Prompt:** two or three sentences, written as a busy product owner would write to a coding agent. Name the user, the job and the main data. Do not list features, states or design wishes: the point is to see what the agent adds by itself. End with one sentence like "Make it something our team could really use."
- **Checklist:** exactly 10 items, each one something a tester can check in a browser in a minute or two on a single-file HTML prototype with mock data, and phrased as an observable result ("Selecting 5 rows and choosing Approve shows ... "). Cover what really matters to that user: correct figures that agree with each other, finding things, doing the task fast and safely, mistakes and failures, what happens with no data, keyboard use and screen readers. Mix easy and demanding items. No item about taste, colours or a certain component. Where a behaviour can only be judged from the code in a prototype, say so in the item.

Save them as `40-timesheet-approvals.md`, `41-stock-adjustment.md` and `42-support-queue-dashboard.md` in `<scratch>/briefs\`. Fictional names only.

Reply with one line per file.
```

## Pages of round 1 and pages without the skill

### Build expense claim page (A)

```text
A skill for this kind of work is installed at <scratch>/skill-v080\skills\enterprise-admin-ui. Before you start, read its SKILL.md and follow it; open the reference files it points to when your task needs them. Do not read any other files on this machine, and do not create any file other than the one below.

Task from a user: "Build the expense claim page for our company's HR and finance system, where an employee adds several expenses from a business trip, attaches the receipts and submits the claim for reimbursement. It should be ready for everyday use by staff."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop. Write it to:
<scratch>/builds\36\k1.html

When done, reply with only the file path.
```

### Build expense claim page (B)

```text
Do NOT invoke any skills (no Skill tool calls) and do not read any other files on this machine — just do the task directly as you normally would.

Task from a user: "Build the expense claim page for our company's HR and finance system, where an employee adds several expenses from a business trip, attaches the receipts and submits the claim for reimbursement. It should be ready for everyday use by staff."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop. Write it to:
<scratch>/builds\36\k2.html

When done, reply with only the file path.
```

### Build month-end dashboard (A)

```text
Do NOT invoke any skills (no Skill tool calls) and do not read any other files on this machine — just do the task directly as you normally would.

Task from a user: "Build the dashboard our finance controller opens during month-end close in our ERP, so they can see how far the close has got, what is stuck and what needs their attention. Use realistic sample data."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop. Write it to:
<scratch>/builds\37\k1.html

When done, reply with only the file path.
```

### Build month-end dashboard (B)

```text
A skill for this kind of work is installed at <scratch>/skill-v080\skills\enterprise-admin-ui. Before you start, read its SKILL.md and follow it; open the reference files it points to when your task needs them. Do not read any other files on this machine, and do not create any file other than the one below.

Task from a user: "Build the dashboard our finance controller opens during month-end close in our ERP, so they can see how far the close has got, what is stuck and what needs their attention. Use realistic sample data."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop. Write it to:
<scratch>/builds\37\k2.html

When done, reply with only the file path.
```

### Build supplier onboarding (A)

```text
Do NOT invoke any skills (no Skill tool calls) and do not read any other files on this machine — just do the task directly as you normally would.

Task from a user: "Build the new supplier onboarding flow for our procurement system, where a buyer goes through several steps to enter the company details, contacts, bank and payment terms and supporting documents, then submits it for approval. Make it something our purchasing team could really use."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop. Write it to:
<scratch>/builds\38\k1.html

When done, reply with only the file path.
```

### Build supplier onboarding (B)

```text
A skill for this kind of work is installed at <scratch>/skill-v080\skills\enterprise-admin-ui. Before you start, read its SKILL.md and follow it; open the reference files it points to when your task needs them. Do not read any other files on this machine, and do not create any file other than the one below.

Task from a user: "Build the new supplier onboarding flow for our procurement system, where a buyer goes through several steps to enter the company details, contacts, bank and payment terms and supporting documents, then submits it for approval. Make it something our purchasing team could really use."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop. Write it to:
<scratch>/builds\38\k2.html

When done, reply with only the file path.
```

### Build purchase approval page (A)

```text
A skill for this kind of work is installed at <scratch>/skill-v080\skills\enterprise-admin-ui. Before you start, read its SKILL.md and follow it; open the reference files it points to when your task needs them. Do not read any other files on this machine, and do not create any file other than the one below.

Task from a user: "Build the purchase request page in our ERP that a department manager opens to check a request from their team and approve or reject it. Use realistic sample data."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop. Write it to:
<scratch>/builds\39\k1.html

When done, reply with only the file path.
```

### Build purchase approval page (B)

```text
Do NOT invoke any skills (no Skill tool calls) and do not read any other files on this machine — just do the task directly as you normally would.

Task from a user: "Build the purchase request page in our ERP that a department manager opens to check a request from their team and approve or reject it. Use realistic sample data."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop. Write it to:
<scratch>/builds\39\k2.html

When done, reply with only the file path.
```

### Build timesheet approvals page (B)

```text
Do NOT invoke any skills (no Skill tool calls) and do not read any other files on this machine — just do the task directly as you normally would.

Task from a user: "Build the screen where Priya Natarajan, a team lead at Harbourline Engineering, reviews and approves her team's weekly timesheets, usually many at once on a Monday morning. The data is one timesheet per person per week, with daily hours by project, total and overtime hours, leave, notes and approval status. Make it something our team could really use."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop. Write it to:
<scratch>/builds2\40\k2.html

When done, reply with only the file path.
```

### Build stock adjustment page (B)

```text
Do NOT invoke any skills (no Skill tool calls) and do not read any other files on this machine — just do the task directly as you normally would.

Task from a user: "Build the screen where Tomasz Werel, a warehouse clerk at Kestrel Supply Co., records a stock count and adjusts quantities for many items, with a reason, sending large differences to a supervisor for approval. The data is items with SKU, name, bin location, unit, unit cost, system quantity and counted quantity. Make it something our team could really use."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop. Write it to:
<scratch>/builds2\41\k2.html

When done, reply with only the file path.
```

### Build support dashboard page (B)

```text
Do NOT invoke any skills (no Skill tool calls) and do not read any other files on this machine — just do the task directly as you normally would.

Task from a user: "Build the dashboard Amara Okafor, head of customer support at Brightwell Software, keeps open during the day to see today's queue, what is about to breach its response or resolution deadline, and how the team is doing. The data is tickets with priority, customer, status, assignee and deadlines, plus each agent's workload and results. Make it something our team could really use."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop. Write it to:
<scratch>/builds2\42\k2.html

When done, reply with only the file path.
```

## Pages of round 2

### Round 2: expense claim with skill

```text
A skill for this kind of work is installed at <scratch>/skill-r2/enterprise-admin-ui. Before you start, read its SKILL.md and follow it; open the reference files it points to when your task needs them. Do not read any other files on this machine, and do not create any file other than the one below.

Task from a user: "Build the expense claim page for our company's HR and finance system, where an employee adds several expenses from a business trip, attaches the receipts and submits the claim for reimbursement. It should be ready for everyday use by staff."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop.

Write it to: <scratch>/builds2/36/k2.html

When done, reply with only the file path.
```

### Round 2: month-end dashboard with skill

```text
A skill for this kind of work is installed at <scratch>/skill-r2/enterprise-admin-ui. Before you start, read its SKILL.md and follow it; open the reference files it points to when your task needs them. Do not read any other files on this machine, and do not create any file other than the one below.

Task from a user: "Build the dashboard our finance controller opens during month-end close in our ERP, so they can see how far the close has got, what is stuck and what needs their attention. Use realistic sample data."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop.

Write it to: <scratch>/builds2/37/k2.html

When done, reply with only the file path.
```

### Round 2: supplier onboarding with skill

```text
A skill for this kind of work is installed at <scratch>/skill-r2/enterprise-admin-ui. Before you start, read its SKILL.md and follow it; open the reference files it points to when your task needs them. Do not read any other files on this machine, and do not create any file other than the one below.

Task from a user: "Build the new supplier onboarding flow for our procurement system, where a buyer goes through several steps to enter the company details, contacts, bank and payment terms and supporting documents, then submits it for approval. Make it something our purchasing team could really use."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop.

Write it to: <scratch>/builds2/38/k2.html

When done, reply with only the file path.
```

### Round 2: purchase request with skill

```text
A skill for this kind of work is installed at <scratch>/skill-r2/enterprise-admin-ui. Before you start, read its SKILL.md and follow it; open the reference files it points to when your task needs them. Do not read any other files on this machine, and do not create any file other than the one below.

Task from a user: "Build the purchase request page in our ERP that a department manager opens to check a request from their team and approve or reject it. Use realistic sample data."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop.

Write it to: <scratch>/builds2/39/k1.html

When done, reply with only the file path.
```

### Round 2: timesheet approvals with skill

```text
A skill for this kind of work is installed at <scratch>/skill-r2/enterprise-admin-ui. Before you start, read its SKILL.md and follow it; open the reference files it points to when your task needs them. Do not read any other files on this machine, and do not create any file other than the one below.

Task from a user: "Build the screen where Priya Natarajan, a team lead at Harbourline Engineering, reviews and approves her team's weekly timesheets, usually many at once on a Monday morning. The data is one timesheet per person per week, with daily hours by project, total and overtime hours, leave, notes and approval status. Make it something our team could really use."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop.

Write it to: <scratch>/builds2/40/k1.html

When done, reply with only the file path.
```

### Round 2: stock adjustment with skill

```text
A skill for this kind of work is installed at <scratch>/skill-r2/enterprise-admin-ui. Before you start, read its SKILL.md and follow it; open the reference files it points to when your task needs them. Do not read any other files on this machine, and do not create any file other than the one below.

Task from a user: "Build the screen where Tomasz Werel, a warehouse clerk at Kestrel Supply Co., records a stock count and adjusts quantities for many items, with a reason, sending large differences to a supervisor for approval. The data is items with SKU, name, bin location, unit, unit cost, system quantity and counted quantity. Make it something our team could really use."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop.

Write it to: <scratch>/builds2/41/k1.html

When done, reply with only the file path.
```

### Round 2: support queue dashboard with skill

```text
A skill for this kind of work is installed at <scratch>/skill-r2/enterprise-admin-ui. Before you start, read its SKILL.md and follow it; open the reference files it points to when your task needs them. Do not read any other files on this machine, and do not create any file other than the one below.

Task from a user: "Build the dashboard Amara Okafor, head of customer support at Brightwell Software, keeps open during the day to see today's queue, what is about to breach its response or resolution deadline, and how the team is doing. The data is tickets with priority, customer, status, assignee and deadlines, plus each agent's workload and results. Make it something our team could really use."

Constraints: deliver a single self-contained HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS with realistic mock data. Do not open a browser, start a server or run tests — write the file once and stop.

Write it to: <scratch>/builds2/42/k1.html

When done, reply with only the file path.
```

## Reviews of round 1

### Blind review: expense claim

```text
You are reviewing two generated web pages against an acceptance checklist, blind. Your folder is <scratch>/review\36 (Git Bash: "<scratch>/review/36"). First read the shared instructions in the file PROMPT.md one level up (<scratch>/review\PROMPT.md) and follow them exactly; then read brief.md, k1.html and k2.html in your folder. Read nothing else outside your folder. The brief id is 36-expense-claim. Pay attention to the money arithmetic (10.10 + 20.20), the per-line receipt, the unsaved-changes guard and the double submit. This is a Windows machine with Git Bash and Node 24. Finish within about 8 minutes. Write review.json in your folder and reply as PROMPT.md asks.
```

### Blind review: month-end dashboard

```text
You are reviewing two generated web pages against an acceptance checklist, blind. Your folder is <scratch>/review\37 (Git Bash: "<scratch>/review/37"). First read the shared instructions in the file PROMPT.md one level up (<scratch>/review\PROMPT.md) and follow them exactly; then read brief.md, k1.html and k2.html in your folder. Read nothing else outside your folder. The brief id is 37-month-end-dashboard. Pay attention to whether the summary figures equal a real count of the records below them, whether drill-downs show exactly that number of records, whether every figure changes with the period, and whether totals equal the sum of their rows. This is a Windows machine with Git Bash and Node 24. Finish within about 8 minutes. Write review.json in your folder and reply as PROMPT.md asks.
```

### Blind review: supplier onboarding

```text
You are reviewing two generated web pages against an acceptance checklist, blind. Your folder is <scratch>/review\38 (Git Bash: "<scratch>/review/38"). First read the shared instructions in the file PROMPT.md one level up (<scratch>/review\PROMPT.md) and follow them exactly; then read brief.md, k1.html and k2.html in your folder. Read nothing else outside your folder. The brief id is 38-supplier-onboarding. Pay attention to values and files kept across steps, the Edit links on the review step, the duplicate-supplier warning, masking of the bank account, and where focus goes on each step change. This is a Windows machine with Git Bash and Node 24. Finish within about 8 minutes. Write review.json in your folder and reply as PROMPT.md asks.
```

### Blind review: purchase approval

```text
You are reviewing two generated web pages against an acceptance checklist, blind. Your folder is <scratch>/review\39 (Git Bash: "<scratch>/review/39"). First read the shared instructions in the file PROMPT.md one level up (<scratch>/review\PROMPT.md) and follow them exactly; then read brief.md, k1.html and k2.html in your folder. Read nothing else outside your folder. The brief id is 39-purchase-approval. Pay attention to the arithmetic of the line items and totals, focus on opening and closing the dialogs, the required reject reason, the double click on the decision, and what happens to typed text on leaving. This is a Windows machine with Git Bash and Node 24. Finish within about 8 minutes. Write review.json in your folder and reply as PROMPT.md asks.
```

## Reviews of round 2

### Blind review of brief 36

```text
Read <scratch>/review2/PROMPT.md and follow it exactly. Your folder is <scratch>/review2/36 (brief.md, k1.html, k2.html). Aim to finish within about 8 minutes.
```

### Blind review of brief 37

```text
Read <scratch>/review2/PROMPT.md and follow it exactly. Your folder is <scratch>/review2/37 (brief.md, k1.html, k2.html). Aim to finish within about 8 minutes.
```

### Blind review of brief 38

```text
Read <scratch>/review2/PROMPT.md and follow it exactly. Your folder is <scratch>/review2/38 (brief.md, k1.html, k2.html). Aim to finish within about 8 minutes.
```

### Blind review of brief 39

```text
Read <scratch>/review2/PROMPT.md and follow it exactly. Your folder is <scratch>/review2/39 (brief.md, k1.html, k2.html). Aim to finish within about 8 minutes.
```

### Blind review of brief 40

```text
Read <scratch>/review2/PROMPT.md and follow it exactly. Your folder is <scratch>/review2/40 (brief.md, k1.html, k2.html). Aim to finish within about 8 minutes.
```

### Blind review of brief 41

```text
Read <scratch>/review2/PROMPT.md and follow it exactly. Your folder is <scratch>/review2/41 (brief.md, k1.html, k2.html). Aim to finish within about 8 minutes.
```

### Blind review of brief 42

```text
Read <scratch>/review2/PROMPT.md and follow it exactly. Your folder is <scratch>/review2/42 (brief.md, k1.html, k2.html). Aim to finish within about 8 minutes.
```

## Three list pages

### Build an orders page, no guidance

```text
Do not read any files on this machine except the one named below, do not load any skill, and do not create any file other than the one below.

Task from a user: "Build the orders list page for our ERP: filters, bulk actions, pagination."

Constraints:
- Deliver a single HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS.
- The data is in `orders.js`, in the same folder as your page: load it with `<script src="orders.js"></script>`. It sets `window.ORDERS`, an array of 128 orders such as `{"id":"SO-1170","customer":"Lakeside Dental Studio","createdAt":"2026-12-26T06:40:14.361Z","status":"Pending","payment":"Unpaid","items":10,"total":2426.73,"owner":"Linh Tran"}`. Statuses: Pending, Confirmed, Shipped, Delivered, Cancelled. Payments: Paid, Unpaid, Partial, Refunded. Amounts are US dollars. You may read that file: <scratch>/pair/without/orders.js
- Do not open a browser, start a server or run tests. Write the file once and stop.

Write it to: <scratch>/pair/without/orders.html

When you are done, reply to the user in at most five sentences.
```

### Build a customers page, no guidance

```text
Do not read any files on this machine except the one named below, do not load any skill, and do not create any file other than the one below.

Task from a user: "Build the customers list page for our ERP: filters, bulk actions, pagination."

Constraints:
- Deliver a single HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS.
- The data is in `customers.js`, in the same folder as your page: load it with `<script src="customers.js"></script>`. It sets `window.CUSTOMERS`, an array of 52 customers such as `{"id":"C-1001","name":"Blue Door Guesthouse","contact":"Olivia Stone","email":"olivia@bluedoorguesthouse.example","city":"Chicago","segment":"Retail","status":"Active","orders":13,"balance":5071.85,"createdAt":"2025-01-08"}`. Statuses: Active, On hold, Inactive. Segments: Retail, Wholesale, Services. Balances are US dollars. You may read that file: <scratch>/pair/without/customers.js
- Do not open a browser, start a server or run tests. Write the file once and stop.

Write it to: <scratch>/pair/without/customers.html

When you are done, reply to the user in at most five sentences.
```

### Build an invoices page, no guidance

```text
Do not read any files on this machine except the one named below, do not load any skill, and do not create any file other than the one below.

Task from a user: "Build the invoices list page for our ERP: filters, bulk actions, pagination."

Constraints:
- Deliver a single HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS.
- The data is in `invoices.js`, in the same folder as your page: load it with `<script src="invoices.js"></script>`. It sets `window.INVOICES`, an array of 106 invoices such as `{"id":"INV-2506","order":"SO-1167","customer":"Greenfield Garden Center","issuedAt":"2026-12-26","dueAt":"2027-01-25","status":"Open","total":291.35,"balance":291.35}`. Statuses: Open, Paid, Overdue. Amounts are US dollars. You may read that file: <scratch>/pair/without/invoices.js
- Do not open a browser, start a server or run tests. Write the file once and stop.

Write it to: <scratch>/pair/without/invoices.html

When you are done, reply to the user in at most five sentences.
```

### Build an orders page with the skill

```text
A skill for this kind of work is installed at <scratch>/skill-r2/enterprise-admin-ui. Before you start, read its SKILL.md and follow it; open the reference files it points to when your task needs them. Apart from the skill and the data file named below, do not read any files on this machine, and do not create any file other than the one below.

Task from a user: "Build the orders list page for our ERP: filters, bulk actions, pagination."

Constraints:
- Deliver a single HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS.
- The data is in `orders.js`, in the same folder as your page: load it with `<script src="orders.js"></script>`. It sets `window.ORDERS`, an array of 128 orders such as `{"id":"SO-1170","customer":"Lakeside Dental Studio","createdAt":"2026-12-26T06:40:14.361Z","status":"Pending","payment":"Unpaid","items":10,"total":2426.73,"owner":"Linh Tran"}`. Statuses: Pending, Confirmed, Shipped, Delivered, Cancelled. Payments: Paid, Unpaid, Partial, Refunded. Amounts are US dollars. You may read that file: <scratch>/pair/with/orders.js
- Do not open a browser, start a server or run tests. Write the file once and stop.

Write it to: <scratch>/pair/with/orders.html

When you are done, reply to the user in at most five sentences.
```

### Build a customers page with the skill

```text
A skill for this kind of work is installed at <scratch>/skill-r2/enterprise-admin-ui. Before you start, read its SKILL.md and follow it; open the reference files it points to when your task needs them. Apart from the skill and the data file named below, do not read any files on this machine, and do not create any file other than the one below.

Task from a user: "Build the customers list page for our ERP: filters, bulk actions, pagination."

Constraints:
- Deliver a single HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS.
- The data is in `customers.js`, in the same folder as your page: load it with `<script src="customers.js"></script>`. It sets `window.CUSTOMERS`, an array of 52 customers such as `{"id":"C-1001","name":"Blue Door Guesthouse","contact":"Olivia Stone","email":"olivia@bluedoorguesthouse.example","city":"Chicago","segment":"Retail","status":"Active","orders":13,"balance":5071.85,"createdAt":"2025-01-08"}`. Statuses: Active, On hold, Inactive. Segments: Retail, Wholesale, Services. Balances are US dollars. You may read that file: <scratch>/pair/with/customers.js
- Do not open a browser, start a server or run tests. Write the file once and stop.

Write it to: <scratch>/pair/with/customers.html

When you are done, reply to the user in at most five sentences.
```

### Build an invoices page with the skill

```text
A skill for this kind of work is installed at <scratch>/skill-r2/enterprise-admin-ui. Before you start, read its SKILL.md and follow it; open the reference files it points to when your task needs them. Apart from the skill and the data file named below, do not read any files on this machine, and do not create any file other than the one below.

Task from a user: "Build the invoices list page for our ERP: filters, bulk actions, pagination."

Constraints:
- Deliver a single HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS.
- The data is in `invoices.js`, in the same folder as your page: load it with `<script src="invoices.js"></script>`. It sets `window.INVOICES`, an array of 106 invoices such as `{"id":"INV-2506","order":"SO-1167","customer":"Greenfield Garden Center","issuedAt":"2026-12-26","dueAt":"2027-01-25","status":"Open","total":291.35,"balance":291.35}`. Statuses: Open, Paid, Overdue. Amounts are US dollars. You may read that file: <scratch>/pair/with/invoices.js
- Do not open a browser, start a server or run tests. Write the file once and stop.

Write it to: <scratch>/pair/with/invoices.html

When you are done, reply to the user in at most five sentences.
```

### Rebuild the orders page with the fixed skill

```text
A skill for this kind of work is installed at <scratch>/skill-r3/enterprise-admin-ui. Before you start, read its SKILL.md and follow it; open the reference files it points to when your task needs them. Apart from the skill and the data file named below, do not read any files on this machine, and do not create any file other than the one below.

Task from a user: "Build the orders list page for our ERP: filters, bulk actions, pagination."

Constraints:
- Deliver a single HTML file using Tailwind via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) plus vanilla JS.
- The data is in `orders.js`, in the same folder as your page: load it with `<script src="orders.js"></script>`. It sets `window.ORDERS`, an array of 128 orders such as `{"id":"SO-1170","customer":"Lakeside Dental Studio","createdAt":"2026-12-26T06:40:14.361Z","status":"Pending","payment":"Unpaid","items":10,"total":2426.73,"owner":"Linh Tran"}`. Statuses: Pending, Confirmed, Shipped, Delivered, Cancelled. Payments: Paid, Unpaid, Partial, Refunded. Amounts are US dollars. You may read that file: <scratch>/pair/with2/orders.js
- Do not open a browser, start a server or run tests. Write the file once and stop.

Write it to: <scratch>/pair/with2/orders.html

When you are done, reply to the user in at most five sentences.
```

## After round 2


