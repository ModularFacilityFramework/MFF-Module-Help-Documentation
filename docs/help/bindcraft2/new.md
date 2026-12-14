---
title: New campaign
audience: all
updated: 14/12/2026
---

Set up a campaign here and send it to the cluster.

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
- **Binder lengths**: the shortest and longest binder, in residues. Leave them empty to use the modality's own.
- **Seed**: the same seed with the same settings gives the same campaign.

## Acceptance thresholds {#thresholds}
The lowest confidence a design must reach to move on or be accepted. An empty field uses BindCraft2's default, shown in grey in the field. Higher thresholds give fewer, better designs and longer campaigns.

## Per-metric filters {#filters}
Optional. Add a metric name (for example `i_pTM`), a threshold, and whether the value must be at least or at most that. BindCraft2 refuses unknown metric names when the campaign starts: the run then fails and the reason is shown on the run.

## Other settings {#other-settings}
For advanced use: any other BindCraft2 setting, by name. Names are checked against what the installed version lists. A setting that already has a field above cannot be repeated here, and GPU settings are set by the facility.

## Sending the campaign {#send}
- **Show the settings** shows exactly what will run: settings.json, metadata.json, the command and the Slurm script.
- **Run campaign** sends it at once.
- Your form is kept as a draft if you leave or reload the page. **Clear the form** empties it.
