# CrystalEye module: projects

Module `crystaleye`. Needs core v0.1.227 or later and `"requires": ["science"]`. A plate is linked to a Science project (see "Plate links"). Not deployed.

## Page
- From module 0.1.47 the page is only CrystalEye's own window: core's ScreenHost with app `crystaleye`, screen `mainwindow`, the desktop program's window drawn from its screens (left panel; views Plate map, Whole plate picture, Drop, Imaging history, Drop information, Plate list, Location; Tools > Setup with Plate links and Scoring). The manifest's `nucleoScreens` lists the 12 screens (`mainwindow`, `setupwindow`, `leftpanel`, `platemapview`, `wholeplateview`, `dropview`, `historyview`, `dropinfoview`, `platelistview`, `locationview`, `platelinksview`, `scoringview`) for the page `plates`. It needs a core with ScreenHost and Nucleo grants for all 12 screens. The tab came in 0.1.46.
- "RockMaker users" stays as a second tab, for administrators (page `rockmaker_users`).
- Removed in 0.1.47: the hand-built (React) Plates and Setup tabs, and with them `coreApi.ui.ProjectTabs` (`rememberAs="crystaleye.dashboard"`) on this page. `MFF-Module-Crystaleye_views.md` describes them as they were.
- Page access is core's Access page only (module 0.1.42): the manifest declares the pages `plates` (`openByDefault`), `setup` and `rockmaker_users`, and every route checks `coreApi.requirePage`. The plate-link routes need `setup`; `/user-map` needs `rockmaker_users`. Developers and administrators always have every page. CrystalEye's tools still decide who may save the scoring setup or the user map. The old Page Access tab, the table `crystaleye_page_access`, the routes `/page-access*` and `GET /user-map/can-edit` no longer exist. From module 0.1.44 (core v0.1.328) the manifest has `"accessLevels": true` and `setup` and `rockmaker_users` are `"admin": true`: `GET` routes need read, all others write, and the screens hide edit controls when `useModuleAccess().canWrite(page)` is false (`frontend/components/access.js`).
- Routes deleted in 0.1.47: `GET /crystaleye/plates`, `GET /crystaleye/view/plate`, `/view/conditions`, `/view/location`, `/view/setup` and `PUT /crystaleye/setup/scoring`. `GET /crystaleye/setup/plate-links`, `POST /crystaleye/plate-links/folder` and `POST /crystaleye/plate-links/unlink` are no longer used by any screen but stay for now.
- There are no create forms yet. When there are, they go inside `coreApi.ui.ProjectTask` and follow `selection.canCreate`.

## Menu

CrystalEye registers its left-menu entry with `underModule: 'mx'`. The module does not require MX.

With core v0.1.240 or later:
- A user who sees MX reaches CrystalEye through the entry directly below MX (`/crystaleye`). CrystalEye then has no Dashboard tab and no sidebar shortcut for its tab.
- A link to `/dashboard?tab=crystaleye` (such as a notification link) opens `/crystaleye` and keeps the other query parameters. A remembered Dashboard tab does not redirect.
- A user who does not see MX keeps the Dashboard tab and an ordinary menu entry.

The exact rules for `underModule` are in MFF-Core_module-ui-guide.md.

## Plate links (v0.1.14, list routes from v0.1.15, not deployed)
Which MFF project a crystallisation plate belongs to is kept in the module's table `crystaleye_plate_links`: one row per plate barcode, so one project at a time. The plates themselves stay in RockMaker/RockImager. The project's plate list in CrystalEye shows the linked plates. In the Project template a person sees only the plates they linked, unless they own it or are an administrator or developer. For who sees a plate's details (v0.1.26), see "Who sees a plate's details" in `MFF-Module-Crystaleye_views.md`.

Columns: `barcode`, `rockmaker_plate_id`, `project_id` (MFF project id, not the P-0001 number), `source` (`folder` | `plate` | `mx_request`), `source_ref` (folder: `"<RockMaker TreeNode.ID>:<readable path>"`; mx_request: MX's request id), `linked_by` (MFF user id; empty when a desktop tool wrote the row), `linked_by_name`, `linked_at`, `removed_at`, `removed_by_name`. Times are UTC. Rows are never deleted. The CrystalEye desktop tools are to write the same table through Nucleo (not built). Their writes do not update Science's project item list; how else they differ from MFF's own: see the internal notes.

**Which link replaces which:** a folder link (bulk) never replaces a plate or mx_request link to another project. A plate link (by hand) replaces any link to another project. An mx_request link replaces folder and plate links, never another request's.

**Routes for people with the `setup` page**, who also need write access to the target project and to the project a plate is moved or removed from:
- `GET /crystaleye/plate-links?projectId=&source=`
- `POST /crystaleye/plate-links` `{projectId, source: "folder"|"plate", folder: {id, path} (folder only), plates: [{barcode, rockmakerPlateId?}]}`, at most 500 plates
- `DELETE /crystaleye/plate-links/:barcode`
- Further `setup` routes for the web setup screen: see "Plate links setup screen (web)".

Links to archived projects and to the Project template are refused.

**Routes for the MX module only** (MX's tab is named "Register plate for imaging"; MX lists `crystaleye` in `"requires"` and uses `coreApi.callModule`; MX decides who may fulfil a request):
- `POST /external/plate-links` `{requestId, projectId, requesterUserId, plates: [{barcode, rockmakerPlateId?}]}`, at most 100 plates. The requester must be able to write in the project; the calling user is recorded as `linked_by`.
- `GET /external/plate-links?requestId=`
- `DELETE /external/plate-links/:barcode?requestId=` (only the link that request made)

Answers: `{linked: [barcode], skipped: [{barcode, reason, projectId}], itemsNotUpdated}`. Reasons: `linked_individually`, `in_another_request`, `no_write_access_to_current_project`.

## Plate links setup screen (web) (v0.1.20 to v0.1.46; screen removed in 0.1.47, routes kept for now)
CrystalEye module, "Setup" tab, page "Plate links" (removed in 0.1.47; plate links are now in the window's Tools > Setup). Shown to people with the `setup` page. It does not follow the project tabs at the top.

From v0.1.26 the folders and plates are read live from RockMaker. A user whom CrystalEye's tools do not count as staff is listed their own plates only (staff: see "Who sees a plate's details" in `MFF-Module-Crystaleye_views.md`). If RockMaker cannot be read, linked plates are still shown.

- Left: the RockMaker folder tree with a search box. Each folder shows its number of plates (subfolders included) and its project(s): "P-0007", "P-0007 (2 of 3)" or "2 projects".
- Right: the plates of the chosen folder and its subfolders (all plates when none is chosen), searchable over every column and sortable: barcode, name, owner, folder, created, MFF project, how linked ("Folder", "This plate", "MX request"). At most 1000 rows are drawn; search or choose a folder to see the rest.
- Bottom: a searchable, sortable list of the projects that take plates (writable by you, not archived, not the Project template) and the buttons "Link folder", "Link selected plates", "Unlink". The last two act only on ticked plates that are in the table. No confirmation is asked.
- Kept per user: chosen folder, open folders, the three searches, ticked plates, chosen project, and the sort of both tables.
- Dates are shown `dd/MM/yyyy` through core's `coreApi.dates` (core 0.1.247 or later); on an older core the screen leaves dates blank and says so.

Routes (page `setup`):
- `GET /crystaleye/setup/plate-links` -> `{ folders:[{id,parentId,name,path}], plates:[{barcode,rockmakerPlateId,name,ownerName,folderId,folderPath,createdAt,link|null}], listedAt, listError, seesAllPlates, projects:[{id,number,title,ownerLabel,takesPlates}] }`. From v0.1.26: `listedAt` is the time RockMaker was read for this answer (an API value, ISO 8601 UTC). It is null when RockMaker could not be read, and `listError` `{error, reason}` then says why; `listError` is null otherwise. `listedAt` can also be null if the tools' answer carries no read time. `seesAllPlates` is true only when the list was read and CrystalEye's tools count the caller as staff; otherwise false.
- `POST /crystaleye/plate-links/folder` `{ projectId, folderId }` -> `{ linked, skipped, itemsNotUpdated, itemsPending? }`. Links every plate in the folder and its subfolders, as listed live from RockMaker (v0.1.26), as a folder link; plates linked one by one or by an MX request keep their project (reason `linked_individually`); barcodes that cannot be linked are skipped (`invalid_barcode`). 404 unknown folder; 400 no plates or more than 5000.
- `POST /crystaleye/plate-links/unlink` `{ barcodes: 1-500 }` -> `{ unlinked, skipped:[{barcode,reason,projectId}], itemsNotUpdated, itemsPending? }`. Reasons: `not_linked`, `no_write_access_to_current_project`, `changed_meanwhile`.
- Link and unlink calls that change more than 100 Science project listings now answer first and finish the listings afterwards; `itemsPending` says how many. This also applies to `POST /crystaleye/plate-links`.

From v0.1.26 no copy of RockMaker's plates and folders is used. The tables `crystaleye_plates` and `crystaleye_folders` remain, unused.

## Plate format and screen lists (for MX), read live from RockMaker (v0.1.21, not deployed)
CrystalEye does not copy or store these lists. Each call to its routes runs a Nucleo quick request through `coreApi.nucleo.quick` (needs core 0.1.246 or later), for the calling user. The module manifest declares them under `"nucleoQuick"`: app `crystaleye`, requests `formats.list`, `screens.list`, `barcode.check`. Nucleo 0.15.0 or later must also allow them (server setup). v0.1.26 uses more quick requests: see "Needs" in `MFF-Module-Crystaleye_views.md`.

Routes, callable only by the MX module:
- `GET /crystaleye/external/containers` -> `{ containers:[{id,name,rows,columns,drops}], listedAt }`. Formats that RockMaker has disabled or that take no drop are left out.
- `GET /crystaleye/external/screens` -> `{ screens:[{id,name,folder}], listedAt }`. Screen names repeat between folders, so show the folder too.
- `GET /crystaleye/external/barcode-check?barcode=` -> `{ exists, plates:[{barcode,rockmakerPlateId,format}], checkedAt }`. RockMaker ignores case and may have more than one plate for a barcode; link a plate under the returned barcode. `exists` false does not mean the barcode is free. The plate's owner is not returned. 400 for a barcode that is not 1-64 of `A-Z a-z 0-9 _ . -` (but not just `.` or `..`).

`listedAt` and `checkedAt` are when RockMaker was read. A failed read answers 503 (Nucleo not set up or unreachable, or core too old) or 502 (any other failure) with `{ error, reason }`, never an empty list.

## Scores, crystal marks and scoring setup (v0.1.17, not deployed)
Three tables for the CrystalEye desktop window, which is to write them through Nucleo (not built yet). Manual scoring and crystal marking are not in MFF yet. The scoring setup has a page and routes from v0.1.26 (see `MFF-Module-Crystaleye_views.md`). Rows are never deleted; times are UTC.
- `crystaleye_drop_scores`: one row per score a person gives, only ever added (level 0-9, the level's description at the time, the drop, imaging batch, imaging type and picture seen, who and when). A drop's manual result in a batch is its newest row.
- `crystaleye_crystal_marks`: one row per crystal marked on a picture (position as fractions of width and height, crystal number within the drop, sample name, who and when; removal is recorded, not deleted). Crystal numbers are not guaranteed unique if two people mark the same drop at the same moment.
- `crystaleye_setup`: one row, "default", shared by the desktop window and the module: a JSON document with the score list (0-9, descriptions and colours), the colour threshold and the mapping of each scoring model's results to the list. With no row, the window's built-in default applies. A level's description is at most 64 characters, because it is stored with each score; anything that edits the setup must enforce this.

Each mapping of a model's result also says whether it is scaled. For the heat map and a drop's best score, a scaled result counts as 9 x the model's own score value (kept within 0-9); otherwise it counts as the mapped level, which also gives the colour of a single result. In the desktop window the heat map is a continuous ramp over 0-9 (`#ffffb2`, `#fecc5c`, `#fd8d3c`, `#f03b20`, `#bd0026`), with no colour below the threshold. This is as reported by the desktop window's session. For the module's own plate map, see "Plate map" in `MFF-Module-Crystaleye_views.md`.

## Imaging e-mails (v0.1.50)
- Job `backend/services/inspectionMail.js`: a timer every 5 minutes, first run 60 s after start. From v0.1.52 it reads completed imagings directly from the Formulatrix databases, read-only (`backend/services/rockmakerSource.js`, package `mssql`), so CrystalEye need not be running. Completed means the imager finished the imaging normally, at least 3 minutes ago. (v0.1.50 and v0.1.51 asked Nucleo through the manifest's `nucleoQuick` `inspections.completed`; that entry is gone.) It e-mails the plate owner at the owner's address in RockMaker (no MFF matching), one e-mail per imaging: plate name and barcode, imaging date and time, number of images, link to the CrystalEye page.
- `crystaleye_mail_state`: one row, name `cursor`. It holds the completion time (UTC, ISO) up to which the job has listed inspections. It is set to the time of the first run, so older imagings are not sent, then moves to the newest inspection seen. Each check starts 1 hour before the cursor, so an imaging written late is still found.
- `crystaleye_mail_state` row `test_to` (v0.1.51): the test address. Missing means the e-mail of the first active developer account; `''` means the plate owners. With an address, every e-mail goes only there, with the subject starting "[TEST for <owner's address>]" and the text saying who it would have gone to.
- `crystaleye_mail_log`: one row per e-mail (sent, imaged, plate, barcode, images, `owner_email` (the owner's address in RockMaker), `to_email` (who it was really sent to), state Sent or Failed with the reason). Its unique inspection id stops a repeat. An owner with no address in RockMaker is logged as Failed. A failed e-mail is not tried again.
- Route `GET /api/crystaleye/mail-log` (page `sent_emails`): the log for the **Sent e-mails** tab. From v0.1.51 it also returns `test: { address, isDefault }`.
- Route `PUT /api/crystaleye/mail-test` `{ address }` (v0.1.51): sets the test address; `''` sends to the plate owners.

### Formulatrix connection (v0.1.52)
- Routes `GET` and `PUT /api/crystaleye/formulatrix` (page `setup`): the connection settings for the **Setup** tab, with the last check.
- Settings: rows `fx_host`, `fx_port`, `fx_user`, `fx_rockmaker_db`, `fx_imager_db` and `last_run` in `crystaleye_mail_state` (`backend/services/formulatrixSettings.js`).
- Password: `coreApi.secrets` key `formulatrix_password` (core v0.1.350). Never sent to the browser; an empty password on save keeps the current one.
- The login needs SELECT only:
  - RockMaker: `Plate`, `Experiment`, `TreeNode`, `ExperimentPlate`, `ImagingTask`, `ImageBatch`, `CaptureResult`, `Users` (`ID`, `Name`, `EmailAddress`).
  - RockImager: `ImagingLog`.
- Dependency: `mssql` (under `"dependencies"` in `package.json`).

## User names in the tables
The tables name people by MFF username. With core v0.1.327 a rename updates them all (`backend/services/userRename.js`); a new name over 64 characters is refused.

## Backend
- Deleted in 0.1.47: `GET /api/crystaleye/plates?projectId=N` (signed in) returns `{ projectId, project, canWrite, plates }` (`plates`: the linked plates; from v0.1.26 with facts for each plate, and the answer also has `factsError`). 400 for a bad id; 404 when the user cannot read the project (`coreApi.projects.access`); 503 when projects are not available.
- When plate creation is added, the server must check: `access.can_write`, the project is neither `is_template` nor archived, and `coreApi.projects.hasWritableProject(req.user)`. In the Project template a person must see only their own plates, unless they own it or are an administrator or developer.

## Project items
- `backend/services/projectItems.js` registers (`item_type` `plate`, link `/dashboard?tab=crystaleye`) and removes plate items through Science's `/external` routes (`docs/MFF-Module-Science_projects.md`).
