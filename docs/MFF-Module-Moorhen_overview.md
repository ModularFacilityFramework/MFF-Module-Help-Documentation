# Moorhen module (`moorhen`)

Module `moorhen`, v0.1.32. Moorhen (https://moorhen.org), the Coot-based molecular graphics program for the web, running in MFF **as the signed-in user**, inside a project. Needs MFF-core 0.1.406 or later.

## Where it is
- A **Moorhen** tab on the Dashboard and a **Moorhen** entry in the left sidebar (the same page). Both are kept.
- Two tabs (core's shared tab style):
  - **Moorhen**: the project picker (core's `ProjectTabs`), and under it the full Moorhen app, opened at once in the chosen project. The chosen project is kept per user.
  - **Settings**: see "Settings tab" below.
- While Moorhen starts, one status line shows each step, or the error in plain words (for example when the page does not start within 20 s). If no project is selected, it says "Choose a project above to open Moorhen in it."
- The page is registered as a viewer with Focus mode: Moorhen fills the page under MFF's bars; F or the Focus button hides the bars.

## How Moorhen is shown
- Moorhen runs **inside MFF's own address**, served by the module's own backend routes under `/moorhen/viewer/...` (the page, Moorhen's scripts, WebAssembly and assets from the installed npm packages, and the user's files). There is no second address or port, and no CORS.
- The MFF page shows it in an `<iframe>`. The browser cannot add MFF's access-token header to what the frame loads, so the page first asks the module for a one-use link; opening it sets an HttpOnly cookie (`moorhen_viewer`) that signs the frame in. Core runs the module's own sign-in check (`registerIdentifiedRoute('/viewer')`) on every `/viewer` request, then its usual module and page checks. Signing out of MFF ends the user's Moorhen windows (`onUserSignOut`). A window ends after 8 hours.
- Every `/viewer` response (and only those) carries the headers Moorhen's WebAssembly threads need: `Document-Isolation-Policy: isolate-and-require-corp`, `Cross-Origin-Embedder-Policy: require-corp`, `Cross-Origin-Resource-Policy: same-origin`, and a Content-Security-Policy. The module sends no `Cross-Origin-Opener-Policy`. The web server must pass these through unchanged.
- Browsers: Chrome, Edge and other Chromium-based browsers run Moorhen inside the MFF page. In Firefox and Safari the Moorhen tab shows one line, "This browser cannot run Moorhen inside MFF. Use Chrome, Edge or another Chromium-based browser." Moorhen is never opened in a tab of its own.
- The page follows MFF's light and dark theme (core's colour variables are sent to the Moorhen page).

## Using it
- Everything in Moorhen's own menus works as on moorhen.org. MFF adds **File > Open from server…** and **File > Save to server…**.
- **Open from server…** browses your home folder, the folders everyone may open from (`MODULE_MOORHEN_ROOTS`) and your own extra folders. It opens models (`.pdb .ent .cif .mmcif`), maps (`.map .mrc .ccp4`, also `.gz`) and `.mtz` files. Hidden files are not listed; a folder shows at most 2000 entries.
- **Save to server…** saves a model (mmCIF or PDB, up to 200 MB) as a **new** file in the folder last opened. It never replaces a file and Moorhen never deletes one.
- Files are opened and saved **as your own server account** (the MFF username is the Unix account), through a root-owned helper.
- **The session is kept in the project**, for each user and project: when Moorhen starts, about a second after each change, and whenever Moorhen loses focus (a click elsewhere, another MFF page, another browser tab or window). It comes back by itself the next time. Moorhen's own backups (up to 1 GB per project, one backup up to 300 MB) are also kept on the server for the user and project, listed in Moorhen's backup menu; the kept session shows there as "Kept by MFF when you left Moorhen".
- **Opening models from another module**: another module (AlphaPulldown's **Open in Moorhen** buttons) sends the models to the server (`POST /moorhen/open-files`, at most 50 models and 200 MB together, kept in memory only until used) and goes to `/moorhen?open=<id>`. The page chooses the project of the waiting models, takes the id out of the address and hands it to the Moorhen window, which adds the models to what is open. If they are no longer waiting: "These models are no longer waiting. Use the button again."
- The project lists Moorhen's work as items (Science's project page and the counts on the project tabs): one **session** item, once a window has opened a server file or saved a model, and one **model** item per saved model, with its path. Who sees them follows the project's sharing. The items are recorded with core's `callModuleAsUser` to the projects module.
- Page access is core's Access page only: page `view` (use Moorhen; with read-only level the user can open and look, but not save, keep backups or change settings) and page `admin` (facility settings). While an administrator views MFF as someone else, Moorhen cannot be opened and Settings is read-only.
- If a project is deleted or unshared, saving there is refused and the user's Moorhen work in it is listed on the Settings tab, marked "(project deleted)". Nothing is deleted.

## Settings tab
- **Everyone** (page `view`):
  - **Moorhen build you use**: facility default, Stable or Dev (kept per user).
  - Server account line, the folders for everyone, and **Your own extra folders** (up to 10 absolute paths, opened as your own account; **Save my folders**, **Discard changes**; a half-typed list is kept).
  - A link to the Moorhen documentation (a dated copy on this server, opened in the same tab).
  - **Your Moorhen work in projects that are gone**: a table (Project, What, Details, Date) with core's search box above it and sortable columns; shown only when there is something to list.
- **Administrators** (page `admin`): **Facility settings**: the facility's **Default build** (Stable or Dev; **Save**), and a read-only, sortable table of the site configuration (Key, Set, State).
- The two builds: Stable is npm `moorhen` 1.1.6 (the release moorhen.org serves) and Dev is npm `moorhen@1.2.0-beta.0` (the newest pre-release), installed with the module and served by MFF; nothing is loaded from moorhen.org.

## Site configuration
Core's `.env`, set by the server administrator and read with `getModuleConfig`:
- `MODULE_MOORHEN_HELPER_PATH`: the installed file helper. Unset: server files are off.
- `MODULE_MOORHEN_ROOTS`: folders everyone may open from, comma-separated; `~` is each user's own home. Unset: users have only their own extra folders.
- `MODULE_MOORHEN_MONOMER_LIBRARY`: the CCP4 monomer library folder (ligand restraints). Unset: Moorhen's bundled monomers only.
- Without a value, the app says "not configured"; nothing is guessed. These are set only in core's `.env`, not in the app.

## Daily report
Moorhen registers its part of core's daily report (`registerDailyReport`, area "data"):
- a **problem** when the file helper is not installed or no Moorhen build is installed (with the need: "Server administrator: install the Moorhen file helper and set MODULE_MOORHEN_HELPER_PATH.");
- a **watch** when only one build is missing, a folder for everyone does not exist on the server, or the monomer library is set but cannot be used;
- otherwise, if Moorhen was used that day, a sentence such as "Moorhen was opened 5 times by 3 people, and 2 models were saved to the server." (light ok);
- nothing (null) on a quiet day.
Each problem links to the Moorhen page.

## Server setup
- **Apps address**: not used. Moorhen is served on MFF's own address (see "How Moorhen is shown").
- **File helper**: a small program installed by root, once per helper version, so that files are opened and saved as the user. The install commands, the sudo rule it needs and the checks it makes: see the internal notes. The module README gives the checksum of each helper version.
- **Identity**: the MFF username is the Unix account (`getent`); see the internal notes.

## Updating Moorhen
1. In the module repo: `npm install moorhen@<version>` (Stable) or `npm install moorhen-dev@npm:moorhen@<version>` (Dev).
2. Commit `package.json` and `package-lock.json`.
3. Update the module in MFF.

`npm run moorhen:check` lists what npm offers. `npm run moorhen:docs` refreshes the documentation copy.
