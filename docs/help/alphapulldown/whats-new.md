---
title: What's new
audience: all
updated: 23/12/2026
---

## 23/12/2026 (version 0.1.183)
Changes in versions 0.1.161 to 0.1.183.
- **One MSA run card.** The MSA run of a project is now one card, **MSA run**, with the plan, the progress and **Details** / **Hide details**. The buttons are **Run** (the first time only), **Cancel not running**, **Cancel all** and **Restart**. See [Features: the MSA run](alphapulldown/alphapulldown#features) (0.1.164).
- **One job for each protein** (0.1.165): every protein without features is a Slurm job of its own, shortest first, 200 jobs in Slurm at once (0.1.174). The card says "N jobs: a done, b running, c queued in Slurm, d not sent yet" and when Slurm was last asked (0.1.173). If Slurm's queue cannot be read, nothing is sent and the card says so (0.1.171 to 0.1.173).
- **Each sequence is searched once, ever** (0.1.175). A job that finds the same sequence being searched waits for its features. A protein can stay "not sent yet" for a while without anything being wrong.
- **Two cancel buttons instead of Stop** (0.1.178), on the MSA run, the Screen runs, the Modelling runs, the Library precompute panel and the redo of templates. **Cancel not running** lets the jobs that are running finish and keep their features; **Cancel all** cancels every job. After a cancel the state is Cancelling, and there is no **Restart** until every job of the run has ended (0.1.169).
- **Restart** replaces Resume in the Library precompute panel, and is on the MSA run (0.1.164). Every finished protein is kept. A Restart that fails says why and leaves the run as it was (0.1.168).
- **MSA method** (0.1.179): a choice next to Run, on the MSA run, the Screen plan, the Modelling window and the Library precompute panel. jackhmmer works; MMseqs2 is listed and cannot be chosen until it is installed. Runs show the method they used. See [MSA method](alphapulldown/alphapulldown#msa-method).
- **Feature sets** (0.1.179): the Feature set status table on a proteome's ID card has two new columns, **MSA method** and **Set made**. See [Feature sets](alphapulldown/library#feature-sets).
- **MSA sets** column (0.1.180) on the Candidates tab and in the precompute protein list: the date each method's features were made. A modelling run records the method and set it used and sends them to ABCFold, so ABCFold's report shows them.
- **Precompute runs go in turn** (0.1.182): a later run takes the free places and does not wait until the earlier run has finished.
- **Clear** on the messages of **Precompute progress** (0.1.183): hides that one message line for everybody. The counts and the run are not changed. See [Clear a message](alphapulldown/library#clear-message).
- **Setup** (0.1.166 to 0.1.181): every feature job asks for **4 CPUs per protein**. There is no partition choice any more: the feature jobs of the MSA run and the Screen tab go to the site's own search partitions. The **Partition** field is still on the Setup page but is ignored (0.1.161).
- A run whose Slurm job has ended is no longer shown as going to whoever opens the page, so it can be started again (0.1.161).

## 21/12/2026 (version 0.1.160)
- Library, precompute: the features of a proteome are searched one protein per cluster job. If a job is cut off, only that protein's search is lost and the module sends it again by itself. Finished proteins are never searched again.
- The jobs run in partitions where other users' jobs do not take their place, so a search that has started is left to finish.
- At most 25 of these jobs are on the cluster together; the rest follow as they end.
- One run at a time: a second proteome that is started waits until the first has no job left.

## 18/12/2026 (version 0.1.158)
- The 3D view of a model is now MFF's structure viewer: a see-through surface with the backbone inside, **Colour by** (chain, pLDDT, B-factor), **Surface** and **Reset view**, remembered for you. It is used on the Modelling, Screen and Summary tabs. Needs MFF-core 0.1.409.
- A job's details have a new section, **ABCFold report**, showing ABCFold's own report right there once the job is done. The button to open it in a new tab is still there.

## 18/12/2026 (version 0.1.157)
- The result of a fold sent to ABCFold now shows on the Screen tab too: a new **ABCFold** column in the results table (the state, and the ipTM and pTM of the best model when it is done), and **Result from ABCFold** in the fold's details, with the ranked models, the 3D view, the report button and the logs. It is still in the Modelling tab as well.

## 18/12/2026 (version 0.1.155)
- Everything that fails now says why: a feature run that ended badly (a red line on its card, and **Details**), a fold that failed (its last log line, and **Why it failed**), a batch of a screen that did not finish, a modelling job (the reason under its state, and **This job did not finish**), and the failed proteins and preempted jobs under a precompute run.

## 18/12/2026 (version 0.1.153)
- The Library tab has a **Precompute progress** block at the top, for people who may precompute: every run that is going or ended in the last 7 days, with the proteins done, failed ones, Slurm batches, the rate, the estimated finish and the start. It refreshes by itself.

## 18/12/2026 (version 0.1.152)
- **Add a protein** (proteins from outside the genome), **Save list...**, **Plan a screen...** and **Model the shortlist...** each open a window over the page instead of a form on it.
- Every long list has a search box above it that filters as you type and is remembered: the proteomes in the Library, the candidates, the saved lists, the proteins from outside the genome, the Shortlist, the modelling results, the runs on the Bait tab, the proteins of a feature run, and the folds to send to ABCFold.

## 16/12/2026 (version 0.1.143)
- **Open in Moorhen**: open one or several models straight in Moorhen, from the Summary, the screen results and an opened job (for people who have the Moorhen module).

## 16/12/2026 (version 0.1.142)
- Modelling: opening a job has a new button, **Open the ABCFold report in a new tab**.

## 16/12/2026 (version 0.1.141)
- Tick finished results and send them all to ABCFold at once, from the AlphaPulldown and Summary tabs.
- When a screen has ended, its best folds (interface ipTM 0.6 or more, at most 10) are sent to ABCFold by themselves. You can also send them again by hand.
- Summary: graphs of the scores, the 10 best folds in 3D, and a materials and methods passage to copy.
- Modelling: each run says where its folds came from, and the results show each fold's place on the screen.

## 16/12/2026 (version 0.1.140)
- Switching bait or run no longer shows the old one's results mixed in.

## 14/12/2026 (version 0.1.139)
- The Project template shows only your own older work, for administrators and developers too. Open a project to see everyone's work in it.

## 14/12/2026 (version 0.1.138)
- Modelling: Open a job in a run's results to see its models with all their numbers, the structure of the chosen model (turnable, downloadable) and the job's logs, without leaving AlphaPulldown.

## 14/12/2026 (version 0.1.135)
- On the AlphaPulldown tab, the screens of the bait and the MSA runs of the project now show for everybody who can open the project, also when no list of candidates is saved yet and when you have read-only access (read-only viewers see the runs without the plan and the buttons).

## 14/12/2026 (version 0.1.134)
- A screen or modelling run of another person's project is shown as last stored, with a line saying why, when its files cannot be reached just now, instead of being left out of the list.

## 14/12/2026 (version 0.1.133)
- A finished screen with failed folds has a **Run the N failed folds again** button, next to **Continue the N stopped folds**. Only the failed folds are sent again.
- Fixed: screens whose features came from the shared store no longer fail every fold at once.
- Fixed: job start and end times that showed as 1970 are corrected.

## 14/12/2026 (version 0.1.132)
- The Bait list is larger and shows, under each bait, its recognised proteins: UniProt accession, gene, protein name and organism.

## 14/12/2026 (version 0.1.131)
- Administrators and developers can stop, continue, delete, model and edit the shortlist of any user's screen or run, as the person who made it can.

## 14/12/2026 (version 0.1.130)
- Everyone who can open a project sees all the AlphaPulldown work in it, whoever made it, marked "made by". Only the person who made a screen or run, an administrator or a developer can stop, continue, delete or model it.

## 14/12/2026 (version 0.1.129)
- In a project someone else owns and shared with you, everything AlphaPulldown writes for you is kept in the owner's storage: you need no workspace storage of your own.

## 14/12/2026 (version 0.1.128)
- The results of a screen open at once, best first by interface ipTM, with a graph of the scores and tick boxes to choose them.
- The shortlists of several screens of a bait can be modelled in one go.
- Saved candidate lists belong to the project and can be used by every bait of the project with the same genome.

## 14/12/2026 (version 0.1.126)
- One shared store of features for precompute and all runs; nothing already computed is searched again.

## 14/12/2026 (version 0.1.125)
- Proteins already searched for another proteome (for example the other Caulobacter strain) are now copied instead of searched again, and the Precompute page shows how many before you start.

## 13/12/2026 (version 0.1.124)
- Library, precompute: a protein whose search fails is tried once more by itself, in a job of its own, while its batch carries on. After running out of memory, the second try asks for twice the memory. A protein that ran over its time limit is not tried again.
- **Failed proteins** now shows each protein's length, **tried twice** when the second try failed too, and why it failed, with the memory asked for and the most used.
- Jobs with long proteins ask for more memory: at least 160 GB from 1,000 residues, 256 GB from 2,000 and 384 GB from 3,000.
- A preempted batch that was never sent again is now sent again too, unless its proteins are already in a later batch.

## 11/12/2026 (version 0.1.121)
- Library, precompute: the run page now says a preempted batch is sent again by itself; only a batch sent by hand waits for **Resume**.

## 11/12/2026 (version 0.1.120)
- Library, precompute: a job that Slurm preempted for other work, or lost with its computer, is sent again by the module as a new job while the run is going. Finished proteins are kept; the protein it was searching starts again and is not listed as failed. The log says "sent again". Failed, cancelled, out-of-memory and out-of-time jobs still wait for **Resume**, and so does a preempted job someone sent by hand.
- The jobs of every run (features and redo templates) are sent shortest proteins first, so short proteins finish first and the longest come last.
- If Slurm's queue cannot be read, the page still follows each batch in the job its own files name.

## 11/12/2026 (version 0.1.119)
- Library, precompute: **SLURM jobs** counts every Slurm job of the run, including a batch someone sent again by hand, and says how many were sent by hand and how many times Slurm preempted jobs for other work.
- A preempted job is shown as ended at once, no longer as "queued again".
- New list **Slurm jobs of the N batches still open**, with each batch's proteins left, longest protein, expected time, Slurm state, job, computer, start and preemptions.
- Statistics: new **Preempted** row; the old requeue row is now **Put back in the queue** (earlier versions only).
- The time left uses the finished proteins nearest in length (up to 30), and the estimate note says what it rests on.
- **Stop** does not cancel a job sent by hand; it tells you to stop that job in Slurm.

## 10/12/2026 (version 0.1.118)
- Nothing is sent again by itself any more: no automatic restart, no extra memory on a retry, no putting jobs back in the queue. Failed or cancelled proteins wait for you to press **Resume**. Jobs not yet sent are still sent as the queue has room.
- Screens: a job that is cancelled, killed or loses its computer is no longer put back in the queue. Its finished folds are kept.

## 10/12/2026 (version 0.1.116)
- Library: the proteome mark "Duplicated" is now called **Contains gene duplications**: a high share of BUSCO marker genes is present in 2 or more copies in this proteome. It does not mean the proteome is duplicated.

## 10/12/2026 (version 0.1.113)
- Library, precompute: a protein whose search failed is tried again soon while the run goes on, with more memory each time. After 3 failures it is listed with its reason; **Resume** still tries it.
- A run sends at most 25 jobs to the cluster queue at a time; the others show as "still to send". Other runs' jobs no longer wait behind hundreds of jobs.
- A job that cannot set up its software tries again and goes back in the queue instead of failing at once. If it still fails, the run page says "Stopped before searching".

## 09/12/2026 (version 0.1.110)
- Administrators and developers see every user's screens, folds, logs, shortlists, summaries and modelling runs, marked "made by" with the person's name. They can look but not change them. Everyone else still sees only their own.

## 09/12/2026 (version 0.1.108)
- Library, precompute: one protein failing no longer marks its whole job as failed; the other proteins are searched as usual.
- A precompute run that stopped with proteins left starts again by itself within about ten minutes, searching only the proteins still missing. The log shows "auto-resumed".
- A protein that failed three times is not tried again by itself; it stays in **Failed proteins** with the reason, and **Resume** tries it once more.
- After three automatic restarts in a row with no new protein, the run waits for **Resume**. A run somebody stopped is never restarted by itself.

## 09/12/2026 (version 0.1.107)
- Candidate lists saved before the chromosome filter, and other older lists, open and export again. Filters they did not have count as "not used".

## 09/12/2026 (version 0.1.106)
- Screens: every fold failed with "not found in the feature folders". Fixed. Restart the screen after Update all; nothing else to do.

## 09/12/2026 (version 0.1.104)
- The AlphaFold 2 parameters folder for AlphaFold-Multimer is set in Setup (administrators) and checked before a run.

## 09/12/2026 (version 0.1.103)
- Long candidate lists fold to one line with their count; open them when you need them.

## 09/12/2026 (version 0.1.102)
- Fixed: starting a screen failed with an internal error between 09/12/2026 morning and noon (version 0.1.96 to 0.1.101); it works again.

## 09/12/2026 (version 0.1.101)
- Screens can optionally use AlphaFold-Multimer (experimental), made from the AlphaFold 3 searches you already have.

## 09/12/2026 (version 0.1.99)
- Screens now show how long they will take, and how long is left, from the folds earlier screens timed.

## 09/12/2026 (version 0.1.98)
- Candidates from outside the genome: add a UniProt entry or your own sequence to a list.

## 08/12/2026 (version 0.1.90)
- No more "are you sure" for ordinary actions: Update on a genetic database, Redo templates and Add all matching proteins happen as soon as you press them. Deleting a bait, a saved list, a screen or a modelling run, and clearing the selected sequences, still ask first.

## 08/12/2026 (version 0.1.89)
- Each tab can be given as none (hidden), read (look only) or write on MFF's Access page. Everyone with the module has write on the main tabs by default; Library: precompute features and Genetic databases start closed. With read only, the buttons that change things are hidden or greyed.

## 08/12/2026 (version 0.1.87)
- The chromosome filter on Candidates is now one button above the filters, **Chromosomes: all** or **Chromosomes: 2 of 5**, that opens a small window with the list.

## 08/12/2026 (version 0.1.85)
- Candidates has a new filter, **Chromosome or plasmid**, for genomes with more than one: keep only the proteins encoded on the ones you tick.

## 08/12/2026 (version 0.1.84)
- Who sees which tab is now set only in Setup → Preferences → Access (core). The AlphaPulldown Page Access tab is gone. Developers and administrators always see every tab.

## 07/12/2026 (version 0.1.82)
- New Summary tab: the finished folds of a screen ranked, with the modelling results, flags, filters and CSV download.

## 07/12/2026 (version 0.1.81)
- Stopping a modelling run now also cancels the jobs still waiting in ABCFold's queue, then the ones already started.
- The fields of the Modelling tab have help tips.

## 07/12/2026 (version 0.1.79)
- New Modelling (ABCFold) tab: shortlist the folds of a screen and model them with ABCFold.

## 07/12/2026 (version 0.1.78)
- A finished screen with stopped folds has a **Continue the N stopped folds** button.
<!-- staff -->
- Large folds can be given their own GPU jobs on the big cards (two new optional settings).
<!-- /staff -->

## 07/12/2026 (version 0.1.77)
- The screen is on the AlphaPulldown tab: choose what to fold, run AlphaFold 3 on your bait with each candidate, and read the scores in a table.

## 07/12/2026 (version 0.1.76)
- The AlphaPulldown tab opens, with the features step: prepare the features of your bait and a list of candidates.

## 07/12/2026 (version 0.1.75)
- Only staff download proteomes and update, check, stop or resume the genetic databases. Everyone else can look; the buttons are replaced by a short note. Downloading no longer needs a project.

## 05/12/2026 (version 0.1.74)
- Precompute and Redo templates now always give way to other work. A job that is put back in the queue starts again by itself and is not counted as failed.

## 05/12/2026 (version 0.1.73)
- Someone given the Genetic databases page in ABCFold can now use it there without access in AlphaPulldown.

## 05/12/2026 (version 0.1.72)
- Updating the PDB structures never makes stored sequence searches run again. Only the templates need redoing.

## 05/12/2026 (version 0.1.70)
- New tab Genetic databases: see the databases and their dates, update and check them, and redo templates of older features.
- A precompute run is no longer stopped when the PDB files are updated.

## 05/12/2026 (version 0.1.68)
- Job output of new runs no longer starts with two "bash:" warnings.

## 04/12/2026 (version 0.1.67)
- A precompute run shows how long it has been going and an estimated end time.

## 04/12/2026 (version 0.1.66)
- The progress of Precompute features counts proteins and cluster jobs separately. Removing a proteome release now keeps the features computed from it.

## 04/12/2026 (version 0.1.65)
- Precompute features now runs as a facility service on the cpu partition. Templates go up to today's date unless you choose another. If the cluster refuses the job you see why, and no run is left behind.

## 04/12/2026 (version 0.1.64)
- Proteomes table: a downloaded proteome shows its real size on disk; sorting by Size and by Reviewed, unreviewed follows the numbers; "Up to date" is shown once. Fixed: Precompute features was refused by the cluster for every job; press Resume on a run that was refused.

## 04/12/2026 (version 0.1.62)
- Sequence searches now run on the cpu partition unless you choose another in Setup.

## 04/12/2026 (version 0.1.60)
- The Candidates tab: narrow the bait's genome to a list of proteins to screen, save and export it.
- Precompute a whole proteome's features from the Library, with stop, resume, log and statistics.

## 04/12/2026 (version 0.1.50)
- New limits: downloads at once and per day, the total length of a bait's sequences, and the size of a 3D model.

## 04/12/2026 (version 0.1.49)
- The Library is one table, **Proteomes**, with a **Status** column. EMBL's organisms carry an **EMBL** mark.
- Click a row to open the ID card in a window; close it with ✕ or Esc.
- Typing in the search box narrows the table; **Search UniProt** adds what it finds.

## 04/12/2026 (version 0.1.48)
- Help in the module: a **?** by headings and short tips on fields and columns.

## 04/12/2026 (version 0.1.47)
- Speed statistics, removing a library release and the library settings are shown only to developers and administrators.

## 04/12/2026 (version 0.1.46)
- Page Access is read-only for those who cannot save it.

## 04/12/2026 (version 0.1.45)
- Screens no longer mention stages that are not there. The runs list is now **Earlier runs**.

## 04/12/2026 (version 0.1.44)
- A download starts on the click, whatever the size; nothing asks first.
- The button says **Downloading…** until it ends and cannot be pressed twice. A failure shows its reason.

## 04/12/2026 (version 0.1.43)
- **Library** is now the first tab. The tab you used last still opens.

## 04/12/2026 (version 0.1.42)
- New list of the 16 **EMBL model organisms** in the Library.

## 04/12/2026 (version 0.1.41)
- The download button says whether the library is up to date or a newer UniProt release exists.

## 04/12/2026 (version 0.1.40)
- A bait's genome is taken from its first UniProt chain, checked and downloaded without extra steps.

## 04/12/2026 (version 0.1.39)
- The protein search for a chain also lists unreviewed entries, after the reviewed ones.

## 04/12/2026 (version 0.1.38)
- Reviewed and unreviewed numbers are shown wherever proteins are listed, with an explanation of the choice.

## 04/12/2026 (version 0.1.37)
- New Library: search UniProt, download in the background, warnings and an ID card for each proteome.

## 04/12/2026 (version 0.1.35)
- The protein of interest is now called the **bait**, and the proteins screened against it the **candidates**.
