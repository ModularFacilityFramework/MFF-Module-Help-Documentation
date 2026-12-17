---
title: Setup: your default settings
audience: all
updated: 17/12/2026
---

Your own default settings for new jobs. They are the same for all projects.

## Saving your settings {#setup}
1. Check the **Environment** settings. Leave them as they are unless facility staff tell you otherwise.
2. Check the **Resource request**: partition (which group of computers), CPUs per task, memory and wall time (the longest the job may run).
3. Choose whether new jobs use MMseqs2 and templates by default.
4. Press **Save settings**. You see "Settings saved."

## For the whole site {#site}
*Coming with 0.1.168:* administrators and developers set the three folders of the whole site here, each with its own **Save folder** button (separate from **Save settings**): **AlphaFold 3 model parameters folder**, **Sequence database folder** and **Shared MSA library folder**. Type the full path and save; an unsaved edit is kept if you leave the page. If nothing is saved for a folder but one is set on the server, the server's folder is used and shown greyed in the box. Clearing a saved folder goes back to the server's one, if there is one; with no model parameters folder at all, AlphaFold 3 jobs are refused. A change applies to jobs made (or resubmitted) afterwards, not to jobs already made. Everyone else sees only whether the model parameters folder is set.

The model parameters folder is checked. If it does not exist on the server, or holds neither `af3.bin` nor `af3.bin.zst`, a red message shows under the field; with no folder set, Setup also says so in red. While the folder is not right, AlphaFold 3 jobs that need it are refused when you press **Run**. People who are not administrators see the same message, without the path, here and on the refused Run.

**From your core account** shows your account, e-mail and workspace folder. You cannot change them here.

The **sbatch script preview** shows the kind of job script your settings produce, using an example job. It cannot be edited. The preview is closed at first. Click the heading to open or close it; the page remembers your choice. Its help icon is inside the block.
