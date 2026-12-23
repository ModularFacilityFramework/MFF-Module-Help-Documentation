---
title: Setup
audience: all
updated: 23/12/2026
---

The Setup sub-tab of the AI tab is for the people who run the AI. Only people the facility has given the page "Setup" see it. Changes apply to everyone at once. The sub-tab you were on is kept if you leave the page or reload it.

**Search and windows.** Every table longer than 8 rows (Training records, examples and dataset versions, Usage, Model catalogue, Safety events, Switch log, and the history tables of Tools and Skills) has a **Search this table** box above it. It filters as you type, over every column, and shows "n of m". What you typed is kept when you leave the page and when you reload. The Benchmark question list has **Search the questions** the same way, from 9 questions. Adding and editing open in a window over the page. **Save** closes it. **Cancel**, the × and Escape close it without saving. Text you have half typed is kept if you leave the page or reload.

## Model {#model}
Which AI model is loaded and how it is doing. The page has four parts that open and close; which are open is kept for you.
- **Loaded model**: what it can do, how long a conversation it accepts, memory and load. **Refresh** checks the model again.
- **Models available on the server**: the catalogue, with search over its columns.
- **How each model answers**: choose a model, then change the instruction given to it before every conversation, **Creativity (temperature)**, **Word choice (top_p)** and **Word choice (top_k)**. An empty number means the model's own default. **Save** applies it from the next question; **Discard changes** drops what you typed; **Reset to default** goes back to the module's values.
- **Technical: how the model was started**: the start command of the model server, for the people who run it.

**Switch the model** loads another one. The AI is unavailable for everyone for about 2 to 3 minutes (about 10 the first time a model starts at a new length); a banner tells people. Choose the model, then **Switch**. While answers are running the button reads **Switch when running answers finish**; **Stop them and switch now** ends those answers first. **Cancel the switch** stops a switch that is under way. The live log of the switch is shown while it runs.

- The models you can switch to:
  - **Qwen3.6 27B**: the default. It sees images, uses tools and can think before answering.
  - **Qwen4 35B-A3B**: newer and much faster, above all when it thinks. It also sees images, uses tools and thinks.
  - **Mistral Small 3.2 24B**: sees images.
  - **DeepSeek R1 Distill Qwen 32B**: always thinks; text only.
  The model in use is shown beside the chat.
- **Switch** and the benchmark's **Run** are only for people the facility has given the page "Switch the AI model and run benchmarks (on Setup)" on MFF's Access page. Administrators and developers always have it. Everyone else on Setup sees the model, but cannot switch it.
- **History of switches** is below the switch.

## Benchmark {#benchmark}
A set of test questions to compare models. **Add a question** (above the list) and **Edit** on each row open a window. Run it on the loaded model, score each answer from 1 to 5, and download the results as CSV. Choose the models and **Think first**, then **Run** (it reads **Run when running answers finish** while people are being answered); **Cancel** stops a run. The results table shows each model's answers, checks passed, score, speed and first-word time, with a **Speed** bar graph. **Show the answers** lists every answer under its question. **Hide model names until all answers are scored** (people who may run benchmarks) shows 'Answer A, B, ...' so that your score is not swayed by the name. The question list has **Search the questions** from 9 questions, and a tick box on each question to use it or not. While a benchmark runs, questions from people wait.

**Live skills (camera).** Tests the skills the AI uses with an instrument's live camera, for example centring the
beam spot on the microscope screen.
- Each case is one camera picture with the instrument's own measurements and the answer the skill should give.
- Choose the skill and the thinking mode, then **Run on the loaded model**. Each case is asked once.
- The table shows each run: how many cases passed, and how long an answer took (the median, and the time 95 % of
  answers stayed within). Click a run to see each case, the AI's answer and why a case failed.
- Running needs the same right as switching the model.
- The skill, thinking mode and open run are remembered.

**loop-locate** finds the mounting loop and the crystal in one picture from the sample camera (Scouteum). It has 9
test pictures. They are invented, not taken on a real instrument.
- A case passes when:
  - the loop is found (or not found) as expected;
  - its centre is within 15 pixels, or 15 % of the loop's width;
  - its size is within 25 %;
  - the kind of loop is right;
  - the crystal is within 25 pixels;
  - the expected problems are reported.
- For these cases the Answer column shows the kind of loop, its position and size, the crystal, and the problems.
- Thinking cannot be used with loop-locate: it takes too long.

**loop-locate on saved pictures.** The skill list also offers "loop-locate (saved loop_centring records from the
training-data store)". It runs the AI on the newest 50 sample-centring pictures that the instrument saved, with the
operator's clicks as the right answer. Rejected records are left out.
- A picture passes when the AI's crystal (or the loop's centre, if it saw no crystal) is within 25 pixels, or a tenth
  of the loop's width, of the operator's point.
- Each case shows how far it was from the operator's point.
- The runs table marks runs on saved records.
- This needs MFF to be connected to the training-data store.

## Tools {#tools}
The tools the AI may use: web search, files, structures, cryoSPARC, publications and others.

Setup → Tools lists one row per tool:
- its name;
- its status: on, installed but off, not installed, or planned;
- what it does: reads only, makes new files, reads your MFF data, or reaches the internet;
- its level: Standard for everyone, or Advanced for developers and administrators. You can change it in the row once the tool is installed.

Each row shows only the buttons that fit:
- **Install**, for a tool that is not installed;
- **Switch off** and **Remove**, for one that is on;
- **Switch on** and **Remove**, for one that is installed but off.

Nothing asks "are you sure". Install downloads nothing.

Click a tool's name to open its details under the row: what it does, an example question, what it can see, what it needs, whether it is a service or direct access, and which roles may use it (tick roles to restrict it).

Every column sorts up or down with its two buttons. **Search tools** finds a tool as you type, over its name, what it does and its example. **Show** (All / Installed / Not installed) and **Source** (all, built into the module, or one tool server) narrow the list. The search, the filters, the sort and the rows you opened are kept for you.

"What the AI can do" at the top starts closed: click it to see what is tested, done or planned.

- A tool that works with MFF data always works with the asking person's own rights.
- Below: the MFF documents the AI can read, and who may read each.
- The cryoSPARC job tools (job types, plan, start, results) need the CryoEM module 0.1.171 or later. A job or export is queued only when the person's own message in the chat asks for it.
- **Cryo-EM: which microscope** and **Cryo-EM: which camera** read the data's own records through the CryoEM module (0.1.103 or later). They match them against the facility's microscopes, set in the CryoEM module's MICROSCOPES setting.
- **Cryo-EM search** searches and reads the cryoSPARC forum, the cryoSPARC guide, cryoEM 101 and the RELION docs. The search words leave the facility, as for web search.
- **cryoSPARC: job details and event log** needs the CryoEM module 0.1.104 or later.
- **Cryo-EM: box and Fourier crop table** computes extraction box, Fourier crop, pixel size, field of view and Nyquist from the job's real pixel size. It needs the CryoEM module 0.1.105 or later; the job details need 0.1.106.
- **cryoSPARC: my failed, queued and running jobs** finds your own recent cryoSPARC jobs that failed, were stopped, are queued or are running, in one step. The AI uses it when you describe a problem ("my job has been queued for hours", "my extraction fails with cufftAllocFailed") without giving a project or job number. Your own jobs are those the AI chat made for you, or those cryoSPARC records you as making. It sees only projects MFF shows you. Needs the CryoEM module 0.1.107 or later; with an older one, the AI looks through your newest workspaces instead and says the list may include other people's jobs.
- **cryoSPARC: project and workspace summary** (reads only) gives the whole of one workspace in one step, for `/workspace`. It sees only the projects cryoSPARC shares with the person; administrators and developers see all. It needs the CryoEM module 0.1.136 or later. When it is switched on, the AI uses it for every question about one project or workspace. Add the skill cryosparc-read-workspace too. If Setup → Skills shows that cryosparc-standard-pipeline's text differs from the module's version, update it: it no longer answers these questions. From 0.1.165 every cryoSPARC tool needs CryoEM module 0.1.135 or later, because the list of projects shared with each person comes from it.
- **cryoSPARC: why micrographs fail CTF** (reads only): Ask why some micrographs fail CTF estimation, for example when Patch CTF says 'Invalid scale value (0.0) for PSA_trim normalization'. The AI reads the CTF job, the motion correction before it and, if you ask, the raw movies. It tells you the cause, the evidence and what to do. It only reads; it starts nothing in cryoSPARC. You can also ask it before CTF, on the motion correction job, which micrographs will fail. It needs the CryoEM module 0.1.169 or later.
- **ABCFold: my jobs** (reads your MFF data, for everyone) lists your own ABCFold jobs (number, name, status, failure reason, exit code, dates), newest first, so the AI can tell which one you mean. It sees your own ABCFold jobs only.
- **ABCFold: why a job failed** (reads your MFF data, for everyone) reads what happened to one of your own ABCFold jobs: settings, state in ABCFold and in Slurm, exit code and the last 40 lines of its logs, with no server paths. It sees only your own jobs, also for administrators.

<!-- staff -->
For CryoEM's **Write with AI**: install and switch on the tools "Cryo-EM experiment: facts for the methods" and "cryoSPARC: the chain of jobs behind a map", and add the skill cryoem-methods (/methods). Without them CryoEM shows that the AI part is not switched on.
<!-- /staff -->

## Tool servers {#toolservers}
Outside tool servers and the tools each one offers. **Add a server** opens a window with the name, the address and the tool family. Switch a server on or off, choose which of its tools are used, or remove it.

## Identity {#identity}
The text that tells the AI who it is, what its field is, what to decline and the order of work. It goes into every chat, for every model.
- Edit the text and press **Save**. Every save is a new version. Your unsaved text is kept if you leave the page.
- **History** lists the saved versions: **Show** opens one read-only, **Restore** makes it the text in use again (as a new version).
- **Back to the default** returns to the text that comes with the module. The current text stays in the History.

## Skills {#skills}
Skills are short written instructions the AI follows for one kind of task.
- **Search skills** (above the list) finds a skill as you type, over its name and when the AI uses it. Beside it, a tag filter and **Show** (all, on, off) narrow the list. What you typed is kept for you. **New skill** (above the list) and **Edit** on each row open the skill editor in a wide window: tag, level, command, when to use, example requests, SKILL.md and reference files, and the history of versions. **+ Reference file** adds a file; each file has its own tab. **Save** closes the window; **Cancel**, the × and Escape close it without saving, and half-typed text is kept. A skill can have a shortcut command and say when to use it, with example requests; the AI reads these to choose skills. You can also switch a skill on or off, or delete it (a permanent delete asks first).
- **Add** brings in a ready-made skill that comes with the module. **Update** appears when the module has a newer text of a skill you already have.
- A yellow note above the list, and "n tools missing" under a skill's state, show when a skill that is on needs tools that are not installed or are switched off. Install and switch them on in **Setup → Tools**: a skill never switches tools on by itself.
- **History** keeps every saved version of a skill, and can restore one.
- Only a model that can use tools uses skills.
- Ready-made cryoSPARC skills: cryosparc-picking-2d (/pick), cryosparc-ab-initio-refine (/refine) and cryosparc-validation (/validate), which compare your run with what is usual for the sample and microscope voltage; structure-literature-check (/literature); and cryoem-methods (/methods), which writes the Materials and methods text for CryoEM's **Write with AI**. Add them with **Add**; update cryosparc-standard-pipeline with **Update**.
- cryosparc-read-workspace (/workspace): where a cryoSPARC project is and what was done in a workspace. It needs the tool "cryoSPARC: project and workspace summary".
- cryosparc-error-psa-trim: How the AI finds out why micrographs fail CTF with 'Invalid scale value (0.0) for PSA_trim normalization'. Most often it is not a CTF problem: the motion correction before it failed on a few movies and left blank micrographs, which CTF rightly drops. Added automatically.
- abcfold-debug (for everyone): explains a failed, stuck or refused ABCFold job from the job's own record and logs, and gives the fix or says when staff must act. Start it with a question about an ABCFold job, or /abcfold. It needs the two ABCFold tools to be installed and switched on, and ABCFold to be installed.
- Ready-made instrument skills (trackball-calibration, tem-control-reference, beam-centre, c2-centring, condenser-stigmation, parallel-illumination, gun-tilt, gun-shift, objective-aperture, vacuum-alignments, fine-alignment-carbon) are added for you. You can switch one off; it stays off. If you delete one, it is not added again.
- beam-centre: brings the beam into view, focuses it to a third of the picture and centres it, as MiCo does (TemControl, live).
- gun-tilt: finds the middle of the gun's aperture from the screen current, in x and y, to within 20 µm, as MiCo does (live, TemControl, Advanced).
- gun-shift and objective-aperture: align the gun shift and the objective aperture (live, TemControl, Advanced).
- vacuum-alignments (Advanced): the order of the AI vacuum alignments.
- fine-alignment-carbon: TemControl's AI fine alignment over carbon (objective astigmatism and coma-free from Thon rings; live, Advanced).
- tem-control-reference: What each microscope control does and what can go wrong. The AI reads it in every TemControl session; you only need to add it here if you want to change its text, or to ask the AI about the controls in the chat.

<!-- staff -->
CryoEM's **Write with AI** needs the skill cryoem-methods (/methods) and two tools; see [Tools](ai/setup#tools).
<!-- /staff -->

## Safety {#safety}
The safety check on questions and answers, and what it has stopped. People who may change it are administrators and developers.
- **Settings**: the guard for the Standard level, the guard for the Advanced level, what to do when the guard does not answer (refuse, or answer without it), the scope check, the output scan, and **Server names to hide** (extra names replaced by '[hidden]' in answers to Standard users). **Save** applies them; unsaved text is kept.
- The guard's state: its model, and whether it is answering.
- **Period** (1, 7 or 30 days): the average and longest delay the checks add to an answer, by level.
- **Checks by kind** (open or closed): how many checks of each kind were made and their results.
- **Questions and answers stopped** (open or closed): the last 50, with when, who, which check and the category. It never holds the text of a question or an answer.

## Limits {#limits}
How much the AI may do. Every row shows the allowed range and the default, a note on what it does, and **Reset to default**. Changed values are highlighted until you press **Save**; **Discard changes** drops them. They apply within a few seconds, with no restart; answers already running keep the limits they started with.
- Answers at the same time (everyone, and one person), queue length, questions per person and the time window they are counted over.
- Background jobs from other programs (Nucleo): how many at the same time, the queue length and the longest wait. They start only when no chat question is waiting.
- Answer length (also when thinking), tool rounds and tool uses per answer.
- Waiting times: for the first word, the longest pause inside an answer, and the longest answer.
- Question length, file size, image size and files per question.
- Storage per person (chats and uploads together) and how long deleted chats are kept.
Only administrators and developers can change them.

## Usage {#usage}
How much the AI is used. Choose the **Period**. The page says how many answers, for how many people and how many tokens were written, how many answers are running or waiting now, how much storage chats and uploads use, and how many tokens the model server has written since the model started (the difference from MFF's own count is benchmarks, other programs and people who use the server directly). The table shows, for each day and model: answers, people, tokens read and written, the time to the first word, the average answer time, the longest wait, and how many answers were stopped or ended with an error.

## Training bank {#trainingbank}
This is the folder where the training-data bank keeps its examples and dataset versions. The default is a folder on the facility's large data storage. The AI backend must be able to write there: the status shows "ready", or why it is not.
- When you change the folder, examples already written stay in the old folder.
- **Use the default** fills in the default folder.

## Configuration {#config}
Whether the module's settings are complete, and the models it knows. **Check again** reads them again. The settings themselves are changed by the people who install MFF.
