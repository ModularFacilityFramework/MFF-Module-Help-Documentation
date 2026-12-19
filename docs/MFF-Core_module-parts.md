# A module inside another module (`parent`, `hostsParts`)

Core v0.1.283 or later. A module that core lists as a part of another module is a **part** of that module: for
example `crystaleye` in `mx`. It stays a module of its own, with its own repository, version, database, Update, Remove
and access grants. Where a module sits is set in core, in one list (from core v0.1.421; to move a module, a module session asks `mff-core`). Today: under `mx`: scouteum, guidamx, crystaleye, ccp4i2, xchem and ccp4cloud; under `cryoem`: cremp, temcontrol, cryosparc and doppio (core v0.1.425). A manifest's `parent` line is ignored: core logs one line at start and nothing else. The parent only decides where the module's entry sits in the menu and which page shows its tabs. It is never a dependency (core v0.1.424): it does not gate Install, Update or Remove, and it is not `requires`. It gives no right to call the parent. `requires` is the real dependency and still gates install, update order and removal.

### What the user sees

- The parent's page gets a row of sub-tabs: the parent's own content first, then one for each page or tab of its parts,
  in alphabetical order. The chosen sub-tab is kept per user.
- A part's tab and menu page with the **same label** are one sub-tab (the tab's page is shown, with the `viewer` and
  `focus` settings of either). Different labels give two sub-tabs.
- In the left menu a part's entry is indented under the parent's entry and opens inside the parent's page. A hosted
  part has no Dashboard tab of its own. Its old addresses lead to the new place.
- A menu page registered with `fullscreen` is put inside the parent too, as a viewer sub-tab (no padding, Focus
  mode) (core v0.1.313).

### Access

Access is per module, as before; a part's access does not depend on the parent's. A user who has the part but not the
parent (or when the parent has no page to show it on) sees the part as an ordinary module, with its own tab or menu
entry. `GET /api/modules` gives each module its `parent`.

### `hostsParts`: which of the parent's pages shows the parts

Optional. `registerDashboardTab(id, { ..., hostsParts: true })` or `registerMenuPage(id, { ..., hostsParts: true })`.
A parent has **one** hosting page:

1. a dashboard tab with `hostsParts: true`;
2. otherwise, if no menu page has it, the parent's first dashboard tab;
3. otherwise a menu page with `hostsParts: true`, or else the first menu page.

From core v0.1.312, when a parent's `hostsParts` menu page matches one of its tabs, the two are one page and the parts are hosted on the tab (`MFF-Core_module-core-api.md`, "One module page").

So a menu page flagged `hostsParts` wins over an unflagged dashboard tab that it does not match. If both are flagged, the dashboard tab is
used. A parent with a single page needs nothing.

### Install, Update, Remove

From core v0.1.424 a module's place under another module is only a place, never a dependency.
- One level only: a part cannot have parts.
- A listed module whose parent is not installed installs and works on its own, as an ordinary module with its own menu entry and tab.
- Update and Update all do not order or check by the parent.
- The parent can be removed, and its parts stay.
- What stays: the parent's sub-tab row and the indented menu entry, when the parent is installed and the person has access to it; and access per module.
- `requires` is unchanged: it still gates install, update order and removal.
