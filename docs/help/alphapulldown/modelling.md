---
title: Modelling (ABCFold)
audience: all
updated: 23/12/2026
---

This tab takes the promising folds of a screen further with ABCFold. It opens once the bait is confirmed. Pick one of the bait's screens that has at least one finished fold; your choice is remembered for each bait.

## Shortlist {#shortlist}
| Field | Starts at | Meaning |
|---|---|---|
| Least ipTM | 0.6 | The lowest whole-complex ipTM a fold may have; empty means no limit |
| Least ipSAE | empty | The lowest ipSAE; empty means no limit |
| Least pDockQ2 | 0.23 | The lowest pDockQ2; empty means no limit |
| Most interface PAE (Å) | empty | The highest interface PAE; empty means no limit |
| Keep the best | 20 | How many folds go on, a whole number from 1 to 200 |
| One fold per candidate | on | Keep only one fold of each candidate |

The finished folds that pass the limits are ranked by how they stand among all folds of the screen on interface ipTM, ipSAE, pDockQ2 and interface PAE. The rank on each score is taken and the ranks are averaged, so no single score decides. The best ones go on.

The table lists every finished fold with an **On the list** box, so you can add or remove folds by hand, and a **Why not** column saying which limit a fold fails. Controls (folds of the bait alone or of a candidate alone) are never listed. Every change is saved at once; you need write access to the project.

## Model the shortlist {#engines}
Press **Model the shortlist...** to open a window with the engines, seeds, templates and the other choices below; **Model the shortlist** at the bottom starts it. The Shortlist, the modelling results and the other long lists on this page have a search box above them that filters as you type and is remembered for you.
- Tick one or more engines: AlphaFold 3, Boltz, Chai-1, OpenFold 3, Protenix.
- **Seeds**: 1 to 20.
- **Templates**: used only when AlphaFold 3 is the only engine; otherwise the box is greyed.
- **Also model the shortlists of**, under the engine ticks, lists the other screens of this bait. Tick any to send their shortlists too. One run is made per screen, each with every engine ticked, all in one click; the button then reads **Model the N shortlists**. A screen with an empty shortlist is named in a warning and skipped: a screen with no fold on its shortlist cannot be modelled, so tick folds under **On the list** first.

The window also has the **MSA method** choice (jackhmmer, or MMseqs2 once it is installed): see [MSA method](alphapulldown/alphapulldown#msa-method). The run keeps the method and the feature set it used and sends them to ABCFold, so ABCFold's report shows them. A line shows the number of folds × engines × seeds, and how many proteins have no stored features (ABCFold then searches for them itself). Press **Model the shortlist**.

## Modelling runs {#results}
One row per run, with how many jobs are done, running, waiting and failed, and the buttons **Show results**, **Cancel not running**, **Cancel all**, **Delete** and **Send the unsent again**. The line also says " · MSA method: jackhmmer" (the method whose features the run used).

ABCFold runs a few of your jobs at a time and queues the rest, so a big run takes hours. It keeps going when you close the browser. Opening the tab brings the list up to date and sends the jobs not yet sent.

Each run's line also says where its folds came from: the shortlist, ticked by hand, the best folds sent by hand, or the best folds sent automatically (see [The best folds for ABCFold](alphapulldown/alphapulldown#best)).

The results table can be sorted and downloaded as CSV. For each engine it gives the interface ipTM, the ipTM and the ranking score, next to the screen's interface ipTM. **Place on the screen** is the fold's place among all finished folds of the screen by interface ipTM (1 is the best). The interface ipTM of a model with several chains is only a guide: ABCFold has checked these values on a single chain only.

The old **Stop** is now two buttons, and your choice is passed on to ABCFold. **Cancel not running** drops the jobs not yet sent to ABCFold and cancels what is still waiting; the jobs that are running finish. **Cancel all** also cancels the jobs ABCFold had already started, the running ones too. A job that has finished, or is just finishing, is left as it is. Neither asks a question first. Only people who may change the run see them. **Delete** only removes the run from this list; its jobs stay in ABCFold.

### Open a job to see its models {#models}
In a run's results table, press **Open** on a row. Everything about that fold's modelling job shows right here: you never have to go to the ABCFold module.

The **Models** table lists every model each engine made for the fold: engine, seed, sample, interface ipTM, ipTM, pTM, ranking score and pLDDT. The best model of each engine is marked "best"; "clash" means atoms of that model are too close together. Sort any column with its two buttons. Click a row to show that model's structure below.

**Open the ABCFold report in a new tab** opens ABCFold's report for the job. A fresh link is asked for each time; if the job has no report, a message says so.

### Structure {#structure}
The model is shown in MFF's structure viewer: the model's see-through surface (about 35 % transparent) with the backbone trace inside it. Above it are **Colour by** (Chain, pLDDT confidence, or B-factor), **Surface** (on or off) and **Reset view**. Drag to turn the model, scroll to zoom, and drag with the right button to move it. Your choice of colour and surface is remembered. It needs MFF-core 0.1.409 or later. The same viewer is used under a fold on the Screen tab and for the best folds on the Summary tab.

**Download the model** saves the model file to your computer, to open in a viewer of your choice. With the Moorhen module, **Open in Moorhen** next to it opens the model shown in Moorhen (see [Open in Moorhen](alphapulldown/alphapulldown#open-in-moorhen)). Your choice of colour is remembered.

### ABCFold report {#report}
ABCFold's own HTML report of the job is shown right here, in the job's details. It appears when the job is done; before that the section says the report comes when the job has finished, and it says "No report yet." if ABCFold has none. **Open the ABCFold report in a new tab** is still there for a full-size view.

### Logs {#logs}
**Output log** and **Error log** show the end of the job's output and error files (the last 256 KB). A job that did not finish also shows the stage where it stopped, its exit code and the reason, above the Models table. In the list of jobs, a job that ended badly shows the reason under its state; opening it shows **This job did not finish** with the stage it stopped at, ABCFold's reason and the exit code.

## Messages you may see {#messages}
| Message | What to do |
|---|---|
| Choose at least one engine | Tick an engine |
| The shortlist is empty | Add folds, or relax the limits |
| A run holds at most 200 folds | Make the shortlist smaller |
| It is not known whether the ABCFold module took this job. Look in its Results before sending it again. | Check ABCFold's Results first, so that the job is not run twice |
