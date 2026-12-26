---
id: 40-timesheet-approvals
pageType: list
---
# Timesheet approvals (team lead)

## Prompt (EN)
Build the screen where Priya Natarajan, a team lead at Harbourline Engineering, reviews and approves her team's weekly timesheets, usually many at once on a Monday morning. The data is one timesheet per person per week, with daily hours by project, total and overtime hours, leave, notes and approval status. Make it something our team could really use.

## Acceptance checklist
- [ ] Each timesheet row shows the person, the week with its dates, total hours, overtime and status, and for three sampled rows the daily and project hours in the detail add up exactly to the row total and overtime
- [ ] Any summary figures (pending count, total hours, overtime, number with problems) agree with the rows they describe, and update after approving, rejecting or filtering
- [ ] Timesheets that need a closer look (overtime, under the expected hours, missing days, hours on a leave day) are identified in text, not by colour alone, with the reason readable, and can be shown on their own by a filter or sort
- [ ] The daily breakdown and notes of a timesheet can be opened and closed, and approved or rejected from there, without losing the list's filters, selection or scroll position
- [ ] Selecting 5 rows and choosing Approve shows the count, total hours and any flagged timesheets among them before committing; afterwards exactly those 5 change status and a message says how many were approved, with a way to undo or an explicit warning beforehand that it is final
- [ ] With rows selected, changing the filter, search, week or page never approves hidden rows silently: the selection is cleared, or the number of selected rows not currently visible is stated; "select all" says whether it covers the visible page or every matching row
- [ ] Rejecting (or returning) a timesheet requires a reason, keeps the typed text if the dialog's validation fails, and the reason and new status are visible on that timesheet afterwards
- [ ] A partial or total failure of a bulk approval (if it can be simulated, try it; otherwise inspect the code) names which timesheets failed, leaves them pending and selectable for retry, and repeated clicks on Approve cannot submit twice
- [ ] A week or filter with no timesheets says why it is empty (nothing submitted, all approved, or no match) and offers a next step; people who have not submitted for the week can be found
- [ ] Selecting, opening, approving and rejecting work with the keyboard only with visible focus, checkboxes and row actions have names that include the person, focus lands somewhere sensible after a dialog closes or rows change, and results are announced to a screen reader
