---
title: What's new
audience: all
updated: 23/12/2026
---

## 21/12/2026 (version 0.1.182)
- The searches of a protein now use 4 processor cores, one for each of its four searches, so they no longer fight for the cores of the job.
- A job sent from AlphaPulldown with an MSA file of another method than its MSA method is refused. Such a chain shows its method, set and provenance on Results.
- A protein is searched for only once, even when an ABCFold job and an AlphaPulldown job want it at the same time: the second job waits and reuses the result.

## 21/12/2026 (version 0.1.179)
- On the Run tab, the **Use MMseqs2** tick box is now a choice called **MSA method**: jackhmmer, MMseqs2 (public ColabFold server) or MMseqs2 (local service, not installed yet). Under it, **Alignments already in the shared library** shows, for each protein, which methods are stored and when. A job reads only the sets made with its own method.
- On Results, **MSAs & methods** now starts with the MSA method and gives, for each chain, the set used and its provenance.

## 21/12/2026
- A job that is waiting or has been sent to the cluster has two buttons: **Cancel not running** (stops it only if it has not started) and **Cancel all including running** (also stops a running job).

## 18/12/2026
- Two new search boxes: **Search jobs** above the job cards on Results, and **Search the history** above the history table on Databases. Your text is remembered.

## 17/12/2026 (version 0.1.166)
- ABCFold adds its part to the daily report: predictions finished, failed and waiting, with a link to each failed one. See [Daily report](abcfold/results#daily-report).

## 14/12/2026 (version 0.1.163)
- In a shared project you can now see everyone's jobs and results.

## 14/12/2026 (version 0.1.161)
- In a shared project, jobs are now stored with the project owner; members need no storage of their own.

## 14/12/2026 (version 0.1.159)
- ABCFold and AlphaPulldown now keep protein MSAs in one shared library, so a protein is searched for only once.

## 14/12/2026 (version 0.1.158)
- A job still waiting in the queue can be deleted from its card.

## 14/12/2026 (version 0.1.157)
- Resubmit and Delete on each job card; long text stays inside the card. Administrators and developers can change every job. Searches of the facility's own databases work again after the databases moved.

## 14/12/2026 (version 0.1.154)
- A job that searches the facility's own databases now reuses the stored MSAs it finds and searches only for the proteins that are missing, instead of searching for all of them again.

## 09/12/2026 (version 0.1.151)
- Administrators and developers see every user's jobs on the Results tab, with the owner's name. They can read and download them, but only the owner can change a job. Other users see only their own jobs, as before.

## 09/12/2026 (version 0.1.150)
- Chain ids are always made by ABCFold (A, B, C …, in the order of the entries). The first box of each entry is now **Name (optional)**: what you type there is only a label. A name such as "CdQ" no longer makes AlphaFold 3 refuse the job.
- Boltz and Chai-1 start in jobs again; before, they stopped with "micromamba binary not found".

## 09/12/2026 (version 0.1.148)
- Setup checks the AlphaFold 3 model parameters folder. If it does not exist or holds neither af3.bin nor af3.bin.zst, Setup shows it in red and AlphaFold 3 jobs that need it are refused when you press Run.
- A queued job whose model parameters folder is missing waits with "Waiting to be sent to Slurm" and the reason, and is sent by itself once the folder is put right.
- If Slurm refuses a job (for example no Slurm access), it goes back to a draft at once with "Failed to submit to Slurm" and the reason, instead of being tried again and again. If Slurm is down, the job is tried again for up to one hour, then goes back to a draft.

## 09/12/2026 (version 0.1.146)
- A job using the shared MSA library now passes the model parameters folder on both of its ABCFold lines.

## 09/12/2026 (version 0.1.145)
- AlphaFold 3 model parameters folder is now a setting on the Setup tab (administrators and developers). AlphaFold 3 jobs are refused with a clear message while it is not set.

## 08/12/2026 (version 0.1.142)
- Setup: the sbatch script preview is closed until you click its heading.

## 08/12/2026 (version 0.1.141)
- On the Run tab the sbatch script is closed until you click it.

## 08/12/2026 (version 0.1.140)
- The "open in a new tab" link above the report is back.

## 08/12/2026 (version 0.1.139)
- The report's own links, such as the PAE plots, open in a new tab again.

## 08/12/2026 (version 0.1.138)
- A job's report, logs and files are now sections that are closed until you click them. The page remembers which ones you keep open.

## 08/12/2026 (version 0.1.136)
- Updating a genetic database starts as soon as you press Update, without asking first.

## 08/12/2026 (version 0.1.135)
- A tab can now be given to you as read only: you can look and download, and the buttons that change things are off or hidden.

## 07/12/2026 (version 0.1.131)
- Every protein can have several copies, not only the first one.
- Several of your jobs now go to the cluster at once (4 unless the facility sets another number).

## 07/12/2026 (version 0.1.129)
- Only staff can now update, check, stop or resume the genetic databases. Others who can open the tab can look, and the tab says so.

## 05/12/2026 (version 0.1.125)
- When stored templates are old, only the templates are searched again.

## 05/12/2026 (version 0.1.124)
- Updating the PDB databases no longer makes stored MSAs old.
- Being granted the Genetic databases page is now enough to use it.

## 05/12/2026 (version 0.1.122)
- New **Genetic databases** tab: see, check and update the search databases (with the right).

## 05/12/2026 (version 0.1.121)
- Job output no longer starts with shell warnings.

## 04/12/2026 (version 0.1.115)
- Jobs look in the shared MSA library before searching, and add new MSAs to it (where the facility has set one up).
- New **MSAs & methods** tab on each job, with a paragraph for your methods section.

## 04/12/2026 (version 0.1.112)
- A job that Slurm did not answer for is no longer sent again by itself.
- ABCFold now says when job files cannot be read or removed.

## 04/12/2026 (version 0.1.110)
- The job script is built from the form and can no longer be edited.
- A custom template must be a file in your own workspace.
- The database and model locations are now set by the facility, not per person.

## 04/12/2026 (version 0.1.109)
- Help on the page: "?" icons and short tips on fields.
- Buttons that lead to a tab you do not have are no longer shown.

## 03/12/2026 (version 0.1.107)
- New look that matches the rest of MFF.

## 03/12/2026 (version 0.1.106)
- Homo-oligomer: choose 1 to 50 copies of the first protein on the Run tab.

## 30/11/2026 (version 0.1.104)
- Dates are shown as day month year.

## 27/11/2026 (version 0.1.102)
- Jobs now run in Science projects, chosen at the top of the page.

## 21/11/2026 (version 0.1.99)
- The page remembers your tab, your unfinished form and the job you had open.

## 19/11/2026 (version 0.1.95)
- One job at a time is sent to the cluster; the others wait in your queue.
- Download all: the whole job as one zip file.
- Failed jobs show why they failed.
