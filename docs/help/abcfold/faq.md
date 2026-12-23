---
title: Questions and answers
audience: all
updated: 23/12/2026
---

## Why can't I press Run job? {#cannot-run}
Choose a project you can write in: not a read-only or archived project, and not "Project template". A job is stored in the storage of the project's owner. In someone else's project you only need write access to the project, not storage of your own. If a message says the project owner has no storage, ask an administrator to switch it on for the owner. If a message says your workspace storage is not available, or that you do not have access to the cluster, ask facility staff.

## Why is my job queued? {#queued}
A few of your jobs can be with the cluster at a time; this one waits until one of them ends. You do not need to keep the page open.

## Why is my job pending for a long time? {#pending}
The cluster is waiting for free computers of the kind you asked for. Asking for more GPUs or memory can make the wait longer.

## Can I stop a running job? {#stop}
Yes. **Cancel all including running** on the job stops a job that is running now. **Cancel not running** stops it only if it has not started. See [Cancelling a job](abcfold/results#cancel).

## Why is there no report? {#no-report}
The report is written when the job finishes, and only if at least one program produced a structure. There is also no report if **Skip visualizations** was ticked. Look at the **stdout** and **stderr** sections.

## The report link no longer works {#report-expired}
Open the **Report** section again to get a new link. For **Download all**, press the button again.

## My job failed. What should I do? {#failed}
Open the job and read **Why it failed** and the **stderr** tab. If it ran out of time or memory, raise the wall time or memory on the Setup tab, save, then use **Resubmit**, check the form and run it. If you do not understand the message, send the job number to facility staff.

A job that was waiting in your queue during an update may ask you to **Resubmit** or **Rerun** it.

## My job says "Failed to submit to Slurm" {#slurm-refused}
Slurm refused the job, for example because your account is not a Slurm user or you have no access to the Slurm module. The job fails at once and goes back to a **draft**; it is not tried again. Ask an administrator to give you Slurm access, then use **Resubmit**.

## My job says "Slurm has not taken the job for 60 minutes" {#slurm-down}
Slurm itself was down or not answering. While that lasts, the job waits in your queue and is tried again. After one hour it is given up and goes back to a **draft**. Use **Resubmit** later, when Slurm is working again.

## Where did my old jobs go? {#old-jobs}
Jobs made before projects existed are under "Project template" in the Project picker. You can also check that the right project is chosen.

## Can other people see my jobs? {#who-sees}
Everyone who can read a project sees all its jobs and results in ABCFold: cards, status, scores, files, logs and report, with the maker's name. Only the person who made a job, and administrators and developers, can resubmit, rerun, edit, cancel or delete it. Others can Clone it to make a job of their own. Old jobs that belong to no project are seen only by their maker (and staff). The sbatch script in a job's files carries its maker's e-mail address. A job that administrators or developers resubmit still runs as its maker. Their number, name and status appear as items in the Science project.

If the facility has a shared MSA library, your protein sequences and their MSAs are added to it and other users of the library can read and reuse them. Your name and job name are not stored there.

## It says the job may or may not be in the queue {#maybe-queued}
Slurm did not answer when the job was sent, so ABCFold does not know whether it was accepted and does not send it again. Check your jobs in the Slurm queue first. If it is not there, press **Resubmit**. Do not Resubmit or Delete while the job is still in the queue or running.

## Some files cannot be read or removed {#unreadable}
Now and then a program makes a file or folder that only you can open. It is then left out of **Files** and **Download all**, and **Delete** or **Resubmit** may say the job folder could not be removed. Remove or change it yourself in the job's folder, in module-ABCFold in your workspace (for a job in someone else's project, in the project owner's: ask the owner or an administrator), then try again.

## Why did my job search for an MSA again? {#msa-again}
Open **MSAs & methods**. The library is used only for an exact sequence or an exact piece of at least 30 residues, made with matching databases. A single changed residue counts as a new protein. A custom template, an MMseqs2 job with templates and programs besides AlphaFold 3, or a facility without a library also mean a normal search.

Updating the PDB databases does not make stored MSAs old. A job that uses templates keeps the stored MSA and searches only for new templates; if that cannot be done, it searches in full.

## Why did my MMseqs2 job search again although the protein was already in the library? {#msa-method-again}
The library keeps jackhmmer and MMseqs2 alignments side by side, and a job reads only the method it asked for. If the protein is stored only as a jackhmmer set, an MMseqs2 job makes its own MMseqs2 MSA (and stores it for the next person). The same holds the other way round. The Run tab's **Alignments already in the shared library** shows which methods are stored for each protein.

## Why do the searches use only 4 cores although I asked for more? {#search-cores}
The four searches of a protein (they run at the same time) get one processor core each, 4 in all, whatever **CPUs per task** you asked for. The rest of the job, such as the prediction programs, uses what you asked for.

## Why is my AlphaFold 3 job refused because of the model parameters folder? {#model-params}
AlphaFold 3 needs its model parameters when the job searches the local database or uses the shared MSA library. The folder is set once for the whole site on the Setup tab, by an administrator or developer. When you press **Run**, the job is refused with one of these messages:
- "The model parameters folder is not set in Setup; ask an administrator."
- "The model parameters folder set in Setup does not hold the AlphaFold 3 model file (af3.bin or af3.bin.zst); ask an administrator."
- "The model parameters folder set in Setup does not exist on the server; ask an administrator."

The job is refused before it is sent, so no computing time is used. Ask an administrator to fix the folder on the Setup tab. A job that was already waiting in your queue shows **Waiting to be sent to Slurm:** with the same message, and is sent by itself once the folder is right. A job that uses MMseqs2 without the library, or other programs only, is not affected.

## Why can't I see or use the Genetic databases tab? {#databases-access}
It is closed until granted. Ask facility staff for ABCFold's Genetic databases page. If the tab says AlphaPulldown is not installed or did not answer, tell facility staff.

## Why are there no Update or Check buttons? {#databases-staff}
Only staff can update, check, stop or resume the genetic databases. You can still see the list, the history and the logs. If a database needs updating, tell facility staff.

## Why are the Save, Run or Delete buttons off or missing? {#read-only}
Your access to that tab is read only: you can look, preview and download, but not change anything. A queued job of yours also waits until you may write again. Ask facility staff if you need to change things.
