# CryoEM module: forms

Module `cryoem`, v0.1.108 and later. The "Proposal" tab is now **Forms** and has two form types: the eBIC sample
proposal and the eBIC session report. User help: `docs/help/cryoem/forms.md`. Projects:
`docs/MFF-Module-CryoEM_projects.md`.

## Access
The manifest page `forms` (label "Forms") guards every proposal and report route. Core's page access decides who
has it; the module's own page-access list no longer has `proposal`.

## Tables
- `cryoem_session_reports` and `cryoem_session_report_images` are new.
- `cryoem_proposals` gains `bag_session` and `status`.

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
A session report is a project item of type `session_report`.
