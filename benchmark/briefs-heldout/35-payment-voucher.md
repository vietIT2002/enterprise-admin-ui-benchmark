---
id: 35-payment-voucher
pageType: detail
---
# Cash payment voucher ready to print (accounting)

## Prompt (EN)
Build the cash payment voucher screen for our accounting system: the voucher the accountant fills in and the cashier prints when money leaves the till, either to pay a supplier or to reimburse an employee. It has to be correct enough to sign and file, and print on one A4 page.

## Prompt (VI)
Làm màn hình phiếu chi tiền mặt cho hệ thống kế toán: phiếu mà kế toán lập và thủ quỹ in ra khi xuất tiền khỏi quỹ, để trả nhà cung cấp hoặc hoàn ứng cho nhân viên. Phiếu phải đủ chuẩn để ký và lưu, và in vừa một trang A4.

## Acceptance checklist
- [ ] The header states the issuing company (name, address and tax code), the form and book reference the voucher belongs to (such as "Mẫu số 02-TT" and the book or period it is numbered in), the voucher number, the day, month and year of payment and the accounting period, and the currency the amount is stated in
- [ ] A payer block and a payee block are shown as two separate named sections: the payer gives the company or fund the money comes from, and the payee gives the full name, the role or department, the address and the identity document (number and issue date) for a person, or the supplier name, address and tax code for an organisation
- [ ] The amount appears twice as the same number: in figures in a field of its own and in words on the line below, the words match the figures exactly, the currency is written out in the words as well, and numbers use one locale's thousand separator with right-aligned tabular figures
- [ ] The reason for payment is a sentence that names what is being paid for, and the voucher references the documents that justify it (such as the supplier invoice, the contract, the approved expense request or the advance the payment settles), each with its number and date
- [ ] Debit and credit accounts are shown for the entry (the expense or payable account and the cash account), a tax line appears where the payment carries VAT and shows the rate, the base and the tax amount, and the total paid equals the base plus the tax
- [ ] Any line that is not part of the payment is left out of the total, and a voucher that settles part of a debt shows the amount paid on this voucher, the amount already paid and the balance remaining, with the balance equal to the debt minus what has been paid
- [ ] A signature block gives each party its own column with a printed role and the full name typed underneath (such as the director, the chief accountant, the person who prepared the voucher, the cashier and the payee), each with room to sign by hand, and the payee's column has space for the date it was received
- [ ] The voucher's status is written in text (such as Draft, Posted or Cancelled), a posted voucher offers no control that edits its amount or its payee, and a draft or cancelled voucher carries a visible "DRAFT" or "CANCELLED" mark that also prints so the page cannot be filed as a final cash payment
- [ ] In print preview the app's navigation, sidebar, form controls and toast messages are hidden, the voucher fits A4 portrait with the signature block kept whole on the same page as the amounts, the paper style is black on white with no meaning carried by colour alone, and the printed page still shows the voucher number and the date
- [ ] States are built in: a loading state while the voucher is fetched, an error state with a retry action, and a not-found state for a voucher number that does not exist, each offering a way back to the list of vouchers, and the form marks every field that is required and shows its error message next to the field rather than only at the top
