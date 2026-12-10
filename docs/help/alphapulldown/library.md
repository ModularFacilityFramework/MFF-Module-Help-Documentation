---
title: Library
audience: all
updated: 10/12/2026
---

The Library holds UniProt proteomes. There is one copy of each, shared by everyone, so a proteome someone else downloaded is already there for you.

## Before you start {#before-you-start}
- Everyone who can see the tab can search and read.
- Only staff can download a proteome. Everyone else can look, search UniProt and open the ID card; the buttons are replaced by a short note. If a proteome you need is missing, ask staff.

## The Proteomes table {#table}
One table lists, each once: the proteomes suggested here, the organisms EMBL covers, everything the library already holds, and what you search for. **Click a row** to open its ID card.

| Column | Meaning |
|---|---|
| Organism | The name. The **EMBL** mark means EMBL has precomputed AlphaPulldown features for it (AlphaFold 2 ones: they do not replace the AlphaFold 3 ones this module will use). When a species has more than one proteome (for example two strains), each says **one of 2 proteomes of this species**, with its strain and protein count under the name |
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
- **High BUSCO duplication**: there may be duplicated or merged sequences.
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
For a proteome that is in the library, its ID card also shows each release held, when it was downloaded, its size, its checksums, the feature sets built from it, counts of locations and keywords, and under **For your methods** a text you can copy into a paper. Where counts say *curated* and *automatic*, they mean from reviewed and from unreviewed entries.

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
Computes the input features (sequence search, MSA, and templates) for **every protein** of a downloaded proteome into the shared library, so that nobody has to compute them again. Press **Precompute features** in the proteome's row, or open its ID window. Only people given **Library: precompute features** on MFF's Access page (Setup → Preferences → Access) see it; developers and administrators always do.

Before you start you see how many proteins there are, how many are already done, and an **estimate** of time and disk space. A "rough guess" means nothing has been measured here yet. Choose **all proteins** or **reviewed only**. **Timing test (20 proteins)** runs 20 proteins of different lengths, to get real figures first.

This is a facility service for everyone. The work runs as cluster jobs under the facility's service account, with settings chosen by the facility. The log records who started, stopped or resumed it, and anyone with this right can stop or resume any run. You can leave the page.

**Other work goes first.** Precompute jobs run in the low-priority queue **bulk**. When someone else's job needs the room, one of them is stopped and put back in the queue; it starts again by itself later. Proteins already done are skipped. Only the protein that was being searched at that moment is started again, and nothing half-written is kept. This is normal, not a failure: you do not need to press anything.

A finished feature file is never deleted, so a protein's searches are not computed again. Redo templates (Genetic databases tab) replaces a file with one that has the same searches and newer templates.

**Templates up to** is filled in with the date of the proteome's existing set of features (the one with most features) if there is one, otherwise with today (not the date in your Setup). Change it before starting if you need another; another date starts a separate set of features. Resume keeps the run's date.

- **Stop** cancels the jobs. Finished proteins are kept; half-done ones are thrown away.
- **Resume** does only the missing and failed proteins, including ones that failed three times. Use it after a stop, or when the run has stopped restarting by itself.
- A protein already done with the same databases is skipped.
- If the cluster does not accept the job, you see why and nothing is started. Ask staff.

**Jobs are sent a few at a time.** At most 25 jobs of a run wait in the cluster queue at once. The others show as **still to send** and are sent as earlier ones start (checked every minute). This keeps other runs' jobs, and retries, from waiting behind hundreds of jobs.

**Software set-up.** A job that cannot set up its software environment tries again 3 times, then is put back in the queue (up to 3 times) instead of failing at once. If it still fails, the run page shows **Stopped before searching:** with the reason.

**Starting again by itself.** If a run stops with proteins left (jobs killed, a computer lost, a job out of time, a failed search), it starts again by itself within about ten minutes and searches only the proteins that do not have features yet. The log shows **auto-resumed** with how many proteins were left. It does not do this:
- for a run somebody stopped: that one waits for **Resume**;
- after three automatic restarts in a row that brought no new protein: it then waits for somebody to press **Resume**.

One protein failing does not fail the rest: the other proteins of the same job are searched as usual, and the job ends as completed.

Updating the PDB structures does not stop a precompute run from continuing or being resumed. Features made before the update can have their templates redone on the [Genetic databases](alphapulldown/databases#redo-templates) tab.

## Progress, statistics and log {#precompute-log}
The row and the ID window show two counts. **Proteins**: done, in progress, waiting (or left, once the run is not going) and failed; each protein is counted once. **SLURM jobs** (while the run is going): how many are running and queued, and about how many proteins each job does. A job works through its proteins one after another, so the number of proteins in progress is about the number of running jobs, including jobs that are still starting up. The window also shows times per protein (average, median, slowest, by length), CPU-hours, disk used, failed proteins with their reason, every protein with its job, and who started, stopped or resumed. **Download the log (CSV)** keeps all of it.

When jobs have given way to other work, the SLURM jobs line ends with **put back in the queue N times** and the statistics show **Gave way**. In the list of proteins, one that was cut off and waits to be searched again shows **requeued**. None of these count as failed. The **Estimated end** moves later while jobs are waiting.

While a run is going the window shows **Running for** (since it was last started or resumed) and **Estimated end**, with the time left. The estimate adds up the proteins each job still has to do, with as many jobs at once as are running now, and moves as jobs and proteins finish. Once 10 proteins are done it uses this run's own times (the median for each length group). Before that it says it is still an initial estimate (from earlier searches here) or an initial guess (15 minutes per protein). Early estimates are rough: short proteins finish first. The cluster being busier or freer later also changes it.

### Failed proteins {#failed}
A protein whose search failed is listed under **Failed proteins** with the reason (the last lines of its error). It is tried again soon, while the run goes on, and the log says **retried**: with twice the memory after the first failure and four times after the second. After three failures it shows **Failed 3 times; it is not tried again by itself**; press **Resume** to try it once more. If it keeps failing, tell staff and give them the reason shown.
