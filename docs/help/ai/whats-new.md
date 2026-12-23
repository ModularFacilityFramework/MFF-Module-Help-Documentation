---
title: What's new
audience: all
updated: 23/12/2026
---

## 23/12/2026 (version 0.1.226)
- Search boxes and tab bars now look and work the same as in the other modules (they are the facility-wide ones). **Search tools**, **Search skills** and **Search chats** are the same kind of box, filter as you type and are kept for you. In tables, a search matches every word you type, in any order, ignoring capitals and accents.
- The score strip of a rotation record is now the facility-wide bar graph: same bars, flags and click-to-go-to-the-view.
- Needs MFF-core 0.1.414.

## 18/12/2026 (version 0.1.222)
- Every table longer than 8 rows has a **Search this table** box above it, which filters as you type over every column and is kept for you. The Benchmark question list has **Search the questions** from 9 questions.
- Adding and editing now open in a window over the page: Benchmark questions, Tool servers, the skill editor, **Make a new version** of a dataset, renaming a chat and editing your last question. **Save** closes it; **Cancel**, the × and Escape close it without saving, and half-typed text is kept.

## 17/12/2026 (version 0.1.215)
- Tables inside the AI's answers have two sort buttons on each column, and the choice is remembered for that table.
- The training record's events table also sorts by its **Data** column.
- More is remembered when you leave the page or reload: the skill you opened from the chat, the saved version you are reading (Setup, Identity and Skills), an earlier revision of a training record and "show all marks", a question you are editing, an unsaved review note on a training example, and how many pages **Show more** opened in Nucleo records.
- Stored dates inside tool results, training settings, subjects and record data are shown as dd/MM/yyyy.

## 17/12/2026 (version 0.1.213)
- The daily report now has a part for the AI (under Computing).

## 14/12/2026 (version 0.1.212)
- **Safer beam alignments at high magnification.** In TemControl's alignments the AI now changes the beam intensity in small steps and keeps the beam on the picture between them. At high magnification one large change could lose the beam. It also says when the beam slides sideways, a sign that the condenser needs aligning.

## 13/12/2026 (version 0.1.211)
- **2D class choice, fine-tuned on a second job.** Good classes are no longer dropped for a resolution that only looks poor next to classes at the limit of the pixel size, and ice, carbon and clumps are recognised more surely.

## 13/12/2026 (version 0.1.210)
- **Clearer cryoEM training pictures.** The 2D-class and CTF pictures that cryoEM sent before its version 0.1.174 were drawn too bright in the middle. The AI's training bank now draws them again from the original images, with the same green or red frame. Nothing else in the examples changes.

## 13/12/2026 (version 0.1.209)
- **Better 2D class selection.** The AI now drops blurred, off-centre, oversized and two-particle classes, as an experienced person would. It no longer selects from a 2D that is not good enough: it runs the 2D again with changed settings, and it stops, with a report in the chat, when nothing improves.

## 13/12/2026 (version 0.1.208)
- **2D classes follow the number of particles.** The AI no longer runs a large particle set with cryoSPARC's default 50 classes: it chooses about 20 to 400 classes from the particle count, with a larger batch and more iterations for big sets. When it carries on by itself on a big set, it tunes on a random subset first.

## 13/12/2026 (version 0.1.206)
- **The AI does what you tell it.** Ask it to run a cryoSPARC job, an export or a chain and it queues it straight away, with no "Yes, queue it" click, then tells you what it queued. It no longer ends an answer by asking you something it can look up, or by offering to do more. Ask why movies failed in a job that is not a CTF job, and it finds the CTF job that lost them and explains that one.

## 13/12/2026 (version 0.1.197)
- The AI can find out why micrographs fail CTF estimation in cryoSPARC (the 'PSA_trim normalization' error): ask it about the CTF job. It says the cause, the evidence and what to do, and can check a motion correction job before CTF for micrographs that will fail. It only reads.

## 12/12/2026 (version 0.1.195)
- For 2D classification and ab initio, the AI's box and crop table and its cryoSPARC export now crop the particles to about 2.4 Å per pixel, the same as the CryoEM module's own export.

## 12/12/2026 (version 0.1.194)
- When the AI prepares a cryoSPARC export with particle picking, it now also sets the extraction box and the Fourier crop, using the same numbers as its box and crop table for 2D. They are shown in the plan before you click.
- If you want another box or crop, tell the AI the numbers.

## 12/12/2026 (version 0.1.193)
- When you ask the AI to carry on by itself with 2D, it now tunes the 2D itself.
  - It runs a 2D Classification, looks at the classes, then changes the settings and runs the same job again, as long as that clearly improves the result. Then it keeps the good classes.
  - It does this twice: first to remove junk, then, on the particles it kept, to improve the good particles (tighter mask, recentring).
  - Then it makes the final selection.
- It writes every run, with the settings, the numbers and the reason for each change, into your chat.
- The AI also knows each cryoSPARC job better: what it is for, what a good result looks like and what to change when it is not good.

## 12/12/2026 (version 0.1.192)
- The AI can choose 2D classes itself, and carry on in cryoSPARC by itself after one click: Select 2D, a second 2D on the kept particles, and the final selection, with the reason for every class.

## 12/12/2026 (version 0.1.191)
- Beam shifts in TemControl's alignments stay within TemControl's 2 µm a move; a beam that lies off the picture is found.

## 12/12/2026 (version 0.1.190)
- TemControl's beam alignments use the beam map TemControl measures, so each move lands where it should, in one or two steps.

## 12/12/2026 (version 0.1.189)
- TemControl's parallel illumination skill may take up to 60 steps.

## 12/12/2026 (version 0.1.188)
- TemControl's gun tilt alignment finds the aperture's edges precisely and stops within 20 µm, as MiCo does; the AI also sees what its last actions did and TemControl's lessons.

## 12/12/2026 (version 0.1.187)
- TemControl's alignment skills work as MiCo does: the AI no longer changes the exposure; the beam is found, focused and centred in a few worked-out moves, and the gun tilt is set from the screen current.

## 12/12/2026 (version 0.1.186)
- TemControl's AI fine alignment over carbon finishes only after the whole alignment sequence (coma-free, aperture in, astigmatism).

## 12/12/2026 (version 0.1.185)
- TemControl's AI fine alignment over carbon: objective astigmatism and coma-free alignment from Thon rings.

## 12/12/2026 (version 0.1.184)
- TemControl can run the AI vacuum alignments: beam centre, C2 aperture, gun tilt, gun shift, parallel illumination, condenser stigmation and objective aperture.

## 12/12/2026 (version 0.1.183)
- TemControl: the AI centres the C2 aperture the way the microscope's help describes, corrects the condenser astigmatism and finds the parallel-beam setting (new skills condenser-stigmation and parallel-illumination), all switched on by themselves.

## 12/12/2026 (version 0.1.182)
- TemControl: the AI can centre the C2 aperture (new skill c2-centring), switched on by itself.

## 12/12/2026 (version 0.1.181)
- The training-data bank takes large PNG images about five times faster.

## 12/12/2026 (version 0.1.179)
- The training-data bank takes examples faster: four at a time instead of one, still at low priority so nobody else notices.

## 12/12/2026 (version 0.1.178)
- The microscope skills (trackball calibration, beam centring and the TemControl reference) are now switched on by themselves, so TemControl can use them without anyone adding them in Setup. A skill an administrator has switched off stays off.

## 12/12/2026 (version 0.1.177)
- The AI can drive the whole microscope through TemControl, and knows what each control does: a new ready-made skill, tem-control-reference, explains every TemControl action (column valves, screen, beam stopper, blanker, exposure, intensity, spot size, magnification, focus, stigmators, stage, normalise): what it does, when to use it, what to check first, the risks and how to undo it. It is given to the AI automatically in every TemControl session.
- Before each action the AI gives a one-line reason and what it expects to see, with the risk for risky actions (valves, stage moves, screen, normalise); TemControl logs it.
- Safety: the AI never opens the column valves while the vacuum is not ready, keeps every action within fixed safety limits, and stops and tells the operator when going on would be unsafe.

## 12/12/2026 (version 0.1.176)
- New ready-made live skill "trackball-calibration": for TemControl, the AI finds the beam on the Flucam picture by itself (opening the column valves, unblanking, exposure, intensity, spot size, magnification) and calibrates the trackball. Every limit is checked by the AI module, and an action outside them is refused with the reason.

## 12/12/2026 (version 0.1.175)
- A training example sent with the wrong 'labelled by' can be corrected by sending it again.

## 12/12/2026 (version 0.1.173)
- Developers can ask the AI a test question from the server itself (developer doc: the test route).

## 12/12/2026 (version 0.1.170)
- Dataset versions can include the automatic labels nobody has reviewed yet (a tick box, off by default).
- The training-data bank's folder is now on the facility's large data storage by default.

## 12/12/2026 (version 0.1.168)
- The training-data bank also takes MRC images, and larger images from instruments through Nucleo.

## 12/12/2026 (version 0.1.167)
- Training data now has a training-data bank. CrystalEye, Scouteum, TemControl and the CryoEM module send it examples with their answers, without project, sample or person names. You can review them and make frozen dataset versions for training.
- Setup has a new Training bank sub-tab for its folder on disc.

## 12/12/2026 (version 0.1.166)
- The cryoSPARC project summary and the dataset search now give each dataset's number of movies and grid squares. A dataset not scanned yet is shown as such. It needs CryoEM module 0.1.149 or later; with an older one, the file count is shown as before.

## 12/12/2026 (version 0.1.165)
- The AI's cryoSPARC answers now show only projects shared with you.
- Questions such as "Where is P12 and what was done in W3?" now use the project summary on their own.

## 12/12/2026 (version 0.1.164)
- The cryoSPARC summary (`/workspace`) now gives the linked MFF project, the MFF owner and whether the facility has checked it. It needs CryoEM module 0.1.146 or later; with an older CryoEM those lines are left out.

## 11/12/2026 (version 0.1.160)
- Ask "Where is P12 and what was done in W3?" (or `/workspace P12 W3`): the AI reads the whole cryoSPARC workspace in one go: owner, folder, datasets, what was done with the numbers, the best map, orientation problems, and which jobs' files are still on disk. An administrator switches on the tool "cryoSPARC: project and workspace summary" on Setup → Tools and adds the ready-made skill cryosparc-read-workspace on Setup → Skills. It needs CryoEM module 0.1.136 or later.

## 09/12/2026 (version 0.1.158)
- c2-centre no longer moves the beam when the picture does not match the microscope's reported state, for example a large spread disc while the state says "focused". The AI module compares the size of the bright area in the picture with the measured radius itself. When they disagree, the step moves nothing and says why. If the skill is already added, press **Update** on Setup → Skills.

## 09/12/2026 (version 0.1.157)
- The live camera skills beam-centre and c2-centre answer each frame about a third faster: about 2.2–2.5 s instead of 3.3–3.6 s on the facility's usual model, with the same accuracy in the live benchmark. If they are already added, press **Update** on Setup → Skills to get the new version.

## 09/12/2026 (version 0.1.156)
- The AI can now explain why one of your ABCFold jobs failed, is stuck or was refused. Ask, for example, "Why did my last ABCFold job fail?" or "Why is my ABCFold job J12 still queued?". It reads only your own jobs: their state, settings and the last lines of their logs. It tells you what happened, why, and what to do, or that facility staff must fix it. An administrator switches it on: Setup → Skills (abcfold-debug) and Setup → Tools ("ABCFold: my jobs" and "ABCFold: why a job failed").

## 09/12/2026 (version 0.1.155)
- Setup → Tools is now one short row per tool, with only the buttons that apply; details open under the row.

## 09/12/2026 (version 0.1.153)
- The camera-skill benchmark can run loop-locate on saved sample-centring pictures, comparing with the operator's clicks.

## 09/12/2026 (version 0.1.152)
- New ready-made camera skill **loop-locate**, for Scouteum's sample centring. It finds the loop and the crystal in one picture in about 3 seconds.

## 08/12/2026 (version 0.1.151)
- The "Use … skills" buttons and the "General ✓" chip are gone from the chat. The AI now chooses a skill by itself when your question asks for one of the facility's tasks, and answers other questions directly. A shortcut such as `/cryosparc` still starts a skill for sure.

## 08/12/2026 (version 0.1.149)
- With "Use cryoEM skills" (or another skills button) on, the AI uses a skill only when your question clearly asks for that task, or when you start one with its shortcut (for example `/cryosparc`). Other questions get a direct answer, without a skill. If the AI does not know something, it says so instead of guessing.

## 08/12/2026 (version 0.1.147)
- Links in the AI's answers open in the same tab, not a new one. Use your browser's Back button to return to the chat; it is kept as you left it.

## 08/12/2026 (version 0.1.144)
- No more "are you sure" steps: switching the model, running a benchmark, restoring an earlier version, going back to the default identity text and updating a ready-made skill happen as soon as you click. Earlier versions stay in History.

## 08/12/2026 (versions 0.1.141 to 0.1.143)
- The AI can now help an instrument's camera step by step, starting with the electron microscope's screen camera: centring the beam spot, and guiding the centring of the condenser aperture. The instrument measures, the AI decides the next step, and the instrument checks every step against its own limits. Nothing runs on a real microscope until the facility switches it on.
- Setup → Benchmark has a new part, **Live skills**, to test these camera skills on the loaded model.
- The Setup, Training data and model-switching pages can now be given read only: people with read access see Training data records but cannot review them.

## 08/12/2026 (version 0.1.140)
- A new model can be chosen on Setup → Model: **Qwen4 35B-A3B**. It sees images, uses tools, and can think before
  answering. It answers much faster than Qwen3.6 27B, above all when it thinks, and keeps longer conversations.
  Switching to it takes about 5 minutes, during which the AI answers nobody.

## 08/12/2026 (version 0.1.139)
- Who may switch the AI model and run benchmarks is now set on MFF's Access page, as the page "Switch the AI model and run benchmarks (on Setup)". The list "Who may switch the model" on Setup → Model is gone. Administrators and developers can always switch.
- People who could switch before keep that right only once they are given the new page on the Access page.

## 07/12/2026 (version 0.1.136)
- Methods drafts from CryoEM's **Write with AI** are tidier. They start at the first heading and always have an Acknowledgements part. Values that were not recorded are left out cleanly, or marked [to check].
- The processing paragraph names each cryoSPARC job as cryoSPARC does, in the order you ran them. It gives each setting with its unit (for example a particle diameter in Å).
- If the AI cannot read a record for the draft, it marks those values [to check]. It does not look for them elsewhere.
- The chat page keeps its full height when the help panel is open beside it.

## 07/12/2026 (version 0.1.133)
- The AI can write the Materials and methods text of a CryoEM experiment (Write with AI on the experiment's Methods tab, when CryoEM offers it). Missing values are marked [to check], and the text arrives in the page by itself.

## 07/12/2026 (version 0.1.114)
- Ask about a failed or stuck cryoSPARC job without its number: the AI finds your recent problem jobs itself and answers faster.
- If none of your jobs matches, the AI still gives the usual causes and fixes, with their sources. It asks for the project and job once, at the end.
- cryoSPARC answers name settings only as cryoSPARC shows them (for example "Extraction box size (pix)"). They say where a fact about your sample or microscope comes from (for example "the workspace title says ...").
- Answers are shorter: no repeated sentences, and at most one question at the end.

## 07/12/2026 (version 0.1.100)
- Cryo-EM answers are checked before you see them: box, crop, pixel and Nyquist numbers are computed by MFF, wrong comparisons are corrected, and links and microscope or camera claims are checked against what was read.
- /diagnose, /params and /assess always search the cryoSPARC forum and guide, and give an answer before asking you for a job number.

## 06/12/2026 (version 0.1.77)
- Better cryo-EM help: /diagnose, /params and /assess on your own cryoSPARC jobs, with answers sourced from the cryoSPARC forum, the cryoSPARC guide and cryoEM 101.
- Questions about the microscope or camera are checked against your data's records by the system before the AI answers.

## 06/12/2026 (version 0.1.70)
- The AI tells which microscope and camera recorded your data: confirmed from the files, or inferred from clues and labelled as inferred, never guessed. New shortcuts: /microscope and /camera.
- Answers that name a microscope, camera or site the records do not support get a note.

## 06/12/2026 (version 0.1.63)
- Setup → Skills warns when a skill that is on needs tools that are not installed or are switched off.
- When the AI cannot use a tool a skill needs, it says why (not installed, switched off, not for your role or level) and that tools are switched on in the AI module's Setup → Tools.

## 05/12/2026 (version 0.1.61)
- The AI can run cryoSPARC jobs for you, one at a time and only after your click: picking, 2D classes, ab initio, refinement, CTF refinement and local resolution. New shortcuts: /pick, /refine, /validate, /literature.
- It reads a job's results (resolution, FSC, B-factor, particles, 2D classes) and compares them with reference numbers.

## 04/12/2026 (version 0.1.58)
- The AI services on the GPU server can now require a key, and the cryoSPARC web address is a setting.

## 04/12/2026 (version 0.1.57)
- Help: a "?" next to tabs and sections opens this help at the right place, and small tips explain the controls and table columns.

## 03/12/2026 (version 0.1.56)
- The AI tab follows MFF's new look, including dark mode.
- The chat uses the whole window, and the AI tab can go into Focus mode.

## 03/12/2026 (version 0.1.55)
- The AI knows it works inside MFF for the facility, and keeps to science and structural biology at large. It politely declines other topics.
- General skills are always on, shown by a small "General ✓" chip. They include scientific writing: methods, papers and grants from your facility records, with unchecked facts marked [to check].

## 03/12/2026 (version 0.1.54)
- With "Use cryoEM skills" on, the AI always reads the matching cryo-EM skill first. The answer says which skill it used, or that none matched.

## 03/12/2026 (version 0.1.53)
- One "Use … skills" button per skill group, for example cryoEM and MX.
- Skill shortcuts: type / in the question box to see them.
- "Skill used" under an answer opens the skill it followed.

## 03/12/2026 (version 0.1.52)
- A cryoSPARC skill: the AI can show your cryoSPARC projects and jobs, and plan a standard pre-processing. Nothing starts until you click "Yes, queue it".

## 02/12/2026 (version 0.1.51)
- The AI can draw PDB entries as images and animated GIFs, shown in the chat.

## 02/12/2026 (version 0.1.50)
- You can send a new question at any time, even while an answer is being written.
- When the AI asks you something, you can click one of its answers.

## 02/12/2026 (version 0.1.49)
- Training data: draw and edit outlines on images, and check rotations view by view.

## 01/12/2026 (version 0.1.44)
- New Training data page, for people who check the images used to train the facility's AI.

## 30/11/2026 (version 0.1.41)
- Every date is shown day month year.
