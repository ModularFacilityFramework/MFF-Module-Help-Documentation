---
title: Setup: your default settings
audience: all
updated: 23/12/2026
---

Your own default settings for new jobs. They are the same for all projects.

## Saving your settings {#setup}
1. Check the **Environment** settings. Leave them as they are unless facility staff tell you otherwise.
2. Check the **Resource request**: partition (which group of computers), CPUs per task, memory and wall time (the longest the job may run).
3. Choose which **MSA method** new jobs start with (the tick box says "Use MMseqs2 (public ColabFold server, needs internet) instead of jackhmmer (the local sequence databases), by default": ticked = MMseqs2, not ticked = jackhmmer) and whether new jobs use templates. You can still choose another method on the Run tab for each job.
4. Press **Save settings**. You see "Settings saved."

## For the whole site {#site}
Administrators and developers see the field **AlphaFold 3 model parameters folder** with its own **Save folder** button (separate from **Save settings**). Type the full path and save; an unsaved edit is kept if you leave the page. Everyone else sees only whether the folder is set. Leaving it empty removes it.

The folder is checked. If it does not exist on the server, or holds neither `af3.bin` nor `af3.bin.zst`, a red message shows under the field; with no folder set, Setup also says so in red. While the folder is not right, AlphaFold 3 jobs that need it are refused when you press **Run**. People who are not administrators see the same message, without the path, here and on the refused Run.

**From your core account** shows your account, e-mail and workspace folder. You cannot change them here.

The **sbatch script preview** shows the kind of job script your settings produce, using an example job. It cannot be edited. The preview is closed at first. Click the heading to open or close it; the page remembers your choice. Its help icon is inside the block.
