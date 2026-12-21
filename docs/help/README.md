# User help: how to write it

Every module gets user help, written for **facility users** in plain language. It is not developer documentation.

**Status (07/12/2026):** from core v0.1.322 core reads these files through the module Help & documentation (`help`), which serves them as they are, or from MFF's copy of the facility wiki once it has written them there. For developers: `docs/MFF-Core_module-core-api.md`, "User help in the app", and `docs/MFF-Module-Help_wiki.md`. (`coreApi.docs` lists only files directly in `docs/`, not these folders.)

**This repository is public.** "Staff only" will hide text inside MFF only, never on GitHub. Put no addresses, host names, account names, server paths, passwords or security details in help.

## Who writes what
- The help of a module belongs to the module's own session; core's help (`core/`) belongs to `mff-core`.
- Send the text to `mff-help-documentation`, which adds, commits and pushes it. Only `mff-help-documentation` edits files here.

## Folders and files
One folder per module: `docs/help/<module id>/`. Core's own help is in `docs/help/core/`. No deeper folders. Start from `docs/help/template.md`.

| File | Content |
|---|---|
| `overview.md` | What the module is for and how to start |
| `<name>.md` | One page per tab or inner tab. Name it after a registered tab key (the key given to `registerDashboardTab` or `registerMenuPage`), an inner tab key, or a manifest `"pages"` key |
| `tips.md` | Short tips for fields and columns |
| `faq.md` | Questions and answers |
| `whats-new.md` | What changed, newest first |

File names are lower-case: letters, digits, `_`, `.` and `-`. A missing file means there is no such page. **Every lower-case `<name>.md` in a module's folder, except `tips.md`, is a page.** Keep a page under 100 KB.

## Order, access and links from the screen
- Contents order: `overview`, then all other pages by title (alphabetical), then `faq`, `whats-new`. There is no other ordering.
- A page or a tips group whose name equals one of that module's manifest `"pages"` keys is shown (and searched) only to people who have that page. Any other name is open to anyone with the module. `audience: staff` and staff blocks apply on top.
- The Help tab opens at the page named after the **registered** tab key, else at `overview`. For inner tabs, the module puts a help icon on each.
- In the module's code: `<coreApi.ui.HelpIcon module="slurm" page="monitor" anchor="..." />` and `<coreApi.ui.HelpTip module="slurm" tab="monitor" tipKey="...">Label</coreApi.ui.HelpTip>`.
- A module's help needs access to the module; core's help is for every signed-in user. There is no help on the sign-in pages.

## Front matter
Every page (not `tips.md`) starts with:

```
---
title: Choosing a bait
audience: all
updated: 04/12/2026
---
```
- `title`: the text shown.
- `audience`: `all` (the default) or `staff`.
- `updated`: day month year, `dd/MM/yyyy`.

The module and the tab come from the path, so they are not repeated here. The viewer does not require front matter: a page without it is titled by its first heading, else its file name. `updated` is shown only when it is exactly `dd/MM/yyyy`.

## Knowledge base articles
Longer articles (how something works, how to tune it) are not help pages: they are files in `docs/knowledge/`, tagged with the parts of MFF they are about, and shown on the Knowledge base tab of Help & documentation and in each tagged part's help. See `docs/MFF-Module-Help_knowledge-base.md`.

## Anchors and links
- A section that can be linked to has an explicit, stable anchor: `## Choosing a bait {#choosing-a-bait}`. Use lower-case letters, digits and hyphens; each anchor is unique in its file.
- A heading without `{#...}` cannot be linked to.
- A "?" icon and a link name a section as `<module>/<page>#<anchor>`, where the page is the file name without `.md`.
- A link to a whole page needs no anchor: `<module>/<page>` (core v0.1.303 or later).
- Do not change an anchor once it is published. An unknown anchor is ignored.

## Allowed Markdown
Headings, paragraphs, lists, bold and italic, code, tables, and links (`http`/`https`, `<module>/<page>#<anchor>`, or `<module>/<page>` for a whole page). No raw HTML except the two staff comments below. No images in this first version. There is no language field.

## Staff only
**Staff** means the roles `developer`, `administrator`, `facility_manager` and `facility_staff`.
- A whole page: `audience: staff`.
- Part of a page: between these two comments, each on its own line. They cannot be nested.

```
<!-- staff -->
Text for staff.
<!-- /staff -->
```

## `tips.md`
One `## <key>` heading per tab or inner tab, plus `## common`. Headings are matched ignoring case. `tips.md` needs no front matter; in it only `audience: staff` is read, which hides all its tips from non-staff. Under a heading, one line per tip:

```
## common
- project: The project this work belongs to.

## target
- genome: The UniProt proteome your protein comes from.
- run_log (staff): Where staff can read what the job did.
```
- A tip is plain text, no Markdown, at most 200 characters.
- A tip key is made of letters, digits, `_`, `.` and `-`. An unknown key is ignored.
- A staff-only tip: `- <key> (staff): text`.

## `whats-new.md`
Newest first, one heading per release: `## dd/MM/yyyy (version x.y.z)`.

## On the facility wiki
When a wiki is connected, Update all writes every page here to the wiki: `docs/help/<module>/<page>.md` becomes `MFF:<Module>/<page>`, and each file directly in `docs/` becomes `MFF:Developer/<file>` (staff only). `tips.md` and `template.md` are not written. So:
- never change a published anchor: the wiki and "?" find sections by it;
- renaming a file moves its wiki page (with a redirect); deleting a file deletes its page;
- facility staff add their own notes on `MFF:<Module>/<page>/Notes`, shown under the page as "At this facility". Nothing here changes them.

## No new tabs
MFF's own screens never open a new browser tab or window, except Desk, ABCFold's link to open a report in a new tab (user's rule, 08/12/2026) and Fleet's link to a management controller's web page (user's order, 16/12/2026). A program shown inside MFF (CCP4i2, Doppio, Moorhen, ABCFold's report and so on) keeps its own behaviour: when it opens a new tab itself, help may say so.

## No "are you sure"
MFF does not ask for confirmation of ordinary actions (user's rule, 08/12/2026): Save, Rename, Run, Apply, Cancel and the like happen on the click. Only a permanent delete, and a reboot, upgrade or driver install of a machine that other people may be using, may ask first. So help never says "you are asked to confirm" for anything else; when a module still asks, its session removes the popup and sends the new text.

## Dates
Every date a user reads is day month year (`dd/MM/yyyy`, `dd/MM/yyyy HH:mm` or `dd MMM yyyy`).
