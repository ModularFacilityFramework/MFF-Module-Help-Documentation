---
title: Tips
audience: all
updated: 23/12/2026
---

## common
- project: Baits belong to a project. Everyone with write access to the project can change them.
- reviewed: Reviewed (Swiss-Prot) entries were checked by a curator. Unreviewed (TrEMBL) ones are real sequences with automatic annotation.

## library
- precompute_progress: Every precompute run that is going or ended in the last 7 days: how far it is, how fast, and when it should finish. The first estimate is a guess until enough proteins are done. It refreshes by itself.
- search: An organism name, a taxon id, or a proteome id starting with UP. All words must match. After Search UniProt, more words narrow the loaded list at once.
- reviewed_unreviewed: Curator-checked entries, then automatically annotated ones.
- size: On disk for a downloaded proteome; otherwise an estimate of the download.
- status: What the library has of this proteome.
- isoforms: Adds the alternative versions of genes. This tick also applies to the table.
- clear_message: Clear hides this one message line for everybody. The counts and the run itself are not changed. The line shows again if something new happens, such as another failure.
- remove_release (staff): Removes the release for everyone; features already computed from it are kept. Not possible while a project uses its proteins.

## target
- bait: The protein or complex you are interested in.
- bait_name: The name shown in the list of baits.
- chain_name: A short name for this chain.
- copies: How many times this chain is in the complex, 1 to 24.
- accession: A UniProt code such as P0AEX9.
- reviewed_only: Hide unreviewed matches in the protein search.
- sequence: What is in this box is exactly what is used. Edit it if you need to.
- genome: The UniProt proteome your bait comes from. Taken from the first UniProt chain unless you choose another.
- check: Whether the chain can be confirmed as coming from the genome.
- chimera: The chains may never meet in a real organism. Treat any result with great caution.
- model: Optional. Kept with the bait and compared with its chains. Not used for the predictions.
- confirm: Opens the Candidates tab. Changing chains or genome later means confirming again.
- methods: A paragraph from what was recorded, for your paper.
- runs: Jobs from an earlier version of the module. New ones cannot be started yet.

## baits
- starting_proteome: The proteins the candidates will be picked from.
- annotation: Where the gene positions and protein annotation came from.
- filters: A protein must pass every filter that is switched on.
- operon_gap: The most bases allowed between two neighbouring genes of one predicted operon.
- reviewed_only: Keep only entries checked by UniProt curators (Swiss-Prot).
- chromosome: Keep only proteins encoded on the ticked chromosomes or plasmids. The number is how many proteins the other filters leave on each.
- locus_tag: The gene's systematic name in the genome annotation.
- position: Where the gene is, its strand, and how far it is from the bait gene.
- why: The filter or action that put this protein in the list.
- save: Keeps the list and its filter settings, for every bait of this project with the same genome.
- outside_lookup: A UniProt accession of a protein that is not in the bait's genome. Look up, then Add to the list.
- outside_paste: A name and a sequence, plain or FASTA, 5 to 5,000 letters, for a protein that is not in the bait's genome.
- outside_table: Proteins from outside the genome in this list, up to 200. Saved and screened with the list; not in the CSV or FASTA export yet.

## modelling
- least_iptm: The lowest whole-complex ipTM a fold may have to be kept. Empty means no limit.
- least_ipsae: The lowest ipSAE (from AlphaJudge) a fold may have. Empty means no limit.
- least_pdockq2: The lowest pDockQ2 (from AlphaJudge) a fold may have. Empty means no limit.
- most_interface_pae: The largest error, in angstrom, allowed between bait and candidate. Smaller is better. Empty means no limit.
- keep_best: How many folds go on to modelling, best first (1 to 200).
- one_per_candidate: Keep only the best fold of each candidate, even if several stoichiometries pass.
- seeds: How many random starts each engine makes per fold (1 to 20). More seeds take longer and give more models to pick from.
- templates: Known structures given to AlphaFold 3 as hints. Only used when AlphaFold 3 is the only engine ticked.

## summary
- min_interface_iptm: The lowest interface ipTM (best bait-candidate chain pair) a fold may have. Empty means no limit.
- min_ipsae: The lowest ipSAE (from AlphaJudge) a fold may have. Empty means no limit.
- min_pdockq2: The lowest pDockQ2 (from AlphaJudge) a fold may have. Empty means no limit.
- min_engines: Show only folds that this many modelling engines pass.
- only_modelled: Show only folds that have been through a modelling run.
- hide_flagged: Hide folds with a flag other than "Not modelled yet" (outside the genome, engines disagree, clash).

## setup
- env_manager: How the software environment is started.
- env_name: The software environment the jobs use.
- max_template_date: Templates released after this date are not used.
- mail_type: Optional. Job events that send an email, for example END,FAIL.
- partition: Not used any more: the feature searches go to the site's own partitions. Leave it as it is.
- cpus: Processor cores for each protein searched. 4 unless you change it.
- memory: Memory for each protein, for example 64G.
- wall_time: Longest time allowed for each protein, for example 10:00:00.
- at_once: Proteins searched at the same time. Multiplies the resources of one job.
- cofold_parallel: Most prediction jobs running or waiting at once.
- warn_length: Warn when a complex has more residues than this.
- feature_set_tag (staff): Part of the shared store's name. Change it when AlphaFold 3's version changes, to start a new store; a database change starts one by itself.
- af2_weights_dir (staff): The folder that holds params/ for AlphaFold-Multimer. Checked for the five multimer v3 files.

## speed
- confidence (staff): No estimate under 5 finished jobs, Low from 5 to 29, Good from 30.

## databases
- name: The database, what it holds and where it is in the database folder.
- usedBy: Which step of a prediction reads it.
- bytes: Space it takes on disk.
- files: How many files it holds.
- release: The version named by its source.
- dataDate: How recent the entries in it are.
- updatedAt: When the files here last changed.
- status: Whether it is current, being updated, or needs attention.
