---
title: Config
audience: all
updated: 08/12/2026
---

Edit the cluster's configuration files. You see this tab if it has been given to you on the Access page; administrators and developers always do. A mistake here can affect every job, so read each review carefully.

## What to do {#config-change}
1. Choose the file and make your edit.
2. Press **Review changes**. Nothing is changed yet.
3. Read the differences and warnings. Choose **How to apply** if you want something other than Automatic, then press **Apply to the cluster**. The change starts at once.
4. Keep the page open until the result appears. It can take several minutes.

The previous file is saved first. If the cluster is not healthy afterwards, it is put back automatically.

## History {#config-history}
The history has a search box. Type in the search box to show only the rows that contain what you typed. It searches every column. What you typed is kept for next time.

**Details** shows who changed what and each step. **Restore the version before this change** puts that version back at once. Some settings cannot be changed here.

## If something goes wrong {#config-problems}
- **rolled_back**: the change failed and the previous file was restored.
- **rollback_failed** or **interrupted**: check the cluster by hand before doing anything else.
- "is still being applied": a change is still running. Press **Reload from controller** to see how it ends.
