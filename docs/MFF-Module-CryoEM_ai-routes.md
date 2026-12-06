# CryoEM module: routes for the AI module

Module `cryoem`, v0.1.101. The CryoEM module serves the module `ai` (a call with `req.delegatedFrom === 'ai'`, made with `callModuleAsUser`) under `/external`. See `docs/MFF-Core_module-core-api.md` for delegated calls.

- The module's manifest has `actsAsUsers: true` and `"optionalCalls": ["ai"]` (core v0.1.316 or later). They are used to read the person's GPU limit from the `slurm` module when an AI chat starts an export or a single job, and to check the person's click with the `ai` module.
- Rights are checked by CryoEM itself, with `coreApi.hasPage`, for the person the AI acts for.
- Everything not listed here stays `direct_user_only`: a call from the AI is refused.

## Read only
- `GET /external/cryosparc/projects`
- `GET /external/cryosparc/projects/:uid/workspaces`
- `GET /external/cryosparc/projects/:uid/workspaces/:wuid/jobs`
- `GET /external/rawdata/datasets?search=&limit=`
- `GET /external/rawdata/datasets/:id/export-options`
- `GET /external/rawdata/datasets/:id/exports`

## Starting an export: two steps
1. `POST /external/rawdata/datasets/:id/export-plans` runs the checks and makes nothing. It answers `{ planId, summary, problems }`. A plan is kept for 15 minutes, in memory, for each person.
2. `POST /external/rawdata/export-plans/:planId/start` with `{ confirmed: true, confirmation: <the words the person clicked>, answerId }`. It runs the same code as the **Export** button (`MFF-Module-CryoEM_cryosparc-export.md`) and answers `202 { export }`.

The export is recorded with origin `ai` and shown as "Started from AI chat". It is logged.

## Single cryoSPARC jobs and results
Code: `backend/routes/aiJobs.js`, `backend/export/jobTypes.js`.

- `GET /external/cryosparc/job-types`: the allow-list, the ranges, `aiJobs {limit: 4, active}` and the confirmation words.
- `POST /external/cryosparc/projects/:p/workspaces/:w/job-plans` with `{ type, inputs, params, title? }`: runs the checks and makes nothing. The plan is kept for 15 minutes, in memory.
- `POST /external/cryosparc/job-plans/:planId/start` with `{ confirmed, confirmation: "Yes, queue it", answerId, clickToken }`: checks again, asks the AI module `GET /external/clicks/:token` (once), then creates, connects, verifies and queues one job. It answers `202 { job }`. The job is recorded in the table `cryoem_cs_ai_jobs` with origin `ai` (a new table: it needs the module's Update, or Apply Schema).
- `GET /external/cryosparc/projects/:p/jobs/:j/results`: read only.

Only projects MFF offers for exports can be used. Jobs are written only for the person whose cryoSPARC account MFF signs in with. There is no call to kill, clear, delete, move, clone or share.

## Which microscope the data came from
Read only, for the AI module only (from 0.1.101).

`GET /external/microscope-evidence?dataset=<id>` needs the Raw data right. `GET /external/microscope-evidence?project=P..&workspace=W..[&job=J..]` needs the export right; the dataset's own files are read only if the person also has the Raw data right.

It answers `{ microscopes, evidence: [{ source, file, field, value, unit, note? }], problems, dataset | imports + datasets }`. The sources are `epu_session_xml`, `epu_movie_xml`, `movie_header`, `cryosparc_import` and `dataset_record`. It gives file names only, never a path or a host name. Nothing is guessed: what is missing appears in `problems`.

**Setting `MODULE_CRYOEM_MICROSCOPES`** (optional, in the backend's `.env`, JSON): a list of `{ name (required), model, instrumentModels[], instrumentIds[], voltagesKv[], detectors[], csMm }`, up to 20 entries, so that the AI can say which microscope the data came from. Unset: the AI is told there is no list. There is no schema change and no new table.
