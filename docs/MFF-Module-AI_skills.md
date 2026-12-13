# AI module: skills

A skill is a short set of written instructions for one kind of task, for example how the facility wants a buffer recipe written. Skills are built like Claude Code skills.

## What a skill is
- SKILL.md: a frontmatter block, then the steps:
  ```
  ---
  name: buffer-recipe
  description: Use when someone asks how to make a buffer from stock solutions (what it does and exactly when to use it).
  ---
  1. First step ...
  ```
- name: lowercase letters, digits and hyphens; at most 64 characters; unique.
- description: required; at most 1024 characters. It is what the AI reads to decide when to use the skill.
- Steps: required. The whole SKILL.md is at most 8,000 characters.
- Reference files (optional): at most 10, plain text, at most 50,000 characters each. A skill and its files together are at most 250,000 characters. File names use letters, digits, ".", "-" and "_".
- Module tag (optional): a label such as slurm or bookings, used to filter the list.
- Level: Standard (everyone) or Advanced (administrators and developers); default Standard. See `docs/MFF-Module-AI_safety.md`, "Who is who".
- Optional frontmatter fields (module `ai` 0.1.52 and later):
  - `command`: for example "cryosparc". Typing "/cryosparc Example_ABC_010126" in the chat starts that skill. Typing "/" lists the commands.
  - `when`: in which situations to use the skill.
  - `examples`: a "- " list of example requests.
- A "## Defaults" section in the body (optional): values the AI uses for whatever the person does not say.

## How the AI uses skills
- Every answer from a model that can use tools gets, in its system prompt, each switched-on skill meant for the asker's level (an Advanced skill is offered at the Advanced level only): its name, its description (cut to 300 characters), its "when to use" and up to 4 example requests. At most 40 skills are listed. The AI chooses a skill only when the question clearly asks for its task, or the person starts one with its /command; otherwise it answers directly, and says when it does not know instead of inventing. Live camera skills are never listed in the chat.
- When a question matches a description, the AI calls the tool load_skill(name), gets the steps, and follows them. If the steps say so, it reads a reference file with read_skill_file(skill, file, start).
- These two tools come with skills. They need no install on the Tools tab, and they work even if no other tool is installed.
- Models that cannot use tools (Mistral, DeepSeek) never see skills and answer as before.
- The chat shows a skill load like any other tool use ("Used 2 tools: Load skill, Read skill file").
- A skill loaded in an earlier answer shows up shortened in later questions; the AI is told to load it again when it needs the steps.

## No skill groups (module `ai` 0.1.151)
- The chat has no "Use … skills" buttons, no "General ✓" chip and no "Groups always on" setting any more; a skill's `groups` field is gone. The AI picks skills itself from the list above; /commands stay.
- On the first start of 0.1.151 the stored setting `skills.alwaysOn` is deleted, and the chat forgets the buttons' saved state (`ai.chat.skillGroups`).
- Tested 08/12/2026 on the test stub with the real models: one task per ready-made skill (14), worded as a person would without the skill's name, and 6 simple questions. Qwen3.6-27B and Qwen4-35B-A3B both chose the right skill for 14 of 14 tasks and no skill for 6 of 6 simple questions. With only production's two skills on (cryosparc-standard-pipeline, pdb-structure-gif), both models found them and used no skill for the simple questions.

## Ready-made skills
- The module ships these skills. An administrator adds each one with one click in the banner of Setup -> Skills:
  - `cryosparc-standard-pipeline` (command /cryosparc);
  - `pdb-structure-gif` (command /pdbgif);
  - `mff-database` (Advanced only);
  - `structural-biology-writing`;
  - `cryosparc-picking-2d` (command /pick), `cryosparc-ab-initio-refine` (command /refine) and `cryosparc-validation` (command /validate). They compare a run with what is usual for the sample and voltage (`processing-rules.md`); they ship no reference numbers of real data;
  - `cryosparc-read-workspace` (command /workspace, everyone, ai 0.1.160; current form 0.1.162): reads a cryoSPARC project and one workspace in one call (tool "cryoSPARC: project and workspace summary", CryoEM 0.1.136 or later): owner, people, folder, datasets, then the best map by real loose-mask GSFSC 0.143 (a curve that never drops below 0.143 is listed apart), cFAR below 0.5, and the files: cleared jobs (their own record shows a run), completed jobs with outputs gone or present, passthrough files gone, jobs with no record that they completed (and, with an older CryoEM, jobs whose run is not recorded). General only: it ships no data or paths. Since ai 0.1.164 the tool (`cryosparc_project_summary`) also reads owner `{ mffUsername, how }`, `validated` and `mffProjectId` from `GET /external/cryosparc/classification` (CryoEM 0.1.146 or later; left out with an older CryoEM), and gets the MFF project's number and title with `coreApi.projects.get(asking user, id)`. Core's `null` answer (the person is not a member) is shown as "not a member" without the number or title. From 0.1.203 (with CryoEM 0.1.170 or later), a job with no result files is called cleared (ran, results gone) only when its own record shows a run: a queued, started, ended or stopped date, a completion count above 0, or outputs it had. With none of these it is 'no record that it completed' (never run, or failed or killed and then cleared), never 'never run'. It is never called cleared from its status 'building' or from later jobs built from it. With an older CryoEM, these fields are missing: such jobs are 'not recorded', never cleared. A '(Skill: ...)' label is always on its own line.
  - `cryoem-methods` (command /methods): the Materials and methods text of a cryo-EM experiment, single particle or tomography, from the experiment's records and its cryoSPARC jobs only. Reference files: `templates.md` (paragraph templates, maker names) and `citations.md` (checked software references; nothing else is cited). Missing values become "[to check: …]", listed again under **To check** at the end. No web search, no job plans, no questions back. It needs the tools `cryoem_methods_facts`, `cryosparc_job_chain` and `cryosparc_job_results`;
  - `structure-literature-check` (command /literature);
  - `abcfold-debug` (command /abcfold, everyone, ai 0.1.156): explains a failed, stuck or refused ABCFold job from the job's own record and logs, and gives the fix or says when staff must act. It needs the tools "ABCFold: my jobs" and "ABCFold: why a job failed" and the abcfold module (see `MFF-Module-AI_config.md`, "ABCFold job tools");
  - live camera skills (group Live, Advanced level, tag live), never offered in the chat: `beam-centre`, `c2-centre`, and
    `loop-locate` (ai 0.1.152), which finds the mounting loop and the crystal in a back-lit sample-camera picture
    (Scouteum): their positions, the loop's kind and size, and what is wrong with the picture. See
    `MFF-Module-AI_config.md`, "Live camera sessions".
- When the stored text differs from the module's version, the banner shows "Update". Update saves the module's text and files as a **new version**; History keeps the old one.
- `mff-database` is about MFF's MariaDB:
  - production databases are `MFF_core` and `mff_module_<id>`; development databases are `*_dev` and `nucleodev_*`; the old app's databases are named separately;
  - `SHOW TABLES` and `DESCRIBE` before any `SELECT`; `information_schema.TABLES WHERE TABLE_SCHEMA='<db>'`;
  - `LIMIT` on every query; stop after two errors; never select secret columns;
  - its reference file `table-map.md` maps the core and AI tables.
- `structural-biology-writing` covers materials and methods, papers and grants. It works from the facility's records, marks gaps "[to check]", writes the full draft at once, and takes citations only from tool results.
- Every ready-made skill is general: examples use invented project, job and dataset names (P12, W3, J52, Demo_Session_1), never the facility's own data, hosts or paths.

## Database tool safeguards
The tool `db_query_mariadb` (Advanced only):
- It is refused until `mff-database` has been read in that answer.
- After two failed queries in one answer, further queries are refused.
- Errors come with a hint: for `<db>.INFORMATION_SCHEMA`, an unknown column (run `DESCRIBE` first) or an unknown table (run `SHOW TABLES`).
- Columns named like password, hash, token, secret, API key or MFA are shown as "(hidden)".

## Setup -> Skills (core page setup)
- Who can see it: anyone with access to the Setup page. Only administrators and developers can create, edit, switch on or off, or delete; everyone else gets a read-only view.
- What it shows:
  - the list, with search, a module tag filter and On/Off;
  - "New skill", which opens an editor with a template; tabs for SKILL.md and each reference file, "+ Reference file", and a For choice;
  - "Skills loaded in answers": the last 50 loads, with when, person ("First Last (username)"), skill, file (SKILL.md or the reference file), model, and the first 8 characters of the answer id;
  - "History of changes": create, edit, rename, enable, disable, delete; who did it and when.
  - "History of saved versions" (module 0.1.52 and later): show a version, or restore one as a **new** version (table `ai_skill_versions`).
  - in the editor, the fields Command, When to use and Example requests.
- Page state kept per user: the sub-tab, the filter, the open sections, the file open in the editor, and the unsaved draft. Unchanged reference files are not copied into the draft. A draft larger than about 60 KB is kept only while the page is open, and the page says so.
- If the skill being edited is deleted meanwhile, the draft is kept as a new skill, with a notice.

## Storage
Skills live in the module's own database:
- `ai_skills`: the whole SKILL.md, with name and description copied from its frontmatter, plus the tag and on/off.
- `ai_skill_files`: the reference files.
- `ai_skill_log`: one row per load. It holds the answer id, user_id, skill, file_name (NULL for SKILL.md) and model keyword, but never any question or answer text.
- `ai_skill_audit`: the changes.
- `ai_skill_versions`: every saved version (see "History of saved versions").

## API (all under `<api>/ai`, page setup; writes need administrator or developer)
- `GET /setup/skills`: the list, limits, template, recent loads and recent changes.
- `GET /setup/skills/:id`
- `POST /setup/skills` `{content, tag, audience: 'standard'|'advanced', enabled, files:[{name, content}]}`. The older values `'user'`, `'staff'` and `'developer'` are still accepted and read as standard, advanced and advanced.
- `PUT /setup/skills/:id` with the same body. It replaces all files of the skill.
- `POST /setup/skills/:id/enabled` `{enabled}`
- `DELETE /setup/skills/:id`
