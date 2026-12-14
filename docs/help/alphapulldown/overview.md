---
title: AlphaPulldown: overview
audience: all
updated: 14/12/2026
---

AlphaPulldown screens one protein or complex of interest, the **bait**, against a list of other proteins, the **candidates**, to predict which of them may interact with it.

**The module is still being built.** Today you can look at the shared library of proteomes (staff add new ones), define and confirm a bait, pick candidates, prepare their features, run the screen and read its scores, shortlist folds, model them with ABCFold and compare the results in the Summary.

## The tabs {#tabs}
| Tab | What it is for | Ready? |
|---|---|---|
| Library | UniProt proteomes shared by all users | Yes |
| Bait | Your protein or complex of interest | Yes |
| Candidates | The proteins to screen against the bait | Opens once the bait is confirmed |
| AlphaPulldown | Preparing the features, running the screen and reading its scores | Opens once the bait is confirmed |
| Modelling (ABCFold) | Shortlisting folds and modelling them further | Opens once the bait is confirmed |
| Summary | The ranked results | Opens once the bait is confirmed |
| Setup | Your own job settings, used by your feature runs and by later steps | Yes |
| Genetic databases | The sequence and structure databases predictions search: their age, updates and checks | Yes |

An administrator sets, on MFF's Access page (Setup → Preferences → Access), whether each tab is **none** (hidden), **read** (look only) or **write** for a person. By default everyone with the module has write on Library, Bait, Candidates, AlphaPulldown, Modelling, Summary and Setup; **Library: precompute features** and **Genetic databases** start closed until granted. Developers and administrators always have write on every tab.

With read only on a tab you see everything, but the buttons that change things are hidden or greyed: download, save, start, stop, delete, shortlist edits and saving settings. The AlphaPulldown tab then shows the runs but cannot prepare or start a screen. The page says "You can look at this page but not change it." Only staff download proteomes and update the genetic databases, whatever their access.

A tab shown as **(locked)** opens when the step before it is done.

## How to start {#start}
1. Pick a project with the project tabs at the top, or ask for one. Projects belong to the Science module.
2. Go to **Bait**, give your protein as a UniProt ID or paste its sequence, and press **Save bait**.
3. Check what the page says about the genome (the organism your protein comes from).
4. Press **Confirm bait**.

You can also visit **Library** first to get the proteome you need.

## Projects {#projects}
Baits belong to a project, and one project can hold several baits. Everyone with write access to the project can change them. The **Project template** only shows your own older work (work that belongs to no project), which can be read but not changed. The Library is not tied to a project.

## Working in a shared project {#shared-project}
When you work in a project that someone else owns and shared with you (write access), everything AlphaPulldown writes for you (sequence files, MSA runs, features, screens, bait model files) is kept in the project owner's storage, not yours: you do not need workspace storage of your own. The owner must have storage switched on; if not, the page says "The owner of this project has no workspace storage ... Ask an administrator." Work outside any project, and work the owner does, is unchanged. Jobs you start run under your own account. Your own earlier work stays where it was.

<!-- staff -->
This needs core 0.1.355 and the SLURM module 0.1.82 or later; until then it behaves as before.
<!-- /staff -->

Everyone who can open a project, including people with read-only access, sees all the AlphaPulldown work in it, whoever made it: the screens of a bait with their results and graph, the MSA runs, the modelling runs, the sequences and the project files. Each screen or run says "made by <name>". You can look at, sort, plot and download another person's results. Only the person who made a screen or run, an administrator or a developer can stop, continue, delete or model it, edit its shortlist, send its unsent jobs again, or run its failed folds again; the buttons for those are hidden for everyone else on someone else's work. Administrators and developers see every project's work as before.

## Leaving and coming back {#your-place}
The page remembers, for you, the tab, the project, the bait, your searches, your sorting and your unsaved changes. You can leave or reload without losing them.

## Reviewed and unreviewed proteins {#reviewed}
UniProt entries are either **reviewed** (Swiss-Prot: checked by a curator) or **unreviewed** (TrEMBL: annotated automatically). Unreviewed does not mean the sequence is doubtful: it is translated from the genome. It means the name, function and location are predictions. Wherever the module shows a set of proteins, it gives both numbers.
