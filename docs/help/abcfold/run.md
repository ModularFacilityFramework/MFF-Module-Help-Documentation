---
title: Run: starting a job
audience: all
updated: 14/12/2026
---

Enter your sequences and start a job in the chosen project.

## Starting a job {#run}
1. Type a **Job name**.
2. Set the **GPU count**. Keep 1 unless facility staff advise otherwise.
3. Under **Sequences**, you can give each entry a **Name (optional)**, for example CdQ. It is only a label for you, shown in the copies line on the Results tab (for example "CdQ x3"); it is not the chain id and can be left empty. For a protein, paste the sequence. For a ligand, give a SMILES string or a CCD code.
4. Use **+ Protein** or **+ Ligand** to add more entries, and **Remove** to take one out.
5. Check **Model seeds**, tick the **Models** you want (at least one) and set **MSA & templates**.
6. Press **Run job**. You are taken to the Results tab.

ABCFold names the chains itself: A, B, C … Z, then AA, AB …, in the order of the entries. A protein with 3 copies takes three letters; a ligand takes one. The naming is the same for every program.

**Download files** saves the job script and the input file to your computer without running anything.

If the facility has a shared MSA library, the job looks there before searching. See the results page, MSAs and the shared library.

A job is stored in the storage of the project's owner. In someone else's project you only need write access to the project, not storage of your own. If a message says the project owner has no storage, ask an administrator to switch it on for the owner.

## Several copies of a protein {#homo-oligomer}
To predict several chains of the same protein together, give the number of copies, from 1 to 50. For your first protein use the number next to the **Homo-oligomer** button; every further protein has its own **Copies** box on its line. So you can ask for, say, two of one protein with one of another. Every program you ticked gets those copies. Ligands stay as you entered them. The button switches the first protein between one copy and your last number.

As the page says: chains are named A, B, … AA, AB, … in the order of the entries; the name you type is only a label.

Many copies make a much bigger prediction, which takes longer and may run out of memory.

## Ligand affinity scoring {#affinity}
This part is optional and is for Boltz-2 only. It asks for an affinity score for one ligand. It is separate from the ligands you list under **Sequences**.

## Advanced options and the job script {#advanced}
Most people can leave **Advanced** alone. Click **sbatch script** to see the script that will be run; it is closed at first, and the page remembers how you left it. It is built from the form and cannot be edited. A custom template is a file in your own workspace, so you need storage of your own to use one.
