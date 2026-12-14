---
title: Modelling (ABCFold)
audience: all
updated: 14/12/2026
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
- Tick one or more engines: AlphaFold 3, Boltz, Chai-1, OpenFold 3, Protenix.
- **Seeds**: 1 to 20.
- **Templates**: used only when AlphaFold 3 is the only engine; otherwise the box is greyed.
- **Also model the shortlists of**, under the engine ticks, lists the other screens of this bait. Tick any to send their shortlists too. One run is made per screen, each with every engine ticked, all in one click; the button then reads **Model the N shortlists**. A screen with an empty shortlist is named in a warning and skipped: a screen with no fold on its shortlist cannot be modelled, so tick folds under **On the list** first.

A line shows the number of folds × engines × seeds, and how many proteins have no stored features (ABCFold then searches for them itself). Press **Model the shortlist**.

## Modelling runs {#results}
One row per run, with how many jobs are done, running, waiting and failed, and the buttons **Show results**, **Stop**, **Delete** and **Send the unsent again**.

ABCFold runs a few of your jobs at a time and queues the rest, so a big run takes hours. It keeps going when you close the browser. Opening the tab brings the list up to date and sends the jobs not yet sent.

The results table can be sorted and downloaded as CSV. For each engine it gives the interface ipTM, the ipTM and the ranking score, next to the screen's interface ipTM. The interface ipTM of a model with several chains is only a guide: ABCFold has checked these values on a single chain only.

**Stop** stops the whole run: it drops the jobs not yet sent to ABCFold, cancels every job still waiting in ABCFold's queue, and then cancels on the cluster the jobs ABCFold had already started. A job that has finished, or is just finishing, is left as it is. **Delete** only removes the run from this list; its jobs stay in ABCFold.

## Messages you may see {#messages}
| Message | What to do |
|---|---|
| Choose at least one engine | Tick an engine |
| The shortlist is empty | Add folds, or relax the limits |
| A run holds at most 200 folds | Make the shortlist smaller |
| It is not known whether the ABCFold module took this job. Look in its Results before sending it again. | Check ABCFold's Results first, so that the job is not run twice |
