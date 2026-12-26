---
id: 42-support-queue-dashboard
pageType: dashboard
---
# Support queue dashboard (head of support)

## Prompt (EN)
Build the dashboard Amara Okafor, head of customer support at Brightwell Software, keeps open during the day to see today's queue, what is about to breach its response or resolution deadline, and how the team is doing. The data is tickets with priority, customer, status, assignee and deadlines, plus each agent's workload and results. Make it something our team could really use.

## Acceptance checklist
- [ ] Headline figures (open, unassigned, breached, about to breach, resolved today) agree with the ticket lists and breakdowns behind them: check at least three by counting, including that status, priority and agent breakdowns add up to the totals
- [ ] Tickets near their deadline are listed most urgent first, each with priority, customer, assignee, which deadline it is and the time left or time overdue; already breached ones are distinguished from not yet breached in text, not by colour alone
- [ ] Time left counts down while the page stays open (or on refresh), and a ticket that passes its deadline moves to breached with the figures updating to match; if this cannot be observed in the mock, inspect the code
- [ ] The page states when the data was last updated and can be refreshed; a failed or stale refresh (try to simulate it, otherwise inspect the code) is clearly shown while the last good data stays visible
- [ ] Choosing a headline figure, a chart segment or an agent shows exactly the tickets it counts (the numbers match), with the applied filter visible and removable
- [ ] From an at-risk ticket, she can assign or reassign it (or open it to act) in a few steps; the ticket, the agent workloads and the unassigned count update together
- [ ] Each performance figure says its period and definition (e.g. first response time, percentage met) and is compared with a target or earlier period; an agent with no resolved tickets shows "no data", not 0% or 100%
- [ ] With no tickets at risk, or an empty queue or filter result, the page says so plainly instead of showing blank panels, broken charts or NaN (check by filtering, or inspect the code)
- [ ] Every chart has its values available as text or a table, and can be understood without colour
- [ ] All filtering, drill-down and assignment works with the keyboard with visible focus; automatic updates do not steal focus or reorder the item being worked on, and new breaches are announced to a screen reader without announcing every countdown tick
