# CryoEM module: training examples for the AI training-data bank

Module `cryoem`, v0.1.151 (labels `selected` / `rejected` since 0.1.152). The CryoEM module sends examples from cryoSPARC results to the AI module's training-data bank (`MFF-Module-AI_training-bank.md`). It needs AI module 0.1.167 or later. It uses only cryoSPARC 5.1.2 result files, read-only. Nothing changes on screen.

## What is sent

- Source app `cryoem`, area `cryoem`.
- Tasks:
  - `processing/2d-class-selection`: class `selected` or `rejected`; value `resolution_A`.
  - `processing/ctf-curation`: class `accepted` or `rejected`; values `ctf_fit_A`, `cross_correlation`, `defocus1_A`, `defocus2_A`, `astigmatism_angle_rad`, `phase_shift_rad`, `ice_thickness_rel`.
- `labelledBy`: `auto` when Select 2D or Curate thresholds were set, otherwise `person`. A manual rejection after thresholds is `corrected`, with `autoLabel` `accepted`.
- Acquisition fields: `pixelSize_A`, `box_px`, `voltage_kV`, `cs_mm`, `amplitude_contrast`, plus the job settings that are numbers or yes/no, named `class2d.<name>`, `select2d.<name>` and `curate.<name>`.
- Raw image: 32-bit float TIFF with the exact pixels. Marked image: JPEG with a green frame (selected or accepted) or a red frame (rejected).
- Session key: an HMAC of the cryoSPARC project, with a secret the module keeps in `cryoem_training_state`.

## How it runs

- Through core's `callModuleAsUser`, as the last administrator or developer who opened Classification (cryoSPARC → Classification), while that account is still active and holds one of those roles. Otherwise (0.1.154 on) as the active developer account with the lowest id (able to sign in, not a pending registration). Nothing is sent only when no such developer exists.
- Only projects whose disc MFF knows and has mounted.
- A pass runs 10 minutes after start, then every 6 hours, with at most 400 examples per pass and 100 per label per job.

## What it records

- Tables `cryoem_training_sent` and `cryoem_training_jobs`.
- A refused example is not sent again. Three refusals in a row, or the bank being away, stop the pass.
