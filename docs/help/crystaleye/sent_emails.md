---
title: Sent e-mails
audience: all
updated: 18/12/2026
---

Administrators and developers always have this tab. An administrator chooses on MFF's Access page who else gets it.

## How the e-mails work {#how}
MFF e-mails the owner of a plate when a new imaging of the plate has been completed. The address is the owner's address in RockMaker; MFF does not match it to an MFF account.

Nucleo watches the Formulatrix database and sends MFF a signal for each newly completed imaging, so the CrystalEye program need not be running. MFF records it, then sends the e-mail.

- One e-mail per imaging, with the plate name and barcode, the imaging date and time, the number of images and a link to the CrystalEye page. A signal sent twice never gives two e-mails.
- Older imagings are not sent.
- A plate whose owner has no e-mail address in RockMaker is logged as **Failed**.
- A failed e-mail is not tried again.

## Test address {#test}
The line **Send all imaging e-mails to (test): <address or none>** sends every imaging e-mail to one address instead of the plate owners. Press **Edit** to change it: a window opens with the address box. **Save** closes it. **Cancel**, the × and Escape close it without saving, and a half-typed address is kept if you leave the page.
- With an address, every e-mail goes only there. Its subject starts with "[TEST for <owner's address>]" and the text says who it would have gone to.
- Empty (none), the e-mails go to the plate owners.

At first the field holds the e-mail of the first active developer account, so the first e-mails are test e-mails. When the test is good, empty the address box and press **Save**.

## The list {#list}
The page lists every e-mail: when it was sent, when the plate was imaged, plate, barcode, images, **Owner** (the owner's address in RockMaker), **To** (who it was really sent to), and the state (**Sent**, or **Failed** with the reason). Dates are day month year.

A search box above the table filters by plate, barcode, owner, to and state as you type. Your search is kept for you. Click a column's arrows to sort. Your sorting is kept for you, also after you reload the page or sign out.
