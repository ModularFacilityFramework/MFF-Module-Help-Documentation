---
title: Summary
audience: all
updated: 09/12/2026
---

This tab ranks the finished folds of a screen, with the results of your modelling runs beside them. It opens once the bait is confirmed. Pick one of the bait's screens that has a finished fold; your choice is remembered for each bait.

It shows stored numbers only: open the [Modelling](alphapulldown/modelling#results) tab to bring running jobs up to date.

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
