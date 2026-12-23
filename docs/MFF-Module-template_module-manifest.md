# Renaming this template into a real module

The manifest schema itself (what each field means, how it's enforced) is core's own contract — see `docs/MFF-Core_module-manifest.md`. This is just the module-template-specific checklist for turning this template's placeholder values into a real module:

1. Pick a real `id` (short, lowercase, matches your `tablePrefix` minus the trailing underscore) and update all fields in `module.manifest.json` accordingly.
2. Rename every `example_*` table in `backend/db/schema.sql` to `<id>_*`.
3. Replace the hard-coded `example` names in the code to match the new id:
   - `backend/routes/exampleRoutes.js`: the table name in the SQL (`example_things`), the `/api/example/...` paths in the comments, and the page key in `coreApi.requirePage('overview')` (it must be one of the manifest's `pages` keys).
   - `frontend/components/OverviewTab.js`: the API path `/example/things`. Its first segment must equal the manifest's `mountPath` — core mounts the module's router at `<apiBasePath><mountPath>` (see `docs/MFF-Core_module-manifest.md`), so it is `mountPath` that decides the path, not `id` as such. With the usual `mountPath` of `/<id>` the two are the same.
   - `frontend/components/Dashboard.js`: the `TABS` list. Each tab's `key` is also its page key in the manifest's `"pages"`, so the two lists must match (lower-case letters, digits and `_` only).
   - `frontend/index.js`: `ICON` (one or two characters shown in the left menu; the default is the first letter of the label).
   - `backend/index.js`: the `area` of `registerDailyReport` (`'computing'`, `'prediction'`, `'data'` or `'people'`; `'other'` goes under "Other"), and the answer in `backend/dailyReport.js` (the template answers `null`, "nothing to say").
   - Optional tidy-up: the file and identifier names `exampleRoutes.js` / `buildExampleRouter` (required in `backend/index.js`).
4. `package.json`'s `name` field, for tidiness (not load-bearing anywhere).
5. Write the module's user help in `docs/help/<id>/` (overview, one page per tab, `tips.md` with `## <tab key>` groups for the `HelpTip` keys the screens use, `faq.md`, `whats-new.md`) through `mff-help-documentation`, as for every module. The template ships no help of its own because it is a scaffold, not a deployed module.

## Not in the manifest: `parent`
Where a module sits (as a part of another module) is set in core, in one list, from core v0.1.421; a `"parent"` line in `module.manifest.json` is ignored. The template does not set it. To move a module, ask `mff-core`. See `docs/MFF-Core_module-parts.md`.

## Optional: `optionalCalls`
From core v0.1.316, `optionalCalls` in `module.manifest.json` lets a module make delegated calls to another module without requiring it; `callModule` to a module that is not installed also returns `notInstalled: true`. The template does not set it. Format and behaviour are core's contract (see `docs/MFF-Core_module-manifest.md`).
