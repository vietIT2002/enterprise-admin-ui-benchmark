---
id: 38-supplier-onboarding
pageType: wizard
---
# Supplier onboarding (procurement)

## Prompt (EN)
Build the new supplier onboarding flow for our procurement system, where a buyer goes through several steps to enter the company details, contacts, bank and payment terms and supporting documents, then submits it for approval. Make it something our purchasing team could really use.

## Acceptance checklist
- [ ] A step indicator shows all steps by name, which one is current and which are done, and the last step is a review before submitting
- [ ] The steps collect legal name, tax ID, country and address, a primary contact with email and phone, bank account and payment terms, and compliance documents, with required and optional fields distinguishable
- [ ] Clicking Next with missing or malformed data (try an email without "@") stays on the step, shows an error at each field and moves focus to the first one or a summary
- [ ] Going Back and then Next again, or jumping to a completed step, keeps every entered value and attached file
- [ ] The review step shows everything entered, with the bank account number at least partly masked, and an Edit link per section that returns to that step and then back to review without losing data
- [ ] Entering a tax ID or company name that matches an existing supplier (try one from the mock data, if discoverable in the source) warns of a possible duplicate before submission
- [ ] Document upload shows accepted types and size limit, lists chosen files with remove, rejects a wrong file with a message, and submission is blocked while a required document is missing
- [ ] Submit cannot be fired twice by double-clicking, ends with a reference and "pending approval" status, and a failed submit (simulate if offered, otherwise inspect the code) keeps all data and allows retry
- [ ] Cancelling, reloading or closing the tab midway warns about losing input, or a saved draft is restored including the current step
- [ ] The flow can be completed by keyboard only, focus moves to the new step's heading or first field on each step change, and the step change and errors are announced to a screen reader
