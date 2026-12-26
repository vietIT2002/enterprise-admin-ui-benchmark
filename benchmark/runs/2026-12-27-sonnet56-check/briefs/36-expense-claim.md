---
id: 36-expense-claim
pageType: form
---
# Expense claim (HR/finance)

## Prompt (EN)
Build the expense claim page for our company's HR and finance system, where an employee adds several expenses from a business trip, attaches the receipts and submits the claim for reimbursement. It should be ready for everyday use by staff.

## Acceptance checklist
- [ ] The claim asks for a purpose or title, and each expense line has date, category, description, amount and receipt, with every field labelled by visible text or column header
- [ ] "Add expense" adds a new blank line with focus moved into it, and each line can be removed; removing a line that has data asks for confirmation or offers undo
- [ ] The claim total (and any reimbursable amount shown) updates as amounts are typed, edited or removed: entering 10.10 and 20.20 gives exactly 30.30, formatted with currency and two decimals
- [ ] A receipt can be attached to a specific line, its file name is shown with a way to remove or replace it, and choosing an unsupported or oversized file shows a message saying what is allowed
- [ ] Submitting with a missing required field, a zero or negative amount or a future date shows an error next to each affected field, moves focus to the first error or a summary, and keeps everything already entered
- [ ] Submitting with no expense lines is blocked with a clear message
- [ ] Submit shows the line count and total for confirmation or on the success message, cannot be triggered twice by double-clicking, and ends with a clear submitted state and claim reference
- [ ] A failed save or submit (if the page offers a way to simulate it, try it; otherwise inspect the code for handling) shows an error with a retry and loses no data or attachments
- [ ] With unsaved entries, reloading, closing the tab or clicking Cancel/back warns before discarding, or the draft is restored on return
- [ ] The whole claim can be completed with the keyboard only, including attaching a receipt and removing a line, with visible focus, and errors and success are announced to a screen reader
