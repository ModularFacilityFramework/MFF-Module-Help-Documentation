# Desk module: Remote Desktop

Module `desk` (mount `/desk`, version 0.1.38; needs MFF-core 0.1.414). It gives a Remote Desktop session through an existing Apache Guacamole, without the user ever seeing Guacamole's login. It is private: see "Who may use it".

## What the user sees
One left-hand menu entry, "Desktop" (`registerMenuPage`, path `/desk`). It is the only way in: there is no Dashboard tab. Core orders menu entries alphabetically by label (`docs/MFF-Core_module-core-api.md`, "Dashboard tab order").

- Clicking "Desktop" in the left-hand menu does two things: the remote desktop opens straight away in a new browser tab, which gets the focus, and the app shows Desk's own page.
- Every click opens a new tab. Reloading the page, typing its address or using back/forward opens none.
- The page keeps an "Open Remote Desktop" button (also for when the browser blocks the pop-up).
- The page has two tabs, "Configuration" and "Health" (core's `Tabs` component). The chosen tab, unsaved settings, the number of connections shown, the search text, the table sort and the open connection are remembered per user.
- The page has core's help icons and field tips (texts in `docs/help/desk/`).
- Since 0.1.34 every screen uses core's shared styles (`mff-` classes) and components (`Tabs`, `SortHeader`, `LogViewer`, `SearchBox`); Desk has no stylesheet of its own.

## Configuration tab
Editable. A change applies from the next desktop opened.

- **The connection to open directly:** picked from the connections Guacamole lists for the service account. The default is Guacamole's own start page. A saved connection that no longer exists falls back to the start page.
- **How long a desktop sign-in lasts:** 1–8 hours, default 8.
- **How long to watch for the first full frame:** 10–120 seconds, default 30.

Read-only on the page: the Guacamole address, the guacd address, whether the account and password are set (never their values) and the allowed accounts. These stay in core's `.env`. The address is deliberately not editable from the browser, because Desk sends the Guacamole password to it.

## Health tab
Dates: connection times are shown as `dd/MM/yyyy HH:mm` (`coreApi.dates.formatDateTime`). Log lines are shown in core's log viewer (`coreApi.ui.LogViewer`), and other software's error text with `coreApi.dates.formatDatesInText`; both show dates day month year with times left as written. Dates inside file paths are not changed, and a date format core does not recognise shows as written.

### Chain status
- Service states from systemd (guacd, Tomcat, xrdp, xrdp-sesman), only when Guacamole runs on the app server.
- Whether Guacamole's web app answers.
- Whether guacd's port accepts a connection. This is checked at most once a minute; each check leaves a line in guacd's log.
- A "Test Guacamole sign-in" button. Its result is reused for a minute.

### Connections
The last 10, 25, 50 or 100 connections, in a sortable table with the slowest step highlighted. The last 500 connections are kept.

Above the table is core's search box (`useSearchedRows` + `SearchBox`, MFF-core 0.1.405). It filters as you type over the start time (dd/MM/yyyy HH:mm), type, result and slowest step, and the text is kept per user (page-state key `desk.health.connections.search`). Sorting works on the filtered rows.

The steps, in order:
1. **MFF sign-in:** core's check of the desktop tab's requests.
2. **Guacamole page:** the tab loading Guacamole's client.
3. **Guacamole token:** the service-account sign-in.
4. **Open tunnel:** Guacamole's client starting the connection, including any time on its connection list.
5. **guacd:** from the tunnel being opened until guacd is ready.
6. **RDP/xrdp connect:** from guacd being ready until the first picture.
7. **Attach + first frame:** an ESTIMATE. It runs from the first picture until the biggest repaint that follows, normally the desktop arriving after the RDP server's login screen.

- Watching stops after the set time, at the first key press or mouse click, or when the connection closes.
- A row's details show when picture data arrived and the longest wait.
- Timings come from what passes through Desk's own proxy and WebSocket relay. Nothing is added to Guacamole or the RDP machine.
- If the WebSocket tunnel does not work and Guacamole falls back to its HTTP tunnel, the RDP and first-frame steps cannot be timed.

### Logs for a connection
- The logs of guacd, Guacamole's web app (Tomcat), xrdp and xrdp-sesman, limited to that connection's time. A file with no recognisable times shows its last lines instead.
- Desk reads only what the backend's own account may read, and says which logs it cannot read.
- Typical need: permission to read xrdp's log files and the system journal, and read access to Tomcat's log file if it writes one.
- The xrdp logs read are the app server's own, so they only help if the remote desktop runs on it.
- Passwords and tokens in log lines are masked.
- Each log is a core log viewer box: it scrolls by itself and follows the newest line until the user scrolls up, then shows "↓ Latest".
- A log that cannot be read is named with the reason in red text (the connection's own error is shown the same way).

### Daily report
Desk adds one line to core's nightly daily report (`coreApi.registerDailyReport`, area `computing`, MFF-core 0.1.379 or later; core shows Desk's line only to the user's own account). It counts the connections that started the previous day and finished: `ok` and `http-tunnel` count as worked, `failed` and `closed` as failed. Connections still being made or interrupted are not counted. Sentence: "N of M remote desktop connections worked; K did not.", or "N remote desktop connections made, all worked.", or "No remote desktop connection was made." Light: `ok` when all worked or none was made, `watch` when some failed, `problem` when none worked. Figures: Connections, Failed, Typical total time (median). A failed day adds one "needs" item. The link goes to `/desk`. No graph. Code: `backend/health/dailyReport.js`; it reads `desk_connections` for every user between the day's start and end.

## Who may use it
Only the accounts on Desk's own list of allowed users (`ALLOWED_USERS`, see "Configuration") can see or use it. This is the one exception to core's access rule: developers and administrators not on the list are refused too, and grants on core's Access page are ignored for Desk. Desk has no role check of its own.

- Every Desk route, `/proxy` and the WebSocket tunnel answer `404` to every other account, developers and administrators included.
- "View as" and background or delegated calls from other modules are refused too. "View as" gets `404`.
- The manifest has `"private": true`, and Desk registers its list with `coreApi.registerAccessRestriction`. Every account not on the list (developers, administrators and `SUPERUSER_ROLE` included) gets no "Desktop" menu entry, no page and a `404` from the API. Core honours the flag for Desk only.
- The list names accounts. It follows a renamed account (`coreApi.onUsernameChange`), and Desk never refuses a rename. The updated list is kept in Desk's database and applies until the configured value of `MODULE_DESK_ALLOWED_USERS` is edited, which replaces it (use current names when editing). The Configuration tab shows the list in force. If the database cannot be written at the time of a rename, the change is lost at the next backend restart: add the new name to the configured list.

**Limitations:**
- Developers and administrators still see Desk under Preferences → Modules and Access, marked with a warning, and can update or remove it.

## How a session starts
1. Opening the desktop sends `POST /api/desk/session` (`authenticateToken`). It refuses "view as" identities.
2. The backend mints an in-memory session token (it lives as long as a desktop sign-in lasts, see "Configuration tab"; lost when the backend restarts) and a separate one-time ticket, and returns `openUrl`.
3. The browser opens `openUrl` in a new tab, at `/api/desk/proxy/?ticket=...`. The ticket works once, within 60 seconds, only for that first page load.
4. The proxy sets an HttpOnly, SameSite=Strict cookie `desk_rd_session` holding the session token (its path is the proxy mount; also `Secure` when the app is on HTTPS) and redirects to `/api/desk/proxy/`. The session token never appears in a URL. After that, including on reload, the cookie signs the tab in.
5. The proxy intercepts Guacamole's `POST /api/tokens` and logs in server-side with a service account, so users never see Guacamole's login.
6. It reverse-proxies everything else to Guacamole (`http-proxy-middleware`).

## Proxy sign-in
- The manifest has `"identifiedRoutes": [{"path": "/proxy"}]`. `/proxy` is signed in through `coreApi.registerIdentifiedRoute` with the one-time ticket on the first page load, or the `desk_rd_session` cookie (`docs/MFF-Core_module-core-api.md`, "Module's own sign-in").
- Core checks module access on every request.
- The desk token is no longer accepted on `/proxy` as `Authorization: Bearer`.

From version 0.1.22 the proxy answers `400` to paths that could lead outside Guacamole, and files downloaded from the remote desktop are always sent to be saved, never opened as a page on MFF's address.

## When the user's sign-in ends
- Desk registers `coreApi.onUserSignOut` (`docs/MFF-Core_module-core-api.md`, "When a user's sign-in ends"). A logout (even with an expired access token), a run-out sign-in that the browser tries to renew, deactivation, a password reset or deletion revokes all of that user's desk sessions, on every device, and closes their open WebSocket tunnels and in-flight proxy requests.
- Not every end of a sign-in is reported; the time limit below applies.
- **The time limit:** the sign-in time is fixed when the desktop is opened, so a changed setting affects only desktops opened later. It is checked on every proxy HTTP request and when a WebSocket tunnel connects or reconnects.

## Configuration
Declared in the manifest, read through `coreApi.getModuleConfig()`; in `App_backend/.env` they are `MODULE_DESK_*`. These are required:
- `GUAC_HOST`
- `GUAC_PORT`
- `GUAC_CONTEXT_PATH`
- `GUAC_USERNAME`
- `GUAC_PASSWORD`

Optional:
- `ALLOWED_USERS` (`MODULE_DESK_ALLOWED_USERS`): comma-separated MFF usernames, not case-sensitive. If it is not set, the built-in default applies: a single owner account. If it is set but empty, nobody can use Desk. A change needs a backend restart.

More optional keys, all `MODULE_DESK_*`:

| Key | Default |
|---|---|
| `MODULE_DESK_GUACD_HOST` | the value of `GUAC_HOST` |
| `MODULE_DESK_GUACD_PORT` | guacd's standard port |
| `MODULE_DESK_GUACD_SERVICE` | `guacd` |
| `MODULE_DESK_TOMCAT_SERVICE` | `tomcat9` |
| `MODULE_DESK_GUACD_LOG_FILE` | the guacd service's journal |
| `MODULE_DESK_TOMCAT_LOG_FILE` | the Tomcat service's journal |
| `MODULE_DESK_XRDP_LOG_FILE` | `/var/log/xrdp.log` |
| `MODULE_DESK_XRDP_SESMAN_LOG_FILE` | `/var/log/xrdp-sesman.log` |

## Database
- Two tables in Desk's own database: `desk_settings` (also the allowed accounts, once a rename has changed them) and `desk_connections` (step timings per connection). Desk session tokens are still only in memory.
- Installing or updating Desk creates the database (core's database provisioning must be set up) and needs a backend restart.
- If the database cannot be used, the page says so and keeps settings and history in memory until the restart.

## Verification status
Versions 0.1.18 to 0.1.38 have not been run by the Desk session against a real core, a real Guacamole desktop session or a real browser; the user tests in production. Earlier versions were run only against stand-ins (mock core, fake Guacamole, scratch MariaDB). The date rewriting has not been checked against real log files.

## Setup outside the module
- A running Guacamole (guacd and the web app), reachable from the backend.
- A service account in Guacamole that has the connection(s) assigned.
- The connection's RDP target (for example xrdp) configured in Guacamole.

## WebSocket tunnel
Desk handles Guacamole's WebSocket tunnel through `coreApi.registerUpgradeHandler('/proxy/websocket-tunnel', handler, { identify })` (`docs/MFF-Core_module-core-api.md`, "WebSocket"). The manifest has `"websocket": true`, and the module depends on `ws`.
- The `identify` callback reads the HttpOnly `desk_rd_session` cookie (the per-session token minted by `POST /session`; it expires with the desktop sign-in, which does not close an open tunnel: see "When the user's sign-in ends"). Guacamole's own `token` query parameter therefore passes through untouched.
- Core re-checks the user's real identity and module access on every connect.
- The backend relays frames to Guacamole's `/websocket-tunnel` with the `guacamole` subprotocol.
- `http-proxy-middleware`'s own `ws` option is off: it forwarded every upgrade without authentication.
- Production needs `upgrade=websocket` on the API `ProxyPass`. From Apache 2.4.47 `mod_proxy_http` handles it; older versions need `mod_proxy_wstunnel` (`docs/MFF-Core_dev-setup.md`, "WebSockets through the web server"). Without WebSocket support, Guacamole's client is expected to fall back to its HTTP tunnel, which Desk also serves. Neither tunnel has been tested with a real Guacamole or through MFF's own virtual host.
- Needs MFF-core 0.1.414 (see the top of this page).

