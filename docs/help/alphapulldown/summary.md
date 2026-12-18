---
title: Summary
audience: all
updated: 16/12/2026
---

This tab ranks the finished folds of a screen, with the results of your modelling runs beside them. It opens once the bait is confirmed. Pick one of the bait's screens that has a finished fold; your choice is remembered for each bait.

It shows stored numbers only: open the [Modelling](alphapulldown/modelling#results) tab to bring running jobs up to date.

## Above the table
Three parts, each with **Show** and **Hide**, which are remembered.

### Graphs of the scores {#graphs}
- How the interface ipTM is spread over the finished folds, with the 0.6 cut-off.
- Interface ipTM against ipSAE, with the best folds in the main colour.
- The best folds side by side.

Point at a bar or a point to see its numbers.

### The 10 best folds in 3D {#models}
The 10 best folds by interface ipTM are loaded in MFF's structure viewer (a see-through surface with the backbone inside; **Colour by**, **Surface** and **Reset view** above it, remembered for you), the same one as on the [Modelling](alphapulldown/modelling#structure) tab. Choose the fold in the drop-down, and drag to turn it. If you have the Moorhen module, **Open this model in Moorhen** opens the model shown, and **Open the N loaded in Moorhen** opens all the loaded best folds (see [Open in Moorhen](alphapulldown/alphapulldown#open-in-moorhen)).

### Materials and methods {#methods}
A passage for a paper, written from what was recorded for this screen: the proteome, the software and database versions of the features, the predictor and its settings, the numbers finished and the modelling runs. **Copy** copies it. What was not recorded, such as the AlphaJudge and ABCFold versions, is listed under it and never made up.

## The table
The filters and the table are folded to one line with their count, for example "▸ 8 candidates, 120 folds … Open the list". Press **Open the list** to see them and **Close the list** to fold them again; the explanation lines above stay visible. It is closed the first time; whether it is open or closed is remembered for you, for each screen, also after you reload the page.

One row per finished fold. The controls (bait alone, candidate alone) are not rows.

| Column | Meaning |
|---|---|
| Combined | The fold's average place among all folds of the screen on interface ipTM, ipSAE, pDockQ2 and interface PAE, from 0 to 1. Higher is better |
| Candidate, Protein, Fold | What was folded |
| Interface ipTM, ipSAE, pDockQ2, interface PAE min | The screen's scores |
| Per engine: interface ipTM and ipTM | For each engine run in a modelling run, from the newest run that holds the fold |
| Engines passing | How many engines reach an ipTM of at least the shortlist's **Least ipTM** |

A line above the table gives, for each engine, the rank correlation of its interface ipTM with the screen's (it needs 3 folds). Rows on the shortlist are in bold.

Each finished result has a tick box in the **Send** column, and **Send to ABCFold (n ticked)** sends the ticked ones, as on the [AlphaPulldown](alphapulldown/alphapulldown#results) tab. With the Moorhen module, **Open the ticked in Moorhen** opens the ticked finished folds.

Click a row to see all folds of that candidate in the screen, with the controls of the same size (bait only, candidate only) under them.

## Flags
A flag never hides a row by itself.

- **Outside the genome**
- **Not modelled yet**
- **Engines disagree with the screen**: the screen passes but an engine fails, or the reverse
- **Clash**

## Filtering and downloading
Your filters are remembered:

- **Search**
- **Least interface ipTM**, **Least ipSAE**, **Least pDockQ2** (empty means no limit)
- **Engines passing** at least a number
- **Modelled only** and **Shortlist only**
- **Hide flagged**: hides every flag except **Not modelled yet**

Every column sorts both ways. **Download as CSV** takes the rows shown.

## Not built yet
Comparing the models' poses, flags for paralogues and location, and a page for each pair with its PAE matrix and 3D model.
