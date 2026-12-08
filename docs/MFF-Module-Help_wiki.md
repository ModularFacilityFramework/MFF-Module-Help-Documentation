# Help & documentation: the facility wiki

How the module `help` connects MFF to the facility's MediaWiki (module version 0.1.605, core v0.1.322 or later). Code: `backend/lib/wiki/`, `backend/routes/wikiRoutes.js`, `frontend/components/Wiki*.js`.

## Setup

Three values in core's one `App_backend/.env` (written by whoever runs the deployment), read through `coreApi.getModuleConfig()`:

| Key | Value |
|---|---|
| `MODULE_HELP_WIKI_URL` | The wiki's script folder, the one that holds `api.php` (for example `http://127.0.0.1:<port>/<path>`). Empty or missing: no wiki, the module works as before. |
| `MODULE_HELP_WIKI_BOT_USER` | The service account's bot-password login name (`<user>@<name>`). |
| `MODULE_HELP_WIKI_BOT_PASSWORD` | Its bot password. |
| `MODULE_HELP_WIKI_READ_MINUTES` | Optional: how often MFF reads the wiki again (default 15). |
| `MODULE_HELP_WIKI_WRITE` | Optional: `off` on an installation that must read and edit the wiki but never write the docs to it (a development MFF sharing the facility wiki). Default `on`. |

Restart core's backend after changing them. The server needs `pandoc` (3.x) and `git`; the module folder must be a git checkout.

The service account needs the grants to read, edit, create, move (with subpages), delete and protect pages (protect only to unlock the pages older versions locked). The `MFF:` namespace needs subpages on. The module deletes and moves only the pages it wrote (below); the editor in MFF offers no delete, move or upload.

## The writer (Update all and "Write again")

`coreApi.registerUpdateStep` runs it once the module's new code runs after Install, Update or Update all. People with the page `wiki` can run it again with **Write again** (the Wiki tab). One run at a time.

- **Which files:** every `docs/<file>.md` → `MFF:Developer/<file>` (category `Staff only`); `docs/help/README.md` → `MFF:Developer/User-help-writing-guide`; every `docs/help/<module>/<page>.md` except `tips.md` → `MFF:<Module>/<page>` (the module id with a capital first letter; underscores are spaces on the wiki).
- **What it writes:** it keeps `help_wiki_owned` (file, title, hash of the source and converter version, and `written_revid`, the revision it saved last). A file whose hash is unchanged is skipped. A new file is created with `createonly`. If a page with that title already exists, it is taken over only when it carries the writer's own mark for the same file (`<div class="mff-meta" data-source="<file>">`: written by another MFF, or before the list was lost); otherwise the file fails with a message and nothing is overwritten. No page is protected; pages protected by versions before 0.1.632 are unprotected (`edit=all|move=all`) on the next run. A file no longer present deletes its page. A file renamed since the last commit written (`git diff -M`) moves its page with a redirect and its subpages (so its `/Notes` page moves too).
- **A person's edit is never lost:** each run reads the latest revision of every page on the list (50 titles per query). When it is not `written_revid` (or, for a row written before 0.1.632 with no `written_revid`, when it is not the service account's own outside MFF's editor), the page was edited by a person, on the wiki or through MFF's editor: it is not updated, moved or deleted. It is listed in `last_run.edited` (`file, title, revid, at, by, fileGone`) and on the Wiki tab as "Edited on the wiki, differs from the docs". It becomes MFF's again when the converted file equals the page's text (the change was brought into `docs/`), or when someone with the page `wiki` presses **Write the docs over it** (`POST /help/wiki/write-again { file }`).
- **Never written:** pages not on that list, `/Notes` pages, facility pages.
- **Edit summary:** `MFF docs <short hash> <commit subject>`, marked as a bot edit.
- **Result:** saved in `help_wiki_state` (`last_run`, and `last_commit` when nothing failed); returned to core as `{ message, failed: [{ item, error }] }`. The first run writes every file (about 250 pages, a few minutes).
- **Articles:** the facility wiki is the only place for articles. "Write articles" and its tables were removed in 0.1.632; at start-up the module drops `help_articles` and `help_article_modules` if they are still there and empty (a non-empty one is left and logged).

### Conversion

`pandoc -f markdown-auto_identifiers-raw_html-smart+lists_without_preceding_blankline -t mediawiki`, then:
- the front matter is read, not converted: title, `updated` and audience go into a hidden `<div class="mff-meta" data-...>`; a visible "written by MFF; a change made here is kept" notice follows;
- `{#anchor}` headings keep their anchor as `<span id="anchor">` inside the heading;
- `<!-- staff -->` blocks become `<div class="mff-staff">`;
- links `module/page#anchor` and `<file>.md#anchor` become wiki links to the matching titles;
- `{{`, `}}`, `~~~`, `__MAGIC__` are escaped, and inline code is wrapped in `<nowiki>`;
- `audience: staff` pages and developer docs get `[[Category:Staff only]]`.

Change `CONVERTER_VERSION` in `convert.js` when the conversion changes: the next run then writes every page again.

## The reader

MFF keeps a copy of every content page (main and `MFF:` namespaces, no redirects), in memory and in `help_wiki_pages`, read again every 15 minutes (only pages whose revision changed) and at once after MFF writes or saves a page. Readers always read the copy, so help shows when the wiki is down. Pictures are stored in the copy as `data:` URIs (up to 1.5 MB each; the wiki is not reachable from browsers).

The page HTML is rebuilt from an allowlist (`html.js`) and cut into parts at its headings. Links to help pages become `help:<module>/<page>#<anchor>`, to other wiki pages `wiki:<title>#<anchor>`. A staff block is a level-0 part with audience `staff`. A page's `/Notes` page is added at its end under the heading "At this facility" (anchor `facility-notes`).

**Who sees what.** A page in the category `Staff only` (or written from a staff-only file) is for staff only (`developer`, `administrator`, `facility_manager`, `facility_staff`), and so are staff blocks. This is who reads which text (the same staff as core's help), not page access: who may open the Wiki tab or edit is set on core's Access page only. It holds because users reach the wiki only through MFF. Such a page must not be included in another page.

**Core's help** (`registerHelpProvider({ source })`): a help page is answered from the copy once the writer has written it there (parts), else from its file (Markdown, exactly as core read it before). Facility pages in a category `MFF module <id>` are added to that module's help as `article-<page id>`. Field tips come from the files. Core applies module access, page access and staff filtering.

**This module's Documentation tab:** help pages through core (`/user-help/...`, drawn with `coreApi.ui.HelpContent`); facility pages by category and the developer documentation (staff) through `GET /help/wiki/index`, `/help/wiki/page?title=` and `/help/wiki/search?q=`. Addresses: `/help?doc=<module>/<page>#<anchor>`, `/help?wiki=<title>#<anchor>`.

## The editor

For people with the page `editwiki` ("Edit wiki") on core's Access page (no role check of its own); never while viewing as someone else. Routes: `GET /help/wiki/edit?title=`, `POST /help/wiki/preview`, `POST /help/wiki/save`.

- Saves go through the service account with the summary `<First Last> (<username>) via MFF: <what changed>`, and are recorded in `help_wiki_edits` (shown on the Wiki tab).
- A save is refused (`409`, the person's text kept, the current text shown) if the page changed, was created or was deleted since it was opened. The wiki does not count an edit by the same account as a conflict, and every MFF save is the same account, so the module compares the page's latest revision time with the one opened, and saves to one page one at a time; `basetimestamp` and `starttimestamp` are sent too, for edits made on the wiki itself.
- Editable: every page, including those the writer owns (see "A person's edit is never lost"). Refused: the `MediaWiki:` namespace and titles ending in `.js`, `.css` or `.json` (the wiki's own settings and scripts).
- The tick boxes add or remove `[[Category:Staff only]]` and `[[Category:MFF module <id>]]`.

## Routes

| Route | Who | What |
|---|---|---|
| `GET /help/wiki/status` | module users | `{ enabled, reachable, lastRefresh, pages, wikiPage, mayEdit, mayWrite, writes }`; with the page `wiki` also `error` and `writer` (`running`, `last`, `lastFailure`, `lastCommit`) |
| `GET /help/wiki/index` | module users | `{ developer: [{ title, name }], facility: [{ category, pages }] }` for that person |
| `GET /help/wiki/page?title=` | module users | a facility or developer page: `{ title, name, updated, staff, categories, modules, generated, parts }` |
| `GET /help/wiki/title?pageid=` | module users | `{ title }` of a page core shows as `article-<page id>`, if that person may read it (for **Edit this page**) |
| `GET /help/wiki/search?q=` | module users | `{ results: [{ title, name, heading, anchor, snippet }] }` (at most 100) |
| `GET /help/wiki/edit?title=`, `POST /help/wiki/preview`, `POST /help/wiki/save` | page `editwiki` | the editor |
| `POST /help/wiki/write-again` | page `wiki` | starts the writer; `202`, or `409` while it runs. Body `{ file }` (optional): also write that doc file over a person's edit |
| `GET /help/modules` | module users | the parts of MFF this user has, `[{ id, label }]`, with `core` first |
| `GET /help/wiki/edits` | page `wiki` | the edits saved through MFF |

All answer `404` while no wiki is set up, except `status`.

## Tables

`help_wiki_owned`, `help_wiki_state`, `help_wiki_pages` (the copy; safe to empty, it is read again) and `help_wiki_edits`. See `backend/db/schema.sql`.
