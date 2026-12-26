---
id: 37-month-end-dashboard
pageType: dashboard
---
# Month-end close dashboard (finance)

## Prompt (EN)
Build the dashboard our finance controller opens during month-end close in our ERP, so they can see how far the close has got, what is stuck and what needs their attention. Use realistic sample data.

## Acceptance checklist
- [ ] The period being closed (month and year), the entity or currency, and the close deadline with days remaining or overdue are visible at the top
- [ ] Overall progress is shown as completed versus total tasks, and the figure matches a count of the tasks listed underneath
- [ ] Each close task or area shows owner, due date and status, with blocked and overdue ones identified by text or icon as well as colour, and blocked ones give the reason
- [ ] Items needing the controller's action (such as approvals, unreconciled accounts or unposted journals) are listed apart or first, with amounts and ageing
- [ ] Clicking a summary figure or exception (try "overdue" or "blocked") shows the underlying records, and the number of records matches the figure
- [ ] Changing the period selector updates all figures, lists and charts together, and a period with no data shows an explanatory empty state rather than zeros or a blank area
- [ ] Money and variances have currency, thousands separators and an unambiguous sign or favourable/unfavourable wording, and totals equal the sum of their rows
- [ ] The page shows when data was last updated, and Refresh shows a loading state; a failed load (simulate if offered, otherwise inspect the code) shows an error with retry instead of stale or zero figures presented as current
- [ ] Any sign-off, approve or close-period action asks for confirmation naming the period or item, is unavailable with a stated reason while blockers remain, and cannot be run twice
- [ ] All filters, drill-downs and actions work by keyboard with visible focus, charts have a text or table equivalent, and filter or refresh results are announced to a screen reader
