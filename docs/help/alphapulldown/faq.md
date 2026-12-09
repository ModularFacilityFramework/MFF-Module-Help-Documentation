---
title: Questions and answers
audience: all
updated: 09/12/2026
---

## Can I run a pulldown yet? {#can-i-run}
Yes: you can fold the bait with each candidate, read the scores, shortlist folds, model them with ABCFold and compare it all in the Summary. The screen only works once an administrator has set the folder of the AlphaFold 3 weights.

## Should I take all proteins or only reviewed ones? {#all-or-reviewed}
You do not have to choose when downloading: both are kept. For screening, bacteria and parasites usually need all proteins, because most are unreviewed. For well studied organisms such as human, the reviewed set already has about one protein per gene. The ID card gives advice for each proteome.

## Does "unreviewed" mean the protein is doubtful? {#unreviewed}
No. The sequence is translated from the genome. Its name, function and location were predicted automatically and not checked by a person. Some unreviewed entries are fragments or duplicates.

## What are isoforms? {#isoforms}
Other versions of the protein from the same gene. Including them adds nearly identical proteins to screen.

## Why is my tab locked? {#locked}
A tab opens when the step before it is done. Candidates, AlphaPulldown, Modelling and Summary open once the bait is confirmed.

A tab you cannot see at all is set to none for you: an administrator sets each tab on MFF's Access page (Setup → Preferences → Access).

## Why can't I download or edit? {#read-only}
If the page says "You can look at this page but not change it.", your access to that tab is read only. Ask facility staff if you need to change things.

Otherwise, you need write access to a project. Editing a bait needs write access to its project. The Project template is read-only. Only staff download proteomes and change the genetic databases.

## Why does the search not find my strain's proteins? {#no-entries}
For some strains UniProt keeps bare sequences only, with no entries to search. Paste your sequence as **My own sequence**.

## Are EMBL's precomputed features used? {#embl}
No. The **EMBL** mark in the Library only says that EMBL has them. Downloading takes the UniProt proteome. EMBL's features were made for AlphaFold 2, and this module will use AlphaFold 3.

## Why did my screen stop after a few seconds? {#screen-stopped}
Look at the red line under the screen on the AlphaPulldown tab: it gives the reason. A message about a folder that is not writable, or about a missing program, is a set-up problem for facility staff, not something wrong with your bait or candidates. Send them that line.

## How do I screen a protein that is not in the bait's genome? {#outside}
On the Candidates tab, under **Proteins from outside the genome**, look it up by its UniProt accession or paste its sequence, and add it to the list. It is screened with the others and flagged **Outside the genome** in the results. Its features are made for your own project only.

## Who can see my work? {#who-sees}
Baits are seen by those with access to the project. The Library is shared by all users: everyone sees what has been downloaded.

## Did I lose my changes by leaving the page? {#drafts}
No. Unsaved changes come back, unless the saved bait was changed in the meantime. Press **Save bait** to keep them for good.
