---
title: Questions and answers
audience: all
updated: 17/12/2026
---

## I cannot see a tab. Why? {#missing-tab}
Tabs are shown only to people who have access. Ask facility staff.

## Where is the Proposal tab? {#proposal-tab}
It is now called **Forms**. Ask facility staff for the Forms right if you do not see it. Your old proposals are all there.

## Why does the methods text say [to check]? {#methods-to-check}
No record holds that value. Type it on the Data sub-tab (or the sample's grid preparation) and ask for a new draft, or correct the text yourself.

## Does Detach delete the form? {#detach-form}
No. **Detach**, on an experiment's Forms sub-tab, only removes the link. The form is kept.

## Why is my sample or proposal greyed? {#greyed}
You can read the project but not change it, or the project is archived. The reason is shown with the record.

## Where is the sample I added before? {#old-records}
Samples are now made and changed in Science. The ones you made in CryoEM were moved there, with their owner and date. Look on Science's **Sample declarations** tab. Forms made before projects existed are under **Project template** at the top of the CryoEM page.

## I left the page half way through a form. Is it lost? {#drafts}
No. Unsaved proposals and session reports are kept until you save, cancel or close them. Your choices in the export window are kept for the datasets you worked on last.

## My dataset is not in Raw data. {#no-dataset}
It appears once its data folder has been added and scanned. Clear your filters first, then ask facility staff.

## Why is the Export button off? {#export-off}
Hover over it, or read the list under the button in the export window. Common reasons: the dataset is not scanned, a scan is still running, no gain is chosen, or a value or the project folder is missing.

## Why are pixel size or dose empty? {#empty-values}
MFF fills them only from the acquisition values file of the copied session. Older datasets do not have it. Type the values yourself.

## There is no gain file. What now? {#no-gain}
Use **Gain from another folder…**. Choose **None** only if the movies are already gain-corrected. If you are not sure, ask facility staff.

## I did not get an e-mail about my export. {#no-email}
The finished e-mail goes only when all jobs have finished. Look at the export's history in the export window: it shows the state and any e-mail problem.

## Can I export the same dataset twice? {#export-twice}
Yes. If the dataset already has a cryoSPARC project, the window offers to add a workspace to it instead.

## How do I get rid of the warning about a retired disc? {#retired-disc}
A cryoSPARC manager presses **Remove disc** beside the warning on the cryoSPARC tab. See "A disc that is not coming back" on the [cryoSPARC page](cryoem/cryosparc#remove-disc).

## Can the AI chat start an export? {#ai-export}
Where the AI chat is installed it can export a dataset for you. Ask it to, and it checks the export and queues it at once, without asking you to confirm. Such an export is marked "Started from AI chat".

## Can the AI chat run cryoSPARC jobs? {#ai-jobs}
Where the AI chat is installed it can queue one cryoSPARC job at a time for you, in a workspace that already exists. It can queue these: Blob Picker, Extract From Micrographs, 2D Classification, Select 2D Classes, Ab-Initio Reconstruction, Non-Uniform Refinement (O symmetry), Global CTF Refinement, Local CTF Refinement and Local Resolution. Tell it to run a job and it checks it and queues it at once, without asking you to confirm. If the job cannot be queued, the chat says why.
- Its inputs must be completed jobs of the same workspace. Only a few settings can be chosen; the rest are cryoSPARC's own.
- You can have at most 4 jobs from the AI chat queued or running at a time.
- For Select 2D Classes you name the classes to keep. cryoSPARC counts them from 0. Check in cryoSPARC that the right classes were selected.
- The AI chat never deletes, moves or copies anything, and never stops a cryoSPARC job. It clears only a 2D Classification it made in your AI run (see below). An export from the AI chat shares with nobody new unless you ask it to. If a job could not be queued, you are told, and a job that was already made stays in the workspace, not queued.
- At present only the person whose cryoSPARC account MFF itself uses can queue jobs this way. Others are told so.
- The chat can also read a job's results: its state, numbers of particles, resolution, FSC and B-factor, where cryoSPARC has them.

## How do I stop the AI from queueing more cryoSPARC jobs? {#ai-stop}
Open the Raw data tab and press **Stop** beside the run under **AI runs**, or ask the AI chat to stop it. Jobs already in cryoSPARC are not killed.

## Can the AI delete or clear my cryoSPARC jobs? {#ai-clear}
It never deletes a job. It may clear and re-run only a 2D Classification that it made in your AI run, and only while no other job uses it. Your own jobs are never cleared.

## Can the AI chat read the Classification and my jobs? {#ai-classification}
Yes, for the projects you can see. Where the AI chat is installed it can read the same Classification as the cryoSPARC tab. For any workspace of those projects it can also read a summary of each job:
- type, state and inputs;
- the settings changed from cryoSPARC's defaults;
- how many items each output holds;
- for a refinement: FSC 0.143 with the loose mask and with no mask, Nyquist, and cFAR;
- whether the job's files are still on the disc.

These are reads only: the AI changes nothing in cryoSPARC with them. Where an administrator has corrected a project, the AI chat sees the corrected datasets and owner, and whether the project is validated.

## Can the AI chat tell which microscope my data came from? {#ai-microscope}
It reads what the data's own files say and tells you what it found. It does not guess.

<!-- staff -->
## Why can I not change this user name? {#rename-refused}
CryoEM copies its export e-mails to that user name (setting EXPORT_MAIL_COPY). Clear the setting, change the name, then set the new one. After a rename, the person is matched to their cryoSPARC account by the new user name, or else by e-mail address.
<!-- /staff -->

## Why does the daily report say there is no movie count yet, or "at least" so many movies? {#report-movies}
Movies are counted from what the Raw data tab last saw. If a folder has not been scanned since that day ended, the report cannot know everything collected in it. Press **Rescan** on the Raw data folders to bring the records up to date.

## What does the daily report count as a processing error? {#report-errors}
Only what went wrong on that day: an EPU import or copy that failed (or left files behind), a folder scan that failed, an export to cryoSPARC that stopped, and a cryoSPARC job started by the AI that failed. Older problems, broken links and storage that is away are not repeated.
