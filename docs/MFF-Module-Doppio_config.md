# doppio module configuration

For module version 0.1.96. Serves CCP-EM Doppio's own web interface inside MFF. Doppio's interface runs on the MFF server; its jobs go to SLURM. Moorhen (Doppio's 3D viewer) is left out of this work.

**Not yet run on a real MFF core.** Tested on 01/12/2026 with Doppio 1.6.0b1, the module's real backend and database tables, and a stand-in for core with two web addresses on one machine.

## Configuration

One `coreApi.getModuleConfig()` call in `register(coreApi)` gives the database credentials (`backend/config/database.js`), which core's provisioner writes on Install. The one other setting is `MODULE_DOPPIO_PATH` in core's `.env`: the full path of the Doppio installation (the folder holding `app/doppio-web`), for example `MODULE_DOPPIO_PATH=/path/to/doppio_1.6.0b1` (for the real path, see the internal notes). The manifest's `config` list names it as `PATH`. Restart the backend after changing it. Without it Doppio cannot be started. `MODULE_DOPPIO_LOAD_CMD` and `MODULE_DOPPIO_BIN` are no longer read. The server also needs a one-time set-up by an administrator: see the internal notes. The module never reads a config file of its own.

The manifest has `"requires": ["science"]`, `"actsAsUsers": true`, `"identifiedRoutes": [{ "path": "/app", "origin": "apps" }]`, `"accessLevels": true` and `"pages": [{ "key": "setup", "label": "Doppio setup", "admin": true }]`. `slurm` is not required. Doppio’s interface is shown through core’s shared embedded program (`coreApi.createEmbeddedApp`, path `/app`, core 0.1.419 or later; see MFF-Core_module-core-api.md, "A program shown inside MFF"); the module has no proxy, ticket or frame code of its own.

## What core must provide

A separate web address for Doppio's pages: `coreApi.appsOrigin` and manifest `"origin": "apps"`, core 0.1.255 or later (see MFF-Core_module-core-api.md, "A second address for proxied applications"). Core 0.1.419 or later is also needed for the embedded program. Without it nothing can be started or opened, and the Doppio tab says so.

## The Doppio window

One Dashboard tab, "Doppio", with its own tabs "Doppio" and "Doppio setup" (the chosen one is saved per user, `doppio.view`). The "Doppio setup" tab is shown only to users who have the module's `setup` page (core's Access page; developers and administrators always); others see no tab bar. Doppio setup is not an entry in core's menu.

- **Doppio:** no buttons, no status line and no reload button; only the help icon. Opening the page calls `POST /doppio/server/start`, which starts the person's Doppio or returns the one already starting or running. The page shows "Starting Doppio..." and polls `GET /doppio/server` (every 3 s while starting, every 15 s while running). Once running, it shows Doppio's interface in core's `coreApi.ui.EmbeddedApp` frame (ticket route `POST /doppio/app-ticket`, core's). A fault is shown in the page in plain words: no account on the server, not set up, failed to start, or Doppio cannot be opened on this server yet. A failed launch reads "Doppio could not be started: <reason>.", a Doppio that ended reads e.g. "Doppio is no longer running." or "Stopped because your user name changed.", and MFF running as root reads "Doppio is not started by an MFF that runs as root." A failed or stopped Doppio is started again by opening the page again.
- **Doppio setup:** how Doppio is run and the one setting (when an unused one stops). If the server is not set up for Doppio, the Doppio tab says why. Unsaved edits are kept per user (`doppio.settings.draft`). Who can use Doppio is core's module access.

While Doppio is shown in the frame, the module holds off core's automatic page reload after an update (`coreApi.useHoldReload`, core 0.1.266), because MFF cannot see whether Doppio holds unsaved work. From core 0.1.342 that reload is silent and nothing overrides the hold: the page reloads once the hold ends. The hold ends when the frame is no longer shown, for example on the Doppio setup tab or once Doppio has stopped (the page then says so; opening the page again starts it). On an older core nothing changes.

Not tried with the embedded program (core's frame): whether an HTML report in a job's results shows all its files, and whether Moorhen works.

| Setting | Default | Meaning |
|---|---|---|
| Stop an unused Doppio | after 12 hours | Never, or after 1, 4, 12, 24 or 72 hours without use. It is not stopped while a process Doppio started on this server is still running |

The settings are kept in table `doppio_settings`. Job settings saved by earlier versions are ignored.

## One Doppio per user

`doppio-web` runs on the MFF server, under the user's own account on that server (how it is chosen: see the internal notes). Everyone who has been given the Doppio module can start their own; no developer role is needed. It is never started by a backend running as root. Linux only.

Nothing starts for an account below uid 1000, or for any account that is not the person's own user name (as before: no root).

- It is started with `--no-browser --host 127.0.0.1 --port 0` from a login shell, so Doppio and its jobs get the programs the account's login profile provides.
- Doppio is started with no base address of its own: core removes the proxy path before forwarding.
- It uses the user's own Doppio settings and projects in their home folder there; on someone's first use Doppio makes its usual new project. The module's files for each run, including the log `doppio-web.log`, are under `.mff-doppio/` in that home folder. No MFF workspace is needed.
- Updating or restarting MFF can end Doppio and the jobs it is running on the MFF server itself (under systemd's default KillMode it does). Jobs sent to a cluster queue are not affected. Keeping Doppio and such jobs running through a restart is not built.
- There is no stop button. The unused-time limit (the idle sweep), an MFF update or restart, or losing access to the module end the server. Signing out of MFF does not end it. Jobs Doppio has already started run apart from it and carry on. Stopping while a real Doppio job runs has not been tried.

Doppio is not tied to MFF (Science) projects: there is one Doppio per user, with Doppio's own projects. Whether MFF projects should be used is not decided.

## Jobs

Doppio's jobs go to the cluster queue and run as the person. They are submitted with `sbatch` from a template in the Doppio folder (`etc/mff-slurm-submit-template.sh`), with settings in Doppio's `ccpem-pipeliner-settings.json` (queue on, extras Partition and GPUs). The same installer also sets the program folders in that file (for example RELION 5.0 and the micromamba environments, Phenix) and the full paths of MotionCor2, Gctf and ResMap where they exist on the server; a folder that does not exist is left out. The launcher (protocol 4) gives Doppio the shared pipeliner settings file in the Doppio folder as `PIPELINER_<NAME>` environment variables, so the facility's program paths and SLURM settings apply to every user. It never writes to the user's own settings. Partition is `cpu` (default), `gpu` or `bulk`; GPUs is a number (default 0; use the `gpu` partition when it is more than 0). `launcher/install-doppio.sh` installs the template and the settings; run it again as root after updating the module.

## Earlier SLURM sessions

Launching through SLURM, the job settings and the per-project session list are removed. The table `doppio_sessions` stays as the record behind existing Science project items. Sessions without a project are still moved into Science's "Project template" by the background job (first run 15 s after start, delay doubling up to 1 h), acting as each session's owner.

## Database

Table `doppio_servers` (one row for each start); 0.1.69 adds three columns to it. Both are made by Update's schema step. Table `doppio_account_links` and the proxy ticket columns of `doppio_servers` are no longer used or created; a database made by an earlier version still has them, and they can be dropped.

## Routes

| Route | What it does |
|---|---|
| `GET /server` | `{ server, liveView: { available, reason } }`. `server` is the caller's newest (`id`, `state` `starting`/`running`/`stopped`/`failed`, `message`, `startedAt`, `endedAt`) or `null`. |
| `POST /server/start` | Called when the page opens. Starts the caller's Doppio, or returns the one already starting or running. Answers `{ server }` (a launch that fails gives `server.state` `failed` with a message); `403` with a plain message when it cannot be started: no Linux account, not set up, viewing as another user, or no separate apps address |
| Doppio's interface and API | Core's embedded program at `<apiBase>/doppio/app` on the separate address. The module only says which person's Doppio port to use and supplies Doppio's own token (held on the server) |
| `GET`/`PUT /settings` | `GET`: `{ settings }`. `PUT { settings: { idleStopHours } }` returns `{ settings }`; `400` for a value that is not offered. `GET` needs read on the `setup` page, `PUT` needs write (`403` without it). With read only, the tab shows the setting disabled with no Save button. Using Doppio itself is not affected by the levels. Needs core 0.1.329 or later for the levels (0.1.328 would have stopped ordinary users' changes) |

`POST /server/start` works only for the user themselves: not while viewing as another user. Routes removed: `POST /server/stop`, `GET /live-view`, `POST /sessions`, `GET /sessions`, `GET /sessions/:id`.

How the sign-in to Doppio protects users: see core's "A program shown inside MFF" and the internal notes.

A database set up by an earlier version still has a `doppio_page_access` table. Nothing reads it; it can be dropped.

## Dates

Every date the module shows is day month year; its own dates use `coreApi.dates`. In Doppio's own interface, the installed Doppio and project files are not edited. Only the page script is kept: the UI page gets a script, ahead of Doppio's own, that makes `Date`'s `toLocaleDateString`, `toLocaleString` and `toLocaleTimeString` answer day month year. The rewrites of `project-info` dates, Moorhen backup names, and log and result text are gone: text Doppio itself writes (logs, results) shows dates as Doppio writes them. Check this again when Doppio is upgraded.

## What was tested, and what was not

Tested (18/12/2026): the launcher was run on a real doppio-web 1.6.0b1 as one account (start, ready, stop; no base address). Not tried: a real core, sudo, a real SLURM job.

Tested (01/12/2026, before the embedded program): start of the real `doppio-web` through the module's launcher (ready in about 3 s), including on an empty home folder, its interface and API on the second address, stop, the unused-time limit, and the refusals above; with a stand-in for core and for the server's account switching, on one account only.

The reload hold was tested in a headless browser with a stand-in for core's hook: held only while the frame is shown, released on the setup tab and after the server stopped, and the tab works without the hook. Core's real hook has not been tried.

Page access (08/12/2026): tested with a stand-in for core's `requirePage` and `useModuleAccess`, not a real core.

Read and write levels (08/12/2026): tested with a stand-in for core, not a real core.

Not tested: a real MFF core, HTTPS and a second computer, the server's real account switching, a second user's account, running a Doppio job, stopping while a job runs, uploads and downloads, job reports, a production Doppio installation.

Moorhen needs a cross-origin isolated page and is not expected to work inside core's frame; it has not been tried there.

0.1.85: registers a daily report part (area prediction) from doppio_servers only (people whose Doppio was up and used that day, and failed starts); nothing new is recorded and there is no setting.
