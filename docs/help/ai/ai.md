---
title: The AI tab
audience: all
updated: 18/12/2026
---

The AI tab has sub-tabs. Everyone with access sees **Chat**, described here. **Training data** and **Setup** appear only for people the facility has given those pages, and have help pages of their own.

## Chat {#chat}
On the left is the list of your chats; on the right is the open chat, with the question box at the bottom.

### Asking a question {#asking}
1. Type your question in the box. **Enter** sends it; **Shift+Enter** starts a new line.
2. The answer is written as you watch. **Stop** ends it early; what was written so far is kept.
3. You can type and send a new question at any time, even while an answer is being written. **Stop and send** stops the answer and sends your new question.
4. You can leave the page or reload it while an answer is being written. The answer goes on, and the page picks it up again when you come back.

A table in an answer has two sort buttons on each column. The choice is remembered for that table.

### Speaking your question {#speak}
If the facility has switched it on, press **🎤 Speak** and say your question. The text is written into the box, so you can check it before you send it.

### When the AI asks you something {#choices}
The AI asks only what it cannot find out itself, for example which of several datasets with similar names you mean, or a value no record holds. It never asks you to confirm, and never asks which job you meant when it can look it up. Its question ends the answer, with clickable answers under it. Click one, or type your own answer in the box.

### Think first {#think-first}
Tick **Think first** for hard questions. The AI is slower but more careful. Its thinking is shown apart from the answer: click it to read it.

### Answer again and Edit {#answer-again}
- **Answer again** replaces the last answer with a new one.
- **Edit** changes your last question in a window; **Ask again** in the window sends it.

### Your chats {#chat-list}
- Chats are grouped by date: Today, Yesterday, Last 7 days, Older.
- **Search chats** looks in titles and text.
- **…** next to a chat lets you rename or delete it. **Rename** opens a small window with the name: press Enter to save.
- Deleted chats go to **Deleted**, where you can restore them. They are removed for good after a time set by the facility (30 days unless changed).
- **New chat** starts an empty chat. **‹** hides the list; **›** shows it again.

Methods drafts. When you press **Write with AI** on an experiment's Methods tab in CryoEM, the AI writes the Materials and methods text as you, with your rights, and shows it there when it is ready. You can leave the page meanwhile. The draft also appears in your AI chats as "Methods draft: experiment …", so you can see what the AI read. When CryoEM has taken the text, or after 30 days if it never does, that chat moves to **Deleted**.

### Attaching files {#files}
Use **Attach files**, drag files onto the question box, or paste them.
- Accepted: PDF, Word (.docx), Excel (.xlsx), PowerPoint (.pptx), text files (code, CSV, JSON and similar), PNG, JPEG and WebP images, MTZ reflection files, and mmCIF and PDB coordinate files.
- Scanned PDFs (the first 30 pages) and photos of documents are read with text recognition.
- For MTZ, mmCIF and PDB files the AI reads the space group, cell, resolution and contents.
- A very long file is read only as far as it fits; the answer says so.
- Your original file is never changed. Click it to download it.
- If the facility has switched on the file tools, the AI can change a Word or Excel file, or make a new file, and gives it to you as a download. Each change is a new file (version 2, 3, …). Check the result.
- Not supported: old .doc and .xls files. Dates inside Excel files show as day numbers.

### Skills {#skills}
Skills are written instructions for particular tasks, made by the facility. They sit just above the question box.
- The AI chooses a skill by itself when your question asks for one of the facility's tasks, for example running the standard cryoSPARC pre-processing or writing materials and methods. Other questions get a direct answer without a skill.
- Under an answer, **Skill used: …** names the skill the AI followed. Click it to read the skill. An answer without a skill shows nothing.
- Type **/** in the box to see skill shortcuts. For example `/cryosparc` followed by your dataset name starts the cryoSPARC skill. Shortcuts are optional: a plain question that fits a skill uses it on its own.
- Skills work only with a model that can use tools. With another model loaded, the AI answers without them.

### cryoSPARC from the chat {#cryosparc}
The AI can work in cryoSPARC for you, always with your own rights. Ask in your own words; the commands below are optional shortcuts that do the same:
- **Read:** your projects, workspaces and jobs, and a job's results: particles, resolution, FSC, B-factor, 2D classes, local resolution.
- **Pre-process a dataset:** for example `/cryosparc` and the dataset name (import, motion correction, CTF, curate, denoise).
- **Pick and classify:** `/pick` (blob picker, extract, 2D classes, select 2D classes).
- **Make and refine a map:** `/refine` (ab initio, non-uniform refinement with octahedral symmetry, CTF refinement).
- **Check a map:** `/validate` (compares with what is usual for your sample and microscope voltage, local resolution, the validation table and the processing paragraph of your methods).
- **Is it published?:** `/literature` (PDB, EMDB and papers, with the date of the search).

How a job starts:
1. Tell the AI what to run, in your own words: for example "run a 2D classification on J170 in P93 W4", or "work on the 2D classes to get the best particle stack". It queues the job straight away. There is no plan to confirm and no click.
2. Before anything is queued, the CryoEM module checks that your own message in this chat asked for it, in the last 15 minutes, and that the job is allowed for you.
3. The AI then tells you what it queued: the job number, the lane and the settings. If the CryoEM module refuses, the AI tells you why.
4. The next job needs the previous one to be finished: ask again when it is, or ask the AI to check. If you asked it to carry on by itself, it goes on alone and tells you each step in the chat.

It only queues what you ask for. A question ("how good is J12?") never starts a job: the AI names the next job in one sentence, and you can say "run it".

**The AI can carry on by itself in cryoSPARC.** Ask it to export a dataset or run 2D classes "and carry on by yourself". It queues the first step at once and then goes on without asking: the AI tunes the 2D by itself. It first removes junk, re-running the same 2D job with changed settings while that clearly improves the result, then keeps the good classes (Select 2D). It then does the same on the kept particles to improve the good particles, and makes the final selection. It writes each step, with its reasons, into your chat. If a job fails, or no class is good enough, it stops and tells you. To stop it yourself, say "stop the run" in that chat; jobs already running in cryoSPARC carry on. Your own choice of classes always wins: tell the AI which classes to keep.

**How many 2D classes?** The AI picks the number of classes from the number of particles, following the cryoSPARC guide and forum: under 50,000 particles, about 1,000 particles per class (20 to 50 classes); 100,000 to 1 million, 100 to 200; 2 to 3 million, about 200; 4 to 6 million, 300 to 400, never more than 400. From 1 million particles it also uses a larger batch (200 per class) and 40 online-EM iterations. If you ask for a number yourself, it uses yours, unless it is far too few for more than a million particles: then it uses the rule and tells you. When it carries on by itself with more than 200,000 particles, it first tunes the 2D on a random subset of 100,000 particles, then runs all of them once with the best settings and the number of classes the full set calls for.

**How the AI chooses 2D classes.** The AI judges each class the way an experienced person curating classes would. It looks at every class picture on its own, and compares it with the other classes of the same job. It keeps a class only when it shows one particle, centred, with clear detail inside. It drops a class when it shows any of these:
- ice, a carbon edge or noise;
- a shape much bigger than the job's usual class (several particles stuck together, or ice);
- two separate blobs (particles touching each other, or a neighbour at the edge);
- a particle that sits off-centre;
- a blurred or smooth picture without detail;
- very few particles;
- a resolution much worse than the best classes.

Every class gets a short reason. You see the reasons in the chat, and cryoSPARC's Select 2D job carries them too. If you name the classes yourself, your choice wins.

**When the AI re-runs a 2D instead of selecting.** When the AI carries on by itself, it checks every 2D before going on. It does not select classes from a 2D that is not good enough, and it does not go on to the next step. A 2D is not good enough when:
- it would keep almost every class on a first clean-up (junk is then hidden inside the particle classes);
- few classes show a clear particle;
- the classes are blurred;
- it has far too few classes for the number of particles.

The AI then runs the 2D again with changed settings, one change at a time, always starting from the best result so far:
- a random subset of the particles first (for a large set);
- more classes;
- settings that keep junk out of the particle classes;
- slower, more careful settings for weak particles.

It stops trying when two tries in a row bring no clear improvement, after 5 tries, or when the run has used its GPU time. If no try was good enough, it stops the run without selecting anything. In the chat it then lists what it tried, the numbers each try gave, and why it stopped, so you can decide what to do next. You can stop a run at any moment.

**Which 2D classes should I keep?** Ask the AI, naming the 2D job. It looks at every class and tells you which to keep and why. It queues nothing unless you ask.

For general rules on 2D classification (how many classes, batch size, online-EM iterations, subsets, the order of rounds), see [2D classification in cryoSPARC](cryoem/cryosparc_2d_classification).

Good to know:
- Every cryoSPARC answer shows only the projects shared with you in cryoSPARC: your project list, your jobs, workspaces and job details, and the projects an export can go into. A project that is not shared with you is answered as "not found, or not shared with you". Facility administrators and developers see all projects.
- Only these job types can be run, only with their own settings, in a workspace you can write to.
- When the AI carries on by itself, it clears and re-runs its own 2D jobs in that run to improve them. It never touches your other jobs, never deletes anything, and stops by itself:
  - after two runs without a clear improvement;
  - after five runs of one job;
  - at a GPU time limit;
  - on any error.
- You can stop it at any moment: ask the AI to stop the run, or use Stop under AI runs on CryoEM's Raw data tab. Jobs already running are not killed.
- At most 4 jobs started by the AI can be queued or running for you at once.
- Only the person whose cryoSPARC account MFF signs in with can queue jobs; others can read.
- **2D classes:** the AI looks at each class picture itself and says why it keeps or drops each class. You can still tell it the class numbers to keep; your choice wins.

### Which microscope and camera {#microscope}
Ask which microscope or camera recorded a dataset or a cryoSPARC workspace, or type `/microscope` or `/camera` and the dataset name. The AI answers from the data's own records, never from titles or guesses:
- **Confirmed**: the movie files from EPU name the microscope or camera. The answer says which field and file.
- **Inferred**: no file names it, so clues point to it: the voltage, the movie frame size, the gain file, the EPU version, the pixel size and magnification, the collection document next to the data. The answer names each clue and how sure it is (high, medium, low).
- **Cannot tell**: the clues leave more than one, and the answer lists the ones left.
- Anything that does not fit (a voltage the microscope does not use, a camera never seen on it) is shown as a contradiction.
- If an answer names a microscope, camera or site that the records do not support, a note under the answer says so.

The AI does this before writing materials and methods, pipelines or anything that depends on the microscope. If it cannot tell, it writes [to check: microscope] or [to check: detector].

### Help with cryo-EM processing {#cryoem-help}
Ask about your own cryoSPARC jobs or a processing problem, in your own words. The commands below are optional shortcuts that do the same:
- **Where is a project and what was done in it:** just ask in your own words, for example "Where is P12 and what was done in W3?". No command is needed. `/workspace P12 W3` is an optional shortcut that does the same. The AI reads the whole workspace at once and tells you: who owns the project and who can see it, its folder, the raw data datasets it came from (with the number of movies and grid squares), what was done (exposures, picked particles, particles kept), the best map with its resolution, any orientation problem, and which jobs still have their files on disk. It also names the MFF project the cryoSPARC project belongs to (number and title), the project's MFF owner (and whether the facility set it by hand or it is only proposed), and whether the facility has checked the classification. If the MFF project is not one of yours, the answer says so without its number or title. A job whose files are gone keeps its numbers, but it cannot be used as an input until it is run again. On a big workspace this can take up to about 2 minutes. You see only projects shared with you in cryoSPARC (see [cryoSPARC from the chat](#cryosparc)).
- **Why a job failed:** ask, for example "Why did J84 in P67 fail?", or use `/diagnose P67 J84`. The AI reads the job's error, event log and settings, checks the dataset's facts, searches the cryoSPARC forum for the same error, and says why it failed and what to do.
- **Failed movies or micrographs:** name the job, for example "P95 J165 has some failed movies, why?". The AI diagnoses it at once. If the job you named is not the one with the micrographs (for example a Select 2D job), it says so in one line, finds the CTF job in that project with failed micrographs, and diagnoses that one: the cause, the evidence with its numbers, and what to do.
- **Processing settings** (`/params`): box size, Fourier crop, particle diameter, picking, number of classes, symmetry and masks, worked out from your data's real pixel size and shown with the arithmetic.
- **Is my result good?** (`/assess`): whether a result is good (2D classes, FSC and resolution, B-factor, orientation, CTF fit, ice, motion), and the next job to run.
- Without a job number, you still get an answer first, from the cryoSPARC forum, the cryoSPARC guide and cryoEM 101. The AI then offers to check your job.

Every answer links the forum posts and guide pages it used, with their dates. Old forum answers may be about an older cryoSPARC version.

- Box size, Fourier crop, pixel size, field of view and Nyquist are worked out by MFF itself from your job's real pixel size (the micrographs' pixel recorded by cryoSPARC), not by the AI. The AI copies that table.
- MFF checks each answer before you see it. It checks numbers that do not add up, comparisons such as "within the expected range", links to pages it did not read, and statements about a microscope or camera your data's records do not show. The AI corrects them, or MFF removes or marks them with a note under the answer.
- Forum answers can be old. The date and cryoSPARC version are given when known.

In 0.1.71–0.1.73 the microscope and camera are checked by the system itself when you ask about them, including when you ask it to try again. The verdicts are listed under the answer.

### Writing help {#writing}
Ask for materials and methods, a paper section, a grant section or a validation table. The AI gathers the facts from your facility records first, writes a full draft, and marks every fact it could not check as **[to check]**. It then lists those items so you can fill them in. References are taken only from database or literature searches, never from memory.

### Standard and Advanced level {#level}
Beside the model name you see the level. **Standard** (most people) sees only your own data, through the facility's tools. **Advanced** is for developers and administrators.

### Waiting and limits {#limits}
- One answer at a time per person, and up to 30 questions per 10 minutes (the facility can change these).
- When many people ask at once, questions wait in a queue and the page shows your place.
- When the facility is switching the AI model or testing it, a banner says so. Questions wait, or you can send them again afterwards.

### If something goes wrong {#chat-problems}
- **"The AI is not set up yet"**: the facility has not finished setting it up. Try again later.
- **A message about workspace storage**: your account has no storage for chats yet. Ask the facility.
- **A tool marked in red above the answer**: that step did not work. The answer says what it could not do. You can ask again, or ask the AI to try another way.
- **"That did not work. Try again."**: a short problem with the connection. Send the question again.
- **The answer says it reached its limit of tool uses**: it answers from what it has and says what is left. Ask it to go on.

## Your page is remembered {#remembered}
The AI tab remembers the sub-tab you were on, the open chat, a half-typed question, your filters and sort order, and open or closed sections, also after a reload or a new login.

It also remembers the skill you opened from the chat, the saved version you are reading (**Setup**, **Identity** and **Skills**) and a question you are editing.
