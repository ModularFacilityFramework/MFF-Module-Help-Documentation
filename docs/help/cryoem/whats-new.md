---
title: What's new
audience: all
updated: 23/12/2026
---

## 23/12/2026 (version 0.1.237)
- Grid boxes: **Clear** now takes off the **sample only**. The grid type, glow discharge, freezing device and its settings, the four grid positions, colour, kind, people and notes stay, so the box can be given a new sample at once. This replaces what Clear did in version 0.1.221 (which also reset the grids and settings). The clearing is still logged with the date, time and person, and earlier experiments still read the box as it was. Clear on a puck is unchanged: the boxes go back to **Grid boxes in no puck** and keep their samples. See [Clearing a box](cryoem/gridboxes#clear).

## 23/12/2026 (version 0.1.233)
- Storage: a new **Clear** button on each puck (on its row on the shelf, on pucks in no slot, and next to **Edit puck**). It takes every grid box out of the puck's places at once, with no question, and they go back to **Grid boxes in no puck**. Nothing is disposed of: the boxes keep their grids and samples. Each clearing is logged under **Clearings** in the puck's Edit window, with the date, time, person and which box came out of which place. See [Clearing a puck](cryoem/storage#clear-puck).

## 23/12/2026 (version 0.1.232)
- Storage: you can edit the puck itself. Use **Edit puck** next to the name of the shown puck, **Edit** on its row on the shelf, or **Edit** on a puck in **Pucks in no slot**. The window has the puck number, barcode, kind of puck (MiTeGen, 12 places; Molecular Dimensions, 11 places), state (Available, Checked out, In maintenance, Retired, Broken) and a note. The note shows below the puck on the shelf. Setting a puck to Checked out does not take it out of its slot: drag it to Pucks in no slot. See [Editing a puck](cryoem/storage#edit-puck). Needs MFF-Lab 0.1.62.

## 23/12/2026 (version 0.1.230)
- Storage: you can edit a grid box's grids without leaving Storage. Click the box's drawing or its **Edit** button in the list under the puck picture, or use **Edit** on a card in **Grid boxes in no puck** (drag with its drawing). The same box window as on the Grid boxes page opens; **Save** closes it and Storage is updated at once, with your puck and place still selected. Both lists also have **Clear**. You need the right to change that grid box. See [Changing a grid box's grids without leaving Storage](cryoem/storage#edit-box).

## 23/12/2026 (version 0.1.228)
- Grid boxes and Setup: the colour list now also has **Light purple**, a pale lavender, so it is Pink, Blue, Green, Yellow, White and Light purple. Lists already in use get it once. It can be renamed, recoloured or removed in the [Setup](cryoem/setup#colours) tab like any colour, and a removed one is not put back.

## 23/12/2026 (version 0.1.227)
- Grid boxes and Setup: the colour list now also has **White**, so it is Pink, Blue, Green, Yellow and White. Lists already in use get it once. It can be renamed or removed in the [Setup](cryoem/setup#colours) tab like any colour, and a removed White is not put back. White is shown with an outline so it can be seen on a white page.

## 23/12/2026 (version 0.1.226)
- Grid boxes: if you search for a grid box and none is found, then press **+ Add grid box**, the window opens with what you typed (up to 40 characters) already in the **Grid box number**, or in the **Name** if you choose the 4 clipped kind. See [Adding a grid box](cryoem/gridboxes#add).

## 23/12/2026 (version 0.1.224)
- Grid boxes: the list is no longer a wide table. Each box is a small card, and many cards sit side by side and wrap to the next row. A card shows the small drawing, the number or name, kind and colour (and "archived"), user, group, sample, freezing device, where it is stored, the number of experiments that used it, and the buttons **Edit** (**Details** if you can only look) and **Clear**. The search box, **Show archived** and **+ Add grid box** are as before.
- Grid boxes: a **Sort by** box replaces the column sort buttons. Choose Type, Box, User, Group, Sample, Grid, Device, Stored in or Experiments, then press **↑** or **↓**; press the pressed button again to take the sort off. Kept for each person. See [Sorting the cards](cryoem/gridboxes#sort).

## 23/12/2026 (version 0.1.222)
- Grid boxes: clearing a box leaves the grid facts of earlier experiments as they were. Their Methods text, Samples tab and grid choices in the forms do not change.

## 23/12/2026 (version 0.1.221)
- Grid boxes: **Clear** on a box's row and in its window says the box is finished with. Its sample, grid type, glow discharge, freezing device and four grid positions go back to a new box's, and the box can be used again. Nothing is deleted: the **Clearings** section keeps what the box held, with the date, time and who cleared it. See [Clearing a box](cryoem/gridboxes#clear). (From version 0.1.237 Clear takes off the sample only.)

## 23/12/2026 (version 0.1.220)
- Grid boxes and Storage: the 4 clipped grid box is now drawn, with four pockets in 2 rows of 2 and its name under the drawing, also in the places of a puck. The drawing is not yet measured from the real box. Needs MFF-core 0.1.437. See [Grid boxes](cryoem/gridboxes#clipped4-diagram).

## 23/12/2026 (version 0.1.219)
- Grid boxes: **+ Add grid box** is now only for the box itself: kind, number (or name), colour, user, group and notes. The sample, grid type, glow discharge, freezing device, the four grids and the picture are filled in afterwards with **Edit** on the box's row, whose window is unchanged. See [Adding a grid box](cryoem/gridboxes#add).

## 23/12/2026 (version 0.1.218)
- Grid boxes: there are now two kinds. **Grid box (with a number)** is the usual one. **4 clipped grid box (with a name)** holds four clipped grids only and has a name instead of a number. The list has a **Type** column and the search finds the name. See [Grid boxes](cryoem/gridboxes#kinds).

## 23/12/2026 (version 0.1.217)
- Storage: a list **Grid boxes in no puck** beside the picture of the puck. Drag a grid box from it onto a place of the puck to put it there, saved at once; drag it back onto the list to take it out, or to another place to move it. This replaces the window that the click on a place opened in 0.1.214 and 0.1.215; a click on a place now only shows the box in it. Needs MFF-core 0.1.436. See [Storage](cryoem/storage#well).

## 23/12/2026 (version 0.1.215)
- Storage: put grid boxes in the places (wells) of a puck from the Storage tab. Click a place in the picture of the puck, choose a grid box or Empty, and press Save. Lab's rules apply: a grid box can be in one place only, and a box in another puck must be taken out there first. See [Storage](cryoem/storage#well).

## 23/12/2026 (version 0.1.213)
- "Where it is now" is removed from the Storage tab: no text under the pucks, no such field in a slot's Edit window, and no Edit on **Pucks in no slot**. A slot's **Edit** only chooses the puck for the slot, and you can still drag pucks in and out of the slots.

## 23/12/2026 (version 0.1.212)
- Storage: on the shelf each puck is drawn from the side, as you see a puck standing in the storage, stacked from slot 1 at the bottom, with its number engraved on it (letters left of the round barcode label, digits right of it). Click a puck to see it from above, with its grid boxes, on the right. Only the MiTeGen puck has a side picture. Needs MFF-core 0.1.435.

## 23/12/2026 (version 0.1.209)
- Storage: every puck is drawn as the puck seen from above, with its number and how many grid boxes it holds, in the slots and in **Pucks in no slot**. Click a puck to see its grid boxes larger on the right.
- Storage: drag a puck and drop it on an empty slot, or back onto **Pucks in no slot**. A drop is saved at once. **Edit shelf**, next to the shelf's name, changes its name and number of slots; it cannot be shorter than its highest slot that holds a puck.
- Storage: a puck that is checked out in Lab shows **Checked out** and cannot be placed in a slot until it is checked back in. See [Storage](cryoem/storage).

## 23/12/2026 (version 0.1.208)
- Storage: **+ Add shelf** makes a new shelf with a name and a number of slots, and **Pucks in no slot** lists the pucks that are not in a slot. See [Storage](cryoem/storage).

## 23/12/2026 (version 0.1.205)
- New **Storage** tab: where the cryo-EM pucks are kept, as one column of slots (slot 1 at the bottom), with the puck number in each slot. Click a slot to see the puck as a picture and its grid boxes; **Edit** changes the puck in the slot. See [Storage](cryoem/storage). Added in 0.1.203; since 0.1.205 a slot shows the puck number only.

## 20/12/2026 (version 0.1.201)
- New field **Colour of the box** on a grid box. Boxes with no colour are shown grey.
- The grid box picture is now MFF's own drawing of the NanoSoft Hybrid Grid Box in its colour: clipped and unclipped places 1 to 4 from the notch, each grid with its sample name. A switch turns it notch down or notch up and MFF remembers your choice.
- New **Setup** tab with the list of **Grid box colours**: add, edit and remove colours. The Lab puck drawing shows each box in its colour.

## 19/12/2026 (version 0.1.200)
- New **Grids** sub-tab on an experiment: one row for each position of each grid box the samples used, with the cassette position, the data on the grid, its raw folder and its atlas. Atlases can be imported from the downloaded data.
- The **Results** sub-tab is now for each sample, not each dataset. **Link to cryoSPARC** or **Update** saves a new record each time, and the earlier ones stay as the history. A person can **Validate** a record. Choices made before are shown as **Earlier choice** and can only be deleted.
- The Summary line about processed screening results is also met by a results record of the sample.

## 19/12/2026 (version 0.1.198)
- Grid boxes are drawn wherever a box is shown: in the grid box window, as a small picture in the **Positions** column of the list, and in an experiment's sample window. The box is seen from above with the notch at the bottom; slot 1 is next to the notch. Each slot says the sample and Clipped, Unclipped or Not said. SCAUP numbers the boxes differently: MFF's numbering is the correct one.

## 19/12/2026 (version 0.1.195)
- The **Sample** tab is gone. Samples are made and kept in Science. In an experiment, **+ Add samples** lists the Science samples you may see, and **Edit** on a sample shows its grid boxes. The sample proposal's **Add details from a sample** lists the samples kept in Science.

## 19/12/2026 (version 0.1.194)
- New **Grid boxes** tab: the online version of the paper grid box form. One box holds up to 4 grids made the same way, with the grid type, glow discharge, freezing device (Vitrobot or Leica GP2) and the conditions of each grid. It has its own page on MFF's Access page.
- In an experiment's **Samples** tab, **Edit** on a sample now picks grid boxes instead of free-text grid fields. Their values are used in the Methods text and the eBIC proposal. Values typed earlier are kept as "Typed before grid boxes existed" until a box is added.
- New **Screening** sub-tab on every experiment: one record per grid screened on the Tundra, with the grid box and position, the processed dataset and pictures.
- Making an eBIC sample proposal from an experiment now fills grid foil, metal, mesh and holes from the sample's grid boxes (only where all its boxes agree), and copies the atlas, square and hole pictures from the screening.

## 18/12/2026
- On the cryoSPARC tab the number of projects now counts only attached projects (not detached, archived or others): **Active projects (attached)** on the Dashboard and the Projects tab, and "N active (attached) of M folder(s)" on each group's bar.
- Adding or changing something now opens in a window over the page, closed by **Save** or by **Cancel**, the × and Escape (nothing saved): a new experiment, a facility, a parcel or dewar, the samples to add and a sample's grid preparation, a dataset's details and its final job, the experiment summary (shown with an **Edit** button), the Sample tab, the Forms page, the EPU copy window, and correcting a Raw data dataset. The buttons that said Details and Close in the experiment tabs now say **Edit** (Details if you can only look).
- Search boxes above long lists, kept for you: experiment samples, datasets, results, proposals per sample, which sample is where, the Sample tab, the export history, the AI runs and past EPU events.

## 17/12/2026 (version 0.1.175)
- CryoEM now writes its part of MFF's daily report: one line with the sessions and movies collected in the day that ended and any new processing errors, and a graph of movies per day. It appears once MFF's daily report is installed.

## 13/12/2026 (version 0.1.174)
- Those pictures of 2D classes now have stronger contrast, so they are easier to judge.

## 13/12/2026 (version 0.1.173)
- The pictures of 2D classes that the AI looks at (and those used to train it) now show the detail in the middle of each particle. Before, the brightest part was often plain white.

## 13/12/2026 (version 0.1.172)
- The AI chat can now ask for up to 400 classes in a 2D Classification (it was 200), for sets of several million particles.

## 13/12/2026 (version 0.1.171)
- The AI chat no longer asks you to answer "Yes, queue it": ask it to run a job or an export and it queues it at once.

## 12/12/2026 (version 0.1.167)
- In an AI run the AI now tunes 2D Classification in iterations, within fixed limits. Each iteration is listed on the Raw data tab.

## 12/12/2026 (version 0.1.166)
- The AI chat can now export a dataset to cryoSPARC, choose 2D classes and carry on by itself after one confirmation. Your AI runs, with a Stop button, are on the Raw data tab.

## 12/12/2026 (version 0.1.164)
- cryoSPARC export: the diameter tuning has been removed. Type the particle diameters, or let them be filled in from earlier processing of the sample.

## 12/12/2026 (version 0.1.163)
- cryoSPARC export: Continue and Close export are gone. To run again, press Export to cryoSPARC; your settings are kept.

## 12/12/2026 (version 0.1.162)
- cryoSPARC export: a stopped export whose workspace or jobs are no longer in cryoSPARC is now closed by itself when you open the export window.

## 12/12/2026 (version 0.1.161)
- cryoSPARC export: the Continue and Close export buttons of a stopped export are now directly under 'What to do'.

## 12/12/2026 (version 0.1.160)
- cryoSPARC export: reports only what it finds in cryoSPARC; Continue makes a new workspace and new jobs when the old ones are not there; the export window no longer reads cryoSPARC over and over; the reason is shown beside the Export button when it is off.

## 12/12/2026 (version 0.1.159)
- Export to cryoSPARC: fixed "Tune the diameter first", which stopped before queuing any job. An export that ends early now says why and what to do.

## 12/12/2026 (version 0.1.158)
- Export to cryoSPARC: you can now untick anyone in "Who gets the e-mail when the export ends". Their access to the project does not change.

## 12/12/2026 (version 0.1.156)
- Export to cryoSPARC can now pick particles (Blob Picker) and extract them. The diameter is typed, taken from earlier processing of the sample, or tuned first on part of the micrographs.

## 12/12/2026 (version 0.1.154)
- Training examples are sent even when nobody has opened the Classification view.

## 12/12/2026 (version 0.1.152)
- 2D class examples are labelled 'selected' or 'rejected'.

## 12/12/2026 (version 0.1.151)
- cryoSPARC results now feed the AI training bank: 2D class selection and CTF curation.

## 12/12/2026 (version 0.1.148)
- cryoSPARC → Classification: a row is Done only once its MFF project really exists; names not made into MFF projects yet stay in To do.

## 12/12/2026 (version 0.1.146)
- cryoSPARC → Classification: typing a new MFF project name creates the MFF project, owned by the row's MFF owner; names saved earlier become MFF projects automatically.

## 12/12/2026 (version 0.1.145)
- cryoSPARC → Classification: the MFF project can now be one of MFF's existing projects, picked by number or title; anything else typed is a new name.

## 12/12/2026 (version 0.1.144)
- cryoSPARC → Classification is new: choose projects or users, click To do, Done or All, narrow the list with Only show, and edit the MFF owner and MFF project name cells as in a spreadsheet. Each change is saved at once. Tick rows (Shift-click for a range) and use the bar at the bottom for many at once.
- cryoSPARC → Projects is new: three figures at the top, filter buttons with counts, one table per group that folds, nothing hidden, and groups saved at once.

## 11/12/2026 (version 0.1.143)
- cryoSPARC → Classification: a project leaves To do once it has an MFF owner and an MFF project name; no dataset or Validated mark is needed.

## 11/12/2026 (version 0.1.142)
- cryoSPARC → Classification opens on To do: a project leaves the list once it has an MFF owner, an MFF project name and a dataset (or is validated); a cryoSPARC user once its MFF account is set. Done shows the finished ones, and the counts line says how many are left.

## 11/12/2026 (version 0.1.139)
- cryoSPARC → Classification: an MFF project column. Once a project's MFF owner is set, give it the name of the MFF project it will go into, one at a time or for many selected projects. The owner's names are offered as you type. A filter shows projects with no name yet.

## 11/12/2026 (version 0.1.138)
- cryoSPARC → Classification: tick many projects and accept the proposals, set the owner or dataset, or mark them validated in one go; change a dataset or owner in its own cell; tick cryoSPARC users and accept their matches.

## 11/12/2026 (version 0.1.137)
- cryoSPARC → Classification: administrators and developers can now correct each project's datasets and owner, set the MFF account of each cryoSPARC user, and mark projects validated. What MFF found by itself stays shown next to the corrections.

## 11/12/2026 (version 0.1.135)
- cryoSPARC tab: a Classification view lists every cryoSPARC project you can see. It shows the datasets each project's import jobs used (by name, with proposals for near names), its folder, who has access, a proposed owner, and the MFF account of each cryoSPARC user. It is for checking only; nothing is changed.

## 11/12/2026 (version 0.1.133)
- E-mail when it ends: people who cannot sign in to MFF can be found and are e-mailed.
- Exporting into an existing cryoSPARC project takes everyone's access off while it runs and gives it back at the end. The end e-mail goes to everyone in one e-mail, and the form and the history show who gets it.

## 09/12/2026 (version 0.1.130)
- The export window shows the destination project, who it is shared with and lets you share it from there, also for a project that already exists. You can name people and e-mail addresses to be e-mailed when the export ends.

## 08/12/2026 (version 0.1.126)
- No more "are you sure" questions for ordinary actions: they happen on the click. Only deleting something for good still asks.

## 08/12/2026 (version 0.1.125)
- Access can be given as read or write. With read you can look, but the buttons that change things are off or hidden.

## 08/12/2026 (version 0.1.124)
<!-- staff -->
- Staff: renaming the user who is copied on export e-mails is refused, with the reason, until that setting is cleared.
<!-- /staff -->

## 08/12/2026 (version 0.1.123)
- Access to every CryoEM tab, Sample included, is now given on MFF's Access page. The module's own Page Access tab is gone. Anyone who saw Sample through it needs the Sample right given there.

## 07/12/2026 (version 0.1.121)

- Export: the export window now fits when the Help panel is open beside it.

## 07/12/2026 (version 0.1.120)
- Export: a gain estimated by RELION is shown with a short plain line instead of a warning box.

## 07/12/2026 (version 0.1.118)
- cryoSPARC tab: Remove disc is also on the disc's row in the Discs table.

## 07/12/2026 (version 0.1.117)
- Experiments have a Methods sub-tab: a data collection table, the Materials and methods text, and Write with AI.

## 07/12/2026 (version 0.1.116)
- Experiments have a Results sub-tab: choose the final cryoSPARC job of each dataset and see its figures.

## 07/12/2026 (version 0.1.115)
- Experiments have a Data sub-tab: each dataset with its download, copy and cryoSPARC dates and its data collection values.

## 07/12/2026 (version 0.1.114)
- Experiments have a Shipping sub-tab for parcels, dewars, pucks and slots.

## 07/12/2026 (version 0.1.113)
- Experiments have a Forms sub-tab for the eBIC session report and sample proposals.

## 07/12/2026 (version 0.1.112)
- New Experiments tab: one place per visit, with its facility, samples, decisions and grid preparation.

## 07/12/2026 (version 0.1.111)
- cryoSPARC tab: managers can remove a retired disc, so its "not mounted" warning goes away.

## 07/12/2026 (version 0.1.110)
- The session report now matches the current report document.

## 07/12/2026 (version 0.1.109)
- The empty Overview tab is gone.

## 07/12/2026 (version 0.1.108)
- The Proposal tab is now **Forms**. Your old proposals are all there. If you do not see the tab, ask facility staff for the Forms right.
- New form type: **eBIC session report**, one report per microscope session, with a data collection table, pictures and Word export.

## 05/12/2026 (version 0.1.100)
- The AI chat can queue a single cryoSPARC job from a short list after you answer "Yes, queue it", and can read a job's results. See Questions.

## 04/12/2026 (version 0.1.99)
- CryoEM is one page, whether you open it from the left menu or from the Dashboard. TemControl is on that page; it no longer has a separate entry of its own in the left menu.

## 04/12/2026 (version 0.1.97)
- **Send the finished e-mail again** shows only to those who can use it: the person who made the export, administrators and developers.

## 04/12/2026 (version 0.1.96)
- A **?** next to a heading opens the help for that part, and field or column names show a short tip when you point at them.

## 04/12/2026 (version 0.1.95)
<!-- staff -->
- Page Access shows read-only to staff who may not change it, instead of offering Save.
<!-- /staff -->

## 04/12/2026 (version 0.1.94)
- The CryoEM page is ready to show CREMP and TemControl as sub-tabs when those modules are installed.

## 03/12/2026 (version 0.1.93)
- A wider export window.
- Export: a gain estimated from the images is labelled, and picked only when there is no supplied gain.
- A more compact page that follows MFF's colours.
- TemControl has its own full-height page.
- The finished e-mail of an export can be sent again.
- The CTF fit cut-off is 7 Å when left empty.
- The AI chat can look up datasets and cryoSPARC projects, and start an export after you confirm.

## 02/12/2026 (version 0.1.83)
- An earlier export no longer blocks a new one; a project deleted in cryoSPARC is shown as deleted.
- Options of earlier exports open again without an error.

## 01/12/2026 (version 0.1.81)
- New EPU import tab.
- Export to cryoSPARC in one click, with denoiser and junk detector, sharing when the jobs have finished, and e-mails.

## 30/11/2026 (version 0.1.63)
- Raw data scans, folder browsing, and the first version of Export to cryoSPARC.
- All dates are written day, month, year.

## 29/11/2026 (version 0.1.46)
- New cryoSPARC and Raw data tabs.

## 28/11/2026 (version 0.1.42)
- New TemControl tab.

## 27/11/2026 (version 0.1.40)
- Samples and proposals belong to projects. Tables can be sorted.

## 24/11/2026 (version 0.1.34)
- New Proposal tab for BAG time requests.

## 26/09/2026 (version 0.1.3)
- New Sample tab.
