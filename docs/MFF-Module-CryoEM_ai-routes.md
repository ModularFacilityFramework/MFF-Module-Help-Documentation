# CryoEM module: routes for the AI module

Module `cryoem`, v0.1.119. The CryoEM module serves the module `ai` (a call with `req.delegatedFrom === 'ai'`, made with `callModuleAsUser`) under `/external`. See `docs/MFF-Core_module-core-api.md` for delegated calls.

- The module's manifest has `actsAsUsers: true` and `"optionalCalls": ["ai"]` (core v0.1.316 or later). They are used to read the person's GPU limit from the `slurm` module when an AI chat starts an export or a single job, and to check the person's click with the `ai` module.
- Rights are checked by CryoEM itself, with `coreApi.hasPage`, for the person the AI acts for.
- Everything not listed here stays `direct_user_only`: a call from the AI is refused.

## Read only
- `GET /external/cryosparc/projects`
- `GET /external/cryosparc/projects/:uid/workspaces`
- `GET /external/cryosparc/projects/:uid/workspaces/:wuid/jobs`
- `GET /external/rawdata/datasets?search=&limit=`. From 0.1.149 each entry in `datasets[]` gains `movies` and `gridSquares`. `movies` is the number of movie files in the dataset still there (from the scan's "movie" totals). `gridSquares` is the number of distinct `GridSquare_<n>` folders in the dataset still there (0 when there are none). Both are `null` before the dataset's first scan.
- `GET /external/cryosparc/classification` (0.1.135 on): the cryoSPARC projects shared with the person (administrators and developers: all). From 0.1.146 each project has `owner { mffUsername, how }`, `validated` and `mffProjectId`. From 0.1.149 each project's `datasets[]` entries gain the same `movies` and `gridSquares`.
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
- `GET /external/cryosparc/projects/:p/jobs/:j/results`: read only. From 0.1.104 it also gives `stats`, whose `kind` is one of `ctf`, `motion`, `extract` (0.1.105 on), `curation`, `refinement` or `class2d`: exposure statistics (quantiles estimated from cryoSPARC's histograms; EER motion is marked unreliable), the GSFSC at 0.143 and 0.5 by mask type, cFAR (cryoSPARC v5.0 and later only), particles used, symmetry and the mask outputs. 2D classification gives counts and the mean class ESS only, because per-class numbers are not in the job record. From 0.1.105: `motion` also has `outputPixelA`, `outputShape` and `fcropFactor` (the output micrographs' pixel size, size and Fourier crop); `extract` has `boxPixels`, `cropPixels`, `micrographPixelA`, `micrographShape`, `particlePixelA`, `particleShape` and `particles`; `refinement` (and ab initio) has `boxPixels` and `pixelSizeA` of the map, plus `mapShape`, `particlePixelA`, `inputParticlesJob` and `inputParticlesJobs`. The `motion`, `extract` and `refinement` stats carry `problems` (strings): a value that is not in the job's record is `null` and listed there, never computed from other values. The answer is scrubbed (its `link` is kept).
- `GET /external/cryosparc/projects/:p/jobs/:j/details` (0.1.104 on; AI only, needs the export right, read only): `{ project, uid, type, title, description, status, error, params: [{ name, title, section?, value, default, changed }], inputs, events, createdAt, queuedAt, startedAt, endedAt, lane, gpus, workspace, workspaces?, problems }`. `workspace` is the job's workspace uid (the first of cryoSPARC's `workspace_uids`, for example `"W1"`), or `null` if none is listed; `workspaces` is the list of all its workspace uids and is present only when the job is in more than one workspace. `events` are the last 120 log lines of type text, warning or error, 500 characters each. Titles and defaults come from cryoSPARC's register of job types; `changed` is null where the register does not give one. Paths, addresses, e-mail addresses and tokens are scrubbed.
- `GET /external/cryosparc/my-jobs?status=<comma list>&limit=<1-100>` (0.1.107 on; read only; the same rules as the other delegated cryoSPARC reads: the AI module acting for a person who has the export page). `status` values: `building`, `queued`, `launched`, `started`, `running`, `waiting`, `completed`, `failed`, `killed`. The default is `queued`, `launched`, `started`, `running`, `waiting`, `failed`; any other value gives 400. `limit` defaults to 20; a value outside 1-100 gives 400. Answer: `{ jobs, total, problems }`. Each job has `project`, `workspace` (the first workspace uid), `uid`, `type`, `title`, `status`, `queueMessage`, `madeBy`, `createdAt`, `queuedAt`, `startedAt`, `endedAt`, `error` (first line only, scrubbed) and `lane`; every field is always present and is `null` if empty. Jobs are newest first. `total` is the count of all matches before the limit. `problems` is a list of plain sentences.
  - Whose jobs (`madeBy`): `"ai_chat"` means the AI chat made the job for the person. `"cryosparc_user"` means cryoSPARC's `created_by_user_id` is the person, matched to a cryoSPARC user by user name, then e-mail. Only projects MFF offers are searched. Jobs made by MFF's own cryoSPARC service account, or without a creator, are not listed under `cryosparc_user`.
  - If the person is the account MFF signs in to cryoSPARC with, or if no cryoSPARC user matches the person, only `ai_chat` jobs are listed and `problems` says so. `problems` also says if a project's jobs could not be read, and how many jobs did not say who made them.

Only projects MFF offers for exports can be used. Jobs are written only for the person whose cryoSPARC account MFF signs in with. The job and run routes have no call to kill, delete, move, clone or share. The one call that clears is `POST /external/cryosparc/runs/:runId/steps/:n/iterate`, for a 2D Classification the run made and that no job uses.

## AI runs: carrying on by itself (0.1.166 on)
- `GET /external/cryosparc/projects/:p/jobs/:juid/classes`
- `GET /external/cryosparc/runs` and `GET /external/cryosparc/runs/:runId`
- `POST /external/cryosparc/runs/:runId/jobs`, `POST /external/cryosparc/runs/:runId/stop`, `POST /external/cryosparc/runs/:runId/done`
- Both starts (`POST /external/rawdata/export-plans/:planId/start` and `POST /external/cryosparc/job-plans/:planId/start`) take `carryOn` and `clickToken`.
- `GET /external/rawdata/datasets/:id/export-options` gives `standard`.
- The AI module is woken with `POST /ai/external/cryoem/run-events`.
- New tables: `cryoem_cs_ai_runs` and `cryoem_cs_ai_run_steps`. Core's Update / Update all applies them; Apply Schema is needed only if that step fails.

### 2D iterations (0.1.167 on)
- `POST /external/cryosparc/runs/:runId/steps/:n/iterate` with `{ params, reason, stage? }`.
- `POST /external/cryosparc/runs/:runId/jobs` takes job type `subset` (params `count`); `class2d` takes `stage` and `reason`.
- `GET /external/cryosparc/runs/:runId` gives `limits` and `iterations`.
- Run events add `iteration`, `stage`, `params`, `gpuSeconds` and `numbers`.
- 409 codes: `limit_iterations`, `limit_gpu_time`, `not_ended`, `has_children`, `job_state`, `stage_fixed`.
- New table `cryoem_cs_ai_run_iterations`.

## Which microscope the data came from
Read only, for the AI module only (from 0.1.101).

`GET /external/microscope-evidence?dataset=<id>` needs the Raw data right. `GET /external/microscope-evidence?project=P..&workspace=W..[&job=J..]` needs the export right; the dataset's own files are read only if the person also has the Raw data right.

It answers `{ microscopes, evidence: [{ source, file, field, value, unit, note? }], problems, dataset | imports + datasets }`. The sources are `epu_session_xml`, `epu_movie_xml`, `movie_header`, `gain_file`, `document`, `cryosparc_import` and `dataset_record` (`gain_file` and `document` were added in 0.1.102 and 0.1.103; the fields below were extended then too). It gives file names only, never a path or a host name, and no serial numbers or gain paths. Nothing is guessed: what is missing appears in `problems`.

What each source gives (`field` values):
- `epu_session_xml`: also `software/EpuVersion` and `camera/Name`.
- `epu_movie_xml`: `software/EpuVersion`; `optics/NominalMagnification`; `camera/Name`, `camera/CameraLocation`, `camera/ReadoutArea` (width x height), `camera/Binning` (x, y), `camera/SuperResolutionFactor`, `camera/ExposureTime`, `camera/DarkGainCorrection`, `camera/ElectronCountingEnabled`, `camera/EnableCompression`, `camera/NumberOffractions`; `custom/DetectorCommercialName`, `custom/BinaryResult.Detector`, `custom/DoseOnCamera`; `detector/CommercialName`, `detector/ElectronCounted`, `detector/FrameRate`, `detector/TotalDose`, `detector/DoseRate`, `detector/CountsToElectrons` (the `note` is the matching `Detectors[name]` entry); `filter/EnergySelectionSlitInserted`, `filter/EnergySelectionSlitWidth`, `filter/EnergyShift`.
- `movie_header`: `format`, `image_width`, `image_height`, `frames` (counted from image directories, EER too), `cameraName`, `numberOfFrames` (EER metadata), `bits_per_sample`, `compression`, `pixelSize`, `sensorPixelSize.width`.
- `gain_file`: `gain` (the file's extension), `gain_width`, `gain_height`, `gain_bits_per_sample`.
- `document`: field `line`: lines of up to 3 collection-parameters `.docx` or `.txt` files in the dataset that mention the microscope, camera, kV, pixel size, magnification, dose, exposure, frames, EPU or a date. Lines with e-mail addresses are dropped.

**Setting `MODULE_CRYOEM_MICROSCOPES`** (optional, in the backend's `.env`, JSON): a list of `{ name (required), model, instrumentModels[], instrumentIds[], voltagesKv[], detectors[], csMm }`, and optionally `cameras [{ name, model, readout }]`, `epuVersions` (strings), `pixelSizesA` (numbers) and `magnifications` (numbers), up to 20 entries, so that the AI can say which microscope the data came from. The optional lists come back as given (validated), `[]` if absent. Unset: the AI is told there is no list. There is no schema change and no new table.

## Experiments: methods facts (0.1.117 on)
Code: `backend/experiments/methods.js`, `backend/experiments/chain.js`. Read only, AI only; the person needs `experiments` or `experiments_manage`. The experiments themselves: `docs/MFF-Module-CryoEM_experiments.md`.

- `GET /external/experiments`: `{ experiments: [{ id, title, visit, facility, startDate, status }] }`, newest first, 200 at most.
- `GET /external/experiments/:id/methods-facts[?line=<lineId>]`: `{ experiment: { id, title, facility: { name, acknowledgement }, visit, startDate, endDate, microscope }, samples: [{ lineId, name, restricted, facts }], datasets: [{ id, lineId, label, kind, facts, processing: { project, workspace, finalJob } | null }] }`. A fact is `{ key, label, value, unit, source, status: "recorded" | "entered" | "missing" }`. Without `line`: the samples taken forward or with a dataset (while there is neither, all not ruled out). `restricted` marks a sample whose project the person cannot see; its datasets then have no `processing`.
- `GET /external/cryosparc/projects/:p/jobs/:j/chain`: `{ version, jobs: [{ uid, type, title, version, completedAt, params: [{ name, title, value, unit?, isDefault }], counts, inputs, pixelA? }], motion: { doseWeighting, eerFractions, gainRef } }`. Only for a job chosen as the final job of a dataset the person may see (else 403 `not_final`). `unit` is given for a few settings (from 0.1.119), such as particle diameters in Å, where the number could be read wrongly. Settings naming files or folders are left out.

The other direction: **Write with AI** calls the AI module's `POST /external/drafts` with `{ kind: "methods", experimentId, lineId? }`, then `GET` and `DELETE /external/drafts/:id` as the same person.
