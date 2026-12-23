---
title: Setup
audience: all
updated: 23/12/2026
---

Your own settings for your jobs. The feature run of the **AlphaPulldown** tab is a job in your own name and uses the values of the person who starts it: the software environment, the resources per protein and, only as described below, the template date. Precompute features does not use them. The screen uses only the software environment and the mail setting from here.

## Environment {#environment}
- **Environment manager** and **Environment name**: the software environment the jobs use. Keep the defaults unless facility staff tell you otherwise.
- **Template cut-off date (DD/MM/YYYY)**: structure templates released after this date are not used. It is the date given to proteins searched from now on (today unless staff set another). It no longer starts a separate set of features, and proteins already done keep theirs.
- **Mail type**: optional, which job events send you an email, for example END,FAIL.

## Resources per protein {#resources}
What is asked of the cluster for each protein searched: **CPUs per protein** (4 unless you change it), **Memory** and **Wall time**. Long proteins get more memory than you set. You cannot choose the queue: the feature jobs of the MSA run and of the Screen tab go to the site's own search partitions, so the old **Partition (blank = cpu)** field, still on this page, is ignored. **Proteins searched at once** multiplies these.

**Precompute features** does not use these: it has the facility's own settings (also 4 CPUs per protein).

## Limits {#limits}
- **Prediction jobs in flight at once**.
- **Warn when a complex is longer than (aa)**.

## From your account {#account}
Your account, email and workspace folder are shown for information and cannot be changed here.

## Saving {#save}
Press **Save settings**. These settings are yours alone.

## If something goes wrong {#problems}
- **Your workspace storage isn't available**: contact an administrator. In someone else's project you need no storage of your own: see [Working in a shared project](alphapulldown/overview#shared-project).
- A message that the databases folder is **not set**: tell facility staff.
- **Template cut-off date must be a real date**: write it as day, month, year.

<!-- staff -->
## Shared library (staff) {#for-staff}
Only developers and administrators see this section. **Feature set tag**: the tag is part of the name of the shared store of features (msa_<tag>_...). A change in the sequence databases starts a new store by itself. If AlphaFold 3 itself changes (its version), a job refuses to add to the old store: staff change the tag here to start a new one. The AlphaPulldown version is not part of it. Press **Save library settings**.

## Precompute service (staff) {#for-staff-service}
Only developers and administrators see this. It sets what the cluster jobs of **Precompute features** ask for: environment manager and name, **CPUs per protein** (4), memory and wall time per protein. The memory per protein is used for proteins under 1,000 residues; a job with longer proteins asks for more (see [Memory by length](alphapulldown/library#precompute)). There is no partition field: each protein is a job of its own, and the jobs go to partitions where no other job takes a running job's place. The environment must work for the facility's service account. Press **Save service settings**.

## AlphaFold 2 parameters (administrators) {#af2-weights}
Only developers and administrators see this. **AlphaFold 2 parameters folder** is the folder that holds `params/`, used by screens run with AlphaFold-Multimer. A path ending in `/params` is accepted and shortened. Press **Save the AlphaFold 2 folder**.

On save, and before every AlphaFold-Multimer run, the folder is checked for `params_model_1_multimer_v3.npz` to `params_model_5_multimer_v3.npz`; any missing files are named. The AlphaFold 2.3.1 folder does not hold the multimer v3 files.

If the server setting `MODULE_ALPHAPULLDOWN_AF2_WEIGHTS_DIR` is set, it overrides what is saved here, and this section says so.
<!-- /staff -->
