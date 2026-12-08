---
title: The Wiki tab
audience: all
updated: 08/12/2026
---

For people given the **Wiki** page on MFF's Access page (developers and administrators always), once the facility wiki is connected. It shows how MFF's documentation was written to the wiki, the pages people changed on the wiki since, and the pages changed through MFF.

## How the documentation gets to the wiki {#how}
MFF's help and developer documentation are written to the wiki when an administrator runs **Update all** (or updates Help & documentation):
- a new help page creates its wiki page, a changed one updates it, a removed one deletes it, a renamed one moves it and leaves a redirect;
- a page someone changed on the wiki is left as it is: see [Edited on the wiki](help/wiki#edited);
- no page is locked: everyone with **Edit wiki** can change them;
- help pages go to `MFF:<part of MFF>/<page>`, developer documentation to `MFF:Developer/<file>`, which is staff only;
- the update is finished only once this is done, and lists anything that failed.

The first time, every page is written.

## Last run {#last-run}
When the documentation was last written, by an update or by **Write again**, and how many pages were created, updated, moved, deleted or left unchanged.

## What failed {#failed}
Each file or page that could not be written, and why. A common reason: a page with the same title was already on the wiki, made by someone else. MFF never writes over such a page. Rename or move it on the wiki, then press **Write again**.

## Write again {#write-again}
Writes the documentation to the wiki now: what failed, and anything changed since. Pages already up to date are not written again. It can take a few minutes the first time; the tab shows **Writing...** until it ends.

The button is greyed out while a run is going, or when writing to the wiki is turned off on this MFF; a line under it says which.

## Edited on the wiki, differs from the docs {#edited}
The pages MFF wrote from its documentation that someone changed afterwards, on the wiki or with **Edit this page**: the page, its documentation file, who changed it last and when. Updates leave these pages as they are, so a person's change is never lost.

- Bring the change into the documentation. Once the documentation says the same, the page is MFF's again and leaves this list.
- Or press **Write the docs over it** to replace the page with what the documentation says. The change made on the wiki stays in the page's history.
- "no longer in the docs": the file was removed or renamed. The page stays on the wiki until someone deletes it there.

## MFF's copy {#copy}
MFF keeps a copy of the wiki, read again every 15 minutes and right after a page is saved in MFF. If the wiki cannot be reached, everyone reads that copy and a note says so. Pages cannot be saved while the wiki is down.

## Edits saved in MFF {#edits}
Every page saved through MFF: when, which page, a new page or a change, who saved it and what they said they changed. Use the arrows in a column heading to sort.
