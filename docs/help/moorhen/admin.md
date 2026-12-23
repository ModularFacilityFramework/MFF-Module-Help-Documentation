---
title: Facility settings
audience: all
updated: 23/12/2026
---

Moorhen administrators see **Facility settings** at the bottom of the Settings tab. Only people with the Moorhen administration page see it, and this help page.

## Facility settings {#facility-settings}
These settings are for everyone who uses Moorhen at the facility.

## Default build {#default-build}
The Moorhen version everyone gets unless they choose their own on the Settings tab:
- **Stable**: the released Moorhen version. The usual choice.
- **Dev**: the newest test version, with new features that may not be finished.

Pick one and click **Save**. People who chose their own version keep it. While you view MFF as someone else, this is read-only.

## Site configuration {#site-settings}
The table shows the server settings that the server administrator makes when the module is installed. They are read-only here.
- **Key**: the name of the setting.
- **Set**: whether it has been made.
- **State**: whether it works. "not configured" means the setting has not been made, and that part of Moorhen is off: without the file helper, nobody can open or save server files; without folders, only the users' own extra folders are offered; without the monomer library, Moorhen uses the monomers it comes with.

To change these, ask the server administrator. They are not changed in MFF.

## In the daily report {#daily-report}
Moorhen adds one line to MFF's daily report. It says when the file helper, a Moorhen version, one of the shared folders or the monomer library is missing or cannot be used, with what the server administrator has to do, and links to this page. When all is well it says how many times Moorhen was opened, by how many people, and how many models were saved to the server that day. On a day with no use it says nothing.
