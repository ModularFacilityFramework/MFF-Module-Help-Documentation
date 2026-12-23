# Module UI Guide

How core's own pages (`Dashboard.js`, `PreferencesTab.js`, `Layout.js`, etc.) actually look, extracted from the real code — not a design system that was planned in advance, just the conventions that are already consistently there. A module matching these stays visually native instead of looking bolted-on.

There is no CSS framework or component library anywhere in core (no Bootstrap, MUI, Tailwind). Everything is plain inline `style={{...}}` objects, with a couple of small CSS Modules (`AppLayout.module.css`, `Sidebar.module.css`) for the persistent shell only. A module should do the same — inline styles matching the values below, or its own CSS Module — rather than pulling in a UI library, which would clash immediately next to everything else.

## Where a module's content actually renders

The persistent shell (header + sidebar, `Layout.js`) never unmounts between routes. Depending on which slot a module uses (`App_frontend/src/core/moduleSlots.js`):

- **`registerDashboardTab(moduleId, { key, label, component, position, sidebarEntry, pageKey, icon, focus, viewer })`** — embeds as an extra tab inside `Dashboard.js`'s existing tab bar. Your `component` renders *inside* Dashboard's content wrapper, which applies a page padding of 8 px (core v0.1.275; it was 20 px). Don't add your own outer full-page padding/background on top of that — just render your content directly, the same way `UserTab`/`Tickets`/etc. do.
  - **Add `sidebarEntry: true` if you also want a direct left-sidebar button that jumps straight to this tab** (tab bar and all) — no second component, no second route. This is almost certainly what you want if your instinct was to reach for `registerMenuPage` just to get a sidebar entry: use this instead, and your content stays inside Dashboard's shared tab bar, where users already expect to find every module. In the sidebar only the entry that is actually open is highlighted (blue): a `sidebarEntry` shortcut is highlighted only while its own dashboard tab is the one shown, the plain "Dashboard" button only when none of those shortcut tabs is selected, and a `registerMenuPage` button only on its own path. Previously every `sidebarEntry` shortcut lit up together whenever the Dashboard was open. No module change is needed.
  - A module whose menu page is listed under another module (`underModule`, below) has no permanent tab in the tab bar for users who see that module (core v0.1.240); while its page is open it has a tab of its own in the row.
- **`registerMenuPage(moduleId, { key, label, path, component, fullscreen, pageKey, onSelect, underModule, icon, focus, viewer })`** — its own route, reached via the left sidebar. From core v0.1.312 every menu page is drawn under the Dashboard tab row at its own path, with the module's tab selected; a menu page with no matching tab has a tab of its own only while it is open. It receives the `userData` prop, and its `?query` is its own (core consumes `?tab=` only on `/dashboard`). From core v0.1.313 `fullscreen` does not leave the shell: it means `viewer: true` (no padding, Focus mode). A menu page that matches a tab of its module is the same page as that tab (`docs/MFF-Core_module-core-api.md`, "One module page"). Register one `registerDashboardTab` with `sidebarEntry: true`; add `registerMenuPage` only when something links to your own path, with the same component and label.
  - **`onSelect` (optional, core v0.1.237): act on a click on the menu entry**. Only Desk may use it to open a new browser tab (user's rule, 08/12/2026: MFF's own screens open no tab or window). It gets no arguments. The sidebar calls it inside the click, before navigating, so `window.open()` in it still counts as the user's own action. Open the window before any `await`; for an address that must be fetched first, open a blank window at once and set its address later (`window.open` with `noopener` returns `null`). It is called on every click on that button, also when the page is already open (the page is not remounted, but the browser history gets one more entry). It is not called by a reload, a typed address, a bookmark, back/forward or a navigation made in code, and Dashboard tabs do not have it. Core does not wait for it and ignores what it returns; a throw or a rejected promise is logged in the browser console and the page still opens. Anything but a function makes `registerMenuPage` throw. It is also called while a developer uses "view as" (requests that change something are still refused). Detect it with `coreApi.menuPageOnSelect === true`; an older core accepts `onSelect` and never calls it.
  - **`underModule` (optional, core v0.1.239): list your module under another module's menu entry**, e.g. `underModule: 'mx'`. The entry is listed indented, directly below that module's entry in the left sidebar (below its first one, if it has several); several entries under the same module are in alphabetical order. It stays an ordinary entry, in its usual alphabetical place, when that module is not installed, the user has no access to it, or it has no left-menu entry (neither a menu page nor a `sidebarEntry` dashboard tab). So don't add `requires` for this. **While your entry is listed under that module, your module has no permanent tab in the tab bar** (core v0.1.240); while its page is open it has a tab of its own in the row. Your Dashboard tabs are not in the tab bar and your `sidebarEntry` shortcuts are not in the menu, so your menu page must offer everything your tabs did. A menu page of yours registered without `underModule` stays an ordinary entry. A link to one of your tabs (`/dashboard?tab=<key>`: an old bookmark, a notification) opens your menu page (the first of yours listed under that module), keeping other query parameters and the `#` part; a remembered Dashboard tab never leaves the Dashboard (the first tab is shown and the saved choice is kept). When the user does not see the other module, nothing changes: you keep your tabs and your ordinary entry. Access, your page's path and its saved page state stay as they are, and access to one module gives nothing on the other. One level only: a module that uses `underModule` cannot have other modules under it, not even under its `sidebarEntry` shortcut (they are then ordinary entries), and naming your own module does nothing. The group does not collapse. It is an option of `registerMenuPage` only, not of `registerDashboardTab`, and not a manifest field. Anything but a non-empty string makes `registerMenuPage` throw. Detect it with `coreApi.menuUnderModule === true`; an older core accepts `underModule` and lists an ordinary entry.

### Restricting a tab/page to specific roles/groups/users

Pass **`pageKey`** (one of the keys your own `module.manifest.json` `"pages"` list declares — see `docs/MFF-Core_module-access.md`) and core hides the tab/sidebar entry/route entirely from anyone not granted that page, the same way an inactive whole module has no tab/route at all for anyone. Note this starts locked down, not open: a declared page with no grant configured yet defaults to developer/administrator only, so it's normal for a brand-new page to be invisible to everyone else until an admin actually grants it to other roles/groups/users at Setup → Preferences → 🔐 Access. This is done in core (`Dashboard.js`/`Sidebar.js`/`App.js` checking `isPageAllowed()` from `moduleSlots.js` against the per-user `pages` array `GET /api/modules` already returns for your module) rather than inside your own component, because `register(coreApi)` runs once at app startup, before login — your module has no way to know yet which pages this particular user can see, and nothing re-runs `register()` after login/logout to let you decide then. Don't render a "no access" message inside an always-registered tab as a substitute for this — that still leaks the tab's existence to someone who shouldn't see it. Your backend route(s) should still call `coreApi.requirePage(pageKey)` as well — the frontend hiding the tab is a UX nicety, not the actual enforcement.

Either way, you're never responsible for the header or sidebar — only your own content area.

### Where your tab sits in the bar

The Dashboard tabs, and the left-sidebar entries that come after the fixed "Dashboard" entry, are listed **alphabetically by their displayed label** (case-insensitive; a leading emoji is ignored). The one exception is a menu page with `underModule` (above), which is listed under that module's entry. So choose the `label` with that in mind. A module's `position` in `registerDashboardTab` and the admin override `MODULE_<ID>_DASHBOARD_POSITION` no longer affect the order: both are still accepted but ignored, so a module has no need to set either.

### Lists of people

People are chosen with `coreApi.ui.PeopleBoxes` (several) or the single `coreApi.ui.UserPicker` (one) only; no module makes its own list of people. (`PeopleBoxes`: core v0.1.389.)

Every list of people a module shows (tables, pickers, exports) is sorted by first name, then last name, case-insensitive, as core's own lists are. Where a username is shown, label the person "First Last (username)". `coreApi.listUsers()` already returns users in that order (`docs/MFF-Core_module-core-api.md`, "`listUsers()`").

### Page state

A module remembers where the user was with `coreApi.usePageState` (`docs/MFF-Core_module-core-api.md`, "`usePageState`"): every page and tab persists its selected tab or sub-tab, selection, filters, search, sort, columns, open and collapsed sections, and unsaved drafts. Test leave, return and reload.

## Theme and layout (core v0.1.275)

Where this section differs from what follows, this section wins. Modules take colours and sizes from `coreApi.theme` (`docs/MFF-Core_module-core-api.md`, "Theme and layout") and never write hex colours.

- **Header:** 32 px, navy, with the banner as a gold pill (one line, ellipsis, full text on hover; announcements change every 10 seconds).
- **One 30 px row:** the Dashboard's tabs on the left and the project picker on the right. Above a module there are 62 px in total (it was about 145).
- **Page padding:** 8 px, and none around a `viewer: true` page.
- **Left menu:** 172 px, navy, one line per entry, foldable to 48 px. The menu has a Fold button; the fold is kept per user (page state `core.menu.folded`). A `registerDashboardTab` / `registerMenuPage` entry can set `icon` (one short text; default the first letter of the label).
- **Focus mode:** a button in the header, or the F key when no field has focus; Esc leaves it. It hides the header, the tab row and the menu, and leaves a 3 px brand-coloured line across the very top and a small dark-navy pill centred at the top (8 px from the edge). The pill shows the module name in bold, the project name after it (dimmed, only if a project is selected) and a gold "Exit" button. Clicking Exit, or pressing Esc, brings the bars back. F turns Focus on and is ignored while typing in a field. The header's Focus button appears only on pages whose module set `focus: true` or `viewer: true`. It is kept per user and per module (page state `core.focus`). A page can go into Focus mode only if it registered with `focus: true`; `viewer: true` also turns Focus on.
- **ProjectTabs** is a picker at the right end of the Dashboard tab row, on a menu page too; in Focus mode it is hidden.
- Feature tests: `coreApi.focusMode === true` and `coreApi.theme` exists. An older core ignores `icon`, `focus` and `viewer`.

## Colours (core v0.1.275)

Core's colours are CSS variables (`App_frontend/src/core/styles/theme.css`), and core ships shared button, table, tab, field, box, chip and message classes that use them (see "Shared styles" below). **No hex colours in modules.** The same variable names are redefined for dark mode (`:root[data-theme="dark"]`), so a module that uses the variables gets dark mode for free; hex colours do not. In JavaScript (canvas, inline styles), `coreApi.theme.color` gives the same values (`MFF-Core_module-core-api.md`, "Theme and layout").

| Purpose | Variable | Used for |
|---|---|---|
| Primary button | background `var(--brand)`, text `var(--on-chrome)` (white); hover `var(--brand-light)`, pressed `var(--brand-dark)` | The main action |
| Danger / delete | `var(--danger)` | Delete buttons and error text **only**, never warnings |
| Secondary button | transparent, 1 px `var(--line)` border, text `var(--ink)`; hover `var(--surface-hover)` | Other actions |
| Link | `var(--brand)` | Links |
| Focus ring | 2 px `var(--brand-light)`, offset 1 px | Core sets it globally for `:focus-visible` |
| Info chip | `var(--info)` | Information badges |
| Status chips | `var(--status-ok)` (green), `var(--status-warn)` (amber), `var(--status-danger)` (red) | Separate from the brand colours |
| Highlight | `var(--accent)`, text on it `var(--on-accent)` | Highlights, the active icon, the banner |
| Page and card background | `var(--surface)`; alternative panels `var(--surface-alt)` | |
| Text | `var(--ink)`; secondary text `var(--ink-muted)` | |
| Lines | `var(--line)` | Borders and separators |
| Chrome (header, left menu) | background `var(--chrome)`, text `var(--on-chrome)`, muted text `var(--on-chrome-muted)`, hover `var(--chrome-hover)`, lines `var(--chrome-line)` | Core's own bars |

## Shared styles (core v0.1.392)

Core's `styles/shared.css` is global: put the class on the element. No module stylesheet copies these. Colours stay only through core's variables, never a written colour.

- **Buttons:** `mff-btn` (plain/secondary), `mff-btn-primary` (main action), `mff-btn-danger` (delete), `mff-btn-accent`, `mff-btn-small` (row buttons), `mff-btn-link` (looks like a link). `aria-pressed="true"` is the toggled look.
- **Tables:** `mff-table-wrap` (border and scroll) around `mff-table`; modifiers `mff-table-compact`, `mff-table-sticky`; row classes `mff-row-click`, `mff-row-selected`, `mff-row-off`, `mff-row-total`; cell class `mff-num` (right-aligned numbers). The header look comes from `thead th`.
- **Tabs and menus (one font and size everywhere):** the size is the theme variable `--menu-font-size` (13px), used by the left menu, the tab row, `mff-tab` and ProjectTabs; levels differ only by underline or background, never by font or size. Draw every tab bar with `coreApi.ui.Tabs`, or the shared classes `mff-tabs` (the bar, `role="tablist"`) with `mff-tab` buttons (`role="tab"`; the active one is `aria-selected="true"`, not a class); sub-tabs and inner tabs are `mff-tabs mff-subtabs` (`<Tabs subtabs>`). A module writes no font, size, padding or weight on a tab or menu entry and has no tab/menu CSS of its own. An embedded program (CCP4i2, Moorhen, Doppio, ABCFold's report) keeps its own.
- **Fields:** `mff-field` (one row), `mff-label`, `mff-input` (input, select, textarea; `mff-input-block` for full width; `aria-invalid="true"` gives a red border), `mff-check`, `mff-field-error`, `mff-form-grid`, `mff-toolbar` (a row of controls), `mff-spacer`, `mff-actions` (right-aligned buttons).
- **Boxes:** `mff-box` (with `mff-box-head`, `mff-box-title`, `mff-box-danger`), `mff-grid`, `mff-facts` (a `dl` of label and value), `mff-section` (a `details`), `mff-tiles` and `mff-tile`.
- **Chips and lights:** `mff-chip` with `-brand`, `-ok`, `-warn`, `-danger`, `-info` or `-muted`; `mff-chip-outline`; `mff-dot` with `-ok`, `-warn` or `-danger`.
- **Messages:** `mff-card-title` (the name on a card: 1.3rem, bold, wraps; core v0.1.408) with `mff-meta` for the muted line under it, `mff-note`, `mff-ok`, `mff-warning`, `mff-error` (boxes), `mff-empty`, `mff-loading`, `mff-hint`, `mff-meta`, `mff-muted`, `mff-danger-text`, `mff-warn-text`; `mff-progress` (with `-ok`, `-warn` or `-danger` on the inner bar); `mff-pre` (plain output) and `mff-mono`.
- **New theme variables:** `--neutral`, `--brand-soft`, `--info-soft`, `--ok-soft`, `--warn-soft`, `--danger-soft`, `--shade`, `--shadow`.

- **Item picture variables (core v0.1.428, changed in v0.1.429)**, used by `GridBoxDiagram` and `PuckDiagram`: `--item-copper`, `--item-copper-dark`, `--item-box-grey`, `--item-on-light`, `--item-on-dark` (v0.1.428); `--item-puck-violet-a`, `--item-puck-violet-b`, `--item-puck-violet-well`, `--item-puck-violet-floor`, `--item-brass`, `--item-brass-dark` (the side view of the puck, v0.1.434; the blue puck variables of v0.1.434 are removed in v0.1.435), `--item-puck-red-a`, `--item-puck-red-b`, `--item-unipuck-a`, `--item-unipuck-b` and `--item-steel` (v0.1.429). `--item-puck-violet` is removed.

A module's own stylesheet holds only what core cannot have, such as a calendar grid.

## Components (`coreApi.ui.*`, web app)

- `Dialog({ title, onClose, actions, width, children })`: the one dialog. Escape and × call `onClose`; a click beside it does nothing; focus is taken and given back. `actions` are the buttons at the bottom (class `mff-btn`). `width` is in px (default 560, never wider than the window). Every textarea inside a `Dialog` is as wide as the dialog, like the other fields, without the module setting a width (core v0.1.439). No new props.
- `LogViewer({ text, cut, note, maxLines, year, empty, label })`: the one log viewer. A bordered box with its own scroll (maximum height 480 px) that follows the newest line while the text grows, stops when the user scrolls up, and then shows "↓ Latest". `cut` (boolean): the server sent only the end of the file, which is said above the box; `note` is added to that sentence. `maxLines` (default 5000): only the last lines are put in the page, and the box says how many are left out. `year`: for syslog lines without a year. `empty`: the words shown when there is no text. Dates in the text are shown day first (ISO, 2026/11/28, 20261128-14:20:01, 28-Nov-2026, syslog); a time that names its zone (such as `+0000` or `Z`) is shown in this computer's time without the zone (core v0.1.398), and a time without a zone is left as written; dates in file names and paths are left alone.
- `EquipmentPicker({ value, onChange, disabled, current, label, afterReason })` (core v0.1.401): chooses ONE Lab item, or none. `value` is the item's number (a number or numeric text), or `''` / `null` for none. `onChange(choice)` gets `{ id, name }`, or `null` for "None" (core v0.1.400 gave the bare id). `current` is the name of the item chosen now; it is shown when Lab's list cannot be read or no longer holds the item. `label` defaults to "Equipment". `afterReason` is text added after the reason when Lab cannot be reached. The list is `GET /equipment-groups/equipment`, so the person needs the role `developer`, `administrator`, `facility_manager` or `facility_staff`.
- `StructureViewer({ url | file, format, colorBy, surface, opacity, height, rememberAs, onError })` (core v0.1.409): a 3D viewer for a PDB or mmCIF structure (WebGL; NGL is bundled with core, no CDN, and is loaded only when a viewer is shown). By default it shows the computed molecular surface of all atoms, about 35% transparent, with the C-alpha trace inside it, coloured by chain.
  - `url`: any URL the browser can fetch. `file`: a File or Blob instead.
  - `format`: `'pdb'` or `'mmcif'`; by default taken from the name (`.cif` and `.mmcif` are mmcif, anything else pdb).
  - `colorBy`: `'chain'` (default), `'plddt'` or `'bfactor'`; it is only the first choice, the user can change it.
  - `surface`: `false` to start without the surface. `opacity`: 0 to 1 (default 0.35). `height`: pixels (default 420).
  - `rememberAs`: the key of the user's choices (default `'core.structureViewer'`, one per page); Colour by and Surface are kept per user under it.
  - `onError(message)`: called when the structure cannot be loaded.
  - Controls on the viewer: Colour by (Chain, pLDDT, B-factor), Surface on or off, Reset view. With the mouse, drag rotates, the wheel zooms and a right drag moves. pLDDT colours use the theme variables `--plddt-very-high`, `--plddt-confident`, `--plddt-low` and `--plddt-very-low`.
  - Structure viewers are not graphs: they are the one viewer for structures, so a module does not bring its own.
- `GridBoxDiagram({ boxNumber, colour, clipped, unclipped, clippedLabels, unclippedLabels, orientation, size, rememberAs, kind, boxName })` (core v0.1.428, notch changed in v0.1.429; `kind` and `boxName` added in v0.1.437): the one picture of a cryo-EM grid box. It draws the NanoSoft Hybrid Grid Box (SKU 14011042) seen from above. A module does not draw a grid box of its own.
  - Layout: four clipped positions on the left (2 pockets of 2 autogrid seats) and four unclipped diamond pockets on the right. The notch is exactly between the clipped and the unclipped side (a round bite at the top or bottom, core v0.1.429). Positions 1 to 4 are counted from the notch end. An autogrid moves straight across to the unclipped place with the same number.
  - `boxNumber`: the number shown on the box. `colour`: the hex colour of the box record; none gives grey (`#C8CACD`). The pockets are a darker shade of the box colour.
  - `clipped` and `unclipped`: the positions (1 to 4) that hold a grid. Give `[1, 3]`, or `[{ position, label }]`, or `{ 1: true }`. A place with a grid shows a copper disc; an empty place is plain.
  - `clippedLabels` and `unclippedLabels`: `{ position: text }`, a text shown for a position.
  - `orientation`: `'down'` or `'up'`, the notch end. Left out, the notch is down and a "Notch down / Notch up" switch is shown; the choice is kept per user under `rememberAs`. When `orientation` is given it is fixed and there is no switch. Numbers, labels and the words "Clipped" and "Unclipped" always stay upright.
  - `kind` (core v0.1.437): `'hybrid'` (default, unchanged) or `'clipped4'`; `GridBoxDiagram.kinds` lists them. `'clipped4'` is the box of 4 clipped grids, identified by a name. It has the same round outline, notch, centre hole and colours, with 4 pockets in 2 rows of 2, numbered 1 to 4 (notch up: 1 top left, 2 top right, 3 bottom left, 4 bottom right), and copper where `clipped` (`[1..4]`) says a grid is. It has no unclipped side: `unclipped` is ignored, and the words "Clipped" and "Unclipped" are not drawn. The geometry is a sensible drawing, not yet measured from a photograph.
  - **Same size for every kind (core v0.1.438):** every kind (`'hybrid'`, `'clipped4'`), with or without labels, has the same outer box, so the circle has the same diameter at one `size`. A box with no labels is no longer drawn bigger than a labelled one. No new props.
  - `boxName` (core v0.1.437): shown under the drawing as written. For `'clipped4'`, `boxNumber` is shown the same way when there is no name. The `'hybrid'` box still shows "Box 629" for `boxNumber`.
  - `size`: `'small'` (150 px), `'normal'` (280 px, default) or a number of pixels.
  - `rememberAs`: the key of the kept choice (default `core.gridBoxDiagram.orientation`).
- `PuckDiagram({ kind, positions, selected, onSelect, size, caption, view, dropAccept, onDropWell, dropDisabled })` (core v0.1.428, replaced in v0.1.429; `caption` added in v0.1.433; `view` added in v0.1.434; the drag and drop props added in v0.1.436): the one picture of a puck seen from above. A module does not draw a puck of its own.
  - `kind`: which puck. `PuckDiagram.kinds` lists the kinds:
    - `'mitegen-gen2-cryoem'`: MiTeGen Gen 2.0 cryo-EM puck (M-CEMG2-1), 12 wells, violet, with a clear lid that has a slot from the bottom edge.
    - `'moldim-cryoem'`: Molecular Dimensions cryo-EM puck, 11 wells, red, no lid.
    - `'unipuck'`: MX Unipuck, 16 pin sockets, dark. The numbering of the pin places was read from a small photo and the user has still to check it.
  - `positions`: `{ n: { label, boxNumber or sample, colour, clipped?, unclipped?, kind?, boxName?, drag? } }`, what is in place `n`. `kind: 'clipped4'` (core v0.1.437) draws that box, the box of 4 clipped grids, in the well. `boxName` (core v0.1.437) is written on the label of the well, cut at 7 characters, and in the tooltip, instead of `boxNumber`.
    - In a cryo-EM well, a grid box is drawn as a small grid box, notch down, filling the well, with its number on a small white label at the top of the well. `clipped` and `unclipped` (positions 1 to 4) show copper. An empty well shows its number.
    - On the Unipuck, a pin is a steel cap with a small dot in `colour`; `label` is its tooltip.
  - `selected`: the place that is selected; it gets a gold ring. `onSelect(n)`: called when a place is clicked. The places can be clicked (click, Enter or Space) only when `onSelect` is given.
  - `size`: pixels, default 360.
  - `caption` (core v0.1.433): text, for example the puck number, drawn under the puck and readable at size 90. Not given means no caption. In the top view it is sized to fit long numbers (core v0.1.435).
  - Without `onSelect` the puck is not clickable.
  - **Drag and drop (core v0.1.436, top view: the wells and the Unipuck sockets).** The module saves and re-renders; core does not move anything.
    - `dropAccept`: a type or a list of types of `DragItem` that a position accepts (left out: any).
    - `onDropWell(n, { type, id, data })`: called when an item from `coreApi.ui.DragItem` of an accepted type is dropped on position `n`. While one is over a position, it shows a dashed accent ring and `data-over="true"`.
    - `dropDisabled`: `true`, or a function of `n`, switches positions off.
    - `positions[n].drag = { type, id, data, label }` makes what is in position `n` draggable (half opacity while dragged), to a `DropZone` or to another position.
  - `DragDrop.js` also exports `beginDrag`, `endDrag`, `dragTakes` and `takeDragged`, for drawings that are not divs. They are for core's own use and are not in `coreApi`.
  - `view` (core v0.1.434): `'top'` (default) or `'side'`. `'side'` draws the puck standing on a shelf, seen from the front, as a true elevation. It is the same puck as the top view (core v0.1.435): the same colours (the violet of `'mitegen-gen2-cryoem'`), the same diameter and scale (at one size its width equals the top view's width) and the same lid slot width, all from `puckKinds.js`. The height is 0.36 of the diameter. A round brass data-matrix label is in the middle of the side. `caption` (for example AG03148) is engraved on it: the letters at the start on the left of the label, the rest (the digits) on the right; with no letters, the digits only, on the right. There is no "MTG" text.
    - Only the kind `'mitegen-gen2-cryoem'` has a side view; `PuckDiagram.sideKinds` lists them. Any other kind with `view="side"` is drawn from the top.
    - In the side view `positions`, `selected` and `onSelect` mean nothing, and `caption` is engraved on the body instead of drawn under the puck. `size` is the width in pixels.
    - The proportions were worked out from the user's oblique photo (23/12/2026): the top face is an ellipse with minor/major 0.77 (camera 50 degrees above horizontal), and the puck is 0.36 of its diameter high (body 0.285, lid 0.075). Source: `App_frontend/src/core/components/PuckSide.js` (measurements in `PUCK_SIDES`).
  - Grid box and puck pictures are item viewers, not graphs (like the structure viewer): they use no chart colours.
- `DragItem({ type, id, data, label, disabled, style, className, children })` (core v0.1.433): wraps anything in a draggable inline-block `div`. `type` is a kind string, `id` says which one, `data` is JSON that goes with it, and `label` is its accessible name and tooltip. While it is dragged it has `data-dragging="true"` and half opacity. Source: `App_frontend/src/core/components/DragDrop.js`.
- `DropZone({ accept, onDrop, label, disabled, style, className, children })` (core v0.1.433): the place a `DragItem` is dropped. `accept` is a type or a list of types (left out: any). `onDrop({ type, id, data })` is called once per drop; the module saves at once, with no confirmation. While an accepted item is over it, it has an accent outline and `data-over="true"`. It works with mouse and pen drag only, so a module keeps a click or a menu for people who cannot drag.
- `Tabs({ tabs, value, onChange, subtabs?, label?, className? })` (core v0.1.414): the one tab bar. `tabs` is `[{ key, label, count?, title?, disabled?, hidden? }]`; `count` is shown as "Label (3)", `hidden` leaves the tab out, and `onChange(key)` is called with the tab's key. `subtabs` draws sub-tabs and inner tabs (`mff-tabs mff-subtabs`).
- `EmbeddedApp({ ticketPath, to?, title?, offset?, allow? })` (core v0.1.415): shows a program full page in a frame, signed in for the person automatically. `ticketPath` is the `ticketPath` that the module's backend `coreApi.createEmbeddedApp` returns, with the mount in front: `/<mount><path>-ticket`. `allow` is the frame's `allow` attribute (core v0.1.419), by default `"cross-origin-isolated; fullscreen; clipboard-read; clipboard-write"`. It remembers, per user, the address the person was at inside the program, and opens the program there next time (core v0.1.418); a given `to` wins over it. The module writes no frame, ticket or sign-in code of its own. Setup and rules are in `MFF-Core_module-core-api.md`, "A program shown inside MFF".
- `RoomPicker({ value, onChange, disabled, current, label })` (core v0.1.408): chooses ONE room, or none. `value` is the room's id. `onChange({ id, name } | null)`. Keep the id and ask core (`coreApi.rooms.item(id)`) for the name; do not keep a copy of the name.
- `EquipmentAdminBoxes({ value: { userIds, groupIds }, onChange({ userIds, groupIds }), disabled, title, outTitle })` (core v0.1.412): the boxes of names, in and not in, for people AND groups that administer a piece of equipment; it lists them itself. Use it with the server call `coreApi.equipment.setAdmins`.
- `EquipmentGroupBoxes({ value, onChange, disabled, title, outTitle })` (core v0.1.408): the boxes of names for equipment groups, in and not in; it lists the groups itself. `value` is an array of group ids and `onChange(ids)` is called with the new array. Use it with the server call `coreApi.equipment.setGroupsUsing`.
- `ImageCropper({ file, aspect, maxWidth, maxHeight, quality, type, onDone, onCancel, title })` (core v0.1.404): lets the user crop a picture before it is uploaded. `file` is a File or Blob. `aspect` is width / height (default 1). `maxWidth` and `maxHeight` scale the cropped picture down to fit, never up. `quality` is 0 to 1 (default 0.9). `type` is `'image/jpeg'` (default) or `'image/webp'`. `title` defaults to "Crop the picture". It is its own `Dialog`: the module renders it while cropping and removes it in `onDone(blob, fileName)` or `onCancel()`. `onDone` gets only the cropped part, and `fileName` is the old name with `.jpg` or `.webp`. The user drags the frame to move it and drags a corner to resize it (the shape stays fixed). Keyboard: arrows move, Shift gives bigger steps, + and - resize, Enter crops. Touch works. Cancel, ×, and Escape call `onCancel`, with no "are you sure". See-through parts get a white back. Its styles are `mff-crop-*` in shared.css: do not copy them. Help text for users: "Drag the frame to move it, drag a corner to make it bigger or smaller, then press Crop."
- `SearchBox({ search, placeholder })` (core v0.1.405): the search box above a table. `search` is what `coreApi.useSearchedRows(rows, { rememberAs, fields, text })` returns (`{ rows, query, setQuery, searching, total }`); render `search.rows`, then pass them to `useSortedRows`. It filters as you type and is kept per user. A row matches when every word typed is found, in any order, ignoring capitals and accents; In the standalone form `<ui.SearchBox value onChange />`, `onChange` receives the TEXT, a string, never an event, and the × button calls `onChange('')`; with `search={search}` the hook's `setQuery` is used. It shows "3 of 20" when text is typed, with a × button ("Clear search", core v0.1.406) that empties it. With `rememberAs: 'module.page.table'` the text is kept per user; without it nothing is kept. Standalone: `<SearchBox value onChange placeholder count total />` and `coreApi.filterRows(rows, text, { fields, text })`. Styles `mff-search*`. Every list longer than a screen has it (rule 4b). See "Searchable tables" in the core API doc.
- `DateInput` and `DateTimeInput`: as already documented under Dates (dd/mm/yyyy and dd/mm/yyyy hh:mm, 24 h; `value` is ISO).

## Graphs

Core's only graphs: no chart library, no drawing of one's own. They take the theme's chart colours.

- `coreApi.Plot`: line, scatter, bar and step. `series` `[{ name, kind, x, y, err, colour, marker, dash, labels }]`; `x` and `y` axis objects `{ label, type: 'number' | 'date' | 'time' | 'category', min, max, scale: 'log', unit, zero, whole }`; `lines` (dashed reference lines, core v0.1.431: `[{ axis: 'x' | 'y', value, label, colour }]`, with `colour` 0 to 9 or `'brand'`, `'ok'`, `'warn'`, `'danger'` or `'muted'`); `title`; `legend`; `label`; `empty`; `height` (px; without it the graph fills its box); `zoom` (`false`: none; otherwise the wheel zooms, a drag moves, a double click resets); `onPointClick`. Hover shows the value.
- `coreApi.Sparkline`: the small trend line. `points` `[[time, value]]`, `min`, `max`, `unit`, `width`, `height`, `colour`, `label`.
- `coreApi.Gauge`: a half-circle, by default for a percentage. `label`, `value` (0-100 unless `max` is given), `unit` (default `'%'`; for example `'°C'`) and `max` (the value that fills the arc, default 100; core v0.1.431). The arc is `value` divided by `max`, the number is shown with the unit (for example `<Gauge label="CPU temp" value={36} unit="°C" max={90} limit={33} status="warning" />` shows "36 °C"), and the limit is written in the same unit. Without `unit` and `max` it stays a percentage from 0 to 100. Other props: `status` (`'ok'`, `'warning'`, `'critical'`, `'unknown'` or `'neutral'`; the word is written too), `limit`, `note`, `tag`. Put several side by side in a `mff-gauges` div. The row wraps onto several lines (columns of at least 130 px). To keep all the gauges in one line, add the class `mff-gauges-row` (`className="mff-gauges mff-gauges-row"`, core v0.1.432): they share the width and shrink, and the row scrolls sideways only when each would be under 70 px.
- `coreApi.UsageBar`: one bar with a name and a figure. `label`, `value`, `max`, `limit`, `warn`, `crit`, `text`, `colour`.
- `coreApi.BarStrips`: strips of bars over the same items, one strip per measure. `items` `[{ key, name, colour, faded, mark }]`, `strips` `[{ key, label, values, max, digits, line }]`, `selected`, `onOpen(key)`, `stripHeight`, `label`, `empty`.
- The pie stays `DrillDownPie` (now with `rememberAs`).

## Who is staff

The one check is core's. Server: `coreApi.isStaff(req.user)` (developer, administrator, facility_manager, facility_staff), `coreApi.isAdministrator(req.user)` (developer, administrator, and `SUPERUSER_ROLE`) and `coreApi.staffRoles` (the staff list, for `checkRole`). Web app: `coreApi.useRoles(userData).isStaff` and `.isAdministrator`. A module has no staff or administrator list of its own.

## Typography

No custom font stack — the browser default. Sizes used consistently:

- **16px, bold-ish via `<h1>`** — the one page-level title (header banner). A module should not need another one of these.
- **14px** — body copy, descriptive paragraph text above a table/section (e.g. `color: 'var(--ink-muted)', fontSize: '14px'`).
- **12–13px** — the default for almost everything interactive: table cell text and button labels (tab labels use `--menu-font-size`, 13px).
- **11px** — small/meta text: sidebar nav buttons, status chips, version strings, per-item counters.
- **Bold** (`fontWeight: 'bold'` or `600`) marks the active/selected state (active tab, active sidebar button) — not used for general emphasis.

## Spacing and shape

- **Border radius: `4px`** almost everywhere (buttons, panels, table containers). Small chips/badges use a slightly tighter `3px`. Sidebar nav buttons use `5px`.
- **Table cells: `padding: 12px`.**
- **Buttons: `padding: '4px 10px'`** for compact action buttons (table row actions), `'5px 10px'` to `'6px 14px'` for standalone buttons (Sync, Log Out).
- **Panels/cards:** `padding: 20px`, `border: '1px solid var(--line)'`, on `var(--surface)` (alternative panels `var(--surface-alt)`).
- Buttons in a row get `marginLeft: '6px'` between them, not a flex `gap` — matches the existing pattern, though either reads fine.

## Recurring layout patterns

The page has **no title**: the tab already names it, so no big `h1` or `h2` page headings. Content starts right under the 62 px of bars (header 32 px plus tab row 30 px). The page padding is `var(--page-padding)`, 8 px (0 around a viewer).

**Tab** (in the 30 px row, text at `--menu-font-size`, 13px): text `var(--ink)`, hover background `var(--surface-hover)`. The **active** tab has a 2 px bottom border `var(--brand)`, background `var(--surface)`, text `var(--brand)` and weight 600. The row has background `var(--surface-alt)` and a 1 px `var(--line)` bottom border.

**Sub-tabs** inside a module: `mff-tabs mff-subtabs` (see "Shared styles").

**Table, status chips and buttons:** use the shared classes in "Shared styles" below (`mff-table`, `mff-chip`, `mff-btn` and the rest), not styles of your own. Every column header with data must offer ascending and descending sort buttons, with natural sorting and the choice saved per user: use `coreApi.useSortedRows` and `coreApi.ui.SortHeader` (see "Sortable tables" in `docs/MFF-Core_module-core-api.md`). `ui.SortHeader` needs no class.

**Loading and empty states**: a centred "Loading..." with `padding: 20px`; an empty state with `padding: 20px`, text `var(--ink-muted)`, italic, border 1 px `var(--line)`, `border-radius: 4px`.

**Error text** uses `var(--danger)` (and only errors do).

**No new tabs or windows** (user's rule, 08/12/2026, every module). MFF's own screens never open a new browser tab or window: no `target="_blank"`, no `window.open`, no "Open in a new tab" button. Their links and buttons open in the same tab. The only exceptions are Desk (the remote desktop) and ABCFold's link to open a job's report in a new tab (the user's decision). A program shown inside MFF (CCP4i2, Doppio, Moorhen, ABCFold's report and so on) keeps its own behaviour, new tabs included: MFF never changes how it works. Also build only what the user asked for: no extra features, buttons or behaviours of your own; propose them instead.

**No "are you sure" popups** (user's rule, 08/12/2026, every module). When someone clicks Save, Rename, Run, Apply, Cancel or any other ordinary action, do it at once: no confirmation popup, no "are you sure". Show an error only when the server really refuses. The only exceptions, which may ask first: a permanent delete (data that cannot be recovered), and a reboot, upgrade or driver install of a machine that other people may be using. Remove any other confirmation you find.

## What not to bring in

- No CSS-in-JS libraries, no UI component kits. Use core's shared classes first; a module's own stylesheet holds only what core cannot have, matching the values above.
- No custom fonts/font-loading — the app doesn't set one, don't introduce one.
- No full-page background/padding inside a `registerDashboardTab` component — Dashboard's own wrapper already provides that (8 px since core v0.1.275); adding your own doubles it up visually.
