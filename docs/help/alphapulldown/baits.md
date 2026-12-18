---
title: Candidates
audience: all
updated: 14/12/2026
---

Candidates are the proteins that will be screened against your bait. A whole genome costs too much to screen, so this tab narrows the bait's genome to a shorter list.

## Before you start {#before-you-start}
- A **confirmed** bait. Until then the tab shows **(locked)**.
- The bait's proteome downloaded in the **Library** tab.

## What you see {#what-you-see}
The **starting proteome** (how many reviewed and unreviewed proteins), the bait's genes, the filters, the candidate list and the saved lists of this project. Each filter says how many proteins are left, reviewed and unreviewed. Every long list here (the proteomes in the Library, the candidates, the saved lists and the proteins from outside the genome) has a search box above it that filters as you type and is remembered for you.

## Genome annotation {#annotation}
The first time, the gene positions (NCBI) and the protein annotation (UniProt) are fetched. This takes a short while. Some proteomes have no annotation: then only gene neighbourhood, same operon, pasted ids and hand picks work.

## The bait's genes {#bait-genes}
The genes your bait's proteins come from. If one is not found, or you want to measure from another gene, search for it and press **Use as bait gene**.

## Filters {#filters}
Switch on the ones you need. A protein must pass **all** that are on. With none on, nothing is taken from the genome by itself.

## Gene neighbourhood {#neighbourhood}
Genes within a number of genes, or a distance in kb, of the bait gene. You can keep only the same strand.

## Same operon (predicted) {#operon}
Genes in an unbroken run on the same strand as the bait gene, each close to the next. This is a prediction. If it finds nothing, try a longer gap.

## Function, keywords, GO and families {#function}
Type words, or search for keywords, GO terms, InterPro or Pfam entries and add them. Matching any one is enough. The count says how many matched on curated and on automatic annotation.

## Subcellular location {#location}
Tick places, transmembrane helices or signal peptide. Any ticked one is enough.

## Chromosome or plasmid {#chromosome}
When the genome annotation of the proteome has more than one chromosome or plasmid, a button above the filters shows **Chromosomes: all**, or how many are ticked, for example **Chromosomes: 2 of 5**. A genome with a single one shows no button.

Press it to open a small window with one line per chromosome or plasmid: its name, size in bp, whether it is circular, its number of genes, and **N proteins now**: how many proteins the other filters leave on it, so you can see what ticking it would give. Tick the ones to keep: only proteins encoded on them stay. **Tick all** ticks every one; **All (no filter)** unticks them all, which means no chromosome filter. **Not placed on the genome** appears when some proteins have no gene on the annotation; tick it to keep them. Close the window with **Close**, Escape or a click outside it.

It works together with every other filter, the search and pasted ids. Switched on alone, it gives every protein on the ticked chromosomes. The names come from the genome annotation, not from UniProt. Your choice is kept with your other filters; a remembered chromosome the genome no longer has is ignored. The methods text and the CSV description name the chromosomes or plasmids chosen.

## Name or gene; reviewed only {#name}
Search the protein or gene name, or keep only reviewed entries.

## Pasted or uploaded ids {#ids}
UniProt accessions, gene names or locus tags. Either add them to the list or keep only these. Ids not found are listed.

## Add by hand {#hand}
Search for one protein and add it.

## Proteins from outside the genome {#outside}
For a protein that is not in the bait's genome, for example a colicin, a toxin of another species or a designed binder:
Press **Add a protein**, above the list, to open a window. What you typed is kept if you close the window.
- **From UniProt**: type its accession and press **Look up**, then **Add to the list**; or
- **Your own sequence**: give it a name, paste its sequence (plain or FASTA, 5 to 5,000 letters) and press **Add the pasted sequence**.

A list holds up to 200 such proteins. They show in a small table (name, UniProt, organism, residues; two sort buttons per column) with **Remove**.

- They are saved with the list (**Save list** or **Update saved list**), and the saved count includes them.
- They are screened like the others. Their features are made for your own project only, not in the shared library.
- In the Screen's results and in the Summary they are flagged **Outside the genome**.
- The CSV and FASTA export of a list does not include them yet.

## The candidate list {#list}
The list is folded to one line with its count, for example "▸ 8 candidates … Open the list", above the table. Press **Open the list** to see it and **Close the list** to fold it again. The filters, the steps and the Save buttons stay visible. It is closed the first time; whether it is open or closed is remembered for you, for each bait, also after you reload the page.

Sortable. It shows where each gene is and why the protein was included. **Remove** takes one out; **Put them back** undoes it. Export as CSV or FASTA.

## Saving and methods {#save}
Press **Save list...** to open a window with the name and the buttons **Update saved list** (when a saved list is open), **Save as a new list** or **Save list**, and **Cancel**. A saved list can be opened, updated, exported or deleted. A list can hold up to 3,000 proteins.

**Saved lists of this project.** A list saved on any bait of the project can be used for every other bait of the project that has the same genome (organism), with no re-creating or copying. A list that came from another bait shows **Made on bait X**. Names are unique within the project. Changing a list changes it for every bait that uses it; screens already run keep the list as it was when they ran. Deleting a list removes it for the whole project and cannot be undone, so you are asked to confirm. The AlphaPulldown tab's candidate picker offers the same lists. Lists a bait had before were moved into the project, and identical ones were merged into one. Deleting a bait does not delete the project's lists. The **methods text** records every filter and its settings.
