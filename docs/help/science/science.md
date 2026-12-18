---
title: Science
audience: all
updated: 18/12/2026
---

The Science page has the main tabs **Projects**, **Materials**, **Sample declarations** and **Project requests**. Opening a project shows its own tabs: **Overview**, **Items**, **Proteins, complexes & ligands**, **Samples**, **Sharing** and, for those who manage it, **History**. Science remembers the tab, search, sort and the project you had open, also after a reload.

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

## Inside a project: Proteins, complexes & ligands {#project-materials}
- Lists the records linked to this project.
- With Write access you can **Add an existing record** from the Materials tab (the button is above the list), or **Remove** one from the project. Removing only unlinks it; the record itself stays.
- To make a new record, create it on the **Materials** tab first.

## Inside a project: Samples {#project-samples}
The sample declarations of this project: the same list and window as the **Sample declarations** tab, for this project only. See [Sample declarations](science/science#samples).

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
2. Read the summary of what goes: the project, its shares, its list of items and its links to proteins, complexes and ligands.
3. Type the project number (for example P-0012) and click **Delete for good**. This cannot be undone.

What stays: the protein, complex and ligand records themselves, every module's own data and files, the project's folder and all files in it, the project's history and its sample declarations. The declarations then belong to no project; the person who made each one, the people named on it, administrators and developers still see it. The Project template cannot be deleted.

## Materials {#materials}
Your proteins, complexes and ligands, kept once and linked into as many projects as you need.
- Choose **All kinds** or one kind, search by name, UniProt ID or owner, and show **All I can see**, **Mine** or **Public**.
- **+ New record** opens a window: choose the Kind, enter a Name and, if you have them, a UniProt ID, a sequence or a SMILES string. Then choose the Visibility and **Save**. **Save** closes the window; **Cancel**, the × and Escape close it without saving.
- **Private** records can only be used in your own projects. **Public** records can be found by everyone and used in their projects.
- **Edit** (it opens the same window) and **Delete** are offered on your own records. A record still used in a project cannot be deleted: remove it from those projects first.
- The **In projects** column says how many projects use the record.

## Sample declarations {#samples}
A sample declaration says what a sample is and who it belongs to, inside a project.
- Each declaration has a **Sample name (acronym)** (required), a **Function**, a **Source organism** and an **Expression organism** (all free text). It also lists its **PIs** and **Users**.
- PIs are chosen from people whose job position is PI. Users can be anyone with an active MFF account, including contacts who never sign in.
- The list shows the declarations of every project you can see, plus any you made or are named on. Search by sample, organism, PI or user, choose one project, and sort any column.

To declare a sample:
1. Click **+ New sample declaration**. A window opens over the page. You need Write access to a project; the Project template and archived projects cannot hold declarations.
2. Choose the **Project** and enter the **Sample name (acronym)**. Fill in the other fields you know.
3. Choose people in the boxes **PIs** (principal investigators) and **Users**: click a name in **Not chosen** to add it, or click it in its box to take it out. They are saved with **Create**, or with **Save** when you edit.
4. Click **Create**. The window closes. **Cancel**, the × and Escape close it without saving.

- **Edit** (it opens the same window) and **Delete** are offered to people with Write access on the declaration's project, and to administrators and developers. If the project was deleted, the person who made the declaration can still edit or delete it.
- Editing lets you move a declaration to another project you can write in.
- Being named as a PI or user lets you see the declaration. It gives no other rights.
- Every declaration added, changed, moved or deleted is recorded on the project's **History** tab.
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
