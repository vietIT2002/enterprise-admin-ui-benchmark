---
id: 41-stock-adjustment
pageType: form
---
# Stock count and adjustment (warehouse)

## Prompt (EN)
Build the screen where Tomasz Werel, a warehouse clerk at Kestrel Supply Co., records a stock count and adjusts quantities for many items, with a reason, sending large differences to a supervisor for approval. The data is items with SKU, name, bin location, unit, unit cost, system quantity and counted quantity. Make it something our team could really use.

## Acceptance checklist
- [ ] Each line shows SKU, name, location, unit, system quantity, counted quantity and the difference with its sign, and for three sampled lines the difference and its value (difference times unit cost) are arithmetically right
- [ ] Totals (lines counted and not yet counted, lines with a difference, units and value gained and lost, net value) match the lines and update as counts are typed, changed or removed
- [ ] An item can be found and added or jumped to by SKU, barcode-style entry or name; adding an item already on the count does not create a silent duplicate, and an unknown code gets a clear message
- [ ] Counts can be entered down the list with the keyboard alone: Enter (or a similar single key) goes to the next item's count, and arrow keys or the mouse wheel do not change a quantity by accident
- [ ] A blank count is treated as "not counted", not as zero; entering 0 is accepted as a real count, and submitting with uncounted lines says how many and does not zero their stock
- [ ] Negative numbers, text, and fractions for items counted in whole units are rejected with a message at the affected line, and nothing already entered is lost
- [ ] A line with a difference needs a reason (with a way to apply one reason to several lines); submitting without it marks the affected lines and moves focus to the first one or to a summary that links to them
- [ ] The threshold for supervisor approval is stated, lines over it are marked in text before submitting, and the confirmation and success states say whether stock was adjusted now or is waiting for approval, with a reference number; double-clicking Submit creates only one
- [ ] A partly entered count survives a reload or accidental close (draft restored, or a warning before leaving), and a failed save or submit (try to simulate it, otherwise inspect the code) shows an error with retry and keeps every count and reason
- [ ] Every count and reason field has an accessible name that identifies its item, the whole task can be done with the keyboard with visible focus, and errors, item additions and submit results are announced to a screen reader
