# Dev setup

The `abcfold` module has **no local dev harness** and no `npm run dev`. The `dev/` folder this file used to describe (`dev/server.js`, `dev/mockCoreApi.*`, `dev/.env.dev`, `npm run dev`, `npm run dev:db:setup`) was removed from the module.

## Local steps

```bash
nvm use        # matches .nvmrc
npm install
npm run lint
```

These are the only local steps.

## Running and testing the module

Running or testing this module means `git clone`-ing it into a real mff-core checkout's `App_frontend/src/core/abcfold/` — see `docs/MFF-Core_module-database-provisioning.md`. The module holds no `.env` of its own; its database credentials come from core through `coreApi.getModuleConfig()` — see `docs/MFF-Core_module-core-api.md`.

## Job queue

Up to MODULE_ABCFOLD_JOBS_AT_ONCE (1 to 20, default 4) jobs per user are with Slurm at a time; the rest are queued (0.1.130; before, one). With core v0.1.193 or later the queue advances with no browser open (`"actsAsUsers": true` in the manifest).

## Projects

Status: tested on 27/11/2026 in an isolated dev core (core v0.1.227) with real Science and a fake SLURM; the tabs, reload and leave/return, the disabled Run forms and the API refusals pass. Not tested there: the "You need a project first" lock, "+ New project", a second ordinary user and losing project access. It is not deployed.

- Needs core v0.1.227 or later. Core's project tabs (`coreApi.ui.ProjectTabs`, `rememberAs` `abcfold.main`, `moduleId` `abcfold`) are at the top of ABCFold.
- Every new or resubmitted ABCFold job runs in a Science project. Write access is required and the project must not be archived. Access is checked again when a queued job is sent. The manifest has `"requires": ["slurm","science"]`.
- Results shows only the selected project's jobs; old jobs are under "Project template". Each project remembers its own open job and sub-tab. Setup is not per project.
- The Run tab runs in the selected project, inside core's `ProjectTask`. It is disabled, with a reason, on the Project template, on read-only or archived projects, and for a user with no writable project. Resubmitting from another tab warns that the job moves. Rerun is off where nothing new can be created (use Resubmit or Clone, then choose a writable tab).
- The server refuses a new or resubmitted job without a project (`400`), in an archived project or the Project template (`409`, also for administrators and developers, who have write access to the template), or without write access (`403`).
- Jobs stay private to their owner. A job in a project its owner can no longer read is not shown. If core cannot decide access, the list answers `503`.
- Each job is a Science project item: `item_type` `"job"`, title `"J<n> <name>"`, a status, and the link `/dashboard?tab=abcfold`. The item is updated on status changes and removed on delete or move. If Science cannot be reached, this is retried about every 15 minutes and never blocks a job.
- Running jobs' statuses are re-read about every 5 minutes with no browser open.
- Jobs created before projects are moved by a timer into Science's "Project template" (`GET /external/template`, `POST /external/template/items`), with the neutral title `"ABCFold job <id>"`. Running one of them again requires choosing a real project.

**Database:** `abcfold_jobs` adds `project_id`, `in_template`, `project_item_state` and `project_item_retry_at`, and there is a new table, `abcfold_item_removals`. The module adds the missing columns itself at startup. The new table comes from Update / Apply Schema.

## Homo-oligomer (copies of the first protein)
Module abcfold 0.1.106.
- The Run tab has a "Homo-oligomer" button before "+ Protein", with a number box: copies of the first protein, 1 to 50, default 1. The button switches between 1 copy and the last count above 1 (2 at first).
- The count is kept in the Run tab's saved draft (page state), in the job's run_params and job.json as "copies", and in the new column abcfold_jobs.homo_copies (SMALLINT NOT NULL DEFAULT 1). The job list and job detail show "Homo-oligomer: N copies of the first protein" when N > 1. Resubmit, Clone and Rerun carry it.
- The AlphaFold 3 format input JSON gets ONE protein entry whose "id" is a list of N chain ids: the protein's own id first, then A, B, ... Z, AA, AB, ... skipping any id used by another entry (any case). abcfold turns that list into N chains for every engine (read in abcfold's source, not run: Boltz one entity with several ids, Chai-1 one record per id, Protenix count = N, OpenFold3 passes the list). N separate identical entries are NOT used (abcfold's README says Boltz fails on them).
- The server refuses (400) a count outside 1-50, a non-whole number, or copies with no protein entry; the form refuses it too.
- Not verified: how each engine's output names chains past 26 (ids AA, AB, ...), and AlphaFold 3's own limits on id length.
- Database: abcfold_jobs adds homo_copies; the module adds the missing column itself at startup (Update / Apply Schema also does).
- Since 0.1.130 each protein entry of `POST /jobs` (and `/jobs/preview`, `/jobs/:id/submit`) may carry its own `copies` (1-50); the top-level `copies` is still the first protein's (a different number on both is refused, as are copies on a ligand). The list and job detail have `chain_copies` (for example "A ×2, B ×3") when a protein other than the first is repeated.

## Job script and site settings
Module abcfold 0.1.110. The server builds submit.sh from checked form fields; a script or input file name sent by the browser is ignored, and both script boxes are read-only. Every value that reaches the script must match a narrow shape (backend/services/jobFields.js); paths and SMILES are shell-quoted. A custom template must be a file inside the user's workspace. Optional core .env values: MODULE_ABCFOLD_DATABASE_DIR (absolute path of the local sequence database, needed only for jobs without MMseqs2) and MODULE_ABCFOLD_MODEL_PARAMS. The per-user database setting and the Run tab's model-parameters field are gone. New column abcfold_jobs.script_built (added at startup); jobs queued before the update are not sent and show 'Resubmit or Rerun'.

Module abcfold 0.1.121: job scripts start with `#!/bin/bash`, no longer interactive (`-i`), which printed job-control warnings in job output. micromamba is found from the optional core .env values MODULE_ABCFOLD_MAMBA_EXE and MODULE_ABCFOLD_MAMBA_ROOT_PREFIX, else the job's environment or PATH, else asked from a throwaway interactive shell; conda likewise from PATH, CONDA_EXE or that shell. Other settings from a shell start-up file no longer reach jobs. Jobs already waiting in the queue keep their old script.

Module abcfold 0.1.155: every job script exports ABCFOLD_DB_DIR (MODULE_ABCFOLD_DATABASE_DIR) and ABCFOLD_MODEL_DIR (the model folder from Setup, else .env) when set. They do something only with an ABCFold installation that reads them when it starts AlphaFold 3.

## Job folders
Module abcfold 0.1.111. The backend creates, lists, zips and removes job folders through opened folder handles (services/jobFiles.js). Symbolic links and files with more than one hard link are not listed, served or quoted; a listing stops at 100000 files or 64 folder levels. Single downloads are streamed. job.json downloads come from the saved run parameters when the job has them. Delete and Resubmit remove the job folder. Folder permissions: see the internal notes.

Module abcfold 0.1.161: job folder: <owner workspace>/module-ABCFold/J<n> (owner's own jobs) or project-<projectId>-U<userId>-J<n> (a member's), from coreApi.getProjectWorkspace (core 0.1.355); Slurm >= 0.1.82 takes projectId. Without the function, or with reason no_owner, the person's own workspace is used. A queued or resubmitted job moves to the right folder.

## Shared MSA library
Module abcfold 0.1.115. On when core .env has MODULE_ABCFOLD_LIBRARY_DIR (set it to the same folder as MODULE_ALPHAPULLDOWN_LIBRARY_DIR, then restart). Sets made by local database search are used only when MODULE_ABCFOLD_DATABASE_DIR holds the same database files (name and size). Folder permissions: see the internal notes. backend/jobscripts/msa_library.py is copied into the job folder with msa_config.json and runs inside the job (prepare before abcfold, harvest after); it needs python3. Layout: `features/<set>/set.json`, `<name>_af3_input.json.xz`, `index/<sha256 of the upper-case sequence>.json`, `.locks/<name>.lock`; ABCFold writes its own sets `features/abcfold_af3db_<8 hex>` and `features/abcfold_mmseqs2_<8 hex>`. Missing MMseqs2 chains are computed with abcfold's mmseqs2msa command. The job writes msa_sources.json. New columns abcfold_jobs.msa_config and msa_sources (added at startup). New route GET /jobs/:id/msa. POST /jobs: a protein entry may name featuresPath (.json.xz) or unpairedMsaPath (.a3m), inside the user's workspace or the library. Not yet tried on a cluster or with a real AlphaPulldown feature file.

Module abcfold 0.1.117: ABCFold only adds library files, complete, and never replaced; results made with and without a template search go to separate abcfold_* sets; a set whose set.json has no environment yet is judged by `<set>/environment.json`.

Module abcfold 0.1.119: there is one shared MSA store. Both modules (ABCFold and AlphaPulldown) read and write `features/`; ABCFold never replaces or removes a finished file; ABCFold writes no index entries into AlphaPulldown's sets. AlphaPulldown's Redo templates replaces its own feature files in place (same sequence searches, new templates).

Module abcfold 0.1.120: ABCFold's sets record `environment.msaFingerprint`, the version fingerprint shared with AlphaPulldown (SHA-256 of the search kind, AlphaFold 3 version and database file names and sizes), and both modules list the same database files. AlphaPulldown does not read the abcfold_* sets yet.

Module abcfold 0.1.124: whether a stored MSA is reused depends only on the sequence databases (uniref90, MGnify, UniProt, small BFD: name and size) and the AlphaFold 3 version, never on the PDB files; msaFingerprint covers these only (msaFingerprintRule 2). Templates of a local-database set are old when the feature file is older than the latest PDB change; see below. Where this section says sets are used when the database files match, it means these four.

Module abcfold 0.1.125: for a local-database job with templates, a stored MSA whose templates are old or missing gets the template search alone redone in the job (jobscripts/redo_templates.py, run with micromamba or conda in the environment named by the optional MODULE_ABCFOLD_TEMPLATE_ENV, default alphafold3_alphapulldown, template date of the set or 30 Sep 2021). The result goes to an abcfold_* set; AlphaPulldown's files are not changed. If it cannot run, the job searches in full.

Module abcfold 0.1.154: msa_config.json has `partial` (true for local-database jobs). `msa_library.py prepare` exits 0 (all MSAs present, no search), 3 (run abcfold with its search on the prepared input: AlphaFold 3 computes only the chains without MSA fields, and templates where they are left out) or anything else (search on the original input). harvest runs after every run and stores the chains recorded as computed.

Module abcfold 0.1.156: a store set records software.alphafold3, asked from the environment that runs AlphaFold 3 (MODULE_ABCFOLD_TEMPLATE_ENV, default alphafold3_alphapulldown); AlphaPulldown reuses abcfold_af3db_* sets only when it is recorded.

Module abcfold 0.1.157: replaces 0.1.154's exit code 3 and `partial`. `prepare` exits 0 or other. For local-database jobs with AlphaFold 3 it computes missing chains itself with AlphaPulldown's create_individual_features.py in MODULE_ABCFOLD_TEMPLATE_ENV, writes them to abcfold_af3db_*, then abcfold runs with no search.

Module abcfold 0.1.159: features/msa-store.json names one folder msa_v1_<hash> (written by AlphaPulldown's backend). ABCFold reads and writes it when its sequence databases (name+bytes) and AlphaFold 3 version equal the site's: index/<sha256>.json, seq_<16>_af3_input.json.xz, lock .locks/seq_<16>.lock held while searching; never replaces; no MMseqs2 results; template date ignored. Otherwise it falls back to the abcfold_* sets.

## Genetic databases tab
Module abcfold 0.1.122. ABCFold shows AlphaPulldown's genetic databases (alphapulldown 0.1.70 or later); there is no second updater. Routes /genetic-databases and /genetic-database-jobs pass on to alphapulldown with coreApi.callModule, as the caller, behind ABCFold's page right databases (closed until granted). alphapulldown is not in requires (it requires abcfold); the manifest names it in optionalCalls for the page databases, so with core v0.1.316 or later holding that page is enough. On an older core the caller also needs their own access to AlphaPulldown.

## Scores (0.1.131)
`GET /jobs/:id/scores` (Results page, own job; for modules through `callModule`):

`{ jobId, jobNumber, status, engines: [ { engine, version: null (no engine writes it), rankingScoreName, best: { seed, sample, modelFile } or null, models: [ { seed, sample, modelFile, scoresFile, paeFile, ipsaeFile, iptm, ptm, rankingScore, clash, chains, chainPairIptm (matrix in the order of chains), chainPlddt, plddt } ] } ] }`

- A value an engine does not give is `null`; ipTM is `null` for one chain; Boltz gives no clash flag.
- Ranking scores are each engine's own and not comparable between engines.
- File names are relative to the job folder, for `GET /jobs/:id/download?file=`.
- The PAE files are AlphaFold 3 style JSON (key `pae`), also those named `.npz` or `.npy`, because ABCFold rewrites them.
- `chainPairIptm` has been checked on a real output of one chain only. For several chains it follows the engines' published source or docs (read on 07/12/2026), not a real file.
- Use the values off the diagonal. The diagonal is the chain's own pTM for AlphaFold 3, Boltz and Chai-1, 0 for Protenix, and `null` for OpenFold3. Boltz and Chai-1 are not symmetric (`[i][j]` may differ from `[j][i]`); Protenix is.
- pLDDT is the mean over atoms of the model file.
- `engines` is empty while the job is queued; while it runs only the engines that have written are filled.

## Access levels (0.1.135)
- The manifest sets `"accessLevels": true` (core v0.1.328, see `docs/MFF-Core_module-access.md`, "Access levels"): `GET` needs read, other methods write.
- The Genetic databases page is `"admin": true`, so it starts closed until granted.
- `"readRoutes"` lists the two previews and the two download tickets: they are `POST`s that only look, so read is enough.
- A queued job is not sent to the cluster while its owner has no write on Run or Results (checked with `coreApi.pageLevel`); it waits until they may write again.
- 0.1.163: reads (list, job, status, files, download, MSAs, scores, diagnosis, report): owner, staff, or can_read on the job's project; files come from the folder recorded on the job. submit/cancel/delete: owner or staff.

Module abcfold 0.1.168 (coming): DATABASE_DIR and LIBRARY_DIR are set on the Setup page (abcfold_site_settings 'database_dir', 'library_dir'), like 'model_params'. The MODULE_ABCFOLD_* value counts only while none is saved there. PUT /site-settings takes any of modelParams, databaseDir, libraryDir.
