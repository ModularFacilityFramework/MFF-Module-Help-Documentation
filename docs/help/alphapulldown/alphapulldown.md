---
title: AlphaPulldown
audience: all
updated: 23/12/2026
---

This tab screens your bait against a list of candidates. First prepare the **features** (the sequence searches), then choose what to fold and start the screen. The tab opens once the bait is confirmed.

## Features: the MSA run {#features}
- Pick one of the project's saved lists of candidates (the same lists as on the Candidates tab); your choice is remembered for each bait.
- The screen needs the features of the bait's chains and of every candidate. Proteins the shared library already has features for are used as they are, so nobody searches the same protein twice. The missing ones are searched and added to the shared library for everybody.
- The project has **one** card, **MSA run**. It shows the plan (how many proteins already have features, how many have to be searched, the CPUs, memory and time asked for), then the progress. **Details** opens more and **Hide details** closes it. Older runs of the project show under Details only when they hold results.
- **Run** starts the run. It shows only the first time. You can follow the run, and it goes on if you leave the page.
- **One job for each protein.** Every protein that still has no features is a Slurm job of its own, shortest proteins first. Each job asks for 4 CPUs (the module splits them between the searches) and the memory and time set in [Setup](alphapulldown/setup#resources), with more memory for long proteins. You do not choose a queue: the jobs go to the site's own search partitions.
- **200 jobs** are in Slurm at once; the rest are sent as room comes, and Slurm queues what does not fit. The line under the card reads, for example, "40 jobs: 12 done, 8 running, 15 queued in Slurm, 5 not sent yet (asked Slurm at 23/12/2026 14:05)". The card reads Slurm every few seconds at most.
- **Each sequence is searched once, ever.** Before a job searches, it claims the sequence in the shared store. A job that finds somebody else's job searching the same sequence waits ("Another job ... is searching this sequence: waiting for its features") and counts the protein done when the features appear. A protein can therefore stay **not sent yet** for a long time while another job does the work: nothing is wrong.
- If Slurm's queue cannot be read, nothing is sent and the card says "Slurm's queue could not be read, so no job is sent now." (with the reason). It goes on by itself when Slurm answers.

### Cancel not running, Cancel all and Restart {#msa-run-buttons}
Only the person who started the run, an administrator or a developer sees these buttons. None of them asks a question first.
- **Cancel not running**: drops what is not sent yet and cancels only the jobs Slurm still has waiting. The jobs that are **running** finish and keep their features. The card says "Stopping: N still running, they will finish", and when the last job has ended the state is **Cancelled**.
- **Cancel all**: cancels every job of the run, the running ones too. The proteins they were searching are lost.
- **Restart**: shows when the run is not going (cancelled, or ended with proteins left). The same run picks up where it stopped: every finished protein is kept, and only the others are searched. A run that was made earlier as one big job is ended and goes on with one job for each protein. If Restart fails, the card says why and leaves the run as it was, so you can press it again.
- Right after a cancel the state is **Cancelling** and there is **no Restart** until Slurm says every job of the run has ended. Then it is **Cancelled** and Restart appears.
- The old **Stop** button no longer exists. The two cancel buttons are also on the Screen runs ([below](#screen)), the Modelling runs and the Library precompute panel.

### MSA method {#msa-method}
The **MSA method** drop-down, next to **Run**, says which search program makes the features: **jackhmmer** or **MMseqs2**. It is on this tab (before the first run), in the plan of a screen, in the Modelling window and in the Library precompute panel (while the proteome has no run yet). Your choice is remembered for you.
- **MMseqs2 (not installed yet)** is listed but cannot be chosen until the facility has set it up.
- The module never switches method by itself. A run uses the method you chose and builds that method's features for a protein if they are missing; features made with the other method are not used in their place.
- The plan line says what the shared store already holds for the project's proteins with each method, for example "In the shared store: jackhmmer 21 proteins, MMseqs2 0".
- The card says which method the run used: "MSA method: jackhmmer".
- On the Candidates tab and in the precompute protein list, the **MSA sets** column shows, for each protein, the date each method's features were made (day month year), "-" for none, or "yes" when the date is not known. It has the two sort buttons.
- A bait chain you edited (a mutation, or your own sequence) is kept in the shared store too, so it is not searched twice either. There is no **Search again** tick box.
- You are not asked for a template cut-off date here. A protein searched now takes today's date; a protein already in the shared store keeps the date it has, and is not searched again. Features and templates of the same protein are never made twice.
- The bait and the candidates should come from one proteome.
- A run that ended badly shows a red line on its card: **Failed: <what Slurm said, in words> (exit code N): <the last error line of the job's error log>**. The words for a state are: out of memory, out of time, failed, stopped (its node failed), preempted by other work, and cancelled. **Details** opens a box **Run N did not finish** with the last complaint in the log, the exit code, Slurm's reason, the node, who cancelled it (when it was cancelled), when it ended and after how long. The node, the signal and who cancelled it appear when the job system gives them. In the table of proteins that failed, each protein shows its own last log line, and **Log** opens the whole log.

## What to fold {#screen}
Press **Plan a screen...** to open a window with the choices below (the count of folds is shown inside, and **Start the screen** is at the bottom; **Cancel** closes it without starting). Your choices are remembered per bait. In the window you choose how many copies of the bait and of the candidate are folded together. AlphaFold 3 folds each candidate with the bait, using the features already stored: nothing is searched. If some proteins have no features yet, the page says so, and you must run the features part first.

**Choices:**
1. The bait as defined in the Bait tab, with one copy of the candidate.
2. Every bait chain once, with one copy of the candidate. A cheap first look, but it can make chimeric pairs, so for a barrel such as OmpF use the bait as defined.
3. The bait as defined, with the candidate as an oligomer of n (2 to 50).
4. A mixed oligomer of n chains in all (needs a bait of one kind of chain): every split between bait and candidate, plus controls of the same size (the bait alone × n once, each candidate alone × n).
5. Exact numbers of copies.

If two choices give the same fold, it is made once.

**Size limit.** What counts is the number of residues in all chains of the fold, with every copy. The limit is 3,500 unless you change it; under **Show size limit and prediction options** you can set it from 500 to 8,000. It is set by the memory of the graphics card, not by a number of chains. Folds above it are listed as skipped and not run. The default is an estimate that will be refined by measurement.

**Options:** seeds (1 unless changed), samples per seed (5) and recycles (10).

**The plan.** Before you start you see the number of folds to run, how many are controls, how many are skipped as too big, the largest fold, the number of GPU jobs and their queue (partition). The **MSA method** choice is here too. **Start the screen** is off while the plan has a problem: the administrator has not set the folder of the AlphaFold 3 weights, features are missing, or there is nothing to run. You are warned if your workspace storage is not available or if every fold is above the size limit.

**Time estimate.** Under "N folds to run" a line gives the time, for example "Estimated 3.2 hours with 4 jobs side by side (slow case 6 hours), about 12 GPU-hours. From 85 timed folds".
- It may add a caution: "some folds are longer or shorter than any timed, so read it as a minimum", or "few folds were timed or on other cards".
- Until at least 5 folds have been timed with the same settings (seeds, samples per seed, recycles) and size class, it says "No estimate of the time yet: N folds timed on these settings and cards, 5 are needed."
- The estimate is per size class: small folds on the normal cards and large folds on the big cards, if the site has both.
- It assumes every job of the screen runs at once. The real time can be longer when the cluster is busy: the wait in the queue is not included.

**While it runs.** A screen runs as GPU jobs in your own name, and the folds run one after another. A job that is cancelled, killed or loses its computer ends and is not put back in the queue. Its finished folds are kept (a fold counts only when it is whole), and the folds not yet done can be sent again with **Continue the N stopped folds** (below). Jobs sent before version 0.1.118 may still have been put back in the queue. One failed fold does not stop the others. **Cancel not running** and **Cancel all** replace the old **Stop** (see [above](#msa-run-buttons)): **Cancel not running** cancels what has not started and lets the jobs that are running finish; **Cancel all** cancels every job of the screen, the running ones too. The folds not done are marked **Stopped**. A screen's folder and logs stay until you press **Delete** on the screen. You can **Delete** it once nothing is running; its folder, results and logs are removed, so read or copy any reason for a failure first.

## Predictor {#predictor}
Under **Show size limit and prediction options**, **Predictor** is **AlphaFold 3** (the default) or **AlphaFold-Multimer (experimental)**.

AlphaFold-Multimer is the older AlphaFold 2 complex predictor.
- It needs AlphaFold 2 features. The module makes them by itself from the AlphaFold 3 searches already stored for the proteins: nothing is searched again, and no templates are used.
- It runs all five models for each fold, so each fold takes longer.
- **Predictions per model** replaces **Seeds**, and **Samples per seed** is not used. Recycles still apply (AlphaFold-Multimer usually uses 3).
- In the results, the table shows the ranking score (0.8 × ipTM + 0.2 × pTM of the best model) and the AlphaJudge numbers. The interface scores that AlphaFold 3 gives (best and mean interface ipTM, minimum interface PAE) are left empty for AlphaFold-Multimer folds.
- A screen run with it says **AlphaFold-Multimer** in its row.

**This is experimental.** The converted features have not yet been compared with AlphaFold 2 run on its own searches. Treat the results as a second opinion, not a replacement for AlphaFold 3.

It needs the site's AlphaFold 2 parameters. If they are not set, or files are missing, the planner says so and the screen does not start.

<!-- staff -->
Administrators set the AlphaFold 2 parameters folder on the Setup tab, under **AlphaFold 2 parameters (administrators)**: see [Setup](alphapulldown/setup#af2-weights). The folder must hold the multimer v3 files; the AlphaFold 2.3.1 folder does not have them.
<!-- /staff -->

## Screens of this bait {#results}
Each screen lists its name, when it started (dd/MM/yyyy HH:mm), how many folds are done of those to run, and how many are running, failed (including out of memory) and stopped. A screen that is still going also shows the time left for the folds still waiting or running, for example "about 2.1 hours left (slow case 4 hours)".

**Where the times come from.** When all the jobs of a screen have ended, each fold's length, run time and outcome (finished, out of memory, failed) is copied once into the shared speed statistics, without any name, user or project. Folds that were skipped, and jobs that failed in their own set-up, are not counted.

Under a screen, each batch that did not finish shows its Slurm job, its state in words (out of memory, out of time, failed, cancelled and so on), when it ended, how many folds were left and why. A fold that failed shows the last line of its own log under its state in the results table, and **Why it failed** in its details. When a batch of folds does not finish (failed, out of memory or stopped), a red line under the screen says which batch and Slurm job, how many folds were not finished, and why: the last error line from the fold's log (or from Slurm's error file). So **Stopped** or **Failed** always comes with a reason. If you cannot fix it yourself, send that line to facility staff.

On a finished screen, **Continue the N stopped folds** puts into new jobs the folds that are **Stopped**: those a job left behind (it ran out of time or was cancelled) or whose job was never sent. Folds that are complete are never done again.

When a finished screen has failed folds, **Run the N failed folds again** appears next to **Continue the N stopped folds**. It sends only the failed folds as new jobs; folds that are done are never made again, and the screen shows their results as the new jobs finish. Only the person who made the screen, an administrator or a developer can use it.

The results are open as soon as the page opens; there is nothing to expand. When a bait has several screens, the newest with finished folds is shown; **Show results** on another screen switches to it.

The table has one row per fold: the candidate (accession) and protein name, the fold (point at it to see the exact chains and copies), the residues and the state (Waiting, Running, Done, Failed, Out of memory, Stopped, Too big skipped). It is sorted best first by **Interface ipTM**: the best ipTM between the bait's chains and the candidate's chains. Unlike the whole-complex ipTM, it can be compared between folds of different sizes. Click a column's up or down button to sort by that column instead; your choice is kept.

| Column | Meaning |
|---|---|
| Interface ipTM | The best ipTM over the pairs of a bait chain and a candidate chain (the two directions averaged). Use this number to compare folds of different sizes |
| ABCFold | Empty for a fold that was not sent to ABCFold. Otherwise the state of its ABCFold job (waiting, running, done, failed and so on); when it is done, the ipTM and pTM of its best model; when it failed, a short reason. It follows the job by itself while it runs. It has two sort buttons like the other columns |
| ipSAE and pDockQ2 | Two further interface scores: AlphaJudge's interface values |
| Interface PAE min | The smallest predicted aligned error between a bait chain and a candidate chain, in Å. Lower is better |
| ipTM and pTM of the whole complex | The whole-complex ipTM depends on the size of the complex: do not compare it between folds of different sizes |

Every column has two sort buttons. You can filter by state, search by accession or name, hide the controls and **Download as CSV**.

**The ABCFold result of a fold.** Click the ABCFold column, or the fold's name, to open the fold's details. Below the screen scores is **Result from ABCFold**: the models ranked with their scores (ipTM, pTM, ranking score, pLDDT and interface ipTM), the 3D view of the model you choose, the button that opens ABCFold's report in a new tab, a box with the reason if it failed, and the logs. **Close** hides it, and **Show the ABCFold result** brings it back. The same result is still in the Modelling tab.

**Send results to ABCFold.** Every finished result has a tick box in the **Send** column. **Send to ABCFold (n ticked)**, next to **Download as CSV**, sends all the ticked results at once, with AlphaFold 3, 1 seed and templates on, as one modelling run named after the screen followed by "(chosen)". You can send any number, and no question is asked first. Your ticks are remembered. The run appears on the [Modelling](alphapulldown/modelling#results) tab.

### The best folds for ABCFold {#best}
When a screen has ended, its best folds are sent to ABCFold (AlphaFold 3) by themselves: the finished results with an interface ipTM of at least 0.6, the 10 best of them. If fewer pass, fewer are sent; if none pass, none are sent.

This part lists those folds with their place and interface ipTM, and says when they were sent, automatically or by hand. **Send the best to ABCFold** sends them again at any time, as a new run each time.

The automatic sending happens once for each screen, the next time the person who made the screen opens the page after it has ended. Nothing is sent while nobody has the page open. **Run the N failed folds again** does not send them again. Whether this part is open or closed is remembered.

### Open in Moorhen {#open-in-moorhen}
These buttons show only to people who have the Moorhen module.
- **Open the ticked in Moorhen**, on the screen results and on the [Summary](alphapulldown/summary) table: opens the finished folds you ticked, with the same tick boxes as **Send**.
- **Open this model in Moorhen** and **Open the N loaded in Moorhen**: on the Summary, with the 10 best folds in 3D.
- **Open in Moorhen**, next to **Download the model** in an opened [job](alphapulldown/modelling#structure): opens the model shown.

The same browser tab goes to the Moorhen page, and the models are added to the chosen project. You can open at most 50 models at once, 200 MB together; the page says so if you chose too many. If Moorhen refuses, its reason shows next to the button. "Update Moorhen" shows when the installed Moorhen is too old for this.

**The graph.** Above the table is a graph with one strip per score, the pairs in the same order as the table (best first unless you sort otherwise). Under **Show on the graph** each score is a tick box: Interface ipTM, ipSAE, pDockQ2, Interface PAE min (lower is better), ipTM, pTM, Ranking score, AlphaJudge meta score, LIS, iLIS, pDockQ, Interface PAE mean (lower is better), Interface pLDDT, Interface ipTM mean and Fraction disordered. Only the scores your results have are offered. Interface ipTM, ipSAE, pDockQ2 and Interface PAE min are ticked to start with, and your ticks are kept. Each strip has its own scale, so the scores are not compared with each other.

Point at a bar to see the pair's values. Click a bar, or the candidate's name in the table, to open that result: all its scores, the AlphaJudge values and **Download the model**.

**The screen shows scores only. It does not say which candidates are real.** The AlphaFold 3 authors' rules of thumb for ipTM (above 0.8 confident, below 0.6 likely failed) are for the whole-complex ipTM of one fold; they are not a cut-off for the interface ipTM.

Your chosen list, choices of what to fold, size limit and options, open screen, filter, search and sorting are remembered for you.

## What comes next {#not-built}
Shortlisting and further modelling are on the [Modelling](alphapulldown/modelling#shortlist) tab. The ranked results are on the [Summary](alphapulldown/summary) tab.
