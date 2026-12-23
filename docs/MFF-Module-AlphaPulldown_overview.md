# MFF-Module-AlphaPulldown: overview

Module `alphapulldown` (mount `/alphapulldown`, table prefix `alphapulldown_`), version 0.1.183 when this was written (23/12/2026). `requires: ["slurm", "abcfold", "science"]`, `actsAsUsers` true, `accessLevels` true. It runs bait-versus-candidates protein screens in four steps: build the features (the MSA search, AlphaPulldown with AlphaFold 3's data pipeline) on CPU through the Slurm module; fold the bait with each candidate (the screen) on GPU through the Slurm module; shortlist the best folds and model them in the ABCFold module; summarise. Cite AlphaPulldown2: Molodenskiy et al. 2025, Bioinformatics, doi:10.1093/bioinformatics/btaf115.

Other documents of this module:
- `MFF-Module-AlphaPulldown_target.md`: the Bait tab.
- `MFF-Module-AlphaPulldown_library.md`: the shared proteome library, the Library tab, the Genetic databases tab.
- `MFF-Module-AlphaPulldown_features.md`: the MSA run, the shared store of features, the precompute service, MSA methods, claims.
- `MFF-Module-AlphaPulldown_screen-and-modelling.md`: Candidates, the screen, modelling, Summary.

## Naming
In a pulldown the protein of interest is the **bait** and the list screened against it is the **candidates** (Yu et al. 2023; Molodenskiy et al. 2025). In code and storage the Bait is still called "target" and the Candidates tab "baits": the tab keys `target` and `baits` (also the page-access keys), the tables `alphapulldown_targets`, `alphapulldown_target_chains` and `alphapulldown_target_events`, the routes `/targets/...` and `/target/genomes`, the Science item type `target` and the workspace folder `P<n>/targets/T<id>/` keep those names, because renaming them would need migrations and would lose saved selections.

## Tabs
Tab list, in order: Library, Genetic databases, Bait, Candidates, AlphaPulldown, Modelling (ABCFold), Summary, Setup. Staff also get Speed statistics (the tab shows only to developers and administrators). Every tab is built. A saved tab still opens; with none saved, Library opens. A saved tab that is locked for the selected bait falls back to Bait. Who may open a tab is set only on core's Access page (page keys below).

- **Library**: the shared proteomes and their features; the Precompute features panel (staff and roles granted `precompute`). See the library and features documents.
- **Genetic databases**: the databases in the genetic database folder with dates and status; update, check, stop, resume, history, Redo templates. See the library document.
- **Bait**: define the bait (one or more chains from UniProt ids or own sequences), the genome (from the first UniProt chain, changeable), an optional 3D model, confirm. See the target document.
- **Candidates**: opens once the selected bait is confirmed. Narrows the bait's genome to a list of proteins with filters; saved lists belong to the Science project. See the screen-and-modelling document.
- **AlphaPulldown**: opens once the bait is confirmed. Two parts: **Features: the MSA run** (one run per project, one Slurm job per protein) and the **Screen** (AlphaFold 3 or AlphaFold-Multimer folds of the bait with each candidate, with a results table). See the features and screen-and-modelling documents.
- **Modelling (ABCFold)**: shortlist the finished folds of a screen and send them to the ABCFold module. See the screen-and-modelling document.
- **Summary**: one row per finished fold with the screen's scores, percentiles and what each ABCFold engine said. See the screen-and-modelling document.
- **Setup**: per-user environment, template cut-off date, resources per protein, limits; staff also set the shared library tag, the precompute service's own settings, and the AlphaFold 2 parameters folder (see "Setup").
- Page keys (manifest `pages`): `library`, `precompute` (an admin right, not a tab: staff and roles granted it may start, stop and restart precompute runs and redo templates), `databases` (admin), `target` (the Bait tab), `baits` (the Candidates tab), `alphapulldown`, `modelling`, `summary`, `setup`. The old keys `sequences`, `msa` and `cofold` no longer exist.

## Removed tabs
The old Sequences, MSA (CPU) and Co-folding (GPU) tabs are gone from the interface. Their work is done by the Bait and Candidates tabs, the MSA run and the Screen in the AlphaPulldown tab, and the Modelling tab. Their tables stay in `schema.sql` for older records: `alphapulldown_cofold_runs` and `alphapulldown_cofold_items` are no longer written; they are read only by the provenance route and the Science move, and `alphapulldown_project_sequences` is still the list of proteins a run reads. `alphapulldown_msa_runs` is the MSA run's own row (see the features document).

## Projects
The module has no projects of its own. Baits, runs and screens belong to a Science project.

- Baits and runs are registered as project items (`POST /external/projects/:id/items`; item types `target` (the bait, titled "Bait: <name>"), `msa_run`, `cofold_run`; link `/dashboard?tab=alphapulldown`), updated on state changes and removed on delete. If Science cannot be told, the work is still saved and a warning is shown.
- `alphapulldown_projects` is the link between one user's rows in one Science project and that user's workspace folder `P<n>` (columns `science_project_id`, `items_pending`; `alphapulldown_targets.model_user_id`).
- Old local projects are moved into Science in the background after the module starts (`services/scienceMove.js`, through Science's `POST /external/project-imports`, Science 0.1.17 or later; on an older Science `POST /external/projects` is used). A project that cannot be moved stays where it is, shown under the Project template tab to its owner and staff, read-only, and is retried for a few hours and at every module start. The move is safe to repeat.
- Core's project tabs (`coreApi.ui.ProjectTabs`) are at the top of the page; everything below shows only the open project's baits and runs. The server refuses any change in the Project template and in archived projects. Adding a library proteome needs staff (see the library document).
- `GET /alphapulldown/projects/:id/runs` lists a project's feature and screen runs (all users'), as last seen; read access is enough. The Bait tab shows them in a sortable Runs table.
- Who may read: everyone who may read the Science project sees all the AlphaPulldown work in it, whoever made it (`services/staffView.js`). Who may change or stop an item: the user who made it, and administrators and developers, who act on every user's items.

## Background work
Most state is worked out whenever somebody looks (the tabs refresh Slurm, the job folders and the feature files when opened), and the jobs keep running on the cluster when the page is closed. Four things run in the backend on their own:
- Every minute (`coreApi.featureTopUpMs`, 0 switches it off) the waiting jobs of the MSA runs that are going are sent as far as the limit of jobs in Slurm allows (`msaRoutes.js`, `msaJobs.topUp`).
- Every minute the waiting jobs of the precompute runs are sent the same way, and the features already computed elsewhere are brought into the shared store (`featureRunRoutes.js`: `runs.topUp`, `gather`). See the features document.
- The move of old local projects into Science after start-up.
- Download of proteomes and the genetic database updater run in the background and carry on when the page is left (see the library document).
- The daily report: core asks `services/dailyReport.js` just after midnight for how the day's precompute went. It reads only what the database holds.

## Workspace layout (user workspace)
`module-AlphaPulldown/P<n>/features/`: links to the shared store for library proteins and for every protein found there, real files for own sequences that are in no store; `msa/run-<id>/` with `msa_input.fasta`, `msa_names.txt`, `msa_lengths.txt`, `msa_targets.txt`, `sets.txt`, `environment.json`, `provenance.json`, `timings.tsv` and `jobs/` (one folder per protein job: `submit.sh`, `run_one.sh`, logs). `P<n>/targets/T<id>/` holds a bait's model file. A screen has its own folder with `folds/<n>/` per fold.

## Features format and the ABCFold hand-off
Features are AlphaPulldown/AlphaFold 3 input JSON files, `seq_<first 16 of the sequence's SHA-256>_af3_input.json.xz` in the shared store, one protein chain each with unpairedMsa and templates filled. A Model run sends the file of each protein to ABCFold as `featuresPath` on `POST /jobs` (ABCFold 0.1.130 or later takes `copies` for each protein), and sends `msaMethod` and `msaStore` so ABCFold's report names the method and the set. With the Slurm and ABCFold modules the module only ever sends paths inside the user's workspace or the shared library. See the features document for the store.

## Provenance
Every feature run, screen and model run stores a provenance record (DB column and, for MSA runs, `provenance.json` in the run folder): module version, settings, each proteome version used (UPID, organism, taxon, UniProt release and date, content, entry count, SHA-256) with its feature set, the MSA method and set used (table `alphapulldown_run_msa`, see the features document), and for feature runs the software and database versions the job itself recorded (`environment.json`). `GET /alphapulldown/projects/:id/provenance` (`:id` is the Science project id; read access to the project is enough) and the Methods panels write a methods paragraph; unrecorded facts are listed as missing, never guessed.

## Speed database
Each finished feature or fold job adds one anonymised row to `alphapulldown_speed_samples` (sizes, method and hardware labels, run and queue seconds, outcome, day; no user, project, protein name or sequence). Feature-run method label: `af3`. Estimates: under 5 finished samples none, 5-29 low, 30+ good. Staff see a read-only Speed statistics tab (`GET /speed/summary`).

## Setup
- Per user (`GET/PUT /settings`): environment manager and name (default env `alphafold3_alphapulldown`, micromamba), template cut-off date, mail type, CPUs, memory and wall time per protein, proteins searched at once, prediction jobs in flight, the complex-length warning. CPUs per protein default to 4. `msa_partition` is still stored and shown ("Partition (blank = cpu)") but is **ignored**: since 0.1.161 the feature jobs of the MSA run and the Screen use the site's own precompute partitions and QOS from core's `.env` (`MODULE_ALPHAPULLDOWN_PRECOMPUTE_PARTITION`, `MODULE_ALPHAPULLDOWN_PRECOMPUTE_QOS`). A screen's fold jobs take only the environment and the mail setting from the person's Setup.
- Site (staff, `GET/PUT /settings/site`): the AlphaFold 2 parameters folder for AlphaFold-Multimer (table `alphapulldown_site_settings`); `MODULE_ALPHAPULLDOWN_AF2_WEIGHTS_DIR` in core's `.env` overrides it. On save and before every multimer run the folder is checked for `params_model_1_multimer_v3.npz` to `params_model_5_multimer_v3.npz`.
- Library (staff, `PUT /library/config`): the feature set tag. Precompute service (developers and administrators, `GET/PUT /library/service-settings`): environment, CPUs (4), memory and wall time per protein; there is no partition setting.
- The genetic database folder and the library folder are not Setup settings: see the next section.

## Settings in core's `.env`
Read through `coreApi.getModuleConfig()`; all keys are prefixed `MODULE_ALPHAPULLDOWN_` and listed in the manifest's `config`. A change needs core's backend restarted.

| Key | Needed | Meaning |
|---|---|---|
| `LIBRARY_DIR` | yes | Absolute path of the shared library folder |
| `GENETIC_DB_DIR` | yes | Absolute path of the genetic databases (`--data_dir`); `pdb_seqres.txt` is taken from `<dir>/pdb_seqres/` when present |
| `MAMBA_EXE`, `MAMBA_ROOT_PREFIX` | no | Where jobs find micromamba and its environments. Jobs set micromamba up themselves; without the keys a job uses what it inherits, then asks a throwaway shell; if still not found it stops with exit code 7 |
| `PRECOMPUTE_PARTITION` | no | Slurm partition(s) of the feature jobs (precompute and MSA run), ones whose jobs no other job takes the place of |
| `PRECOMPUTE_QOS` | no | Slurm QOS those partitions require |
| `PRECOMPUTE_MAX_JOBS` | no | How many jobs, one per protein, are in Slurm at once, waiting or running (default 200, 1 to 1000) |
| `AF3_WEIGHTS_DIR` | for screens | Folder of the AlphaFold 3 model parameters; the accounts jobs run as must be able to read it |
| `AF2_WEIGHTS_DIR` | no | Overrides the AlphaFold 2 folder saved in Setup |
| `SCREEN_PARTITION`, `SCREEN_GRES` | no | Partition and GPU request of the screen's jobs (defaults `gpu`, `gpu:1`) |
| `SCREEN_GRES_LARGE`, `SCREEN_SMALL_MAX_RESIDUES` | no | Folds above that many residues run in their own jobs asking the large GPU request; both must be set. The cut has not been measured |
| `ALPHAJUDGE_ENV` | no | The micromamba environment holding AlphaJudge (default `alphajudge`) |

## Database
`backend/db/schema.sql` is the source of truth; no migrations (core only adds tables and columns, so an existing install keeps an old column harmlessly). Tables by area:
- Settings and library: `alphapulldown_settings`, `_library_config`, `_site_settings`, `_library_proteomes`, `_library_feature_sets`, `_library_downloads`, `_database_jobs`.
- Bait and candidates: `_targets`, `_target_chains`, `_target_events`, `_candidate_lists`, `_projects`, `_project_sequences`.
- MSA run: `_msa_runs`, `_msa_jobs`, `_msa_job_claims`, `_run_msa`.
- Precompute: `_feature_runs`, `_feature_jobs`, `_feature_job_inputs`, `_feature_attempts`, `_feature_results`, `_feature_retries`, `_feature_events`, `_feature_run_cleared`.
- Screen: `_screens`, `_screen_folds`, `_screen_batches`.
- Modelling: `_shortlists`, `_model_runs`, `_model_jobs`.
- Speed: `_speed_samples`.
- Older, no longer written: `_cofold_runs`, `_cofold_items`.

## Dependencies
ciftools 0.2.5 (mmCIF reading).
