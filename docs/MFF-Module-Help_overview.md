# Help & documentation: overview

The module `help` (display name "Help & documentation", table prefix `help_`, mount `/help`). It is the one place for MFF's user help, developer documentation and knowledge base. This page maps the module; the details are in `MFF-Module-Help_wiki.md` (facility wiki) and `MFF-Module-Help_knowledge-base.md` (articles). How help is written: `docs/help/README.md`.

## Where the text lives

- `docs/help/<module id>/<page>.md`: the user help of every module, written by this session from what the module sessions send. Core reads it through this module (`registerHelpProvider({ source, feedback })`, `backend/lib/helpProvider.js`, `backend/lib/wiki/source.js`).
- `docs/<file>.md`: developer documentation, shown to staff only.
- `docs/knowledge/<slug>.md`: Knowledge base articles.
- Once the facility wiki is connected, help and developer documentation are written to it by "Update all" and read back from MFF's copy of it.

## Tabs (`frontend/components/Dashboard.js`)

One page, registered as both the Dashboard tab and the left-menu entry (`/help`). The inner tab is kept per user (`help.dashboard.tab`).

| Tab | Who | Code |
|---|---|---|
| Documentation (`read`) | everyone with the module | `DocsTab.js`, `DocsTree.js`, `DocsPage.js`, `DocsSearch.js`, `WikiEditor.js`, `PageFeedback.js` |
| Knowledge base (`knowledge`) | everyone with the module | `KnowledgeTab.js` |
| Feedback (`feedback`) | page `feedback` | `FeedbackTab.js` |
| Wiki (`wiki`) | page `wiki`, and only once the wiki is connected | `WikiTab.js` |

A link `/help?doc=<module>/<page>#<anchor>` (or `?wiki=<title>`) always opens the Documentation tab. Each tab has a "?" (`HelpIcon module="help" page=<tab key>`); its page is `docs/help/help/<tab key>.md`.

## Pages on core's Access page (`module.manifest.json`)

| Key | Label | Gives |
|---|---|---|
| `feedback` | Read help feedback | the Feedback tab and its routes |
| `editwiki` | Edit wiki | the editor in Documentation (`/help/wiki/edit`, `preview`, `save`) |
| `wiki` | Wiki: Write again and edits | the Wiki tab, `write-again`, `edits` |

The module keeps no access list of its own.

## Feedback ("Was this useful?" and "Report a problem")

Table `help_feedback`. Buttons under every help page (in the Documentation tab and in core's "?" help, which calls `feedback` of the help provider). One answer per person and page: a new one replaces the old one. Limits per person: 10 problem reports and 100 answers in an hour (`backend/lib/feedback.js`); a message is at most 2000 characters. A problem report is also sent as a notification (`coreApi.notify`; the help text says e-mailed) to everyone who has the page `feedback`.
Routes: `POST /help/feedback` (module users), `GET /help/feedback` and `PUT /help/feedback/:id` (`{ handled }`, marks done or reopens; page `feedback`, newest 1000 rows).

## Daily report

`backend/dailyReport.js`, registered with `registerDailyReport(..., { area: 'people' })`: problem reports added and still waiting, wiki edits saved in MFF, documentation pages changed on the wiki and any failure. Counts only, no names or message text. Open reports and a failed writing show as "needs" until dealt with.

## Page state keys (`usePageState`)

`help.dashboard.tab`, `help.read.doc`, `help.read.find`, `help.read.open`, `help.read.scroll`, `help.read.results`, `help.read.report`, `help.wiki.editor`, `help.knowledge.open`, `help.knowledge.table`, `help.feedback.filter`, `help.feedback.table`, `help.wiki.failed`, `help.wiki.edits`.

## Tables and start-up work

`help_feedback`, `help_wiki_owned`, `help_wiki_state`, `help_wiki_pages`, `help_wiki_edits` (`backend/db/schema.sql`). At start-up, once the database takes connections, the module drops the old `help_articles` and `help_article_modules` ("Write articles", removed in 0.1.632) and `help_hole_sizes`, `help_magnifications` and `help_session_outcomes` (CryoEM reference, removed in 0.1.1216), each only while empty; one with rows is left and logged.

## Other routes

`GET /help/modules`: the parts of MFF this user has, `[{ id, label }]`, `core` first. Wiki and knowledge routes: see the two documents named at the top.
