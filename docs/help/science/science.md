---
title: Science
audience: all
updated: 19/12/2026
---

The Science page has the main tabs **Projects**, **Materials**, **Sample declarations** and **Project requests**. Opening a project shows its own tabs: **Overview**, **Items**, **Ligands**, **Samples**, **Sharing** and, for those who manage it, **History**. Science remembers the tab, search, sort and the project you had open, also after a reload.

## Projects {#projects}
The list of projects you can see.
- Choose **My projects** (you own them), **Shared with me**, or **All I can see**.
- Search by number, title or owner. Tick **Show archived** to include archived projects.
- Columns: Number, Title, Owner, Items (how many jobs and records other modules have added), Updated, and Your access.
- Every column sorts up or down with its two buttons.

## Creating a project {#create-project}
1. Click **+ New project**. A window opens over the page. If you do not see the button, you need to ask for your first project (see [Project requests](science/science#requests)).
2. Enter a **Title** and, if you like, a **Description**.
3. Under **Share with** are the same boxes as on the [Sharing tab](science/science#sharing): add users or groups now if you want. Nothing is saved until **Create**. Nobody is chosen at first, and you can change this later.
4. Click **Create**. The window closes and you are the owner. **Cancel**, the × and Escape close the window without saving.

A half-filled window is kept if you leave the page and come back.

## Inside a project: Overview {#overview}
- Shows the title, description, number, owner, the project's data folder (if your facility has set one up) and when it was created.
- The owner, administrators and developers can **Edit** the title and description (it opens in a window: **Save** closes it, **Cancel**, the × and Escape close it without saving), **Archive** the project (it then disappears from pickers but nothing is lost) or **Restore from archive**.
- **Delete project...** is at the bottom, for the owner, administrators and developers. See [Deleting a project](science/science#delete).
- If you only have Read access, you see a note that you can view the project but not add to it.

## Inside a project: Items {#items}
The jobs and records that other modules have added to this project, for example a cryoEM export or a plate.
- Columns: Module, Type, Title, Status, Created by, Updated.
- The search box above the list ("Search module, type, title or person") filters it as you type. Your search is kept for you.
- Click a title to open it in its module. An item from a module you cannot use is shown greyed out.
- In the Project template you see only the items you made.

## Inside a project: Ligands {#project-materials}
- Lists the ligands linked to this project. Proteins and complexes are samples: they are on the **Samples** tab.
- With Write access you can **Add an existing record** from the Materials tab (the button is above the list), or **Remove** one from the project. Removing only unlinks it; the record itself stays.
- To make a new ligand, create it on the **Materials** tab first.

## Inside a project: Samples {#project-samples}
The samples of this project: the same list and window as the **Sample declarations** tab, for this project only. See [Sample declarations](science/science#samples).

## Inside a project: Sharing {#sharing}
- Shows the owner and everyone the project is shared with, directly or through a group, with their level.
- There are two boxes, **Write (can run jobs)** (the small one) and **Read** (the big one), with **Not shared** below. Users and groups are both there.
- The owner, administrators and developers can change the sharing: click a name in **Not shared** to add it to **Read**, or drag names between the boxes. To take one out, click it in its box or drag it to **Not shared**. Each move is saved at once and recorded on the History tab. For everyone else the boxes are read-only.
- Access adds up: if someone has Read directly and Write through their group, they have Write.
- If removing someone, or lowering them to Read, leaves them with no project at all, a note afterwards says who: they will have to ask for a new one.
- **Hand the project over**: the owner can give the project to someone else, chosen in the person picker (type to search). You stay on it with Write access.

## Inside a project: History {#history}
Only the owner, administrators and developers see this tab. It lists every change: creation, shares added, changed or removed, hand-overs, renames, description changes, archive, restore and deletion, and sample declarations added, changed, moved to another project and deleted, with when (day/month/year and time) and who. You can search and sort it. Changes made before 03/12/2026 were not recorded.

## Deleting a project {#delete}
1. On the Overview tab, click **Delete project...**.
2. Read the summary of what goes: the project, its shares, its list of items and its links to ligands.
3. Type the project number (for example P-0012) and click **Delete for good**. This cannot be undone.

What stays: the ligand records themselves, every module's own data and files, the project's folder and all files in it, the project's history and its sample declarations. The declarations then belong to no project; the person who made each one, the people named on it, administrators and developers still see it. The Project template cannot be deleted.

## Materials {#materials}
Your ligands, kept once and linked into as many projects as you need. Proteins and complexes are not here any more: they are samples, on the **Sample declarations** tab and a project's **Samples** tab. Each protein or complex record that was here became a sample with one protein component that kept its name, sequence and UniProt ID. Its description went into **Notes about the construct**, its owner is the person who made it, and private or public was kept. One sample was made for each project it was linked to. A record that was in no project, or only in the Project template, became a sample with no project: its owner, administrators and developers see it, and everyone if it was public.
- Search by name or owner, and show **All I can see**, **Mine** or **Public**.
- **+ New ligand** opens a window: enter a Name and, if you have it, a SMILES string. Then choose the Visibility and **Save**. **Save** closes the window; **Cancel**, the × and Escape close it without saving.
- **Private** records can only be used in your own projects. **Public** records can be found by everyone and used in their projects.
- **Edit** (it opens the same window) and **Delete** are offered on your own records. A record still used in a project cannot be deleted: remove it from those projects first.
- The **In projects** column says how many projects use the record.

## Sample declarations {#samples}
A sample is the one place for everything about a sample: what it is, what it is made of, its data and its safety declaration. It lives inside a project. Diamond's user administration system (UAS) asks for the health and safety declaration, so Science collects it for proteins, DNA and RNA. Other modules will read and write the same samples.
- The list shows the samples of every project you can see, plus any you made or are named on. Search by sample, organism, PI or user, choose one project, and sort any column.
- The table also has **Components** (the names, kinds, copies and the biological unit, for example "4-mer") and **Hazards**.
- PIs are chosen from people whose job position is PI. Users can be anyone with an active MFF account, including contacts who never sign in.

To add a sample:
1. Click **+ New sample**. A window opens over the page. You need Write access to a project; the Project template and archived projects cannot hold samples.
2. Fill in the sections below. Only the **Project** and the **Sample name (acronym)** are required.
3. Click **Create**. The window closes. **Cancel**, the × and Escape close it without saving.

The sample's name in the table opens it read-only. **Edit** opens the same window to change it.

### The sections of the window {#sample-sections}
- **Sample**: the project, the name (acronym), the function, the source organism, the immediate source organism, the expression organism, who can see it, the PIs and the users. **Who can see it** is **Private** (the people who can see its project, and those named on it) or **Public** (everyone with the Samples page can see it, read only: they cannot change it). Choose people in the boxes: click a name in **Not chosen** to add it, or click it in its box to take it out.
- **Components**: add proteins, DNA or RNA with **+ Protein**, **+ DNA** or **+ RNA**. Each has a name, a function, a sequence, its kDa and its number of copies; a protein also has a UniProt ID. The sequence takes letters only: a FASTA header, spaces and numbers are ignored. The copies give the biological unit as a number of mers, and the window shows, for example, "Biological unit: 4-mer, 160 kDa". Ligands stay in the **Materials** tab.
- **Construct**: the possible symmetry (C1 to C8, D2 to D8, T, O or I; for cryo-EM), the **Assembly size (Angstrom)**, and notes about the construct. **Name of the assembly, if not worked out from the components** is for a name you type yourself: it replaces the term CryoEM works out, such as homodimer or A2B1.
- **Sample data**: the buffer, pH, quantity and its unit, concentration and its unit, what happens to what is left (a choice: **Removed by the user** or **Stored at -80 C**), notes on what is left, what is expected on the Tundra (cryo-EM), and the scientific question.
- **Safety**: the declaration for Diamond. Choose the hazards: biological, chemical, radiological or non-hazardous (non-hazardous excludes the others). Then the sample type, the holder (for example a cryo-EM grid), the hazard group (1 to 4), the containment level (CL1 to CL4), and whether it falls under Schedule 5, is genetically modified or has human cells. Add the specific hazards and the control measures.

### A homology model for a protein {#homology-model}
After the sample is saved, a protein can have a homology model.
- **Find online** reads the AlphaFold DB by the protein's UniProt ID.
- If none exists, **Calculate with ABCFold** starts a job in the sample's project. You need access to ABCFold's Run and Results pages. The job shows in the project's **Items**. Open the sample later and press **Check the job**; when the job is done, the model is kept on the protein.
- You can also **Download** and **Remove** the model. A changed sequence drops the old model.

### Who can do what {#sample-rights}
- **Edit** and **Delete** are offered to people with Write access on the sample's project, and to administrators and developers. If the project was deleted, the person who made the sample can still edit or delete it.
- Editing lets you move a sample to another project you can write in.
- Being named as a PI or user lets you see the sample. It gives no other rights.
- Every sample added, changed, moved or deleted is recorded on the project's **History** tab.
- An unsaved window is kept if you leave the page and come back.

## Project requests {#requests}
Ask for a project when you cannot create one yourself.
1. Click **+ Request a project**. A window opens: enter a **Title** and **What is it for?** (a few lines).
2. Optionally choose a **Group** and your **PI**. For the PI, type a name and pick it. Only PIs are offered, one person or none.
3. Click **Send request**. It shows under **My requests** as **Waiting**.
4. When it is decided, you see a note in Science (and an MFF notification). If approved, the project exists with you as its owner. If declined, the note may say why.

You can **Cancel request** while it is still waiting.

## Deciding requests {#deciding}
People who approve projects see **Requests to decide**, and a count on the tab. A search box above the list ("Search person, title, group or PI") filters it as you type, and your search is kept for you.
- **Approve** creates the project, with the person who asked as its owner.
- **Decline**, optionally with a note to the person.

<!-- staff -->
## For staff {#for-staff}
- Who may approve requests is set on core's Access page: the page "Approve project requests". Administrators and developers always may.
- Administrators and developers have full access to every project. Facility managers and facility staff have the access they are given, like everyone else, but can create projects without asking.
- An administrator or developer can make one project they own, shared with nobody, their **ALL place**: Overview tab, **Make this my ALL place**. It is renamed "ALL", shown without its number, and cannot be shared, handed over, archived or deleted while it is an ALL place.
- On the Project template, the Sharing tab has a drop-down of its own, **Everyone (all users)**: **Not shared**, **Read** or **Write (can run jobs)**.
<!-- /staff -->

## If a tab is missing or read-only {#page-access}
An administrator decides, on core's Access page, which Science tabs you can use: **Projects**, **Materials**, **Sample declarations**, **Project requests** and **Approve project requests**. Each one can be hidden, read-only or open.
- A hidden tab does not appear.
- On a read-only tab you can look, search and sort, but the buttons that add, change or delete are not shown.
- On a read-only **Projects** tab, a project's tabs are read-only too, but its **Samples** tab follows **Sample declarations**.
- Administrators and developers can always use every tab.
- Your access to a project still decides which projects and records you see and can change.
