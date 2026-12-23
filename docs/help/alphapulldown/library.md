---
title: Library
audience: all
updated: 23/12/2026
---

The Library holds UniProt proteomes. There is one copy of each, shared by everyone, so a proteome someone else downloaded is already there for you.

## Precompute progress {#precompute-progress}
At the top of the page, people who may precompute features see a block with every precompute run that is going now or ended in the last 7 days. A run is a set of searches that builds the features of a proteome, or the redo of its templates. When none is going it says "No precompute is running."

One line for each run:
- **Proteome**: click the name or the row to open the proteome's card.
- **State**: where the run stands.
- **Proteins done**: a bar and "n of N (x%)".
- **Failed**: how many proteins failed.
- **Slurm batches**: a batch now holds exactly one protein, so these count proteins: how many are being searched now (running), in the cluster queue (waiting) and done. A run can have thousands of them.
- **Rate**: proteins per hour. For a run that is going it counts what ended in the last hour; for a run that has ended it is the average over the whole run. It stays blank until two proteins are done and two minutes have passed.
- **Estimated finish**: the date and time, and how long is left. It is shown only for a run that is going. The first figure is a guess until enough proteins are done.
- **Started**: when the run started, and when it ended for a run that has ended.

Under a run, the proteins that failed are listed by what they said ("3 failed: ..."). Then, if it happened, how often a job was ended because its computer restarted, with the last time and the work lost; that job is sent again by itself. Then comes Slurm's own problem line.

### Clear a message {#clear-message}
Each of these lines has its own small **Clear** button. Clear hides this one message line for everybody, at once, with no question, and it stays hidden after a reload. The counts in the columns (Failed and the rest), the jobs and the history are not changed. The line shows again if something new happens: a failure line when its number grows, the preempted line when its count grows, the Slurm line when its text changes. Anyone who can see the table can clear.

Every column has the two sort buttons, and your choice is kept. The block refreshes by itself every 15 seconds while a run is going, and every minute otherwise.

## Feature sets {#feature-sets}
A **feature set** is the shared store of features (the sequence searches and templates) that a proteome's proteins are held in. On a proteome's ID card, under **Feature set status**, a table has one row for each set the proteome's proteins are found in:

| Column | Meaning |
|---|---|
| Feature set | The name of the shared store |
| MSA method | The search program that made the set: jackhmmer, or MMseqs2 once it is installed. The store keeps a separate folder for each method, so the two never mix |
| Set made | The date the set was made (day month year) |
| Proteins | How many of the proteome's proteins the set holds |
| Template cut-off | The date templates may go up to; a protein can have its own, which then reads "Each protein its own" |
| Built with | The software it was made with |
| Databases | The sequence databases it was made with |

Features are only reused when the method, the software and the sequence databases are the same. A run built with one method never uses the other method's features in their place: it builds its own set if it is missing. The **MSA sets** column of the protein lists says which method's set each protein has and when it was made. See [MSA method](alphapulldown/alphapulldown#msa-method).

## Before you start {#before-you-start}
- Everyone who can see the tab can search and read.
- Only staff can download a proteome. Everyone else can look, search UniProt and open the ID card; the buttons are replaced by a short note. If a proteome you need is missing, ask staff.

## The Proteomes table {#table}
One table lists, each once: the proteomes suggested here, the organisms EMBL covers, everything the library already holds, and what you search for. **Click a row** to open its ID card.

| Column | Meaning |
|---|---|
| Organism | The name. The **EMBL** mark means EMBL has precomputed AlphaPulldown features for it (AlphaFold 2 ones: they do not replace the AlphaFold 3 ones this module will use). |
| Proteome | Its UniProt id, starting with UP |
| Reviewed, unreviewed | How many proteins of each kind, with a suggested set where there is one |
| Size | For a downloaded proteome, the space its sequence files take (**on disk**). Otherwise an **estimate**, because UniProt does not give the size of a download |
| Status | What the library has of it |

| Status says | It means |
|---|---|
| Not downloaded | The library does not have it |
| Downloading… | Under way |
| Up to date (release) | The library has UniProt's current release |
| New release available (have X) | UniProt has a newer release |
| Downloaded without isoforms / with isoforms | The library has the other version only |
| Downloaded (release) | Held, but UniProt could not be asked which release is current |
| Reviewed entries only (release) | An older copy holding only the reviewed proteins |

The table starts sorted by organism. Use the sort buttons for another order; your choice is remembered.

**Size** sorts by the number of bytes. **Reviewed, unreviewed** sorts by the reviewed count, then the unreviewed one.

## Finding a proteome {#find}
- Type in the search box to narrow the table by organism name, strain, taxon id or proteome id.
- Press **Search UniProt** to look further. The list then shows every reference proteome that matches the words; all words must match (for example "pseudomonas" lists the 700 or more reference ones). A line says how many proteomes match, how many are loaded and how many are shown.
- **Show 200 more** loads the other proteomes: those that are not reference proteomes, then the excluded ones.
- Reference proteomes come first, then by name. The **Type** column (Reference, Other, Excluded) sorts them.
- Typing more words in the search box narrows the loaded list at once, without searching again: for example search "pseudomonas", then type "pao1".
- Your search is kept: after a reload it is asked again.
- **Show all** clears the search.

## Warnings {#warnings}
Warnings are written under a proteome's row and on its ID card. They tell you what to expect and never stop a download.

- **Not a reference proteome**: its annotation may be thinner.
- **No or few reviewed entries**: functions and locations are mostly automatic.
- **Held only as sequences (UniParc)**: no gene names, descriptions or annotation.
- **Low BUSCO completeness**: some proteins are probably missing.
- **Contains gene duplications**: a high share of BUSCO marker genes is present in 2 or more copies in this proteome. It does not mean the proteome itself is duplicated. Hover over it to see how many ("n of total, x%").
- **Redundant** or **excluded** by UniProt: check why before using it.
- **Very large** (20,000 proteins or more): building features for all of it later would take a long time.

## Downloading {#download}
Downloading is for staff only. Others see "Only staff can download proteomes." where the button would be.

Press the button once. The download starts at once, whatever the size, and goes on if you leave the page.

In the table, the button is left out when it would only repeat the Status column (for example **Up to date**).

| The button says | It means |
|---|---|
| Download | The library does not have it |
| Downloading… | Under way; wait for it |
| Up to date (release) | The library has UniProt's current release |
| Download new release X (have Y) | UniProt has a newer release |
| Download with isoforms / without isoforms | The library has the other version only |
| Download current release (have Y) | UniProt could not be asked which release is current |

- At most 3 of your downloads run at once (8 for everyone together), and you can start 40 in 24 hours. Beyond that the button says why; try again later.
- A new release is added next to the old one. Nothing is overwritten.
- All entries are downloaded; reviewed ones are also kept as a separate file when there are any.
- The **Downloads** section shows progress, for everyone's downloads.
- By default there is one sequence per gene. To add the alternative versions, open an ID card and tick **Include isoforms**. The tick stays on, also for the status and buttons in the table, until you untick it.

## The ID card {#id-card}
Click a proteome's row (or its name) to open its ID card in a window over the table. Close it with **✕** or the **Esc** key.

The card shows organism and lineage, genome assembly, numbers of proteins (reviewed, unreviewed, named "Uncharacterized"), BUSCO, how well the proteins are supported, and UniProt's annotation scores.

## What the library holds {#held}
For a proteome that is in the library, its ID card also shows each release held, when it was downloaded, its size, its checksums, its **Feature set** (see [Feature sets](#feature-sets)), counts of locations and keywords, and under **For your methods** a text you can copy into a paper. Where counts say *curated* and *automatic*, they mean from reviewed and from unreviewed entries.

## If something goes wrong {#problems}
- **The download failed: …** The reason is under the button. Staff can press **Download** again.
- **Interrupted**: MFF was restarted during the download. Staff can press **Start again**; it begins from the start.
- A warning that a folder is **not set**: tell facility staff. You can still search and read ID cards.
- **UniProt did not answer**: try again later. Proteomes already in the library stay listed.

<!-- staff -->
## For staff {#for-staff}
- **Remove this release** on the ID card deletes that release for everyone. Features already computed from it are kept. It is greyed while a project uses its proteins. Only developers and administrators have the button.
- A folder that is not set must be put into MFF's configuration by whoever runs the server, followed by a restart. The warning on the page names the setting.
<!-- /staff -->

## Precompute features {#precompute}
Computes the input features (sequence search, MSA, and templates) for **every protein** of a downloaded proteome into the shared library, so that nobody has to compute them again. Press **Precompute features** in the proteome's row, or open its ID window. The panel has **Run**, **Cancel not running**, **Cancel all** and **Restart**, and the **MSA method** choice (shown while the proteome has no run yet): see [MSA method](alphapulldown/alphapulldown#msa-method). Only people given **Library: precompute features** on MFF's Access page (Setup → Preferences → Access) see it; developers and administrators always do.

Before you start you see how many proteins there are, how many are already done, and an **estimate** of time and disk space. A "rough guess" means nothing has been measured here yet. Choose **all proteins** or **reviewed only**. **Timing test (20 proteins)** runs 20 proteins of different lengths, to get real figures first.

- A protein whose sequence has already been searched anywhere in the shared library is not searched again, whichever proteome or template date it was searched for. Its features are copied into the shared store instead.
- Before you start, the "Proteins" line shows: how many there are, how many are already done for this proteome, how many were found in other feature sets (they will be copied, not searched again), and how many are left to search. If nothing is left to search, the button reads "Copy N proteins": it only copies, no cluster job is sent. A large number takes a few minutes, and the run says how many are still being copied.
- While a run waits or runs, proteins that get finished elsewhere are copied in too, and its jobs skip them.
- Features are only reused when they were made with the same software and sequence databases, and their templates are not newer than your "Templates up to" date. If you choose an early date on purpose, newer features are not used and those proteins are searched.

This is a facility service for everyone. The work runs as cluster jobs under the facility's service account, with settings chosen by the facility. The log records who started, cancelled or restarted it, and anyone with this right can cancel or restart any run. You can leave the page.

**One protein, one job.** The features of a proteome are searched one protein per cluster job: a job does one protein and ends. If a job is cut off (for example a node restarts), only that one protein's search is lost, and the module sends it again by itself. Finished proteins are never searched again. A job that was lost with its computer, or that someone sent by hand, is handled as described under the progress and log heading below.

**Other work does not push it out.** The jobs run in partitions where other users' jobs do not take their place. A search that has started is left to finish; only a node restart ends it.

A finished feature file is never deleted, so a protein's searches are not computed again. Redo templates (Genetic databases tab) replaces a file with one that has the same searches and newer templates.

**Templates up to** is filled in with today's date. Change it before starting if you need another. The date applies to the templates of proteins searched now. Proteins already in the store keep their own date; Redo templates refreshes them without redoing the search. Restart keeps the run's date.

- **Cancel not running** drops what is not sent yet and cancels only the jobs Slurm still has waiting. Jobs that are running finish and keep their features. The run says "Stopping: N still running, they will finish", and later **Stopped**.
- **Cancel all** cancels every job, the running ones too. The proteins they were searching are lost; finished proteins are kept. A job somebody sent again by hand (with its batch's submit.sh) is not cancelled: the page says so, and that job has to be stopped in Slurm.
- **Restart** (it used to be called Resume) does only the missing and failed proteins, and keeps every finished one. It shows when the run is not going. After a cancel there is no Restart until Slurm says every job of the run has ended. If Restart fails, it says why and leaves the run as it was, so you can press it again. A run that was made earlier as one big job is ended and goes on with one job for each protein.
- There is no confirmation question for any of these buttons.
- Features are kept in one shared store, found by the protein's sequence. A protein anybody has already searched with the same databases (in a precompute, an MSA run or ABCFold, under any name or proteome) is never searched again.
- If the cluster does not accept the job, you see why and nothing is started. Ask staff.

**Jobs are sent a few at a time.** At most 200 of these jobs are in Slurm together (waiting or running); Slurm queues what does not fit. The others show as **still to send** and follow, every minute, as room comes. The jobs go to the site's own search partitions and each asks for 4 CPUs. If Slurm's queue cannot be read, nothing is sent and the run says so.

**Each sequence is searched once.** A job claims the sequence in the shared store before it searches. A job that finds another job already searching the same sequence waits, and counts the protein done when the features appear, so a protein can stay **still to send** for a while without anything being wrong.

**Runs go in turn.** If two proteomes are started, the earlier run's jobs that are not sent yet get their places first. The later run does not wait until the earlier one has finished: it takes the free places, with 200 jobs in Slurm in all, so a second precompute can start while the first is still running its last jobs.

**Shortest proteins first.** A proteome's proteins are sent shortest first, one Slurm job each (the page still calls a job a "batch" in places; a batch now holds exactly one protein). So short proteins finish first, and the long ones come last and take longest. Memory is asked for by the protein's length, as below.

**Software set-up.** A job that cannot set up its software environment looks again 3 times. If it still fails, the run page shows **Stopped before searching:** with the reason.

**A failed protein is tried once more.** When a protein's search fails, it is tried again by itself, in a job of its own, while the other proteins carry on. If it ran out of memory, the second try asks for twice the memory (at least 160 GB, at most 600 GB). A protein that ran over its time limit is not tried again. Preempted jobs, and jobs lost with their computer, are sent again by themselves (see above). A cancelled job is not sent again by itself, and a stopped or failed run does not restart by itself. Press **Restart** when the run's jobs have all ended: it searches the proteins that are still failed.

**Memory by length.** The memory per protein set in Setup is used for proteins under 1,000 residues. A job holds one protein, so its memory is the one for that protein's length: a protein of 1,000 residues or more asks for at least 160 GB, from 2,000 residues at least 256 GB, and from 3,000 residues at least 384 GB. Proteins with very many relatives can need a lot of memory even when they are short.

One protein failing does not affect the others: each protein is searched in its own job.

Updating the PDB structures does not stop a precompute run from continuing or being restarted. Features made before the update can have their templates redone on the [Genetic databases](alphapulldown/databases#redo-templates) tab.

## Progress, statistics and log {#precompute-log}
The row and the ID window show two counts. **Proteins**: done, in progress, waiting (or left, once the run is not going) and failed; each protein is counted once. **SLURM jobs** (while the run is going), counted per protein, because one job is one protein: **running** is the proteins being searched now, **waiting** the ones in the cluster queue, and **to send** the ones not sent yet, because at most 200 are in Slurm together. It counts every Slurm job of the run, whoever sent it, including a batch someone sent again by hand with its submit.sh. It adds **K of them sent by hand** when there are such jobs, and **preempted by other work N times** if that happened (these partitions never preempt, so it should normally not appear). The number of proteins in progress is about the number of running jobs, including jobs that are still starting up. The window also shows times per protein (average, median, slowest, by length), CPU-hours, disk used, failed proteins with their reason, every protein with its job, and who started, stopped or resumed. **Download the log (CSV)** keeps all of it.

A job that ended because its computer restarted (the line says it ended with NODE_FAIL), or that Slurm preempted (which these partitions should not do), has ended at once; the page does not show it as queued again. The module sends it again as a new job (the log says **sent again**, with the old job id). Only that one protein's search time counts as lost. The protein is not a failure: it is shown as left, its attempt reads **interrupted**, and it is searched again from the beginning. A job sent by hand is not sent again by the module: its batch waits for **Restart**. Only runs sent before version 0.1.118 can still show **Gave way** or **requeued**. The **Estimated end** moves later while jobs are waiting.

**Statistics** has a **Preempted** row: how many times Slurm stopped this run's jobs for other work, and the searching that was lost. This should normally be 0 now. The **Put back in the queue** row is for runs of earlier versions, which put a stopped job back in the queue.

While a run is going the window shows **Running for** (since it was last started or restarted) and **Estimated end**, with the time left. The estimate adds up the proteins each job still has to do, with as many jobs at once as are running now, and moves as jobs and proteins finish. Once 10 proteins are done it uses this run's own times: each open protein gets the time of the finished proteins of this run nearest to it in length (up to 30 of them). The note under the estimate names, for the shortest, a middle and the longest open protein, the time used and how many finished proteins, of which lengths, it rests on. Before that it says it is still an initial estimate (from earlier searches here) or an initial guess (15 minutes per protein). Early estimates are rough: short proteins finish first. The cluster being busier or freer later also changes it.

### Slurm jobs of the open batches {#batches}
The run window lists **Slurm jobs of the N batches still open**: one row per batch that still has proteins to do (a batch is now one protein). Each row shows the proteins left, the longest protein (residues) and the time expected for that length, the Slurm state (running, queued, preempted by other work, sent by hand, …), the job id, the computer (node), when it started, how many times it was preempted and when last, and the searching those preemptions lost.

Jobs of the run that Slurm has but that are not tied to a batch yet are listed under the table. A job ties itself to a batch when it starts its first protein. If Slurm's queue cannot be read, the page still follows each batch in the job its own files name. Staff see every job; everyone else sees only the jobs their own account can see.

### Failed proteins {#failed}
A protein whose search failed, or whose job ran out of memory, is listed under **Failed proteins** with its length and why it failed: **Out of memory: …** or **Failed: exit N, …**, with the memory the job asked for, the most it used, and how the search program ended. **exit 137** means the program was killed, usually for lack of memory. **tried twice** means the second try failed too. Staff and the run's owner also see the computer it ran on. A protein whose job was preempted or lost its computer is not listed here: it is shown as left and searched again.

A failed protein is tried once more by itself (see [Precompute features](#precompute)); a protein that ran over its time limit is not. While a second try is going on, the run page says how many proteins are being tried once more, and they are not counted as failed. When the run's jobs have all ended, press **Restart** (missing and failed only) to search the ones that are still failed. Restart asks for the same memory as a first search, and a protein that runs out again is once more tried with twice as much. If it still runs out, ask an administrator to raise the memory per protein in Setup. For a long protein the new value only helps if it is above the minimum for its length. If a protein keeps failing, tell staff and give them the reason shown.
