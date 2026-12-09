---
title: Setup
audience: all
updated: 09/12/2026
---

Administrators and developers always have this tab. An administrator chooses on MFF's Access page who else gets it. It is not the **Tools > Setup** menu inside the CrystalEye window.

## The Formulatrix databases {#formulatrix}
MFF reads the plate imagings for the [imaging e-mails](crystaleye/sent_emails#how) directly from the Formulatrix databases (RockMaker and RockImager). Fill in:
- **Database server**: the server's address.
- **Port**: usually 1433.
- **User name**: the database login MFF uses.
- **RockMaker database**: usually RockMaker.
- **RockImager database**: usually RockImager.
- **Password**: the login's password.

MFF only reads these databases: give it a login that can only select. The password is kept encrypted by MFF and is never shown again; leave the box empty to keep the current one.

## Last check {#check}
Below, you see when the databases were last checked and whether it worked, or why it failed. Checks happen every 5 minutes.
