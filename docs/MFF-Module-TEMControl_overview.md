# TemControl module (`temcontrol`)

Module `temcontrol` v0.1.36 and later (this page describes v0.1.62). It is a child of the cryoEM module: core lists it as a part of cryoEM (core v0.1.283 or later; the place is set in core, not in the manifest): its page is a sub-tab inside cryoEM's page when cryoEM is installed and you have it. TemControl installs and works on its own, with its own menu entry and tab, when cryoEM is missing (core 0.1.424 or later). Its repo, version, Update/Remove and page access stay its own. (Before 03/12/2026 the page was part of cryoEM, v0.1.42 to v0.1.92.) TemControl is the Windows microscope-control program. This is step 1: the
connection from the TemControl page to **Nucleo** (the C++ service that relays to instruments). TemControl
itself is not connected yet, and its own look and controls come later. The module needs MFF-core 0.1.406 or later (core's search box and date functions).

Path: TemControl page ⇄ temcontrol backend ⇄ Nucleo ⇄ TemControl. The browser never talks to Nucleo.
Nucleo's API is described in Nucleo's own repository (`docs/instruments.md`).

## The page
CryoEM page → TemControl sub-tab. A viewer page, like Moorhen: no padding, Focus mode on.

- **Connection light.** Green: Nucleo answers and the instrument is online. Amber: Nucleo answers, the instrument
  is offline. Red: no connection to Nucleo, or Nucleo refuses. Grey: still checking, or not set up. A
  "SIMULATED" badge shows when the instrument is the simulator.
- **Send a command.** Pick a command from the list the instrument publishes (a text box when it has published
  none), give its arguments as a JSON object, press Send. The command's description and arguments are shown.
  Nothing is pre-chosen. Send is greyed, with the reason, without a connection or while the instrument is offline.
- **Replies and events.** A live table with time, entry number, type, command and details. "Show" opens the whole
  entry. Filter by type (state snapshots are hidden by default), core's search box (typed words may be in any order; capitals and accents are ignored; it searches the type, command and details; it shows "N of M" while text is typed and has a × button to clear it), and core's two-way column sorting. Newest first, by the entry's real date, until a column is sorted. The page opens with recent history and keeps up to 500 entries plus the 20
  latest state snapshots. It says so if Nucleo started a new stream or if entries were lost.
- Per user, kept across leaving and reloading: the chosen command, the arguments typed for each command, the type
  filter, the search text, the sort order and the opened entries. Users' saved choices from the old cryoEM page do not carry over: the page starts from defaults once.
  The search text is kept by core's search box (page state `temcontrol.page.replies.search`); the text saved before module v0.1.58 is not carried over.
- Dates and times. Every date and time on the page is day month year, through core's date functions (`coreApi.dates`): the time column shows HH:mm:ss.SSS for today and dd/MM/yyyy HH:mm:ss for earlier days, and the dates written inside Nucleo's messages and entries (`formatDatesInText`) are shown day first; a time that carries a time zone is shown as written, for example 28/11/2026 14:20:01+0000.
- The page does not belong to a project; the project tabs do not change it.

## Control: the local operator comes first
Remote control of an instrument is a **lease** from Nucleo. The operator at the instrument can take control back at
any time. Nucleo's lease API is in its `docs/instruments.md` §4.1.
- **Control panel.** It shows who has control: "You have control" (with the end time), "<name> has control",
  "**Local operator has control**", or "Nobody has remote control". Buttons: Take control, Release control.
- Commands that change the instrument need control. Commands the instrument publishes with `"control": false`
  (reads, such as the simulator's `get_state`) do not. Send is greyed, with the reason, when control is needed.
- Control is only taken by pressing Take control, never by opening the page.
- The lease length is Nucleo's default (the instrument's `lease_ttl_s`, **120 s** unless set). The page renews it every 30 s **while it is in use**: mouse, keyboard or touch within
  the last **10 minutes**. After that the page warns and stops renewing; using it again in time renews at once.
- **Leaving** the TemControl page releases it. Signing out of MFF releases it too (core's `onUserSignOut`, core
  v0.1.235; on an older core it runs out by itself).
- A **reload** keeps it: the page finds its own lease and carries on. A closed browser or lost connection cannot
  release it: it runs out within the lease length.
- When control is lost, the page says whether the local operator took it or it ended. Nucleo cancels the control
  commands still waiting in its queue when a lease ends.
- **Nucleo owns control** (module v0.1.37 and later). The holder is the MFF server's Unix user plus `on_behalf_of` (the MFF user name followed by ` (user <id>)`, made from the sign-in). Nucleo refuses everybody else's renew, release and control commands. The module sends no lease id and no `ttl_s`. At a user's sign-out it asks Nucleo to release that user's control.
- The same user in two tabs or browsers shares one lease: releasing or leaving in one ends it for both.

## Who may use it
- Core's page access: the manifest of module `temcontrol` declares the page `temcontrol` ("TemControl"). With no grant it is for
  developers and administrators only. Grant it at Setup → Preferences → 🔐 Access. Grants made for cryoEM's page `temcontrol` do not carry over: an administrator grants the new module's page again.
- The server checks it on every TemControl route (`requirePage('temcontrol')`). Calls made by another module on
  a user's behalf, and background calls, are refused. A developer's "view as" is read-only (core).
- Access has two levels (`"accessLevels": true` in the manifest). **Read** access shows the connection, who has control, and the list of replies and events. **Write** access is also needed to take control, renew or release it, and send commands: every POST route (`/commands`, `/lease`, `/lease/renew`, `/lease/release`) asks `requirePage('temcontrol', { level: 'write' })`, and the page hides the Take control button and the "Send a command" part for read-only users, with the text "You can watch only: you have read access to TemControl."
- Only one MFF user has control at a time. The page `setup` ("TemControl setup", `"admin": true`: administrators and developers until granted) shows the Setup part: read access lets a person see it, write access lets them change the microscope.

## Safety rules of the relay
- Each press of Send sends one command once. Nothing is retried automatically.
- Nothing is queued for an offline instrument (`queue_if_offline: false`).
- If there is no clear answer, the page says that it is not known whether the command reached the instrument, and
  asks the user to check the list before sending again.
- The MFF user goes to Nucleo as `on_behalf_of`: the name made printable ASCII plus ` (user <id>)`, at most 128
  characters. The temcontrol backend logs each send, and each time control is taken or released (log lines start with `[temcontrol]`).
- Each command is one call to Nucleo, sent once. Nucleo accepts a control command only from the current holder (the MFF server's Unix user plus `on_behalf_of`). Otherwise it refuses with 409 `lease_required` or `local_control`, and the page shows that the command was not sent.
- Checking of commands and their arguments: see the internal notes.

## Setup (core's `App_backend/.env`, then restart the backend)
| Key | Meaning |
|---|---|
| `MODULE_TEMCONTROL_NUCLEO_URL` | Optional override of Nucleo's address. Without it the module uses core's `NUCLEO_URL` through `coreApi.nucleo.address()` (core v0.1.346, module v0.1.48). With neither, the page says "Not set up". Dev service address: see the internal notes |
| `MODULE_TEMCONTROL_NUCLEO_INSTRUMENT` | Optional override of the instrument's name in Nucleo; it wins over Setup. Without it: the administrators' choice in the page's Setup section (table `temcontrol_settings`, routes `GET`/`PUT /setup`, manifest page `setup` with `"admin": true`), default Automatic: `temcontrol` when Nucleo has it, `temcontrol-sim` only when Nucleo answers 404 for `temcontrol` (asked at most once a minute; module v0.1.49) |

- Move the values from the old `MODULE_CRYOEM_NUCLEO_*` keys when installing the module (meanings and defaults are unchanged).
- Authentication to Nucleo is MUNGE: the backend runs `munge -n` for every request. The Unix user the MFF backend
  runs as must be in that instrument's `controllers` list in Nucleo (or be a Nucleo administrator).
- Core's `NUCLEO_TOKEN` is not used: Nucleo (up to 0.27.0) refuses service tokens on instrument routes. The production MFF server therefore needs `munge`, and the backend's Unix user in the instrument's `controllers` list.
- **Before the real microscope is connected:** see the internal notes.
- Needs `munge` on the MFF server, Node 20.3 or later, and Nucleo 0.22.0 or later (module v0.1.38). One table, `temcontrol_settings` (the Setup choice; created by the module's Update).
- The dev service runs from the `nucleo` session.

## Module API (under `/api/temcontrol`, login and page `temcontrol` needed)
| Route | Answer |
|---|---|
| `GET /status` | Always 200 for an allowed user: `{ link, instrument, status, lease, leaseError?, message? }`. `link`: `ok`, `not_configured`, `munge_failed`, `unreachable`, `no_answer`, `refused`, `rejected`, `server_error`, `bad_answer`. `status` is Nucleo's instrument status (without its lease). `lease` is `{ local: { taken, by, since }, remote: null or { holder, granted, expires, mine } }`, or null |
| `GET /stream?after=&wait=` | Nucleo's stream answer plus `instrument` and `after`. Without `after`: Nucleo's latest 1000 entries (`stream?tail=1000`), at once. `wait` is at most 20 s |
| `POST /commands` `{ command, args? }` | 202 `{ command, request_id }`. Request ids start with `temcontrol-` (were `cryoem-`). Errors `{ error, code }`: 400, 404, 409 `instrument_offline`, 422 `unknown_command`, 409 `lease_required`, 409 `local_control`, 502 (`unreachable`, `refused` or Nucleo's code, `outcome_unknown`), 503 `not_configured` |
| `POST /lease` (no body) | Take control, or renew it if already held. Returns Nucleo's lease `{ id, by, on_behalf_of, granted, expires }`. Refusals are Nucleo's, passed on as 409 with code `lease_held`, `lease_required` or `local_control` |
| `POST /lease/renew` | Renew. Never takes a new lease. Returns Nucleo's lease, as above. The same 409 refusals |
| `GET /setup` | Page `setup` (read level). `{ chosen, override, instrument, realFound, choices, problem? }`: `chosen` is the saved choice (`auto` by default), `override` the server's `MODULE_TEMCONTROL_NUCLEO_INSTRUMENT` (it wins), `instrument` the one in use, `realFound` whether Nucleo has `temcontrol` (null: it could not say), `choices` `["auto", "temcontrol", "temcontrol-sim"]` |
| `PUT /setup` `{ instrument }` | Page `setup`, write level. `instrument` is `auto` or an instrument name; answers like `GET /setup`. 400 `bad_request`, 503 `not_saved` |
| `POST /lease/release` | Release the user's own lease. `{ released, remote, local }`; `released` is false when nothing is held. Releasing another user's control is 409 `lease_held` (before it was 200 with `released: false`) |

The module's own codes `lease_ended` and `no_leases` are gone.

Nucleo's 401 and 403 are never passed on to the browser (to the app, 401 means the user's sign-in expired); they
become 502.

## For whoever connects TemControl (from `nucleo`)
After a Nucleo restart, a command that was delivered but not yet acknowledged is delivered again with the same id.
The agent must ignore an id it has already received, so that nothing is executed twice.

## Daily report
`backend/dailyReport.js` registers with `coreApi.registerDailyReport` (area `data`, core v0.1.379). It reads Nucleo's `GET .../stream` for the day that ended (up to 200 pages of 500, within 45 s); nothing is sent or stored. It counts the commands sent that day and the replies that failed. Sentence: "3 commands were sent to the microscope, and 1 failed." ("the practice microscope" when the instrument is the simulator; "At least" in front when the record no longer reaches back to the start of the day or was not read to its end; "2 commands failed on the microscope." when only failures are in the record). Figures: Commands, Failed. Light: `watch` when a command failed, else `ok`. Link: the TemControl page. It answers `null` (no line) when nothing was sent and nothing failed that day, when Nucleo is not set up, or when Nucleo has no such instrument (404); any other error is reported by core as "did not answer".

## Later
The real TemControl screens will be generated from TemControl's Qt `.ui` files by Nucleo's converter (`ui-screens.md`), including live video.
