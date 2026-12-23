---
title: Modules, database and testers
audience: staff
updated: 23/12/2026
---

Under **Setup**, **Preferences**. These actions are for developers and administrators.

## Modules {#modules}
- **Sync** reads the list again.
- **Update all** updates every module that has a new version or an unfinished update, with a database backup first, then one rebuild and one restart. While it runs, the page shows each step: which module is being installed, building the frontend, switching the site, restarting the backend, reloading, with how long the step has taken. If the server does not answer for a moment, the page says so and keeps trying. When the update has finished, MFF reloads by itself; other open MFF pages follow within about a minute. If something failed, the error stays on the Modules page and that page does not reload.
- Each module's line tells its real state. A module whose files are on the server but that was never installed reads **Not installed**, with an **Install** button. While MFF is working on a module its line reads **Installing...** (in the list of modules to install) or **Updating...** (in the list of installed ones). **Install failed** and **Update failed** appear only when a job really failed, and they show that job's own error. Any other open point reads **Update not finished**, with the reason in plain words.
- A module that sits under another one in the menu (Doppio, CREMP, TEMControl and cryoSPARC under CryoEM; Scouteum, Guida-MX, CrystalEye, CCP4i2, XChem and CCP4 Cloud under MX) only has its menu entry there. It is installed, updated and removed on its own, and it works even if the other module is not installed.
- If an update reports local changes, ask whoever looks after the server.
- **Edit access** says who may use a module: see [Access](core/access). Desk is private. Only the accounts named for it can see it; developers and administrators do not have it by themselves. Its line shows **Private** and cannot be changed here.
- **Available to install** lists modules that can be added.
- Removing a module deletes its data. Take a backup and be sure before you do it.

## Database {#database}
Shows the state of each database, applies additions to it and takes backups. Applying additions does not remove or change what is already stored.

Not up to date means the database lacks something the module's schema file names; report it to whoever maintains the module.

## Testers {#testers}
Only on training sites (**Add testers** opens a window): one switch opens or closes sign-in for all the ready-made tester accounts. Other accounts are not affected.
