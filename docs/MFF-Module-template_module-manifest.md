# Renaming this template into a real module

The manifest schema itself (what each field means, how it's enforced) is core's own contract — see `docs/MFF-Core_module-manifest.md`. This is just the module-template-specific checklist for turning this template's placeholder values into a real module:

1. Pick a real `id` (short, lowercase, matches your `tablePrefix` minus the trailing underscore) and update all fields in `module.manifest.json` accordingly.
2. Rename every `example_*` table in `backend/db/schema.sql` to `<id>_*`.
3. Replace the hard-coded `example` names in the code to match the new id:
   - `backend/routes/exampleRoutes.js`: the table name in the SQL (`example_things`) and the `/api/example/...` paths in the comments.
   - `frontend/components/OverviewTab.js`: the API path `/example/things`. Its first segment must equal the manifest's `mountPath` — core mounts the module's router at `<apiBasePath><mountPath>` (see `docs/MFF-Core_module-manifest.md`), so it is `mountPath` that decides the path, not `id` as such. With the usual `mountPath` of `/<id>` the two are the same.
   - Optional tidy-up: the file and identifier names `exampleRoutes.js` / `buildExampleRouter` (required in `backend/index.js`).
4. `package.json`'s `name` field, for tidiness (not load-bearing anywhere).

## Not in the manifest: `parent`
Where a module sits (as a part of another module) is set in core, in one list, from core v0.1.421; a `"parent"` line in `module.manifest.json` is ignored. The template does not set it. To move a module, ask `mff-core`. See `docs/MFF-Core_module-parts.md`.

## Optional: `optionalCalls`
From core v0.1.316, `optionalCalls` in `module.manifest.json` lets a module make delegated calls to another module without requiring it; `callModule` to a module that is not installed also returns `notInstalled: true`. The template does not set it. Format and behaviour are core's contract (see `docs/MFF-Core_module-manifest.md`).
