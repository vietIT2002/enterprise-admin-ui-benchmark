---
id: 39-purchase-approval
pageType: detail
---
# Purchase request approval (ERP)

## Prompt (EN)
Build the purchase request page in our ERP that a department manager opens to check a request from their team and approve or reject it. Use realistic sample data.

## Acceptance checklist
- [ ] The top of the page shows request number, requester, department, date, needed-by date, total with currency and current status, plus a way back to the list
- [ ] Line items show description, quantity, unit price and line total, and line totals, tax or fees and the grand total add up correctly and match the header total
- [ ] The information needed to decide is on the page: business justification, supplier, cost centre or budget with remaining amount and the effect of this request, and attachments that can be opened
- [ ] An approval history or timeline shows who did what and when, and who is next
- [ ] Clicking Approve asks for confirmation that names the request and amount; cancelling it (button or Escape) changes nothing and returns focus to Approve
- [ ] Clicking Reject requires a reason: confirming with it empty or only spaces shows an error and does not reject
- [ ] After approving or rejecting, the status and history update with the actor, time and comment, and both actions disappear or are disabled so the decision cannot be made twice
- [ ] While the decision is being saved the buttons show a busy state and ignore double clicks, and a failed save (simulate if offered, otherwise inspect the code) keeps the status unchanged, keeps the typed comment and offers retry
- [ ] A typed but unsent comment or reason is not silently lost when leaving the page or dismissing the dialog by accident
- [ ] Everything works by keyboard with visible focus, dialogs trap focus and have a title, line items are a real table with headers, and the outcome is announced to a screen reader
