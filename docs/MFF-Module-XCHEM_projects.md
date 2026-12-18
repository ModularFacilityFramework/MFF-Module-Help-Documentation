# XCHEM: projects and campaigns

State at XCHEM v0.1.24. Needs MFF-core 0.1.227 or later and the Science module (manifest `"requires": ["science"]`). XCHEM is for fragment-screening campaigns; so far they can only be listed, not created.

## Access
- The manifest declares one page, `"pages": [{ "key": "overview", "label": "Overview" }]`, closed by default: it is granted under Setup, Preferences, Access (`docs/MFF-Core_module-access.md`).
- `GET /campaigns` takes `coreApi.requirePage('overview')`; the dashboard tab and menu page carry `pageKey: 'overview'`.
- Which projects' campaigns a user can read is decided separately by project membership (`coreApi.projects.access`). Both are needed.
- The manifest sets `"accessLevels": true` (core 0.1.328): grants are read or write. The only route is a `GET`, so read is enough; there is no admin page, no `readRoutes` and no edit button yet. A future button that changes data is shown only when `coreApi.useModuleAccess('xchem').canWrite(pageKey)` allows it (an older core has no `canWrite`: treat as true).

## Screen
- Core's `coreApi.ui.ProjectTabs` (`rememberAs="xchem.dashboard"`, `moduleId="xchem"`) is at the top of the XCHEM page. XCHEM's own tab (Overview) is shown inside it. See `docs/MFF-Core_module-core-api.md`, "Projects".
- Overview lists the campaigns of the selected project (columns Campaign, Status, Created; sortable). Nothing project-specific is shown until the project selection has loaded.
- Kept per user: the selected project, the XCHEM tab (`xchem.dashboard.tab`) and the sort of the campaign table (`xchem.campaigns.table`).
- XCHEM is a part of MX: core lists it as a part of MX (core 0.1.283 and later; the place is set in core's list, not in the manifest), and `underModule: 'mx'` is gone. Its page is a sub-tab of MX's page and its entry is under MX in the left menu. Its address is `/xchem`. A user who has XCHEM but not MX sees an ordinary tab and menu entry. XCHEM does not install without MX, and its page access stays its own.

## Backend
- `GET /api/xchem/campaigns?project_id=N`: needs a logged-in user with the `overview` page. 200 with the project's campaigns (`id, project_id, title, status, created_at`, newest first) when `coreApi.projects.access` gives `can_read`; 403 without the page; 404 `Project not found` when the project cannot be read; 400 without a valid `project_id`; 503 when projects are not available; 500 on an error (a short message; the detail goes to the server log).
- Table `xchem_campaigns` (`backend/db/schema.sql`): `id, project_id, title, status, created_by, created_at`. `project_id` is Science's project id.
- Database credentials come from `coreApi.getModuleConfig()`. XCHEM has no config keys of its own.

## Rule for future create or change routes
Such a route takes `coreApi.requirePage` for its page. The browser lock is only a screen aid: the server must also check `coreApi.projects` (write access; refuse the Project template and archived projects) before creating or changing a campaign, and the forms go inside `coreApi.ui.ProjectTask`.

## Daily report
`backend/dailyReport.js` registers with `coreApi.registerDailyReport` (core 0.1.379, area `data`). It answers the number of campaigns created that day ("N fragment-screening campaigns were started.", light ok, nothing under needs), or nothing when none were; a count only, no names.
