---
title: Sent e-mails
audience: all
updated: 09/12/2026
---

Administrators and developers always have this tab. An administrator chooses on MFF's Access page who else gets it.

## How the e-mails work {#how}
MFF e-mails the owner of a plate when a new imaging of the plate has been completed, that is when the imager finished it normally, at least 3 minutes ago. The address is the owner's address in RockMaker; MFF does not match it to an MFF account.

MFF reads the imagings directly from the Formulatrix databases (RockMaker and RockImager), read only, so the CrystalEye program need not be running. The databases are set on the [Setup](crystaleye/setup#formulatrix) tab.

- MFF checks every 5 minutes and sends one e-mail per imaging, with the plate name and barcode, the imaging date and time, the number of images and a link to the CrystalEye page.
- It starts from the day it was switched on: older imagings are not sent.
- A plate whose owner has no e-mail address in RockMaker is logged as **Failed**.
- A failed e-mail is not tried again.

## Test address {#test}
The field **Send all imaging e-mails to (test)** sends every imaging e-mail to one address instead of the plate owners.
- With an address, every e-mail goes only there. Its subject starts with "[TEST for <owner's address>]" and the text says who it would have gone to.
- Empty, the e-mails go to the plate owners.

At first the field holds the e-mail of the first active developer account, so the first e-mails are test e-mails. When the test is good, clear the field and press **Save**.

## The list {#list}
The page lists every e-mail: when it was sent, when the plate was imaged, plate, barcode, images, **Owner** (the owner's address in RockMaker), **To** (who it was really sent to), and the state (**Sent**, or **Failed** with the reason). Dates are day month year.

Click a column's arrows to sort. Your sorting is kept for you, also after you reload the page or sign out.
