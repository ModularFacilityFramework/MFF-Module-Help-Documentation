---
title: New campaign
audience: all
updated: 23/12/2026
---

Set up a campaign here and send it to the cluster.

## Start from an example {#start}
Optional. The top line of the page says which BindCraft2 version is installed and what each campaign gets: one GPU slice on the GPU partition, with its CPUs, memory and time limit. Under **Start from an example**, **Example campaigns shipped with BindCraft2** fills the whole form from one of BindCraft2's own example files. A note appears under the list for anything in the example that this form cannot take over. Your campaign name and run note are kept. You can change any field afterwards. The section starts closed.

## Campaign {#campaign}
- **Campaign name**: letters, digits, `-` and `_` only, at most 48 characters. It names the run folder and the Slurm job (`bc2-<name>`).
- **Final designs wanted**: the campaign stops when this many designs are accepted.
- **Most trajectories** (optional): stop after this many attempts, even if fewer designs were found.
- **Run note**: free text stored with the campaign. It is shown on the run and saved in its metadata.

## Modality {#modality}
What kind of binder to design. The list comes from the installed BindCraft2. You can tick more than one.

## Target {#target}
Either a target shipped with BindCraft2, or your own structure (.pdb or .cif, up to 900 KB; crop large complexes to the chains you need).

For your own structure give:
- a name;
- the chain or chains to bind (`A` or `A,B`);
- optionally hotspots: residues the binder should contact, for example `A54,A56,A66-70`;
- optionally coldspots: residues to avoid.

If you reload the page, the file must be chosen again; the other fields are kept.

## Design properties {#properties}
- **Design properties**: optional extras BindCraft2 can aim for. Each has a one-line description on the page.
- **Core profile**: BindCraft2's alternative bundles of settings. Leave it on the default if unsure.
- **Binder lengths** (set in the section **Binder lengths and acceptance thresholds**): the shortest and longest binder, in residues. Leave them empty to use the modality's own.
- **Seed** (set in the section **Binder lengths and acceptance thresholds**): the same seed with the same settings gives the same campaign.

## Acceptance thresholds {#thresholds}
On the page this section is called **Binder lengths and acceptance thresholds**; it also holds the binder lengths and the seed described under Design properties.

The lowest confidence a design must reach to move on or be accepted. An empty field uses BindCraft2's default, shown in grey in the field. Higher thresholds give fewer, better designs and longer campaigns.

## Per-metric filters {#filters}
Optional. Add a metric name (for example `i_pTM`), a threshold, and whether the value must be at least or at most that. BindCraft2 refuses unknown metric names when the campaign starts: the run then fails and the reason is shown on the run.

## Other settings {#other-settings}
For advanced use: any other BindCraft2 setting, by name. Press **Add a setting**, type the name (the list suggests the names the installed version knows) and the value: a number, true/false, a list, or text. **Remove** takes a row away. Names are checked against what the installed version lists. A setting that already has a field above cannot be repeated here, and GPU settings are set by the facility.

## Sending the campaign {#send}
- **Show the settings** shows, under **What will run**, exactly what will run: the run folder, the command, settings.json, metadata.json and the Slurm script (submit.sh). Nothing is sent.
- **Run campaign** sends it at once. If the cluster does not accept it, the campaign is saved as "Not sent", the reason is shown, and **Open the run** takes you to it so you can resubmit.
- Your form is kept as a draft if you leave or reload the page. **Clear the form** empties it.
- If your access to this page is "read", you can look at the form but not start campaigns; the page says so.
