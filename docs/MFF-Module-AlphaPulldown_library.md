# MFF-Module-AlphaPulldown: shared proteome and feature library

One copy of every UniProt proteome and of the features built from it, shared by all MFF-core users, documented so a job's methods can be written from it. Module `alphapulldown` 0.1.183 (23/12/2026). Features, the shared store of features and the precompute service are in `MFF-Module-AlphaPulldown_features.md`.

## Where the folders are set
Since 0.1.37 the library folder and the genetic database folder are **not** Setup settings. They come from core's `.env`: `MODULE_ALPHAPULLDOWN_LIBRARY_DIR` and `MODULE_ALPHAPULLDOWN_GENETIC_DB_DIR` (listed in the manifest's `"config"`; both required, no default). Restart core's backend after setting them. For example `/absolute/path/to/alphapulldown_library/` and `/absolute/path/to/databases`; the production values: see the internal notes. In Setup, developers and administrators set the feature set tag and the precompute service's Slurm settings; neither folder can be set there.

Optional keys `MODULE_ALPHAPULLDOWN_MAMBA_EXE` (the micromamba program) and `MODULE_ALPHAPULLDOWN_MAMBA_ROOT_PREFIX` (the folder holding the environments) say where jobs find micromamba. Job scripts do not run an interactive shell: they set micromamba up themselves. Without the keys a job uses what it inherits or finds on PATH, and failing that asks a throwaway shell for those two values; if micromamba is still not found it stops with exit code 7.

## Layout
```
<library>/README.txt
<library>/proteomes/<Genus_species>_<strain>_<UPID>/<UniProt release>/proteome_all.fasta, proteome_reviewed.fasta and metadata.json
<library>/proteomes/<Genus_species>_<strain>_<UPID>/<UniProt release>_isoforms/   (a download with isoforms is its own release folder)
<library>/features/msa_<tag>_<hash>/       the shared store of features, one file per protein SEQUENCE (see the features document)
<library>/features/mmseqs2_<tag>_<hash>/   the MMseqs2 store, once its service exists
<library>/features/msa-store.json, msa-stores.json   where the stores are
<library>/features/<UPID>_<release>_<subset>_<tag>_<config hash>/   older per-proteome feature sets, still read; their features are brought into the store
<library>/precompute-runs/run-<id>-batch-<job>/: job folders of the precompute service, written by the backend only.
```

The old layout (`proteomes/<UPID>/<UniProt release>/<all|reviewed>/proteome.fasta`) is still read.

## Library tab (0.1.37)
- A suggested list of proteomes and a UniProt search.
- Since 0.1.75 only staff (developer, administrator, facility_manager, facility_staff) download a proteome (Library tab, ID card, the Bait tab's genome card, "Start again" on a failed download), and it no longer needs a project. Others can look, search UniProt and open ID cards, and see "Only staff can download proteomes." where the button was (Bait tab: "Only staff can download a proteome into the shared library. Ask staff to add it."). A genome that is not in the library is no longer downloaded automatically for them. `POST /library/downloads` answers 403 "Only staff can ..." to them; `GET /library` has `canDownload`.
- Downloads run in the background and show their progress. They carry on after you leave the page; a restart does not resume them.
- Each download is checked by entry count and SHA-256; warnings are shown.
- Each proteome has an ID card.
- The ID card has a **Feature set status** table (`frontend/components/FeatureSets.js`): the feature sets built from that release (columns Feature set, MSA method, Set made, Proteins, Template cut-off, Built with, Databases; sortable), and the **Precompute features** panel for staff and roles granted `precompute` on Page Access (start, Restart, Cancel not running, Cancel all, the progress table with a Clear button on each message line, MSA method choice; see the features document).

## Which protein set (0.1.38)
- The suggestions, the search results, the download choice and the ID card explain: all versus reviewed; what "unreviewed" means (a real sequence with automatic annotation); which set suits that proteome; canonical versus isoforms; reference proteome versus not.
- The ID card counts "Uncharacterized" proteins and splits the location, keyword and GO counts into curated and automatic.
- Wherever a protein set is shown, the module states "xx reviewed, yy unreviewed", and each protein row says which: in the Library, in the Bait tab (genome and chains) and for the Candidates starting proteome.
- The bait's methods text records the sets used: release, all or reviewed, canonical or isoforms.

## Downloading (0.1.41, 0.1.42)
- The download button, and the same on the ID card, says what it would do: "Download"; "Up to date (2026_04)" (disabled) when the library holds UniProt's current release; "Download new release 2026_05 (have 2026_04)" when UniProt is newer.
- There is a second suggested group, "EMBL model organisms": the 16 for which EMBL offers precomputed AlphaFold 2 features.
- Since 0.1.44 there is no confirmation for large proteomes: a download starts on the click (or automatically, for the Bait tab; since 0.1.75 for staff only) at every size. The table still shows the estimated size and the "very large" warning.
- On the click the button says "Downloading…" and stays disabled until that download ends, also after leaving the page and coming back. On success it says "Up to date (release)"; on failure it says "Download" again and the error is shown.
- API: `POST /library/downloads` answers 409 "This download is already running." while the same proteome and variant (canonical or isoforms) is downloading.

## One table and the ID card window (0.1.49)
- The Library tab has one table, "Proteomes": the always-listed proteomes (the suggested ones and EMBL's 16, each once), every proteome the library holds and search results. The two suggested groups and the separate "In the library" table are gone.
- Columns: organism, proteome id, reviewed/unreviewed, size estimate, status (Not downloaded; Downloading…; Up to date (release); New release available) and the Download button. Warnings stay under the row; EMBL availability is a small mark.
- Typing narrows the table; "Search UniProt" adds what UniProt finds to it.
- Clicking a row opens the ID card in a window, closed with X or Escape.
- API: `GET /library/suggested` answers one list `{ results }` (no more `emblModels`); each release in `GET /library` has a `summary` (its table row).

## Proteome versions (immutable)
A UniProt reference proteome at one UniProt release, all entries or reviewed (Swiss-Prot) only. Downloaded from rest.uniprot.org (uniprotkb/stream) by staff (since 0.1.75; before, by anyone in the Library tab); if the library already holds that release nothing is downloaded. A newer release is added next to the old one, never over it. metadata.json and the DB row (alphapulldown_library_proteomes) record: organism, taxon id, UniProt proteome id and type, strain, genome assembly, BUSCO completeness, UniProt release and release date (from the X-UniProt-Release headers), content subset, entry count, file size, SHA-256 of proteome.fasta, source, download date, module version. Staff can remove a proteome only when no project protein points at it.

## Feature sets and the shared store
Since 0.1.126 (14/12/2026) the module no longer builds one feature set for each proteome version. The features of every protein are kept once, by the protein's SEQUENCE, in one shared store per MSA method (`features/msa_<tag>_<hash>`), whatever proteome, template date, project or run asked for them; the hash is of the sequence databases on disk, so a change of the databases starts a new store, and staff change the feature set tag in Setup when AlphaFold 3 itself changes. The Library tab's Feature set status table and the table `alphapulldown_library_feature_sets` list the sets built from a proteome release, older per-proteome ones included; their features are brought into the store by `gather()` and are never removed (removing a proteome release keeps its sets). A project's `features/<name>_af3_input.json.xz` is a link into the store; "Search again" never rebuilds a shared feature. Both modules compute `msaFingerprint` alike (`msaFingerprintRule: 2`; ABCFold from 0.1.124): SHA-256 of compact JSON `{"search":"database","alphafold3":version,"databases":[[name,bytes]...] sorted}` over the four sequence databases only; a record without the rule number is judged from its `databases` list plus software.alphafold3. A feature file's templates are old when its mtime is before max(ctime of pdb_seqres/pdb_seqres.txt, mtime of pdb_mmcif/mmcif_files). The ABCFold module's own sets (`features/abcfold_*`) are read as a source of finished features (see "Reuse" in the features document).

How features are made (the MSA run, the precompute service, claims, MSA methods, what a job asks of the cluster) and what a store records and checks: see `MFF-Module-AlphaPulldown_features.md`. Precompute is a facility service run as the facility's service account, by staff and roles granted `precompute` on Page Access; its jobs go to the site's own precompute partitions and QOS set in core's `.env` (no partition setting in Setup; `service_partition` left `schema.sql`).

## Permissions
Folder permissions and which accounts need access to the library: see the internal notes.

## Genetic databases tab (0.1.70)
- Routes: `GET /genetic-databases`, `POST /genetic-databases/:id/update` and `/check`, `GET /genetic-database-jobs`, `POST /genetic-database-jobs/:id/stop` and `/resume`, `GET /genetic-database-jobs/:id/log` (also used by ABCFold through `callModule`).
- Redo templates (a feature run of mode `templates`): `GET /feature-runs/templates` and `POST /feature-runs/:id/redo-templates`; it has the same two cancel buttons as other runs.
- New table `alphapulldown_database_jobs`.
- The updater keeps its files in `.database-updates/` in the database folder, needs `rsync` and `zstd`, and runs as a systemd user unit (lingering), so it outlives a backend restart.
- Since 0.1.72 a call another module makes for its user (`req.delegatedFrom` set) reaches only `/genetic-databases*` and `/genetic-database-jobs*`; every other route answers 403. Since 0.1.73 a call from abcfold needs no AlphaPulldown access: ABCFold's own "databases" page decides who may use these routes (list, update, check, stop, resume, log; since 0.1.75 changing is for staff only). Direct use here still needs staff or the "databases" role on Page Access. Since 0.1.75 that access only lets a person look (see the next bullet). This needs core v0.1.316 or later (it marks ABCFold's calls through ABCFold's optionalCalls); on an older core the caller also needs their own access to AlphaPulldown here.
- Since 0.1.75 only staff (developer, administrator, facility_manager, facility_staff) change anything: `POST /genetic-databases/:id/update` and `/check` and `POST /genetic-database-jobs/:id/stop` and `/resume` answer 403 "Only staff can ..." to anyone else, also when ABCFold calls for its user. `GET /genetic-databases` and `GET /genetic-database-jobs` have `canChange`, `canUpdate`, `canCheck`, `canStop` and `canResume` false for non-staff. The list, the history and the logs stay readable with access. Precompute features and Redo templates keep their own right (staff and roles granted "precompute" on Page Access); removing a release and the library settings stay with developers and administrators.

## Operations
Add a proteome (staff): Library tab, search UniProt, Download. Update after an AlphaFold 3 change: bump the feature set tag in Setup (a change of the sequence databases starts a new store by itself). Remove a proteome: Library tab, staff, only when no project protein points at it (`DELETE /library/proteomes/:id`).
