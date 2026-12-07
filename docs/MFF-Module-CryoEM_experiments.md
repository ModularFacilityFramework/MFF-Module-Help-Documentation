# CryoEM module: experiments

Module `cryoem`, v0.1.112 and later; the Methods sub-tab and its AI routes come with v0.1.117. An experiment is one
visit (one microscope session) at a facility. User help: `docs/help/cryoem/experiments.md`. Routes for the AI
module: `docs/MFF-Module-CryoEM_ai-routes.md`.

## Rights
`experiments` and `experiments_manage`.

## Tables
`cryoem_facilities`, `cryoem_experiments`, `cryoem_experiment_lines`, `cryoem_experiment_shipments`,
`cryoem_experiment_datasets`, `cryoem_experiment_processing` and `cryoem_experiment_methods`. Their columns are in
the module's `backend/db/schema.sql`.

Removing an experiment removes only these rows.
