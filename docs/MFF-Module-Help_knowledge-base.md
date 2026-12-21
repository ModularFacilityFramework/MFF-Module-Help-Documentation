# Help & documentation: the Knowledge base

Articles about how things work and how to tune them (for example "Leica EM GP2: settings, how they work, and how to tune ice thickness"). Code: `backend/lib/knowledge.js`, `backend/routes/knowledgeRoutes.js`, `frontend/components/KnowledgeTab.js`. Written by `mff-help-documentation` only; other sessions send the text.

## Where an article lives

One file per article in `docs/knowledge/<slug>.md` (slug: lower-case letters, digits, `-`, `_`; at most 100 KB). It is not under `docs/help/`, so the help writer does not copy it to the wiki, and it is not a developer document. Front matter:

| Key | Content |
|---|---|
| `title` | The title shown. |
| `modules` | Module ids it is tagged with, comma separated (`cryoem`, `cryoem, science`). `core` means MFF as a whole. Without it the article is tagged `core`. |
| `updated` | `dd/MM/yyyy`. |
| `summary` | Optional. Without it the first paragraph (up to 240 characters) is used. |

The body is the same Markdown as a help page (README: "Allowed Markdown"): headings with `{#anchor}`, lists, tables, bold, italic, code and links; no raw HTML and no horizontal rules.

## Who sees it

- **The Knowledge base tab** of Help & documentation (`/help`, tab "Knowledge base"): every article, for everyone who has the module. Core's search box (title, tags, summary and the whole text), two sort buttons per column, and the open article, search and sort kept per user (`help.knowledge.open`, `help.knowledge.table`).
- **A part's own Help:** `source.pages(<module>)` also returns each article tagged for that module as a help page named `kb-<slug>`, so core lists it under the module's help and its search. `source.modules()` includes every module that has an article.
- Routes (`authenticateToken` only, no page of their own): `GET /help/knowledge` (the list, with the plain text for the search) and `GET /help/knowledge/:slug` (one article).

There is no access list of its own (rule 13). The files are read on every request, so a new commit shows after "Update all" without a restart.

## Adding an article

Add the file, commit and push. Tag every part of MFF it is about. The old CryoEM reference tab (magnifications, hole sizes, session outcomes) was removed in module 0.1.1216; its three tables were empty and are dropped at start-up only while they are empty (`dropCryoemReferenceTables` in `backend/index.js`). A reference topic is an article tagged `cryoem`.
