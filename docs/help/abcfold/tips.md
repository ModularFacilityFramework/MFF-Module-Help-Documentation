---
title: Tips
audience: all
updated: 21/12/2026
---

## common
- project: The project this job belongs to. Results shows only the jobs of the project you have chosen.

## setup
- env_manager: The tool that holds the installed software. Keep the default unless facility staff tell you otherwise.
- env_name: Name of the software environment ABCFold runs in. Keep the default unless facility staff tell you otherwise.
- slurm_mail_type: Optional. When the cluster e-mails you, for example END,FAIL.
- default_partition: The group of cluster computers your jobs go to.
- default_cpus_per_task: Number of processor cores each job asks for.
- default_mem: Memory each job asks for, for example 64G.
- default_time: Longest time a job may run, as hours:minutes:seconds, for example 24:00:00. The job is stopped after that.
- default_mmseqs2: New jobs start with the MSA method MMseqs2 (public ColabFold server) instead of jackhmmer. It sends sequences to the public ColabFold service.
- default_templates: New jobs start with Use templates ticked.
- account: The account your jobs are charged to on the cluster. It comes from your MFF account and cannot be changed here.
- email: Where the cluster writes to you. It comes from your MFF account and cannot be changed here.
- workspace_dir: Your own storage folder. It is set for you and cannot be changed here. Jobs are stored with the project's owner.
- model_params: The folder with the AlphaFold 3 model parameters, used by every AlphaFold 3 job. Only administrators and developers can change it; give the full path, starting with /.

## run
- job_name: A name to recognise the job. Spaces and special characters are cleaned up when the job runs.
- gpu_count: Number of graphics processors the job asks for. The default is 1.
- entry_id: Optional. A name for this entry, only as a label for you (for example CdQ). It is not the chain id: chains are named A, B, C … for you.
- sequence: The protein sequence in one-letter code.
- smiles: A text description of the ligand's chemistry. Give this or a CCD code.
- ccd: The ligand's code in the PDB Chemical Component Dictionary, for example ATP.
- copies: How many chains of this protein to predict together, 1 to 50.
- model_seeds: Whole numbers separated by commas. Each seed gives another set of predictions and takes more time.
- models: The prediction programs to run. Tick at least one.
- msa_method: How the job searches for related sequences. jackhmmer uses the facility's own sequence databases. MMseqs2 (public ColabFold server) sends your sequences over the internet. MMseqs2 (local service) cannot be chosen until the facility has installed it.
- msa_sets: For each protein you typed, which methods already have an MSA in the shared library, and when it was made. A job reads only the sets made with its own method.
- templates: Lets the programs use known structures as a guide.
- custom_template_path: Optional. Your own template. It is a file in your own workspace, so you need storage of your own to use one.
- affinity: Optional Boltz-2 affinity score for one ligand: give its SMILES or CCD code and, if needed, its chain.
- override: Lets the job write over output that is already there.
- no_visuals: Skips the plots and the report page, so there is no Report section for this job.
- no_server: Does not start a local web server. The report page is still written.

## results
- status: Where the job is: queued, waiting on the cluster, running, finished or stopped with a problem.
- queue_position: Your place in your own queue. A few of your jobs run at a time; the others wait.

## databases
- database: The database's name, what it holds and where it is.
- used_for: Which searches read it.
- size: Space it takes on disk.
- files: Number of files, once counted.
- release: The version the provider gives it.
- data_date: The date of the data itself.
- last_updated: When it was last updated here.
- status: Whether it is current, being updated or has a problem.
