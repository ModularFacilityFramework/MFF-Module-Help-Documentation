# CryoEM module: forms

Module `cryoem`, v0.1.108 and later. The "Proposal" tab is now **Forms** and has two form types: the eBIC sample
proposal and the eBIC session report. User help: `docs/help/cryoem/forms.md`. Projects:
`docs/MFF-Module-CryoEM_projects.md`.

## Access
The manifest page `forms` (label "Forms") guards every proposal and report route. Core's page access decides who
has it; the module has no page-access list of its own. There is no `sample` page and no Sample tab any more (since 19/12/2026): samples are made and kept in Science, and the proposal and the grid boxes read Science's sample.

## Tables
- `cryoem_session_reports` and `cryoem_session_report_images` are new.
- `cryoem_proposals` gains `bag_session` and `status`.
- `cryoem_session_reports` has the same project columns as proposals (`project_id`, `in_template`,
  `item_project_id`, `item_in_template`), and the same read and write project rules apply.

## Routes
All under `/api/cryoem`:

| Route | Note |
|---|---|
| `GET`, `POST /session-reports` | |
| `GET`, `PUT`, `DELETE /session-reports/:id` | `PUT` needs `version`; 409 with code `changed` |
| `GET`, `POST /session-reports/:id/images` | `?sample=&kind=&name=` |
| `PUT`, `GET`, `DELETE /session-reports/:id/images/:imageId` | |
| `PUT /session-reports/:id/image-order` | |
| `GET /session-reports/:id/preview` | |
| `GET /session-reports/:id/export` | |
| `GET /report-prefill/datasets` | needs the Forms and Raw data rights |
| `GET /report-prefill?dataset=` | needs the Forms and Raw data rights |

## Science project items
A session report is a project item of type `session_report`. Its title is the short description, or
"Session report <BAG ID or number>"; its link is `/dashboard?tab=cryoem`.
