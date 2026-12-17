---
title: Facility settings
audience: all
updated: 17/12/2026
---

Moorhen administrators see **Facility settings** at the bottom of the Settings tab. Only people with the Moorhen administration page see it, and this help page.

## Facility settings {#facility-settings}
These settings are for everyone who uses Moorhen at the facility.

## Default build {#default-build}
The Moorhen version everyone gets unless they choose their own on the Settings tab:
- **Stable**: the released Moorhen version. The usual choice.
- **Dev**: the newest test version, with new features that may not be finished.

Pick one and click **Save**. People who chose their own version keep it. While you view MFF as someone else, this is read-only.

## Folders for everyone {#site-folders}
*Coming with 0.1.26:* folders that every Moorhen user can open files from, on top of their own extra folders. Type one full folder path per line (starting with /); type ~ for each user's own home. At most 20. People only see what their server account may open. Click **Save folders**. **Discard changes** puts back what is saved. Until you save here, the setting made by the server administrator counts. Saving an empty box means there are no folders for everyone.

## CCP4 monomer library folder {#monomer-library}
*Coming with 0.1.26:* the folder Moorhen takes ligand restraints from. Type the full folder path and click **Save folders**. Until you save here, the setting made by the server administrator counts. Saving an empty box means Moorhen uses only the monomers it comes with. After saving, check that the table below says "found".

## Site configuration {#site-settings}
The table shows the server settings and whether they work.
- **Key**: the name of the setting.
- **Set**: whether it has been made.
- **State**: whether it works. "not configured" means that part of Moorhen is off: without the file helper, nobody can open or save server files; without folders, only the users' own extra folders are offered; without the monomer library, Moorhen uses the monomers it comes with.

*Coming with 0.1.26:* the file helper is set by the server administrator, not in MFF. The two folder settings are changed with the boxes above.
