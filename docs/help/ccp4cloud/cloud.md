---
title: CCP4 Cloud tab
audience: all
updated: 23/12/2026
---

# CCP4 Cloud tab {#ccp4-cloud-tab}

The page fills the window with CCP4 Cloud. Press **F** or use the Focus button in the header to hide MFF's bars and give CCP4 Cloud the whole screen. Esc brings the bars back.

## "Opening CCP4 Cloud..." {#opening}
MFF is making sure your CCP4 Cloud account is ready and then signs you in. This takes a few seconds, a little longer the very first time.

## An error instead of CCP4 Cloud {#errors}
- **Your CCP4 Cloud account could not be made ready. Is CCP4 Cloud running?** CCP4 Cloud is stopped or restarting. Wait a minute and press **Try again**. If it stays, tell facility staff.
- **Your user name cannot be a CCP4 Cloud login.** CCP4 Cloud accepts letters, numbers, dots, dashes and underscores, and the name must start with a letter. Ask facility staff.
- **CCP4 Cloud is not set up in MFF yet: …** The facility has not finished the setup (for example the front end port could not be found). Tell facility staff.
- **No page of this module is open to you.** You have no access to CCP4 Cloud. Ask facility staff to give it on the Access page.
- **CCP4 Cloud cannot be shown yet: this MFF-core is older than 0.1.416.** MFF itself is too old for this module. Tell the developer.
- **Read-only access.** You can see the page but not open CCP4 Cloud (opening CCP4 Cloud needs the **Use CCP4 Cloud** page with write access). Ask facility staff if you need it.
- **Looking as another person.** Staff who look at MFF as someone else cannot open CCP4 Cloud, so they never sign in as that person.

## CCP4 Cloud desktop programs {#desktop-programs}
CCP4 10 has two desktop programs for CCP4 Cloud: "CCP4 Cloud Configuration" (`ccp4cloud-config`) and "CCP4 Cloud Remote" (`ccp4cloud-remote`). They let you run tasks that need a program on your own computer, such as Coot.
1. In CCP4 Cloud Configuration, set the server to the CCP4 Cloud launcher address your facility gives you, ending in /ccp4cloud/app/.
2. Start CCP4 Cloud Remote. Your browser opens CCP4 Cloud on your own computer.
3. If you are already signed in to MFF in that browser, you go straight to CCP4 Cloud. If not, you see MFF's sign-in page (with your authentication code); after that you land in CCP4 Cloud.

You do not type a CCP4 Cloud password. You need access to CCP4 Cloud on MFF's Access page. Close CCP4 Cloud Remote when you are done.

If CCP4 Cloud was updated or restarted while you worked, you are signed out of it and signed in again when you open the page; your projects are untouched.
