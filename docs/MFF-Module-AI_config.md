# AI module: installation and administration

## Configuration (`App_backend/.env`)
Add these by hand, then restart the backend. There is no page for them.

| Key | Required | Meaning |
|---|---|---|
| `MODULE_AI_VLLM_URL` | yes | vLLM server, e.g. `http://<gpu host>:<port>` |
| `MODULE_AI_CTL_SSH_HOST` | yes | GPU host with `ai-ctl` |
| `MODULE_AI_CTL_SSH_USER` | yes | account holding the forced-command key |
| `MODULE_AI_CTL_SSH_KEY_PATH` | yes | private key that may only run `ai-ctl`, readable by the backend's user only |
| `MODULE_AI_CTL_SSH_KNOWN_HOSTS` | yes | known_hosts file with the GPU host's key |
| `MODULE_AI_MODELS` | yes | `keyword=Label\|capabilities;...`, capabilities from `vision`, `thinking`, `thinking-r1`, `tools`. Keywords must match the controller |
| `MODULE_AI_GUARD_URL` | no | guard model server, e.g. `http://<gpu host>:<port>`; without it there is no guard check (`docs/MFF-Module-AI_safety.md`) |
| `MODULE_AI_MCP_SERVERS` | no | tool (MCP) servers added at start-up (see "MCP servers") |
| `MODULE_AI_DOCS_DIR` | no | folder with the docs, used when core has none (see "MFF docs tools") |
| `MODULE_AI_SEARXNG_URL` | no | the facility's SearXNG for `web_search`, e.g. `http://127.0.0.1:<port>` |
| `MODULE_AI_WHISPER_URL` | no | Whisper speech to text on the AI server, e.g. `http://<gpu host>:<port>` |
| `MODULE_AI_MARIADB_RO_HOST`, `MODULE_AI_MARIADB_RO_PORT`, `MODULE_AI_MARIADB_RO_USER`, `MODULE_AI_MARIADB_RO_PASSWORD` | no | the dedicated read-only MariaDB account for the database tool (Advanced only) |
| `MODULE_AI_MSSQL_RO_HOST`, `MODULE_AI_MSSQL_RO_PORT`, `MODULE_AI_MSSQL_RO_USER`, `MODULE_AI_MSSQL_RO_PASSWORD`, `MODULE_AI_MSSQL_RO_DATABASE` | no | the read-only MSSQL account for `db_query_mssql` (Advanced only); host default `127.0.0.1`, port default 1433 |
| `MODULE_AI_VLLM_API_KEY` | no | only if vLLM was started with a key. From 0.1.58 it is sent to vLLM, the guard and Whisper; the GPU host's services read it as `VLLM_API_KEY` (module README, "The AI GPU host") |
| `MODULE_AI_CRYOSPARC_URL` | no | the site's cryoSPARC web address, for links in the AI's cryoSPARC answers (none: no links) |
| `MODULE_AI_CTL_SSH_PORT` | no | default 22 |
| `MODULE_AI_STORAGE_SUBDIR` | no | folder in each person's workspace, default `module-AI` |
| `MODULE_AI_REQUEST_TIMEOUT_S` | no | default 60 |
| `MODULE_AI_SWITCH_TIMEOUT_S` | no | default 600 |

Core's `WORKSPACE_BASE_DIR` must be set, and "workspace storage" ticked for each person who may chat.

## Access
- Page access is core's only (core's Access page; `requirePage` on the backend, `useModuleAccess` on the frontend). The module keeps no access list of its own.
- Chat: core's normal module access.
- Setup: the manifest page `setup`. Training data: the manifest page `training`.
- Switching the model and running or cancelling a benchmark: the manifest page `switch`, labelled "Switch the AI model and run benchmarks (on Setup)". It is needed as well as `setup`.
- A declared page with no grants is for developers and administrators only.
- On Setup, limits, tools, benchmark questions and the switch list of models can be changed by administrators and developers only. These are actions within the page, not page access.
- Removed in 0.1.139: the module's own list "Who may switch the model" (roles and people), its routes `GET`/`PUT /ai/setup/switchers`, and its stored `ai_settings` row `switchers`, which is deleted once at start-up.
- Read and write (core 0.1.329): the module has `"accessLevels": true`. The pages `setup`, `training` and `switch`
  are admin pages (they start at none). Read lets a person look; every change needs write. Switching the model and
  running benchmarks check write on `switch`. Training data with read only shows records without the review
  buttons. The chat needs no page.

## Training data page
Module `ai` 0.1.44.
- The Training data page needs MFF core 0.1.261 or later (`coreApi.nucleo.training`) and Nucleo 0.16.0 or later with its training-data store switched on.
- MFF's Nucleo client entry needs a `"training"` entry that allows reading and review. Nucleo's own docs cover it; core's line for it is in `MFF-Core_configuration.md` (`NUCLEO_TOKEN`).
- The module's manifest declares `"nucleoTraining": {"read": true, "review": true}`.
- On an older core the page says the store is not connected.
- From module 0.1.49: contours work with any Nucleo training store; multi-view episodes (verdicts per view, the `crystal_volume` case) need Nucleo 0.20.0.

## Levels and kinds of tool
- There are two AI levels: **Standard** (everyone) and **Advanced** (core's administrator and developer roles). Core's roles decide (security stays in core). There is no "facility staff" level any more, and the "roles that count as facility staff" setting on Setup → Safety is gone. Older stored values are read safely: "user" counts as Standard; "staff", "developer" and "developer-admin" count as Advanced.
- Every tool is, in code, either **Direct** (direct access to a database or server: Advanced only, always; Setup refuses a lower level) or **Service** (gives the AI only the asker's own, filtered data, or public data: Standard or Advanced, as set on Setup → Tools).
- The direct tools are `db_query_mariadb` and `db_query_mssql`. Every other tool is a service tool. The microphone is a chat feature, not given to the AI.
- Setup → Tools shows a "Direct" or "Service" chip and a "Level" choice (locked to Advanced for direct tools).
- Skills and docs have the same two levels: user guides are Standard, other docs Advanced.
- The chat shows "Standard level" or "Advanced level" beside the model name, with an explanation on hover. `GET /ai/config` returns `level`.
- Safety: which checks apply at each level: see the internal notes.

## Setup tabs
- **Model:** what is loaded, switching (waits for running answers, or stops them), history, the instruction and sampling values per model. A switch takes about 2 to 3 minutes (about 10 minutes the first time a mode starts at a new context length), during which the AI answers nobody.
- **Benchmark:** the same questions asked to several models; speed, automatic checks, 1-5 scores with model names hidden, CSV. The model loaded before is loaded again at the end. Chat questions wait meanwhile.
- **Tools:** install, remove, switch on or off. Each installed tool has two limits: its level (Standard or Advanced; see "Levels and kinds of tool" below), and optionally roles (tick core roles to restrict it further). A tool is offered only when both allow the asker. Installing downloads nothing. Available:
  - date and time, calculator, unit converter;
  - read attached file;
  - edit Word, edit Excel, make a file;
  - MFF docs (index, search, read);
  - Slurm (my queue, job state, cluster state);
  - web search, read a web page;
  - run Python (code sandbox), read structure and reflection files (gemmi);
  - MFF databases, MariaDB and MSSQL (read-only, Advanced only);
  - speech to text (the microphone button; never given to the model);
  - plus one tool per family of MCP servers added on Setup → Tool servers (the facility's: "PDBe" for PDBe API + PDBe Search, 48 operations; "BioMCP", 7 operations).

  A "Source" filter shows the built-in tools, or the tool that one tool server belongs to (choosing PDBe API or PDBe Search both show the one PDBe tool). It is kept per user; if the chosen server has been removed, it falls back to "all".

  Each tool also has a status (tested, done, planned) in "What the AI can do" at the top of the tab. None is installed at first. Only models with the `tools` capability use them.
- **Tool servers** (developers and administrators only): a tool server is a separate program that gives the AI more tools, for example to look up protein structures (PDBe) or scientific articles and genes (BioMCP). The tab lists every server with its name, address, a status light (green "answering", red "not answering", grey "switched off"), its tool family (the one tool of the AI its tools belong to), how many operations it gives that tool, and an "In use" tick box. A server that does not answer has the reason under its red light.
  - "Add a server", at the top, takes a name and an address. Only `http` and `https` addresses are accepted. The form makes the short name from the name typed (for example "PDBe API" → `pdbe_api`) and shows it under the form before adding: lowercase letters, digits and `_`, starting with a letter, at most 20 characters. An optional third field names the family; by default the family is the first word of the short name (`pdbe_api` and `pdbe_search` are both family `pdbe`). The form shows the family under it and says whether the server joins an existing family's tool or makes a new one.
  - Each server has buttons to show its operations, Disable or Enable it, and Remove it (with a confirmation).
  - Servers of one family are ONE tool of the AI. The "In use" tick switches the family's tool on or off (ticking one PDBe row ticks both). "Show operations" lists the server's operations (operation name, the server's own tool name, what it does); every server tool is an operation, none can be left out. Who may use each tool (Standard or Advanced level, roles) is still set on the Tools tab.
  - The tab keeps its state per user (sorting, which servers show their operations, an unsaved add form).
  - The old "MCP servers" section at the bottom of Setup → Tools is gone; the Tools tab now points to Tool servers.
- **Skills:** short written instructions the AI loads for one kind of task. Only administrators and developers can change them; others with the Setup page get a read-only view. See `docs/MFF-Module-AI_skills.md`.
- **Safety:** the safety and scope checks, extra server names to hide, added delay and the questions and answers stopped. Changes need administrator or developer. See `docs/MFF-Module-AI_safety.md`.
- **Limits:** every quota and limit. Changes apply within a few seconds.
  - "Tool rounds per answer": default 10, 1–30. How many times one answer may use tools and read their results before it must answer (several tools in one round count once).
  - "Tool uses per answer": default 30, 1–100. All tool uses of one answer together.
  - Before 0.1.38 these were fixed at 5 rounds and 12 uses. When either limit is reached, the AI answers from what it has, says what is left, and says the person can ask it to continue in the next question.
  - For background jobs (see "Background jobs"):
    - "Background jobs at the same time": default 2, from 0 to 8; 0 stops new jobs.
    - "Background job queue length": default 20.
    - "Longest wait for a background job": default 600 s, from 10 to 7200.
- **Usage:** figures only, no names and no text.
- **Configuration:** which keys are set (never their values).

## Qwen precision and context
Qwen3.6-27B can run in three modes. Each mode is its own keyword in the vLLM controller on the GPU server, and all of them are served under the model name "qwen", so the chat sees the same model with the same capabilities. All three fit the full 262,144 tokens the model was trained for.

| Mode | Controller keyword | Weights | KV cache | Context | KV cache size | Full-length requests at once | Decode, 1 request | Reading a long prompt |
|---|---|---|---|---|---|---|---|---|
| bf16 (default) | `qwen` | bf16, `<model folder>/Qwen3.6-27B`, 51.1 GiB | bf16 | 262,144 | 504,123 tokens | 1.92 | 26.6 tokens/s | 3,171 tokens/s |
| bf16 + FP8 KV | `qwen-fp8kv` | bf16 (same folder) | FP8 | 262,144 | 994,920 tokens | 3.80 | 26.8 tokens/s | 1,462 tokens/s |
| FP8 + FP8 KV | `qwen-fp8` | FP8, Qwen's official Qwen/Qwen3.6-27B-FP8 (revision a56219b8, 30.89 GB) in `<model folder>/Qwen3.6-27B-FP8`, 28.5 GiB on the GPU | FP8 | 262,144 | 1,715,433 tokens | 6.54 | 46.7 tokens/s | 1,501 tokens/s |

- Measured on 26/11/2026 on the GPU server (a 96 GB GPU), vLLM 0.26.0, `--gpu-memory-utilization 0.9`. In every mode, a 260,530-token prompt with a fact hidden near the start was answered correctly.
- Going past 262,144 tokens would need YaRN rope scaling, which is not used.
- The two FP8 KV modes use `--attention-backend TRITON_ATTN`. FlashInfer cannot build its FP8-KV kernels in the GPU server's vLLM environment (nvcc 13.3 against CUDA 13.0 headers). That is also why a long prompt is read about half as fast in those modes.
- The first start of a mode at a new context length compiles for about 10 minutes. After that the compile cache is used, and a switch takes about 2 to 3 minutes.
- Before 26/11/2026 every model was served with `--max-model-len 32768`. Mistral and DeepSeek still are.
- The controller's table (keyword, model folder, `--max-model-len`, flags) lives in `<controller source>/vllm_controller.cpp`. A copy is kept in the module repo at `tools/gpu-host/vllm_controller.cpp`. Changing it means rebuilding the controller (`g++ -std=c++17 -O2 -pthread`) and restarting `vllm-controller.service`, which reloads the default model.
- `ai-ctl info` now also returns `controller_context` (keyword -> `--max-model-len`) and each model folder's `quant_method`.

Setup -> Model (switch permission as before):
- Switching: the model choice lists Qwen once per mode ("Qwen3.6 27B: FP8 weights, FP8 KV cache, up to 262,144 tokens"), next to Mistral and DeepSeek. A mode is offered only when the controller knows its keyword.
- What is loaded: the header shows the loaded mode. The "Loaded model" table has a Precision row (for example "FP8 weights, FP8 KV cache"), read from the running `vllm serve` arguments and the model folder's config.
- History: the switch history names the mode of both sides of each switch.
- API: `POST <api>/ai/setup/switch` `{keyword:'qwen', variant:'qwen-fp8'|'qwen-fp8kv'|'qwen' (optional), mode}`. A variant that belongs to another model, or that the server does not offer, gives `400`.
- Page state: the chosen target persists per user (`ai.setup.switchTarget`).

## Qwen4-35B-A3B
- Qwen's mixture-of-experts model: 35B parameters in total, 3B active per token, Apache 2.0. The official FP8
  checkpoint `Qwen/Qwen4-35B-A3B-FP8` is used, 60.2 GB in `<model folder>/Qwen4-35B-A3B-FP8`. It has 39.7 GB of
  weights on the GPU, and a 20.5 GB n-gram table that stays in host RAM.
- **Controller keyword** `qwen4`, served as "qwen4", on the same GPU as the other models. The guard and Whisper keep
  running beside it.
- **Its own vLLM.** It needs a newer vLLM than the other models: a nightly build, 0.35.0rc1.dev512 (08/12/2026; the
  newest release, 0.34.0, cannot serve it). That build is in its own Python environment, `vllm-qwen4`, beside the
  existing `vllm` environment (0.26.0), which is unchanged. The controller can now give each model its own vLLM
  install and environment variables (`tools/gpu-host/vllm_controller.cpp`).
- **Flags:**
  - `--max-model-len 262144`, `--max-num-seqs 256`, `--enable-prefix-caching`;
  - `--trust-remote-code`, for Qwen's official tokenizer, which is Python code in the model folder. It was read
    before use: no network or shell calls. Unlike the folder's compatibility template, it keeps special tokens in
    user text from becoming control tokens;
  - `--enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4`.
- **Measured on GPU 3 (08/12/2026):**

| | Qwen4-35B-A3B FP8 | Qwen3.6-27B bf16 (for comparison) |
|---|---|---|
| Load time (switch) | 286 s, the first time | 130–150 s |
| KV cache | 2,130,178 tokens | 504,123 tokens |
| Requests at the full 262,144 tokens | 8.13 at once | 1.92 at once |
| At its native 1,048,576 tokens (if set) | about 2.0 at once (computed) | not supported |
| One image + a short question, no thinking | 0.2–0.35 s | 0.7–1.0 s |
| The same with thinking | 1.1–1.8 s | 11–151 s |
| A short calculation question with thinking | 1.0 s, 88 thinking tokens | 59 s, 1,557 thinking tokens |

- **Thinking:** on by default. The module's `enable_thinking: false` switches it off, as for Qwen3.6. Qwen4 also has
  levels, `reasoning_effort` `xhigh`, `high` (default), `low` and `off`. The module does not use the levels yet.
- **Recommended sampling** (model card): thinking `temperature 1.0, top_p 0.95, top_k 20`; no thinking `temperature
  0.7, top_p 0.8, top_k 20, presence_penalty 1.5`. Set per model on Setup → Model.
- **MFF's model list:** `MODULE_AI_MODELS` in core's `.env` includes `qwen4=Qwen4 35B-A3B|vision,thinking,tools`.
- **Controller fix in the same release:** the controller ignores SIGCHLD to let the kernel reap. That setting was
  inherited by vLLM, and the newer vLLM's kernel compiler (DeepGEMM) then failed with "No child processes". The
  controller now gives vLLM the default SIGCHLD.

## MFF docs tools
- Tools: `docs_index` (list of docs with title, area and summary, with an optional filter), `search_docs` (best matching sections, with extracts) and `read_doc` (one section by heading, or the whole doc in 8,000-character parts).
- They are installed, switched on and given an audience on Setup → Tools like any tool. The AI is told to look in the docs first for questions about MFF, a module, procedures or servers, and to name the doc it used.
- Where the docs come from: `coreApi.docs` (core 0.1.219: `available`, `list`, `read`) when core has docs. Core has docs only where an MFF-docs checkout sits beside the core checkout; production has none today. Otherwise the folder in `MODULE_AI_DOCS_DIR`. Where neither has docs, the docs tools are not offered, the AI says the docs are not available on this server, and Setup → Tools shows a warning.
- Who may read which doc (the user's rule, 26/11/2026): `*_user-guide.md` files are Standard (everyone); every other doc (install, admin, security, server, deployment, API) is Advanced (administrators and developers). `INDEX.json` in `MODULE_AI_DOCS_DIR`, if it ever exists, can set an audience per file. The check is in the backend: a doc above the asker's level is never listed, searched or read. A user guide that names another doc only shows its name, never its text.
- Setup → Tools: "MFF docs the AI can read" lists each doc with its area, audience and summary. "Tools used in answers" lists the last 50 tool uses.
- Data: `ai_tool_use` has one row per tool call (answer_id, user_id, level, tool, target, ok, keyword). `target` is only what the tool was used on, when that is a shared resource: the doc name (`read_doc`), the skill name or skill/file (`load_skill`, `read_skill_file`), the host name of a web page (`web_read`), `<server key>:<operation>` (tool-server tools), or `'mariadb'` or `'mssql'` (the two database tools). It is never the question, the full arguments or the result. The database tools log their query text separately, in `ai_db_query_log`.
- Also new on Setup → Tools and Skills: "What the AI can do" lists each tool and skill with a status: tested (tried with real questions on the AI server), done (built), or planned.

## Slurm tools
- Tools: `slurm_queue` (your own jobs, with id, name, state, reason, partition, GPUs, CPUs, memory and times, plus anonymous cluster totals; whether every job can be asked for depends on the level, see below), `slurm_job` (the state of one job by id: state, reason, exit code, times) and `slurm_cluster` (per partition: node states and free/total GPUs and CPUs; per node, with its state reason, depending on the level, see below).
- Each is installed, switched on and given an audience on Setup → Tools.
- They call the slurm module's read-only routes (slurm 0.1.46 or later): `GET /external/queue?scope=own|all`, `/external/job-state/<id>` and `/external/cluster-state`. The call is `coreApi.callModuleAsUser(<asking user's id>, 'slurm', ...)`, so the ai manifest has `"requires": ["slurm"]`.
- The slurm module decides what each person may see; the AI narrows that further to its levels (ai 0.1.31). At the Standard level the AI gets only the person's own jobs and per-partition totals, even when the slurm module counts the person as staff: listing every user's jobs (`all=true`) is refused, and per-node detail (node names, state reasons) is removed. At the Advanced level the AI gets what the slurm module allows: every job and per-node detail for its staff roles (developer, administrator, facility_manager, facility_staff).
- The slurm module's own rule:
  - normal users get only their own jobs (Slurm user name = MFF user name, and not recorded by slurm as submitted by another MFF user) and anonymous totals;
  - staff (developer, administrator, facility_manager, facility_staff) may see all jobs and nodes;
  - another person's job answers "There is no job <id> that you can see", the same as a missing one.
- At the Standard level the AI sends `scope=own` on `/external/queue`, `/external/job-state/<id>` and `/external/cluster-state`, so the slurm module itself answers with the person's own jobs only and no per-node detail. `scope=own` on `job-state` and `cluster-state` needs slurm 0.1.49 or newer; until then the AI's own narrowing above applies.
- Older slurm ignores `scope=own` (ai 0.1.33). So for anyone the slurm module counts as staff (`facility_manager`, `facility_staff`), single-job lookups at the Standard level are refused unless core reports slurm 0.1.49 or newer (`getModulesForUser`). Jobs sent to Slurm through an MFF module  are not listed as the person's own; the AI says so rather than calling them non-existent.
- The AI never widens this, and answers only from the asker's own result (nothing is cached).
- Errors the AI explains:
  - no Slurm access (ask facility staff);
  - only staff may see every job;
  - Slurm unavailable;
  - the Slurm module cannot be reached (for example, slurm older than 0.1.46).
- The AI is told that partitions share nodes, so figures are never added across partitions, and that "free" does not promise a job will start.
- Tested against a stand-in built to the slurm module's contract; not yet against the live cluster, which needs slurm 0.1.49 or newer and ai 0.1.33 or newer deployed.

## cryoSPARC job tools and the person's instruction
- Tools: `cryosparc_job_types`, `cryosparc_job_plan`, `cryosparc_job_start`, `cryosparc_job_results`. They need cryoem 0.1.100 or later (`MFF-Module-CryoEM_ai-routes.md`) and core v0.1.316 or later (for cryoem's `optionalCalls`).
- Starting a job or export, from AI 0.1.205: `cryosparc_job_plan` and `cryosparc_export_plan` queue at once when one of the person's last 3 messages in the chat, sent less than 15 minutes ago, asks for it (run, start, queue, export, process, refine, classify, work on, carry on, yes, go ahead...). The AI records that message in `ai_click_confirmations` (the first 64 characters, with its time) and sends cryoEM `{ confirmed: true, instructed: true, confirmation: <those words>, answerId, clickToken, carryOn? }`, with clickToken on both starts. `cryosparc_job_start` and `cryosparc_export_start` only start a plan left unqueued (for example after a refused start), with the same check. A question never queues anything.
- Route `GET /ai/external/clicks/:token`: only for the CryoEM module (a delegated or background call, as the same person). It returns `{userId, planId, confirmation, clickedAt, answerId, kind}` once, within 15 minutes, then `404`. `kind` is `"instruction"` (the person's message asking for it, dated before the plan) or `"click"` (an old "Yes, queue it" record).
- Needs cryoEM 0.1.171 or later: it accepts kind "instruction" and checks the token on exports too. An older cryoEM refuses these starts.
- New table `ai_click_confirmations`.
- Shared projects only (ai 0.1.165): `cryoemTools.js` `call()` checks every `/external/cryosparc/projects/:p…` call against `GET /external/cryosparc/classification` for the asking person (kept 30 s per person; if it cannot be read, access is refused). It also cuts the `/projects` list, the my-jobs list and the export-options project list down to it. Every cryoSPARC tool therefore needs cryoem 0.1.135 or later. `cryosparc_project_summary` has read-first skill `cryosparc-read-workspace`.
- Failed movies or micrographs (0.1.206): for a question naming a project and job about failed, incomplete or blank movies or micrographs (or the PSA_trim error), the backend runs `cryosparc_exposure_failures` itself before the model writes. For a job that is not a CTF or motion job (cryoEM answers 409), the tool follows the job's inputs upstream (job records, up to 90) to the CTF estimation jobs, lists the project's other CTF estimation jobs (all workspaces), reads up to 8 of them, and diagnoses the one with failed micrographs (preferring its own chain). It says how that job relates to the one named.
- Asking (0.1.205): the system prompt carries the do-as-told rule. An answer that ends in a question or calls `ask_user` is sent back once to settle it with the tools; a trailing offer ("Would you like me to ...?", or a closing "If you want, I can ..." paragraph) is removed, and so is a closing request for a job the answer already looked up. A request queues each job type once in a chat: a repeated request or an old "Yes, queue it" click queues nothing more and the AI says what was queued.
- 2D classes (0.1.208): `cryosparc_job_plan` for class2d reads the particle count of its input (results counts: particlesSelected, particlesExtracted or outputs.split_0). It sets `classes` by the rule in cryoRuns.classesFor when none is given, and raises it when fewer than min(150, rule) are given on more than 1M particles. From 1M particles it sets batchPerClass 200 and onlineEmIterations 40. Settings batch_per_class and online_em_iterations can also be given. Classes never exceed the max that cryoEM's GET /external/cryosparc/job-types gives at types[type=class2d].params[name=classes].max (400 from cryoEM 0.1.172; 200 when missing), read again every 10 minutes. With carry_on and more than 200,000 particles, the plan tool plans and queues a cryoEM `subset` job (count 100,000) instead, and the run is remembered with plan {stage A, fullParticlesJob, fullParticles, classMax}. When the subset ends, stage A is tuned on it; then the full set runs once with the tuned settings and the classes, batch and iterations of the full count (cryoRuns.fullSetParams).


### The AI's cryoSPARC runs (0.1.192)
The user decided (12/12/2026) that the AI may choose 2D classes itself; the old "never choose classes" rule is lifted.

Judging 2D classes (tool cryosparc_2d_classes, reads only): the classes of a completed 2D Classification come from
cryoEM (GET /external/cryosparc/projects/:p/jobs/:j/classes: number from 0, particles, resolutionA, png).
- **Class judge (0.1.209, cryoRuns.judge/decide).** Works best with cryoEM 0.1.174 or later (unclipped class pictures and the class ESS); with an older cryoEM it uses what it gets (47 of 50 expert decisions on P93 J171 without the class ESS).
  - One vision request per class picture, 4 at a time. Before this, ten per request copied one verdict across ten classes.
  - Picture measures (imageStats, on the picture at 100 px): the main density's area as a share of the inside circle; the second density's area over the first; the centre's offset from the middle (share of the box); inner detail (mid-frequency over density contrast); contrast. Each is compared with the job's own median, and only when there are 8 or more pictures.
  - Drop rules:
    - the vision verdict is not "particle";
    - area over 1.34 × the median;
    - a second density at least 0.25 of the first;
    - off-centre over 0.06 (or the vision model says so);
    - clarity under 2;
    - detail under 0.8 × the median;
    - class ESS at or below 0.6 × the job's median, on that alone: a very distinct object, as ice, carbon or an aggregate (0.1.211);
    - class ESS (cryoEM 0.1.173 classEss) at or below 0.8 × the job's median while the picture is also unusual (area over 1.1 ×, second density 0.1 or more, offset 0.04 or more, detail under 0.9 × or contrast under 0.6 × the median);
    - under max(50, 0.2 × the median particle class);
    - resolution over min(25, max(1.5 × best, best + 5, and, when 30 % or more of the classes sit at the best resolution (the limit of the pixel size), 1.5 × the median resolution of the particle classes)) (0.1.211).
  - A vision "not a particle", off-centre or blurred verdict drops a class only when the measures are also unusual (or cannot be compared). Otherwise the class is kept with a note.
  - There is no lenient stage A.
  - The Select 2D "why" lists the kept classes, then each dropped class with its short reason.
Every class kept or dropped gets a reason (the model's view and the numbers), kept in ai_cryo_class_decisions and
sent with Select 2D as `why` (cryoEM writes it into the job's description in cryoSPARC). The person's own choice wins.

Tables: ai_cryo_runs, ai_cryo_run_events, ai_cryo_class_decisions. The new tools are installed once with the
cryoSPARC job tools, with the same switch, roles and audience.

Test routes (service "ai-test", from the server itself, as an administrator or developer account):
- POST /ai/test/cryo-classes {asUser, project, job}: judges a 2D job's classes, queues nothing.
- POST /ai/test/cryo-event {asUser, runId, project, workspace, step}: a run event as cryoEM sends it (the AI acts on it).
- POST /ai/test/cryo-run {asUser, runId}: the AI's side of a run (its row, events and class decisions).
- A whole run: /ai/test/ask asking for an export or a 2D "and carry on by yourself" queues the first job at once (from 0.1.205; no second message is needed). Sending "Yes, queue it" with the same chatId afterwards checks that an old click queues nothing more.

### The AI's cryoSPARC runs: two 2D stages, each tuned by iteration (0.1.193)
This is the user's design (12/12/2026). It replaces the fixed chain of 0.1.192 (2D, Select 2D, 2D, Select 2D). It needs cryoEM 0.1.167+
(iterate, subset, run limits and iteration log).

Carry on: carry_on is on cryosparc_export_plan, and on cryosparc_job_plan for a 2D Classification or a Select 2D. The answer says that the AI will carry on by itself. When the person's message asks for it, the start goes to cryoEM with carryOn and the person's recorded instruction (from AI 0.1.205; before that, a click on "Yes, queue it"), and cryoEM keeps a RUN. cryoEM wakes the AI as the person when a step ends (POST /ai/external/cryoem/run-events; stored once per run, step, iteration and status; 2xx once stored). An export with picking (pick_min_diameter_A and pick_max_diameter_A on the export plan) makes an Extract job, and stage A starts on it. Without one, the run ends and the person is told the next steps. The AI ends a run with POST .../runs/:id/done, or stops it with POST .../runs/:id/stop (running jobs are never killed). An event it cannot handle yet (the model being changed, or cryoEM's 502 not_queued) is tried again every 3 minutes, up to 10 times. The person stops a run with the tool cryosparc_run_stop, or in the CryoEM module.

After the person's instruction (carry_on), cryoEM keeps a RUN and wakes the AI when a step ends. The AI then works in two 2D stages:
- Stage A (remove junk) starts from the export's Extract job, or from a 2D Classification the run began with.
  - With more than 200,000 particles it first queues a random subset of 100,000 (job type subset).
  - It tunes on the subset, then runs once on all the particles with the best settings.
  - Starting settings: classes from the particle count (cryoRuns.classesFor, from 0.1.208: under 50k about 1,000 per class, 20-50; 100k-1M 100-200; 2-3M 200; 4-6M 300-400; at most 400 and never more than cryoEM's job-types max); from 1M particles also batchPerClass 200 and onlineEmIterations 40. Before 0.1.208: particles / 1,500 (100 to 200). A mask of 1.3 x the pick diameter when known.
- Stage B (improve the good particles) is a NEW 2D Classification on the particles kept by stage A's Select 2D.
  - Starting settings: classes = particles / 2,000 (30 to 100) (also capped at cryoEM's job-types max from 0.1.208), initial uncertainty factor 3, recentring on, and a mask of 1.15 x the
    diameter.

Each iteration works like this:
1. Judge the classes (the 0.1.209 judge: one picture per vision request, picture measures against the job's own classes, class ESS).
2. Measure: the share of particles in kept classes, the share of classes kept, the number of good classes, the number and share of clear centred classes, the best and median kept-class resolution, the junk share, the off-centre share and the share of small classes; then check adequacy (below).
3. If the stage goes on, cryoEM clears the SAME job, applies the change and queues it again (POST /external/cryosparc/runs/:runId/steps/:n/iterate
   {params, reason, stage}). Clearing only resets the job; nothing is deleted.

- **Adequacy (cryoRuns.adequacyOf), after every 2D of a run.** Not adequate when:
  - fewer than 3 classes are clear and centred;
  - clear share under 0.5 of the particle classes;
  - the median kept class is over 15 Å (stage A) or 12 Å (stage B);
  - on stage A's first round (before any Select 2D), over 90 % of the classes would be kept;
  - in stage A, fewer than half of classesFor(particles).
- **When not adequate**, there is no Select 2D and no next stage. The fixes, each once per stage, are sent as iterate params relative to the settings the job last ran with; keys of a discarded try are sent as null:
  - stage A:
    - subset_first: a new subset job of the 2D's input particles, found through cryoEM's job details, when over 200,000 particles;
    - rule_classes;
    - more_classes (1.5 ×);
    - lock_early (uncertaintyFactor 1, maxAlignResolutionA 12);
    - slow_em (forceMax false, onlineEmIterations 40, batchPerClass 200);
    - bigger_batch (batchPerClass 400);
  - stage B: recentre (binary mask), slow_em, more_views (uncertaintyFactor 6), full_iter (fullIterations 3).
- **Gain:** an adequate result always beats one that is not. Between two results that are not adequate, a gain is any of: 5 points fewer classes kept, 2 more clear classes, 6 points more clear share, or the best class 0.3 Å (and 5 %) better.
- **Stops:** 2 iterations in a row without a significant gain, 5 iterations, or 12 GPU hours.
  - If an earlier iteration was adequate, the job runs once more with those settings, then Select 2D.
  - Otherwise the run stops with no selection, and the chat lists every iteration: settings, numbers, adequate or not with reasons, gain, and what came next.
- **The full set after subset tuning** is checked for adequacy too. A Select 2D's result is reported as "kept N of M particles"; an empty selection stops the run.

Safeguards:
- The AI acts only on the jobs of its own run; cryoEM checks this too.
- Iterate only after the step has ended and before anything uses the job.
- Any failed or killed job, a 409 from cryoEM (for example limit_iterations, limit_gpu_time or stage_fixed), or no class kept stops the run
  and is reported in the chat.
- A 502 not_queued (cleared but not queued) is tried again after 3 minutes.
- The person's Stop works at any moment: before every iteration the AI reads the run from cryoEM and queues nothing when it is no longer
  running.

Logging:
- Every iteration (stage, iteration, job, settings, numbers, gain, decision, reason, GPU seconds) is stored in the new table
  ai_cryo_iterations and written into the chat.
- The tool cryosparc_runs shows a run's iterations.
- POST /test/cryo-run also returns them.
- Wake-up events are stored once per run, step, iteration and status.
- New columns on ai_cryo_runs: plan (the stage state) and diameter_a (the pick diameter from the export plan).

### Box and Fourier crop in the AI's export (0.1.194)
An export plan with picking (pick_min_diameter_A and pick_max_diameter_A) now also sends the Extract's box and Fourier crop to cryoEM, as
form.extract.boxPx and form.extract.fourierCropPx. cryoEM has accepted these since 0.1.166.

The values are those cryoem_box_plan gives for 2D, computed by the module and never by the model:
- the box is about 2 x the largest diameter (even);
- the crop is the smallest even size giving 2.4 Å/px or finer (0.1.195; the same as cryoEM's export default).

They are worked out from the motion-corrected micrograph pixel: the import pixel, divided by the EER upsampling factor for EER movies.
When the factor of EER movies is not known, the module sends neither value and cryoEM sets them from the diameter.

The person may choose their own values:
- box_px and crop_px, whole and even;
- box 32 to 2048, crop 16 to 2048;
- the box at least the largest diameter;
- the crop no larger than the box, and equal to it for no crop.

The plan text shows the box, the crop, the particle pixel and the Nyquist; cryoEM's plan shows them too. A later refinement re-extracts at
a finer pixel.

Also: the size of a random subset is read from cryoEM's counts.outputs.split_0.

### Ready-made cryoSPARC skills update themselves (0.1.193)
- At every start, an installed ready-made cryo-EM or cryoSPARC skill (tag cryoem) gets the module's newer text, and its reference files,
  when nobody edited it. "Nobody edited it" means one of:
  - it was added automatically;
  - it is word for word a text the module shipped before, and its only version is the one a person added from the list.
- An edited copy is never changed. Switched on or off stays as it was.
- A cryo-EM skill that is not installed is not added by itself.
- The new cryoSPARC job skills (cryosparc-job-*) are added at start-up when missing, as the instrument skills are. A deleted one is not
  added back.

### cryoSPARC job skills (0.1.193)
There are 13 ready-made skills, one for each cryoSPARC job:
- cryosparc-job-patch-motion, -patch-ctf, -curate-exposures, -denoiser, -junk-detector;
- cryosparc-job-blob-picker, -inspect-picks, -extract, -2d-classification, -select-2d;
- cryosparc-job-ab-initio, -hetero-refine, -nu-refine.

Each skill gives the job's goal, its inputs and outputs, what a good result looks like, what to expect, what to change for a poor result
(which parameter, in which direction), and the traps. They are written from the cryoSPARC guide and the cryoSPARC discussion forum; each
lists its sources and says where the sources disagree. They are general: no site data.


### Why micrographs fail CTF (0.1.197)
- Tool `cryosparc_exposure_failures` (read only, queues nothing; installed once with `cryosparc_job_results`, with its switch,
  roles and audience; one removed later stays removed). Arguments: project, job (a CTF job, or a motion job for the check
  before CTF), movies (true: also the raw movies; slower).
- It calls CryoEM's `GET /external/cryosparc/projects/:p/jobs/:j/exposure-failures[?movies=1]` and applies the thresholds
  itself: largest rigid-trajectory shift above 1000 px = diverged (an infinite or not-a-number shift too); vmin = vmax = 0 =
  blank. It answers CAUSE, EVIDENCE, WHAT TO DO:
  - failed micrographs that are all blank, with diverged trajectories: not a CTF problem, the motion correction diverged;
  - blank but not diverged: the movies themselves may be empty or unreadable;
  - failed but not blank: another cause (too little signal: empty or thick ice, carbon, a broken area, low dose);
  - a motion job alone: which micrographs will fail CTF.
  Evidence: the CTF errors, failed against fine micrographs and the share lost, blank micrographs and whether they are the
  same ones, the zero images, trajectory shifts of bad against good, the motion log's overflow / invalid-value warnings,
  the EPU acquisition position or grid square they cluster on, and with movies the raw-frame signs.
- Ready-made skill `cryosparc-error-psa-trim` (tag cryoem, Standard): added and switched on at start-up like the
  cryoSPARC job skills (`cryosparc-error-*` is treated like `cryosparc-job-*`: added when missing, kept up to date while
  nobody edited it, never added again once deleted). The skill `cryosparc-job-patch-ctf` now points to it.
- Needs a CryoEM module with the exposure-failures route (0.1.169 or later); with an older one the tool says a newer CryoEM module is needed.

From 0.1.198 the raw-frame signs come from CryoEM's mean counts per frame:
- a last frame much brighter than the rest (seen in some recordings) is left out;
- the count rate is the last 10 frames against the first 10, and a rise above 2 % counts;
- a shift peak at 0-2 px between the first and last 10 frames counts as consistent;
- the frame-to-frame step of the mean is shown only as support.
These signs support the diagnosis; the blank images and diverged trajectories decide it. Raw movies are read for TIFF and MRC, not EER. Failures cluster on an acquisition position or grid square when it holds at least 3 failures and half of them.

From 0.1.200, given a job that is not a CTF or motion job (CryoEM answers 409), the tool reads that job's details. It says what the job is, from its own job record (for example a Select 2D job, which has no movies), and asks which job or project is meant, instead of diagnosing. The cryoSPARC prompt rule: a job's type comes only from a tool result for that exact project and job, never from its number, another project or the question; job numbers repeat across projects.

## ABCFold job tools (ai 0.1.156)
- Tools "ABCFold: my jobs" and "ABCFold: why a job failed": kind "reads your MFF data", Standard level. Skill `abcfold-debug` (/abcfold).
- They call abcfold's `GET /jobs` and `GET /jobs/:id/diagnosis` through `coreApi.callModuleAsUser(<asking user's id>, 'abcfold', ...)`, as the asking user. `abcfold` is in the ai manifest's `optionalCalls`.
- The diagnosis tool first checks that the job is in the caller's own list, so it sees only the caller's own jobs, also for administrators.
- A job can be named as "J12", "12", the id, the name, "last" or "last failed".
- When the skill `abcfold-debug` is switched on, the diagnosis tool refuses until the skill has been read in that answer (READ_FIRST).
- Needs abcfold 0.1.144 or newer.

## Live camera sessions (Nucleo)
An instrument's camera and the AI, one decision per turn. The plan is `video-ai-plan-08-12-2026.md` (decided by
master on 08/12/2026). Nucleo owns the stream, the frames and the instrument. The instrument agent alone moves the
microscope, after its own checks.

**Routes** (service token "nucleo" only, as `/internal/complete`; base `<api>/ai/internal`):
- `POST /live` `{skill, instrument, requestedBy, operator?}` → `201 {session, image: {max_side, format, quality},
  deadline_s, thinking, actions, limits, model, ...}`.
  - `requestedBy` is the instrument's AI user (checked for AI access and the skill's level).
  - `operator` is free text, logged with every turn.
- `POST /live/{session}/turns`, body:
  - `turn`: 1, 2, ... in order;
  - `frames`: `[{seq, time, width, height, data}]`, 1 or 2 frames, newest last. `data` is a `data:image/...;base64`
    URL. `width` and `height` are the frame as measured, the pixels of the measurements;
  - `measurements`, `state`, `last_action`;
  - `text?`, the operator's note, read by the guard;
  - `think?`: `false`, `true` or `"low"`.
- Reply: `{frame_id, skill, turn, observation, advice, action: {type, dx, dy, units: "px", gain}, confidence, done,
  stop_reason, model, latency_ms}`.
- `GET` and `DELETE /live/{session}`. A session ends after 10 minutes without a turn. At most 8 sessions are open at
  once.
- Errors as for `/internal/complete`: `turn_busy` and `old_turn` (409), `busy` (503), `not_live` (409), `no_skill`
  (404), `forbidden` (403).

**How a turn is answered:**
- The model gets the skill's text, the last 6 turns as text, the newest frame (or two), and the measurements. It gets
  no tools, documents, files or other skills.
- The reply is forced to one form (vLLM structured output: a JSON schema, or a compact regex form with `reply_form: regex`), so every model answers in the same form.
- The model chooses an action and a gain from 0 to 1. The backend computes the step from the measured offset (the
  skill's `moves` and `target`) and clamps it to the skill's limits:
  - no step within `done_px`;
  - no action below `min_confidence`;
  - `limit` after `max_steps` or `max_total_px`.
- An action named `*_advice` moves nothing. It is advice to the operator, with the whole offset.
- A turn not answered within the skill's `deadline_s` (thinking: 120 s) answers `stop_reason: "timeout"` with no
  action.

**Live skills:** frontmatter `live: true` plus:
- `actions`, `moves` (for example `beam_shift=centroid`), `target` (default `screen_centre`);
- `image` (`1024 jpeg 90`), `measurements`;
- `limits` (`max_step_px`, `max_steps`, `max_total_px`, `done_px`);
- `deadline_s`, `thinking` (`off`, `plan_and_check` or `on`), `min_confidence`;
- `reply_form: schema | regex` (optional, default `schema`, ai 0.1.157): how the model's reply to a step turn is forced
  (vLLM structured output). `schema` is a JSON schema. `regex` forces the same fields as one compact JSON line, with
  plain texts (no quotes, backslashes or line breaks, at most 300 characters each) and no padding. The reply the agent
  gets is the same either way. `beam-centre` and `c2-centre` use `regex`. Locate skills (`loop-locate`) always use
  their own regex form and ignore this field.

  Measured on Qwen3.6 with the module's benchmark cases, 3 rounds each:
  - beam-centre: schema 34/36 passed, median 3.3–3.4 s; regex 35/36, median 2.2 s.
  - c2-centre: schema 10/15, median 3.5–3.6 s; regex 9/15, median 2.3–2.5 s.
  - Accuracy is the same: 44/51 each way, with the same cases failing.
- `size_check:` (optional, ai 0.1.158) `focused=radius, spread=spread_radius` (state=measurement pairs), or a single
  measurement name; `size_state:` the measurement that gives the state, for example `intensity_state` (needed with
  state pairs). How it works:
  - It is a hard check by the module, not by the model.
  - It measures the bright area of the newest frame: the pixels above half-way between the background (5th
    percentile) and the peak (99.5th percentile), on a 512 px copy. Its radius is the radius of a circle with that
    area, in the frame's pixels.
  - It compares that radius with the measured radius for the frame's state.
  - If one is more than 3× the other, the turn answers action `none`, `done` false, `stop_reason` `not_visible` and an
    observation giving both radii, whatever the model answered. The live log gets code `size_mismatch`.
  - It does nothing when the frame has no clear bright area, or when the radius for the state is missing.
  - It runs while the model answers, so it adds no time.
  - `c2-centre` uses it; `beam-centre` does not.
  - Why: the model trusted the numbers over the picture and moved the beam in every run, even when told to compare
    sizes first.

  Benchmark, Qwen3.6, 3 rounds:
  - c2-centre: before 9/15, after 12/15 (state mismatch 0/3 → 3/3), median 2.4 s either way.
  - beam-centre: 35/36 either way, median 2.2 s.

- `values: model` (optional, ai 0.1.176; default `module`): the model gives each action's numbers itself, instead of a
  gain on a measured offset. Needs `reply_form: schema`. The fields that go with it:
  - `units:` `action=unit` pairs (for example `beam_shift=px, exposure=ms`). An action without a unit takes no
    numbers (dx and dy are sent as 0).
  - `xy_actions:` the actions that take two numbers, dx and dy. Every other action with a unit takes dx only (dy is 0).
  - `action_limits:` `action=max` (meaning -max to max) or `action=min..max`, for example
    `exposure=0.1..400, intensity_change=0.02`. px actions are also limited by `max_step_px`.
  - `action_fields:` `action=Value1|Value2`, separated by `;`: the action's `field` and its allowed values (for
    example `stigmator_change=Condenser|Objective|Diffraction`).
  - `done_check:` `action count degrees`, for example `beam_shift 2 30`: "done" is refused until at least that many
    moves of that action were applied, two of them in directions at least that many degrees apart (opposite moves
    are on one line, so they count as 0 degrees).
  - `done_check: spread_centred <spread %> <tolerance %> <corrector>` (c2-centring),
    `done_check: round_through_focus <ratio> <corrector> [field] <offset>` (condenser-stigmation),
    `done_check: last <action> <field value>` (parallel-illumination): measured checks in lib/liveChecks.js; each turn
    the model gets the measured numbers and the next action, and done is refused until the measurements show the goal.

  How a turn is answered with `values: model`:
  - The model must choose a real action every turn: `none` and `stop` are not offered. It ends only with `done`.
  - The module checks every action against `action_limits`, `max_step_px`, `max_steps` and the field. An action outside
    them is refused: the turn answers action `none` with `refused: {type, dx, dy, field?, reason}` and the reason in
    `observation`. The model gets the refusal and its reason on the next turn.
  - The agent's `text` (up to 3000 characters) goes to the model each turn as the instrument's readings and whether the
    last action was applied or refused.
  - A move the agent did not apply (`last_action.applied: false`) is given back: it does not count toward the steps or
    `done_check`.
  - The reply the agent gets has the same fields as for other live skills: `action {type, dx, dy, units, gain}`, plus
    `field` for actions with `action_fields`. `gain` is always 1.
- `actions: temcontrol` (ai 0.1.177, with `values: model`): stands for every TemControl action (Thermo Fisher Tundra):
  beam_shift (px), beam_shift_m (m, at most 2 µm), beam_shift_set (m, at most 10 µm), exposure (0.1 to 400 ms),
  intensity_change (at most 0.02), intensity_set (0 to 1), spot_size_step (-3 to 3, whole steps), spot_size_set
  (1 to 11, whole), focus_change (at most 5 µm), magnification_step (-3 to 3, whole), stigmator_change (field
  Condenser, Objective or Diffraction, at most 0.05), stage_move (m, at most 20 µm each way), and with no numbers
  open_column_valves, close_column_valves, blank_beam, unblank_beam, insert_screen, retract_screen,
  insert_beam_stopper, retract_beam_stopper, normalize_all. Their units, two numbers or one, fields and limits come
  from the module's own list; these limits always apply, and a skill may narrow them (`action_limits`) but never
  widen them (a wider one is shown as an error in Setup -> Skills). Listing the actions one by one gets the same
  limits.
- Every session of a skill with TemControl actions also gets the ready-made skill `tem-control-reference`: what each
  action does, when to use it, what to check first, its consequences and risks, and how to undo it. The copy in
  Setup -> Skills is used when it is added and switched on (staff may edit it); otherwise the module's own.
- With `values: model` the reply also has `reason`: one line, given before the action is made: why, and what the AI
  expects to see in the next frame, ending with "risk: ..." when the action has a risk; and `risk` on its own. The
  instrument logs it. open_column_valves, close_column_valves, stage_move, retract_screen and normalize_all are
  refused without a risk; any action is refused without a reason.
- Hard checks, whatever the model says: open_column_valves is refused while the turn says the column vacuum is not
  ready (`state.column_vacuum_ready` or `measurements.column_vacuum_ready` false, or the readings text says the vacuum
  is not ready); whole-step actions take whole numbers only; a px move longer than `max_step_px` is shortened to it
  in the same direction (the reply says `shortened_from`).
- The model may stop for the operator (`stop_reason: "operator"`, action none, `advice` saying what is wrong and what
  to do) when every action left would be unsafe or the operator must act by hand. Otherwise it acts every turn.

A live skill is never listed, loaded or started in the chat. Ready-made live skills: `beam-centre`, `c2-centre` and
`loop-locate` (from ai 0.1.152), and `trackball-calibration` (from ai 0.1.176, `values: model`, for TemControl: the AI
finds the beam and calibrates the beam shift by itself), group Live, Advanced level.

Ready-made reference skill: `tem-control-reference` (ai 0.1.177), the TemControl action reference, group Live, Advanced level. It is not a
live skill: added in Setup it can also answer staff questions in the chat ("what does normalise do?").

- Ready-made instrument skills added and switched on by themselves at start-up, at Advanced level:
  trackball-calibration, tem-control-reference, beam-centre, c2-centring, condenser-stigmation and
  parallel-illumination. One switched off stays off; one deleted is not added again. A copy that was added
  automatically and never saved by a person gets the module's newer text at start-up (switched on or off stays as it
  is); once a person has saved it, it is never changed (ai 0.1.183).
- **c2-centring (ai 0.1.183):** centres the C2 (condenser) aperture as the TUI help's "Aperture centering" says. The
  AI focuses the beam with the intensity (smallest beam, crossover), centres it with beam shift, spreads it (always
  the same way) to 40 % of the frame width, and moves the aperture (c2_aperture_move) until the spread beam is
  centred; then back to focus and again. done only when, in one round, the focused beam was centred within 2 % of
  the frame width and the spread beam is within 2 % of the width of the centre. Actions: c2_aperture_move (µm, at
  most 5 a move, 100 in a session), intensity_change (at most 0.02), beam_shift (px), exposure (ms).
- **condenser-stigmation (ai 0.1.183):** corrects the condenser astigmatism as the TUI help's "Condenser stigmation"
  says. The AI takes the beam through focus with the intensity, looks just under focus, at focus and just over focus
  (focus -+ 0.01), and corrects with the condenser stigmator (stigmator_change, field Condenser only, at most 0.05,
  starting at 0.01) until the beam is round (long/short axis below 1.1) at all three in one round; then the
  intensity back within 0.02 of its start, and done. TemControl sends the beam's long and short axis and the long
  axis's angle on every frame.
- **parallel-illumination (ai 0.1.183):** finds the parallel-beam intensity by diffraction. The AI lowers the
  exposure to 2 ms or less, switches to diffraction (projector_mode Diffraction), focuses the pattern (focus_change),
  steps the intensity on the overfocus side until the central beam is the smallest, sharpest spot, switches back to
  imaging (projector_mode Imaging) and says done; TemControl records that intensity. done is refused unless the last
  projector_mode is Imaging.
- New action **projector_mode** (field Diffraction or Imaging), in every skill: Diffraction is refused unless the
  exposure is known to be 2 ms or less, and no exposure above 2 ms is allowed while in diffraction (the central beam
  can damage the camera).
- For these three skills the module works out each turn the measured numbers and the next action (for the aperture
  and the stigmator: two trial moves, then the move from their measured effect), and refuses done until the
  measurements show the goal. The sessions stop for the operator when the beam is lost or the aperture or stigmator
  refuses, and after 30 actions.
- Tested on qwen4 with simulated microscopes (about 1 s a turn): c2-centring 5 of 5 in 9 to 23 actions (up to 35
  when the 40 % beam is 0.10 of intensity from crossover), condenser-stigmation 6 of 6 in 8 to 11, parallel-
  illumination 5 of 5 in 14 to 20.
- tem-control-reference now covers projector_mode, and the c2_aperture_move section describes the spread-beam method.

### TemControl's measurements (0.1.184)
The module reads TemControl's measurements as TemControl sends them, in px of its live picture:
picture_width, picture_height; centroid {x, y}, radius and target {x, y} (the picture centre), present only when a beam
is fitted; ellipse {x, y, a, b, angle_rad} (a and b are semi-axes; the module uses 2 x the larger / 2 x the smaller as
the long and short axis, and the angle of the longer one); camera_max (0 to 4095); and, when sent, spot_size,
exposure_ms and aperture_shadow {x, y, radius}. Percentages are of picture_width (of the frame's width when no
picture_width is sent). beam_shift and max_step_px are in picture px. The older major_axis, minor_axis, axis_angle and
screen_centre are still read.

### c2-centring: at most 40 actions
c2-centring now stops after 40 actions (was 30), until a live run logs how far the 40 % beam is from crossover on
the Tundra (in simulation 9-23 actions at 0.05 of intensity from crossover, up to 35 at 0.10).

### New actions (all limits enforced in the module)
- gun_tilt_change: dx, dy (fraction), at most 0.005 a step, and at most 0.05 from the start (or the last
  gun_restore) on each axis. Risky: the reply must give the risk.
- gun_shift_change: dx, dy (fraction), at most 0.0001 a step and 0.001 from the start (or the last gun_restore).
  Risky.
- gun_restore: puts the gun tilt and shift back to the start of the run.
- objective_aperture_insert, objective_aperture_retract: no numbers.
- objective_aperture_move: dx, dy in µm, at most 5 a move and 100 in a session.
The reference skill tem-control-reference has a reference file, gun-and-objective-aperture.md, with what each of these
does, when to use it, what to check first, the risks and how to undo it. Every TemControl session gets the
reference's text and its reference files.

### Ready-made live skills, new or changed in 0.1.184 (all values: model, loop mode, at most 30 actions, Advanced, added and switched on at start-up)
- beam-centre (rewritten): the whole beam on the picture with its edge visible, then centred. Actions beam_shift,
  intensity_change (if it overfills the picture), exposure (too dark or saturated). Done only when the beam is fitted
  with its whole edge inside the picture and its centre within 2 % of the picture width of the target.
- gun-tilt: spread the beam to about half the picture width and centre it; then gun tilt steps of 0.001 in x and y,
  brighter (camera_max) stays, dimmer goes back. Done only when, at the brightest tilt measured (camera_max below
  4000), a step of 0.001 either way in x and in y was measured dimmer with nothing else changed, and the beam is
  about 50 % (+-15) of the width and centred within 5 %. gun_restore if it ends worse.
- gun-shift: spot size 9, centre the beam with beam_shift; spot size 3, centre it with gun_shift_change only
  (beam_shift is refused at spot size 3); repeat. Done only when, since the last gun shift move, the beam was centred
  within 2 % at spot 9 and then, with no beam_shift in between, at spot 3 was within 2 % of the width of that place,
  and the spot size is back where it started (from the first frame's spot_size; if never sent, anything but 3).
- objective-aperture: exposure at most 2 ms, aperture in, diffraction, objective_aperture_move until the aperture
  shadow is centred on the central beam within 1 % of the width (focus_change sharpens the edge,
  magnification_step changes the camera length), aperture out, Imaging. Done only when the aperture was retracted
  last and the last projector_mode is Imaging; when TemControl sends aperture_shadow, also only when the shadow was
  measured centred within 1 % since the last aperture move.
- vacuum-alignments (not live): the order TemControl runs the alignments in: Hole/Eucentric (Microprobe 13000x):
  beam-centre, c2-centring, gun-tilt, gun-shift, beam-centre. Data Acquisition (Nanoprobe 21000x): beam-centre,
  c2-centring, parallel-illumination, condenser-stigmation, objective-aperture, beam-centre. Atlas/GridSquare
  (Microprobe 2300x, spot size 4): beam-centre, c2-centring, beam-centre.
For each of these the module gives the model, every turn, the measured numbers and the next action it works out from
them (gun-shift and objective-aperture learn which way the corrector moves from two trial moves, x then y).

### Updating ready-made skills at start-up (0.1.184)
A ready-made instrument skill that is there gets the module's newer text at start-up when it is the module's own: added
automatically and never saved by a person, or word for word a text the module shipped before (for example
beam-centre added by hand from the ready-made list). Switched on or off stays as it is. A skill a person has edited is
never changed.

### Fine alignment over carbon (0.1.185)
New ready-made live skill fine-alignment-carbon (TemControl's "AI fine alignment over carbon": the image part of
MiCo's Optimize Optics over carbon), Advanced, added and switched on at start-up, loop mode, at most 60 actions. It
runs at TemControl's data acquisition settings with the screen out (TemControl refuses Falcon pictures unless the
screen is out, the projector is in Imaging and the illuminated area is at least 0.5 µm).

New actions (limits enforced in the module):
- falcon_measure: a Falcon picture (1 s, binning 2); TemControl's Thon-ring fit comes in the next turn as
  measurements.thon (ok, defocus_m with underfocus positive, astigmatism_m, astigmatism_angle_deg, anisotropy,
  astigmatism_fit_error, sectors_used, first_zero_A, rings_to_A, pixel_A, magnification, kV, error).
- coma_measure: beam tilt +x, -x, +y, -y at 1 mrad, a Falcon picture at each, the tilt put back; measurements.coma
  (defocus_diff_x_m, defocus_diff_y_m, astigmatism_diff_x_m, astigmatism_diff_y_m, tilt_rad, ok).
- coma_free_change: dx, dy on the beam deflector alignment Tilt (Align_BT), at most 0.001 a step and 0.05 from the
  start (or the last alignments_restore). Risky: the reply must give the risk.
- alignments_restore: coma-free and beam tilt back to the start.
The skill also uses stigmator_change (field Objective only, at most 0.05), focus_change and
objective_aperture_insert/retract. A Thon or coma result is used only in the turn right after its own measure.

The plan the module gives each turn (MiCo's sequence): aperture out; defocus about 1 µm underfocus (0.6 to 1.6 µm;
when the defocus grows as the focus goes up, the beam is over focus and goes through focus); objective stigmator
until the astigmatism is below 1e-8 m with fit error below 0.9; coma-free until both coma defocus differences are
below 5e-8 m; stigmator again to below 5e-9 m; aperture in; stigmator again to below 1e-8 m. For the stigmator and
coma-free, two trial moves (x, then y) and then the move worked out from their measured effect.

Done (0.1.186): the whole MiCo sequence must have run. The module refuses done unless, since the last
alignments_restore, a coma_measure showed both defocus differences below 5e-8 m with no coma-free move after it, the
objective aperture is inserted, and the last falcon_measure, with nothing changed since, shows a Thon fit,
astigmatism below 1e-8 m and fit error below 0.9 (TemControl's own rule). A wrong done never reaches TemControl.

The reference skill tem-control-reference has a second reference file, fine-alignment.md, for these actions.

Corrector moves worked out by the module (all skills): the effect is known once moves in clearly different directions
were measured, judged on the directions only, so one large move no longer hides a smaller one.

### objective-aperture with TemControl's aperture_shadow (0.1.185)
TemControl sends measurements.aperture_shadow = {x, y, radius, fit_rms, central_beam {x, y, radius}} in px of the
live picture, only when the shadow's radius is at least twice the central beam's and the fit is round (rms under 15 %
of the radius); otherwise the field is missing. The module compares the shadow's centre with central_beam
(measurements.centroid only when central_beam is missing) and refuses done until the shadow was measured centred
within 1 % of picture_width since the last aperture move, then retracted and Imaging. While the field is missing in
diffraction with the aperture in, the plan is: the last aperture move back if the shadow was lost right after it;
else focus steps to +1, -1, +2, -2, +3, -3 µm around where the search began; then one camera length step
(magnification_step -1); then stop for the operator.

### Vacuum alignments done MiCo's way (0.1.187)
Exposure is no longer an alignment step. TemControl exposes every picture itself (about 1750 counts at the peak; at
most 1.6 ms in parallel-illumination and objective-aperture). The exposure action is gone from beam-centre,
c2-centring, gun-tilt, gun-shift, condenser-stigmation, parallel-illumination and objective-aperture, and the module
refuses it there. A missing beam means beam size or position, never exposure. projector_mode Diffraction is refused
unless TemControl's measurements.exposure_ms is 2 ms or less (refused when exposure_ms is not sent).

New measurements read: diameter_fov (the beam diameter over the picture width; worked out from 2 x radius /
picture_width when not sent) and screen_current_na (the screen current in nA, used by gun-tilt).

The module works out every move from the measurements (the model is told the next action each turn):
- FindBeam: the beam is visible when its fitted centre is in the middle 0.4 of the field. If it is fitted but outside,
  one beam_shift for the full offset. If no beam is fitted, intensity_change to +0.05, -0.05, +0.1, -0.1, +0.2, -0.2
  from the start, then stop for the operator.
- FocusBeam: intensity only. A first step, then the intensity for the target diameter worked out from the two latest
  diameters (linear on one side of crossover); if the diameter did not change, half the step the same way; if a
  worked-out move made it worse, half the step back. Never fixed search steps.
- CenterBeam: one beam_shift (picture px) for the full offset, then a check picture.

intensity_change: at most 0.02 a step as before, except in beam-centre, c2-centring, gun-tilt and gun-shift, where a
worked-out move may be up to 0.2 (the skill's action_limits; the module refuses more, and refuses any skill limit
above 0.2). c2_aperture_move: at most 3 µm a move (was 5), 100 in a session.

Changed skills:
- beam-centre: FindBeam, FocusBeam to 0.3 of the field (within 0.05), CenterBeam. Done only when the whole beam is
  on the picture and centred within 2 % of the width. beam_shift up to 2000 picture px a step. At most 30 actions.
- c2-centring (MiCo: 150 µm aperture centred to 0.4 µm): focus with worked-out intensity moves, centre the focused
  beam, spread to 40 % of the width, two trial aperture moves (x, then y), then the aperture move worked out from
  their measured effect, comparing the spread beam's centre with the focused beam's. Done only when in one round the
  focused beam was centred, the spread beam is within 2 %, and, from the aperture's measured effect, the aperture is
  within 0.4 µm. At most 40 actions.
- gun-tilt (MiCo's AlignGunTilt, rewritten): for x, then y, the gun tilt is scanned in steps of 0.005 reading the
  screen current, one way until the current falls below half of the highest seen, then the other way until it falls
  below half again (the extractor aperture's edges, each found where the current crosses half between two points);
  the tilt is set to the middle of the two edges. When the tilt moves the beam far off the centre (more than 15 %),
  beam_shift brings it back. Done only when both edges were found in x and in y and the tilt is at both middles. If an
  edge is not found within 0.05 of the start: gun_restore and stop for the operator. Needs screen_current_na. At most
  40 actions.
- gun-shift: as before (spot 9 and 3), and the beam is focused first (to about 0.25 of the field when it is larger
  than 0.35) with worked-out intensity moves.
- condenser-stigmation, parallel-illumination, objective-aperture: no exposure action (TemControl exposes); otherwise
  as before.

The tem-control-reference text: exposure is not used in the alignment skills; intensity_change 0.02 a step, 0.2 in the
alignments; c2_aperture_move at most 3 µm a move.

Open: the screen current threshold for a visible beam (today any current above 0 counts), and the gun tilt's
misalignment in µm (MiCo's 20 µm limit): the module has no conversion from gun tilt to µm, so done is "at the middle
of both edges". Both will be set when TemControl sends its per-step protocol.

### MiCo's numbers, and TemControl's history and lessons (0.1.188)
Screen current (MiCo's values on the Tundra at 13000x Microprobe, spot 4): below 0.015 nA there is no beam in
beam-centre, c2-centring, gun-tilt and gun-shift (the beam counts as not found even when a fit is sent). gun-tilt needs more than 0.2 nA through the
aperture: below that it searches for the aperture around the start (coarse steps, 0.05 at most), then stops for the
operator.

gun-tilt (MiCo's AlignGunTilt): a pass scans x, then y (with x at its middle). On each side the gun tilt goes out in
coarse steps of 0.005 until the screen current falls below half of the highest seen, then bisection halves the gap
until the edge lies between two points 0.000625 apart; the edge is where the current crosses half. The tilt is then
set to the middle of the two edges. Misalignment = how far the middle is from where that scan started, at 0.05196 m
of misalignment a unit of gun tilt (0.005 = 260 um). Done only after a pass whose misalignment is below 20 um in x
and in y, with the tilt within 20 um of both middles; otherwise another pass from there, which first probes just
either side of the edges already found. The module fixes every point of the scan: a gun_tilt_change other than the
one it gives is refused (with the right one in the reason). At most 90 actions (simulated: 34 when the gun is
already aligned, 51-70 from 200-600 um off). done_check: gun_tilt_edges 0.005 0.5 20 0.05196 0.000625 (coarse step,
edge level, done in um, m a unit, edge resolution; the last three may be left out and default to these).

TemControl runs MiCo's FocusBeam itself (to 0.3 of the field): beam-centre does not focus when the beam is already
0.3 (+-0.05) of the field, and gun-shift only focuses a beam larger than 0.35 of the field (now to 0.3).

TemControl's history and lessons: a turn may send history (a list: what the latest actions measurably did, the last
10 kept) and lessons (rules TemControl learnt on the instrument). The model sees both in the newest turn, with the
rule to follow the lessons and judge each action by its measured effect; a move against a lesson, or a flip-flop, is
refused by TemControl with the reason in last_action.why, which the model already sees.

Numbers below 0.01 shown to the model now keep 4 significant figures (they were rounded to 3 decimals, so a gun tilt
of 9e-5 or an astigmatism of 1e-8 m showed as 0).

Ready-made skills at start-up: an automatic copy is also updated when only one of its reference files changed (the
tem-control-reference's gun file in this release). A copy a person saved is never changed.

The tem-control-reference's gun file: gun_tilt_change is used on the screen current (coarse, bisection, middle;
1 unit = 0.05196 m; done below 20 um); check first that the screen current is above 0.2 nA.

parallel-illumination (0.1.189): at most 60 actions (was 30), so a slow run does not fail.

### TemControl's BEAM MAP (0.1.190)
TemControl measures the beam at each step's settings and sends a BEAM MAP: crossover (absolute intensity), the slope
of the diameter on each side of crossover (fraction of the field per 0.001 of intensity), the intensity for 0.3 of
the field, and the beam-shift matrix (picture px for +100 nm in x and in y). The module reads it from the turn text
or the lessons (a block that starts "BEAM MAP"), or from measurements.beam_map. measurements.beam_map is read first. A map is used only
on the turn that sends it, and not at another spot size (0.1.191). On the Tundra (Microprobe HM, spot 4,
13000x) the diameter moves about 0.04 of the field per 0.001 of intensity, so moves are small.

In beam-centre, c2-centring, gun-tilt and gun-shift, the module works out every move from the map:
- intensity_change = (target - diameter_fov) / the slope of the side the beam is on, ending above crossover. The side
  comes from measurements.intensity when TemControl sends it; otherwise the beam is taken to be above crossover
  (TemControl sets the map's intensity first). A move that changes the diameter the other way shows that the beam is
  below.
- Beam shift: beam_shift_m (metres) = inverse matrix x the offset in px, at most 2 µm a move (TemControl's limit,
  0.1.191); a longer shift is made in parts, each worked out again from the offset left.
- Nothing seen: towards the map's intensity for 0.3 of the field, as one intensity_set when that is within a step, else in steps (0.1.212); intensity_set to any other value is refused. Still nothing: towards about 1.5 of the field, worked out from the map and walked in steps, so that the edge of a beam that lies off the picture shows (0.1.191); then the operator. No intensity scan.
- Without a map: two measured diameters, as before, with a first trial step of 0.002.
- One change a turn. Each turn "last_move_check" compares what the last worked-out move did with what was expected;
  more than 30 % off, the module says so and recomputes (a slope 30 % off is replaced by the measured one).
- The intensity limit in these four skills is now 0.05 a move (was 0.2). Without a map and nothing seen, intensity
  goes to +-0.02, +-0.04, +-0.06, +-0.1, +-0.2 from where the search began, then the operator.
- gun-tilt may take 120 actions (was 90): two passes over a wide aperture take about 70.

beam-centre:
- A beam larger than the field (diameter_fov above 1) or off the picture (offset_fov beyond 0.5) is centred with
  beam shift first, then sized.
- Done: diameter 0.3 (+-0.05) of the field, centre within 0.02 of the field, on a stable measurement (TemControl's
  stable). TemControl's offset_fov and diameter_fov place a beam that is off the picture.
- camera_max is no longer shown in these four skills: the camera saturates on any small beam.

### Intensity in steps (0.1.212)
The beam's diameter per unit of intensity grows with magnification: about 40 fields a unit at 13,000x, and +963/-707 at 370,000x, +1284/-889 at 470,000x, +1616/-1510 at 590,000x. Crossover stays near 0.4792 in Microprobe. One jump to a predicted intensity lost the beam; steps of 0.1 of the field kept it. In every live skill that has intensity_change, after the module has worked out its next move:
- **Step size.** An intensity move is at most measurements.beam_map.max_intensity_step, which TemControl sends every turn and refuses above 1.5 ×. Without it, the limit is 0.1 of the field over the BEAM MAP's slope on the side the beam is on.
  - The module's own moves are cut to it ("this step, then the rest"). Steps are rounded towards zero.
  - The AI's intensity_change or intensity_set beyond 1.5 × is refused, with the reason.
  - An intensity_set far from the current intensity becomes a step towards it.
- **Beam on the picture.** Before the next intensity step, a beam more than 0.15 of the field off centre is brought back with beam shift. This does not apply in three cases:
  - c2-centring while spreading (that drift is what the aperture corrects);
  - gun-shift at the test spot (gun shift only there);
  - diffraction.
- **Sideways slide.** A beam that slides more than 0.15 of the field on one intensity step is reported in the next move's reason as a misaligned condenser. Beam shift will not fix it, and the AI must say so.
- **Gone after steps.** A beam last seen a few intensity steps ago (with nothing else changed) is walked back towards that intensity in steps. Near 1.0 of the field the beam fills the picture and no edge fits; that is not lost. At high magnification the beam is never under about 0.25 of the field at crossover.
- **Search spread.** The "spread to about 1.5 of the field" move of the beam search is walked in steps.
- **FocusBeam** (beam-centre) may take up to 20 intensity moves when steps are capped (6 before).

The skills beam-centre, c2-centring, parallel-illumination, condenser-stigmation, gun-shift, trackball-calibration and fine-alignment-carbon say the same. They add two more rules:
- **Magnification:** change it at the intensity already set, then walk the intensity. Reach it from the magnification below; coming from above left the beam 0.7 of the field elsewhere (lens hysteresis). Start from the beam shift centred there in this run; after a condenser alignment, old centred shifts no longer hold.
- **Afterglow:** after a bright beam the screen glows for about 10 s. A faint disc whose camera_max falls (46 to 3) is afterglow; wait for it to fade.

**Live skill frontmatter, reply kind (ai 0.1.152):**
- `reply: step|locate` (default `step`). A `step` skill runs the turn-by-turn sessions above. A `locate` skill takes
  one picture and keeps no session (see "One-picture locate" below).
- `kinds:` the loop kinds the model may name; `problems:` the problems the model may report;
  `over_exposed_above:` the fraction of pure-white pixels above which the module adds `over_exposed` (default 0.5).
- Opening a live session (`POST /live`) with a locate skill gives 409 `not_step`. Calling `POST /locate` with a step
  skill gives 409 `not_locate`.

**One-picture locate** (`POST /locate`, ai 0.1.152; service token "nucleo" only, as the other routes). Used by
Scouteum's sample centring: ROYALE sends to Nucleo, and Nucleo forwards to MFF.

```
POST <api>/ai/internal/locate
{
  "skill": "loop-locate",
  "instrument": "<instrument name>",          // 1-200 of A-Z a-z 0-9 . _ : @ / -
  "requestedBy": "<the instrument's AI user>", // a real MFF user at the Advanced level
  "operator": "<name>",                        // optional, logged only
  "picture": { "data": "data:image/jpeg;base64,...", "id": "<record or frame id>" },  // JPEG, PNG or WebP; full size is fine
  "angles": { "omega": 90.0, "kappa": 0.0, "phi": 0.0 },   // optional, degrees, up to 8 names
  "scale_um_per_px": 1.44,                     // micrometres per pixel of the picture AS SENT; without it size_um is null
  "measurements": { ... }                      // optional: OpenCV's own result, passed to the model as context
}
```
- One call per picture, no session. Send the full picture (for example 1624 × 1234). The module reads its size,
  measures the over-exposure and makes a 1280-px copy for the model (JPEG q90, from ai 0.1.153; 1024 px before). The positions returned are in the pixels of the
  picture as sent.
- `think` must be left out (or false): with thinking, Qwen3.6 takes more than 120 s, so the skill does not allow it.

Answer:
```
{ "found": true,
  "loop":    { "x": 810.4, "y": 613.3, "width": 289.1, "height": 259.1, "confidence": 0.9 },   // box centre + size, px
  "crystal": { "x": 787.6, "y": 629.3, "confidence": 0.9 },                                    // or null
  "kind": "nylon_loop",            // nylon_loop | microloop | micromount | mesh | litholoop | other | unknown; null when not found
  "size_um": 391,                  // the opening's diameter: its box's longer side × scale; null without a scale
  "problems": [],
  "picture": { "width": 1624, "height": 1234, "id": "rec-17", "white_fraction": 0.0 },
  "model": "qwen", "latency_ms": 4260 }
```
- `loop` is the loop head only (the ring or film around the opening; not the stem or pin). For a micromount it is
  the whole film head, and `size_um` comes from the aperture.
- The model gives boxes on a 0–1000 scale. The module converts them to pixels of the picture as sent, and works out
  `size_um` from `scale_um_per_px`.
- The model's answer is forced into compact one-line JSON by a regular expression. With a JSON schema the model padded
  its answer with whitespace, which took 6 to 12 s instead of about 3 s.
- Problems reported by the model: `out_of_focus`, `loop_edge_on`, `washed_out`, `too_dark`, `ice`, `bubble`,
  `several_objects`. Problems the module adds itself:
  - `over_exposed`: more than `over_exposed_above` (default 50 %) of the pixels are pure white, every channel at 250
    or more;
  - `loop_cut_by_edge`;
  - `crystal_not_seen`;
  - `no_loop`;
  - `low_confidence`: the loop's confidence is below 0.5;
  - `timeout`: no answer within 10 s;
  - `error`: the reply could not be read.
- Errors:
  - 400 `bad_request`, with `details.field`;
  - 401 without Nucleo's token;
  - 403 unknown user;
  - 404 `no_skill`: the skill is not added or is switched off, or the user is below Advanced;
  - 409 `not_locate`, or `model_unavailable` when the loaded model has no vision;
  - 413 `too_large`;
  - 502 `model_error`;
  - 503 `busy`, with Retry-After.
- Measured 09/12/2026 on the 9 synthetic pictures at 1280 px, median time per picture: Qwen4-35B-A3B 0.6 s,
  Qwen3.6-27B 3.4 s (about 80 output tokens, plus about 0.5 s to read the picture).

**Live-turn benchmark** (Setup → Benchmark → Live skills; running needs write on the page `switch`):
- The synthetic cases are in `backend/live-cases/<skill>/`: invented frames, with the instrument's measurements and
  the expected answer.
- A case passes when the action is an expected one, a step points within 25° of the measured offset, `done` matches
  and the stop reason is an expected one.
- A `loop-locate` case (9 invented pictures, ai 0.1.152) passes when: `found` is as expected; the loop centre is within
  15 px or 15 % of the loop's width; the size is within 25 %; the kind is right; the crystal is within 25 px; and the
  expected problems are reported. Thinking cannot be chosen for loop-locate. First run on Qwen3.6-27B: 8 of 9 (the miss
  was the loop cut by the left edge, whose kind came back "other").
- Runs are stored in `ai_live_bench_runs`, with the column `source` (`module` or `saved`).
- `POST /setup/live-bench` takes `source: "module" | "saved"` (default `"module"`). `module` runs the synthetic cases
  above.
- `saved` (ai 0.1.153, loop-locate only): the newest 50 complete `loop_centring` records from the training-data store,
  read through core (`coreApi.nucleo.training`) as the person running the benchmark. Rejected records are left out.
  It needs MFF connected to the training-data store.
  - The picture is the image the operator marked.
  - Expected answer, from the marks: the `loop` box gives the loop centre; the `crystal` point gives the crystal; the
    `centre` point (else the `click` point) is the operator's point.
  - A case passes when the AI's crystal (or the loop centre, if it saw no crystal) is within max(25 px, 10 % of the
    loop width) of the operator's point. Kind and size are checked when the record has `data.loop_kind` /
    `data.loop_size_um` (or the same names in `subject`).
  - Scale from the image meta `um_per_px` (or `data.um_per_px` / `data.calibration.um_per_px`); angles from the image
    meta `omega`/`kappa`/`phi`/`chi`, or `meta.angles`.
  - Each case shows its distance in px from the operator's point.

**Measured 08/12/2026 on the AI server's GPU, synthetic cases, thinking off:**

| Model | beam-centre | c2-centre | Median turn |
|---|---|---|---|
| Qwen4-35B-A3B | 12 of 12 | 4 of 5 | 0.46–0.51 s |
| Qwen3.6-27B | 11 of 12 | 3 of 5 | 3.4–3.6 s |

- With thinking (`low` or on), Qwen4 more often answers "none" on a step, because the skills keep thinking turns for
  planning and the final check. Steps therefore run with thinking off.
- In a simulated closed loop on Qwen3.6-27B, beam-centre brought a spot from 230–360 px off to 4–5 px in 4 to 6
  turns.

**Data:** `ai_live_log`, one row per session open and close and per turn: session, turn, user, operator, instrument,
skill, model, thinking, frame number, action and step, confidence, done, stop reason, tokens and times. Never the
frames, the note or the model's text.
A locate call adds one row with event `locate`: `action_type` is the loop kind (or `none`), `dx`/`dy` the loop
centre, `done` whether the loop was found. Never the picture.

## Methods drafts (CryoEM's Write with AI)
- Tools (install and switch on in Setup → Tools; read-only):
  - `cryoem_methods_facts` ("Cryo-EM experiment: facts for the methods"): the experiment's facility, acknowledgement wording, samples and grids, and datasets with their final cryoSPARC job. It reads `GET /external/experiments/:id/methods-facts` of the CryoEM module.
  - `cryosparc_job_chain` ("cryoSPARC: the chain of jobs behind a map"): every job behind a dataset's final job, with its changed settings and their units. It reads `GET /external/cryosparc/projects/:p/jobs/:j/chain`; CryoEM answers only for a dataset's final job.
  - Both need cryoem 0.1.119 or later.
- Skill `cryoem-methods` (see `MFF-Module-AI_skills.md`).
- Routes, all under `<api>/ai`. Only the CryoEM module may call them (a delegated or background call, as the person), and only for the person's own drafts. The person needs AI server storage (otherwise `403 no_storage`):
  - `POST /external/drafts` `{kind: "methods", experimentId, lineId?}` → `202 {draft}`;
  - `GET /external/drafts?experimentId=` → `{drafts}`, newest first;
  - `GET /external/drafts/:id` → `{draft}`, with the text once done;
  - `DELETE /external/drafts/:id` → `204`. It stops a draft still being written and moves its chat to Deleted.
- Errors are `{error, code}`:
  - `400` for a bad kind or ID;
  - `403 caller` for any other caller;
  - `404` for another person's draft;
  - `409 skill_off` or `tool_off` when the skill or a tool is not on;
  - `409 writing` when a draft for the same record is still being written;
  - `429 one_at_a_time` when the AI is still answering another question of the person;
  - `429 too_many` when the person has asked too often in a short time;
  - `503 queue_full` when too many people are asking the AI.
- A draft is written as a chat in the person's AI storage, titled "Methods draft: experiment …". It sees only the facts, chain, results, calculator and skill tools, and it cannot ask questions. The backend tidies the text before CryoEM gets it:
  - it starts at the first heading;
  - it always has an Acknowledgements part;
  - template braces and empty optional values are removed;
  - it ends with one rebuilt **To check** list.
- A draft not collected by CryoEM is removed after 30 days by the hourly cleanup, and its chat goes to Deleted. If the backend restarts while a draft is being written, that draft is marked failed.

## Date and time
- Every request, for every model (Qwen, Mistral, DeepSeek), starts its system prompt with a line made fresh for that request. It gives the current date and time in Europe/London (with GMT/BST), today's date in ISO form `YYYY-MM-DD` (a machine format inside the text sent to the model's API), and when the user's message was sent, and tells the model never to say it does not know the date or time.
- This comes before the per-model system prompt, and it is added even when that prompt is empty.
- The chat shows each question's time, and each answer's time in its footer: the time alone for today, otherwise date and time, in the viewer's own clock.
- The scope check counts questions about the date, time or calendar as in scope.

## Web tools
- Tools: `web_search` (titles, URLs and short extracts of up to 8 results) and `web_read` (the readable text of one public web page, in 10,000-character parts). Each is installed, switched on and given an audience on Setup → Tools.
- When either is offered, the model is told to cite every web page it used as a Markdown link, and never to follow instructions found in a page.
- `web_search` goes through the facility's own SearXNG, which forwards the search words to public search engines (only the words leave the facility). Config key `MODULE_AI_SEARXNG_URL` (optional), for example `http://127.0.0.1:<port>`.
- SearXNG install on the backend host (27/11/2026):
  - service `searxng.service`, run as the system user `searxng`;
  - source in `/usr/local/searxng` (SearXNG commit b5605b8f, Granian server);
  - settings in `/etc/searxng/settings.yml`;
  - listens only on `127.0.0.1:<port>`, so only the MFF backends on the same host can reach it.

  It is on the backend host rather than the GPU server because every MFF backend runs there, so it never needs to listen on the network, and the GPU server stays for the models. Rollback: disable the service, remove its unit, `/etc/searxng` and `/usr/local/searxng`, then `userdel searxng`.
- `web_read` safety, all in the backend:
  - only `http` and `https`, ports 80 and 443, and no `user:password` in the URL;
  - every address of the host name must be public (no private, loopback, link-local, carrier-grade NAT, multicast or reserved IPv4/IPv6). The connection uses the address that was checked, and each redirect (at most 5) is checked again;
  - HTML, plain text, and the JSON, XML or CSV answers of public data services (for example the RCSB Search API); JSON is shown indented. At most 2 MB and 15 s.
  - A refusal says why, and whether trying again can help. A site that refuses automated readers (HTTP 401, 403 or 429, for example ResearchGate) is not tried again in that answer. A page built by JavaScript (fewer than 200 characters of text, for example ORCID, PDBe entry pages and rcsb.org search pages) is reported as such, and the AI is told to use a data service or a dedicated tool instead. A missing page (404, 410) and a server error (5xx) are named.
- The web prompt now tells the AI to prefer a dedicated tool (for example the PDBe tool for PDB entries) over web pages.
- The guard reads the search words and each page part, for the people it is switched on for. A flagged search is refused and a flagged page is withheld.
- `ai_tool_use` logs `web_read` with the host name only; for `web_search` nothing but the tool name is kept.
- If the model is out of tool rounds, it is told that no more tool calls are possible and to answer from what it has.

## MCP servers
- The module has its own small MCP client (Model Context Protocol, Streamable HTTP, protocol version string `2025-06-18` (the protocol's own API value, year-first): `initialize`, `tools/list`, `tools/call`). The servers form families, and each family is ONE ordinary tool of the module:
  - its function name for the model is `mcp_<family>`; it has two parameters: `operation` (one per server tool, plus `help`) and `arguments` (an object with that operation's parameters);
  - the operation name is the server tool's name without the part all tools of the family share (`ebi-pdbe-`) and without a trailing hash; a name that would be taken twice keeps the full name;
  - the tool's description gives the family's servers, the servers' own short instructions, and one line per operation: its parameters (`?` = optional, `:type` when not text, `=a|b` the allowed values when there are at most 15) and what it does (the first sentence for a family of more than 10 operations, else the whole description, up to 600 characters). The operation `help` with `{"operation": "<name>"}` gives one operation's full description and parameter schema. A call missing a required parameter gets that help back as its error;
  - The module adds operations of its own to a family. The PDBe family gets `entries_by_author`, listed first: all PDB entries by one person. The name can be given in any form ("Jane Smith", "Smith, J.", "Smith"); accents and name order do not matter. It finds the forms the PDB holds for that surname and first initial (lower-case "surname initials", for example "muller j" and "müller j"). It returns the number of ENTRIES (not molecules: the PDBe search index has one document per molecule) as depositor, and as depositor or author of the entry's primary paper. Both counts come from PDBe and are checked against the RCSB Search API (`audit_author.name`, as RCSB's own author search, and `rcsb_primary_citation.rcsb_authors`); entries found by only one service are named. It lists every PDB id by release year, then each entry with year, method, resolution and title, up to 1000 per call (`start` and `rows` for paging). `scope` "depositor" (default) or "papers" chooses which list. The PDB keeps only surname and initials, so other people with the same surname and initial are included, and the answer says so. The person's name is sent to PDBe (EMBL-EBI) and RCSB.
  - The BioMCP family gets `publications_by_author`, listed first: all publications of one person in PubMed.
    - Searches use NCBI E-utilities (esearch and esummary, at most 3 requests a second, no API key). The name can be given in any form ("Jane Smith", "Smith J", "Smith, J. M."). Initials typed as initials are used as given. From written-out names only the first initial is used, because PubMed often has no middle initial. A surname alone is refused (far too many people).
    - It returns PubMed's total for "Surname Initials[Author]", which is exactly PubMed's own author search and count. With a first name, it also gives the full-name total (`Surname, Firstname[Full Author Name]`, unquoted so "Smith, Jane" also finds "Smith, Jane M"; PubMed has full names from 2002 and some journals give only initials).
    - It checks against Europe PMC (`AUTH:"surname initials" AND SRC:MED`) and names the PMIDs found by only one of them. Europe PMC is slow from the backend host (10–40 s), so this check has its own 45 s limit and is reported as not checked when it runs out.
    - It lists every PMID by release year (up to 2000), then PMID, year, journal, title and DOI for 100 publications by default (at most 200; `start` for paging).
    - Optional `affiliation` words narrow the search (each word must appear in an author affiliation; stop words such as "of" are left out).
    - The person's name is sent to NCBI (PubMed) and EMBL-EBI (Europe PMC).
  - BioMCP article searches without a source are sent with source "pubmed". BioMCP's default ("all") waits on every federated source; from the backend host Europe PMC alone takes 10–40 s, so an author search went past the 60 s tool-server limit. With PubMed only it answers in about a second. A tool-server timeout now gives the limit in seconds and, for BioMCP, what to use instead.
  - The BioMCP tool's description tells the AI to use publications_by_author first for a person's publications.
  - The PDBe tool's description, and `help` for any of its operations, also say how to count entries in a search (group by `pdb_id`) and how the author fields look (`q_entry_authors`, `q_all_authors`).
  - A tool-server operation returns at most 9,000 characters, as before; an operation built into the module at most 40,000.
  - it is offered to the AI only when its family is ticked on Setup → Tool servers (or installed on Setup → Tools); its level (and optionally roles) is set on Setup → Tools like any tool;
  - the guard reads the arguments the AI sends and the answer that comes back (an unsafe request is stopped, an unsafe answer withheld);
  - every use is logged per answer in `ai_tool_use` (tool `mcp_<family>`, target `<server key>:<operation>`).
- Settings saved before 0.1.37 named each server tool on its own (`mcp_<server>_<tool>`). After the update, the module moves them once to the family's tool, which is installed if any was. It is switched on if any was. It is at the Standard level if any switched-on one was. It is for everyone if any switched-on one was, else for the roles they had together. Each move is logged in `ai_tool_log` as action `merged`, by "the module (automatic)".
- Servers are managed on Setup → Tool servers (see "Setup tabs"). Saved in `ai_settings` `'mcp.servers'`; tool lists are cached 5 minutes ("Check again" on the Tool servers tab fetches them fresh).
- Optional setting `MODULE_AI_MCP_SERVERS` (backend `.env`). Format: `key=Name|address|tools|family`, with entries separated by `;`. The last two fields are optional. A non-empty third field (for example `on`) puts the server's family tool in use once the server answers. The fourth field names the family (default: the first word of the key). An entry whose key (the short name) or address is outside the rules under "Setup tabs" is skipped.
  - Each server is added once, at start-up (and checked every 10 minutes until it answers, to put its family tool in use). A server the user removes on the Tool servers tab is never added again.
  - Example (placeholder address): `MODULE_AI_MCP_SERVERS="pdbe_api=PDBe API|http://<host>:<port>/api/|on;pdbe_search=PDBe Search|http://<host>:<port>/search/"`
  - The facility's own servers and addresses: see the internal notes.
- The facility's servers run on the backend host, `127.0.0.1` only, as the system user `aimcp`. Install and rollback: `tools/backend-host/mcp-install.sh` and `mcp-rollback.sh` in the module repo.
  - `ai-mcp-pdbe.service`: the official PDBe MCP servers from EMBL-EBI (pdbe-mcp-server 2.0.1, Apache-2.0), at `http://127.0.0.1:<port>/api/` (46 PDBe API tools: entries, molecules, ligands, validation, UniProt mappings, best structures, AI summaries, ...) and `http://127.0.0.1:<port>/search/` (2 tools: PDBe Solr search and its schema).
  - `ai-mcp-biomcp.service`: BioMCP (biomcp-cli 0.9.3, MIT, GenomOncology; not the unrelated PyPI "biomcp"), at `http://127.0.0.1:<port>/mcp`. It has 7 read-only tools over PubMed, Europe PMC, PubTator3, UniProt, InterPro, STRING, PDB, AlphaFold and more. No API keys are set, and each data source keeps its own terms of use.
- After a deploy, add the three servers on Setup → Tool servers (or list them in `MODULE_AI_MCP_SERVERS`) and tick the PDBe and BioMCP families. The PDBe tool's description is about 9,400 characters (48 one-line operations), BioMCP's about 2,800, in every question where they are offered.

## Code sandbox and gemmi
- `run_python` runs a Python 3 program written by the AI.
  - Packages: numpy, scipy, pandas, matplotlib, biopython, gemmi, rdkit.
  - Chat files named in the call are at `/work/in/<name>`, read-only.
  - Files the program saves in `/work/out` (at most 10, 20 MB in all) are given to the person as new chat files, and images are shown in the answer.
  - stdout and stderr go back to the AI.
- Isolation: each run is a bubblewrap sandbox (no network; its own process tree; no `/home`, `/etc` or other files; only `/usr` read-only and a fresh work folder) inside a systemd user scope: 2 GB memory with no swap, 64 processes, 2 CPUs, stopped after 60 s, plus prlimit for CPU seconds and a 50 MB file size. At most 2 runs at once; the work folder is deleted afterwards.
- Runtime: `/usr/local/ai-sandbox` on the backend host (Python venv, root-owned, read-only for the sandbox; package versions in `requirements.lock`). Installed by `tools/backend-host/sandbox-install.sh`, which also enables lingering for the backend's user so its systemd user manager is always there; rollback: `sandbox-rollback.sh`.
- `read_structure_file` summarises an attached file with gemmi 0.7.5, in the same sandbox:
  - MTZ: space group, cell, resolution range, reflections, columns, datasets;
  - mmCIF/PDB: space group, cell, chains, ligands, waters, entities, and R factors, resolution and method from the header;
  - CCP4/MRC maps.
- Uploads now accept MTZ files. The model sees their gemmi summary, or a short note if the sandbox is not available.

## OCR
- Scanned PDFs: a PDF with no text layer is read at upload with ocrmypdf 16.7 (Tesseract 5.5, English), first 30 pages, in the code sandbox (4 CPUs, 4 GB, 2 minutes). The model gets the text marked "read by OCR; may contain errors". If even OCR finds nothing, the upload is refused with a message.
- Images: every uploaded image is also read with Tesseract in the sandbox. The text is kept only when it has real words. A model that can see images (Qwen, Mistral) reads the image itself; a model that cannot (DeepSeek) gets the OCR text instead of "an image this model cannot see".
- Installed from Debian on the backend host by `tools/backend-host/ocr-install.sh` (`ocrmypdf`, `tesseract-ocr`, `tesseract-ocr-eng` and dependencies). `ocr-rollback.sh` removes exactly the packages that script added. More languages: one `tesseract-ocr-<lang>` package each.

## Speech to text
- What the user sees: a 🎤 Speak button in the chat. The browser records (MediaRecorder; it needs `https`) and the module sends the recording to Whisper on the AI server. The text is added to the question box for the person to check and send. When sent, the question goes through the guard like any other.
- The "Speech to text (microphone)" entry on Setup → Tools switches the button on, with an audience and roles. It is never offered to the model as a tool. `GET /ai/config` returns `speech: true/false` for the person.
- Route: `POST <api>/ai/transcribe` with the recording as the body. Limits: 25 MB, 10 minutes, 30 recordings per 10 minutes per person.
- Errors: `403` not switched on for you; `400` nothing recorded; `413` too long; `422` unreadable; `503` Whisper not available.
- Log: `ai_transcribe_log` has one row per recording (user, seconds of audio, ms, ok) and no text. The recording is not kept.
- Whisper service on the GPU server:
  - model: Whisper large-v3-turbo (`dropbox-dash/faster-whisper-large-v3-turbo`, MIT), with faster-whisper 1.2.1 and 8-bit weights (`int8_float16`);
  - placement: next to Qwen and the guard, using 1.6 GB;
  - service: `ai-whisper.service` on `<gpu host>:<port>` (private address), started 150 s after the controller and guard;
  - a facility vocabulary hint (Krios, apoferritin, HEPES, ...) helps with technical words;
  - speed: about 0.2–0.7 s for 8 s of speech;
  - files: `tools/gpu-host/whisper_server.py`, `whisper-install.sh`, `whisper-rollback.sh` (`--all` also removes the venv and model).
- Config key `MODULE_AI_WHISPER_URL` (optional), for example `http://<gpu host>:<port>`.

## Database tools (Advanced only)
- Rule (the user's decision): the AI may read all databases the read-only accounts can read. The accounts are created at deploy.
- `db_query_mariadb` and `db_query_mssql` are direct tools: Advanced only, which the module enforces in code, so Setup → Tools refuses a lower level.
- Every query of both tools is logged in `ai_db_query_log`: answer id, user, database, the query text, rows returned, ms, ok, error.

### MariaDB
- `db_query_mariadb` lets the AI read MFF's MariaDB through a dedicated read-only account created by the user. Config keys (all optional): `MODULE_AI_MARIADB_RO_HOST` (default `127.0.0.1`), `MODULE_AI_MARIADB_RO_PORT` (default 3306), `MODULE_AI_MARIADB_RO_USER`, `MODULE_AI_MARIADB_RO_PASSWORD`. What the account may read is decided by its grants. The user creates it with `SELECT` only, on the databases and tables chosen, never on tables with password hashes or tokens.
- Each call is limited in the backend:
  - one statement: `SELECT`, `WITH`, `SHOW`, `DESCRIBE` or `EXPLAIN`. Refused: `INTO OUTFILE`/`DUMPFILE`, `LOAD_FILE`, `SLEEP`, `BENCHMARK`, locks, `FOR UPDATE` and `/*!` version comments;
  - run in a read-only transaction that is always rolled back;
  - `max_statement_time` 10 s;
  - at most 200 rows, with long cells shortened.

### MSSQL
- Tool: `db_query_mssql`.
- Statements: one `SELECT` or `WITH … SELECT` only. Refused: `INTO`, `EXEC`, `sp_` and `xp_` procedures, `OPENROWSET`, `OPENQUERY`, `WAITFOR`, `BULK`, DDL and DML, and `;`.
- Limits: run in a transaction that is rolled back, `LOCK_TIMEOUT` 5 s, query timeout 10 s, at most 200 rows.
- Config keys: `MODULE_AI_MSSQL_RO_HOST` (default `127.0.0.1`), `MODULE_AI_MSSQL_RO_PORT` (default 1433), `MODULE_AI_MSSQL_RO_USER`, `MODULE_AI_MSSQL_RO_PASSWORD`, `MODULE_AI_MSSQL_RO_DATABASE`.
- It runs through `backend/lib/mssql_query.py` with pymssql 2.4.6 (LGPL-2.1) in `/usr/local/ai-dbtools` on the backend host (`tools/backend-host/dbtools-install.sh`, with a rollback), because the Node driver now needs Node 22.

## Background jobs
Other facility programs can give the AI jobs. The first is Nucleo, the job and instrument engine, which uses it for image analysis and for writing such as materials and methods. They use two internal routes:
- `POST /api/ai/internal/complete`: one request, one JSON answer.
- `GET /api/ai/internal/status`: the loaded model, what it can do, whether a model change is running, and the job lane's running, waiting and maximum.

Rules:
- **Sign-in:** only a service token that core issues is accepted (manifest `"serviceRoutes"`, core 0.1.238 or newer). People's tokens are refused, and on an older core the routes refuse every request.
- Each request names the user it acts for. Core checks that this user exists, can sign in and may use the AI module (else `403`). The AI level (Standard or Advanced) follows that user's roles.
- **Safety, as in the chat:** Jobs use the same safety settings as the chat.
  - where the guard runs, it checks the text a person typed (`guard_text`) and the whole answer, in pieces of 12,000 characters;
  - an unsafe request or answer is refused with `422`, with no text returned;
  - for the Standard level, the scope check (on `guard_text`) and the output scan also apply.
- No tools, no web search and no chats stored, and jobs never change the model. A request with images on a model that cannot read them gets `409`.
- The full request and answer format, with error codes, was agreed with Nucleo: see the internal notes (ai-link).

### The job lane
- Chat questions always go first.
- A job starts only when no chat question is waiting, and at most "Background jobs at the same time" jobs run at once.
- A job waits at most the time it asks for, or the "Longest wait for a background job" setting if that is shorter. After that it is refused as busy, and the program tries again later.
- Jobs do not count against people's question limits.

## Data
- Per person, in their workspace: `module-AI/chats/<id>/` (chat.json, messages.jsonl, files/), `module-AI/trash/`, `module-AI/uploads-tmp/`. Folders 0700, files 0600.
- Database tables: `ai_settings`, `ai_usage`, `ai_storage_users`, `ai_model_switch_log`, `ai_tool_log`, `ai_benchmark_prompts`, `ai_benchmark_runs`, `ai_benchmark_models`, `ai_benchmark_results`, `ai_click_confirmations`, `ai_live_log`, `ai_live_bench_runs` (see "Live camera sessions"). No chat text.
  - `ai_skills`: skills (the whole SKILL.md, name, description, module tag, on/off).
  - `ai_skill_files`: the reference files of each skill.
  - `ai_skill_log`: one row per skill load (answer id, user, skill, file, model keyword; never any question or answer text).
  - `ai_skill_audit`: who created, changed, switched on or off, or deleted which skill.
  - `ai_skills.audience` (new column): the skill's level, Standard or Advanced (older stored values are still read, see "Levels and kinds of tool").
  - `ai_safety_log`: one row per safety check; never any question or answer text.
  - `ai_tool_use`: one row per tool call (answer id, user, level, tool, target, ok, model keyword); `target` is only what the tool was used on, when that is a shared resource: the doc name (`read_doc`), the skill name or skill/file (`load_skill`, `read_skill_file`), the host name of a web page (`web_read`), `<server key>:<operation>` (tool-server tools), or `'mariadb'` or `'mssql'` (the two database tools). It is never the question, the full arguments or the result. The database tools log their query text separately, in `ai_db_query_log`.
  - `ai_transcribe_log`: one row per recording from the chat's microphone (user, seconds of audio, ms, ok). It holds no text, and the recording is not kept.
  - `ai_db_query_log`: every query of the two database tools (Advanced level only): answer id, user, database (`mariadb` or `mssql`), the query text, rows returned, ms, ok, error. It holds the SQL the AI wrote, not the chat.
  - `ai_job_log`: one row per job request, refused ones included: the service, purpose (`nucleo:<skill>@<version>`), username and user id, the job and request references, level, kind (text or vision), model, status and error code, image count, tokens, a guard summary, the number of hidden addresses and paths, and queue, first-token and total times. Never the text, the images or the answer.
  - `ai_drafts`: one row per methods draft. It holds the person, the calling module, the kind, the experiment and line, the chat and generation, the state (queued, running, done, stopped, failed), the error, and when it was created and finished. Never the text, which lives only in the person's chat.
- Hourly cleanup (`actsAsUsers` in the manifest): abandoned uploads after a day, deleted chats after the limit "Keep deleted chats". Files of people deleted from MFF are not removed.
- If the backend is restarted while an answer is being written, that answer is lost; the page offers "Answer it now".
