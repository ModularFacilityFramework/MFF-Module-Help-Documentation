# CCP4 Cloud module (`ccp4cloud`)

Module `ccp4cloud`, v0.1.17, table prefix `ccp4cloud_`, mount `/ccp4cloud`. Shows the facility's CCP4 Cloud (jsCoFE) inside MFF in a frame, signs people in automatically and manages the ccp4cloud-setup scripts and CCP4 Cloud's version. No parent module, no dependence on any other module.

## Pages and access

Manifest pages: `run` ("Use CCP4 Cloud", open by default, needs write to open the app) and `setup` (administrators). Access levels are on. Access is only core's Access page. One Dashboard tab with sub-tabs CCP4 Cloud and Setup; the selected tab is page state.

## CCP4 Cloud in the frame

Uses core's `createEmbeddedApp` (core 0.1.416; `launcher: true` and the `open` hook from 0.1.426). The proxy target is CCP4 Cloud's front end on this machine (host and port from the saved settings, else read from the running front end by `lib/liveFrontEnd.js`, refreshed every 30 s). `prepare` makes the person's CCP4 Cloud account: login = MFF user name; a missing account is made through CCP4 Cloud's own register request; a random password is kept in core's module secrets (`pwd.<user id>`), written to the account's file as md5, put back if changed; `injectScript` signs the frame in. Table `ccp4cloud_accounts` (user_id, login, created_at, password_set_at, last_signin_at). A renamed user starts a new session (`onUsernameChange`).

CCP4 10's desktop programs (ccp4cloud-config, ccp4cloud-remote): the address ends in /ccp4cloud/app/ (route `/app`, origin `apps`). `lib/openPaths.js` lets only these through without an MFF sign-in: GET/HEAD `whoareyou`, POST `=job_finished<job token>` (token in the front end's job register) and GET `xxJsCoFExx/<login token>/<project>/<job>/…` (token in login.hash). Nothing else.

## Setup (routes under /ccp4cloud/setup, page `setup`)

GET /setup; PUT /setup/places/:key; POST /setup/import; PUT /setup/settings/:key; POST/PUT/DELETE /setup/mounts[/:id]; POST /setup/scripts/check and /scripts/update; POST /setup/apply; GET /setup/versions; POST /setup/versions/look and /versions/switch ({id}); GET /setup/job?offset= (log of the last run).

Tables: `ccp4cloud_settings` (name/value, setup options and `meta.*` values), `ccp4cloud_mounts` (the folder list), `ccp4cloud_accounts`. The three places (module data folder, old setup file, old folder list) are saved as `meta.place.*` settings, never in .env. The module keeps its own clone of the ccp4cloud-setup scripts in `<data>/ccp4cloud-setup` with one local patch (`patches/restart-stop-start.patch`: restart = stop all then start all) re-applied after each update. Apply writes `<data>/generated` (the .cfg and fe-custom.json from the saved settings and folders), then runs the setup's `install` and `restart`. Programs are run with a clean environment (`lib/runLogged.js`: no `npm_*`, `NODE`, `NODE_ENV`, no node_modules/.bin on PATH), because MFF's `npm start` hands down `npm_config_engine_strict=true`, which made npm fail under CCP4 9's Node 16.

Runs (`lib/jobs.js`) are one at a time; logs are files in `<data>/logs` named `<ISO time>-<name>.log` with `last.json` for the latest state.

## Versions (`lib/cloudVersions.js`, `lib/ccp4Needs.js`)

Reads the git checkout `<install>/jscofe`. Candidates: CCP4's release tags `jscofe_v*`, `master` and `develop` of the remote that is CCP4's GitLab, and up to 15 places from the reflog. Only CCP4's GitLab is used; no other remote is read, fetched or changed. A switch: refuses if tracked files were changed by hand; needs `<install>/update.sh` and pm2 programs; puts the chosen commit on local branch `mff-installed` (upstream: local `mff-target`, same commit, so update.sh's `git pull` changes nothing); runs `npm install` only if package.json/package-lock.json differ, with the PATH of the CCP4 the version runs on; if that CCP4 differs (`ccp4Needs.js`: 1.8.017 and newer = CCP4 10, else 9) it prepares (settings copied from the old files and scripts cloned if MFF lacks them), saves `ccp4-dir` and `git-branch=mff-installed`, and runs the setup's `install`; then runs update.sh and checks `whoareyou` for the version and the CCP4. Failures put the old branch and settings back. The version's Node need is read from its package-lock.json.

## Daily report

`backend/dailyReport.js` registers with `coreApi.registerDailyReport` (area `computing`). Light: problem if CCP4 Cloud does not answer, watch if a setup run of the day failed and no later run of the same kind worked, else ok. Sentence: version and CCP4 now, setup runs and new accounts of the day. Figures: setup runs, failed runs, new accounts, accounts. Links to `/ccp4cloud`. No names.

## Not in this module

No proxy of its own, no .env, no access list of its own, no migrations (`backend/db/schema.sql` is the schema).
