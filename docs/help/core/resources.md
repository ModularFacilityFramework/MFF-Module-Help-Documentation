---
title: Resources
audience: staff
updated: 18/12/2026
---

Open **Users & Groups**, then **Resources**. For developers and administrators. It shows what each person, group and role gets in MFF: which modules, which pages of them, and server storage. It uses the same grants as **Setup**, **Preferences**, **Modules** and **Access**: a change made here shows there too.

## The three lists {#lists}
**Users**, **Groups** and **Roles**, each with a search box and sortable columns. One tick is one change, saved at once. Removing a tick deletes nothing: no data and no files.

The buttons for a person's Linux account, the workstations, the job system and the app's own pages open a window over the page; **Edit settings** changes the Linux settings, and **Add a service account** adds a service account. **Cancel**, the × and Escape close a window without saving. The machines list has a search box too, and what you typed is kept.

## Modules {#modules}
A tick in a module's column gives that module to the person, group or role.
- A greyed tick with **from group X** or **from role Y** comes from that group or role: change it on that group's or role's row.
- Developers and administrators show **always**: they have every module.
- **Private** (Desk) cannot be set here.
- The ticks of a person who cannot sign in are shown faded. They count once the person can sign in.

## Pages of a module {#pages}
Press **pages** under a module to choose, for each of its pages:
- **Not set here**: what the person gets comes from their group, their roles or the page's normal setting;
- **None**: they do not see it;
- **Look only**: they see it but cannot change anything;
- **Change**: they can use it fully.

A module that does not tell looking from changing offers **None** and **Open** instead. **Has now** says what they get in the end, and why.

## Server storage {#server-storage}
Gives a person their own folder on the server, used by modules that work with files. On a group or role it counts for every member. Removing it deletes no files.

## Sign-in {#sign-in}
On the **Users** list: whether the person can sign in to MFF. Switching it on sends them an e-mail with a link to set a password, valid 7 days. Switching it off removes their password and two-factor sign-in, and signs them out everywhere. You cannot change your own, nor that of someone whose registration still waits for approval.

## Linux accounts {#linux}
Shown only where MFF has a module that manages machines. The **Linux account** column is about an account on the facility's Linux servers under the person's user name. MFF changes every machine that allows it: see [Test machine](core/resources#linux-change).

Ticking someone first looks on the machines:
- if the account is already there, check it is the same person and choose **Take over**;
- if not, choose **University person** and type their university number, or **Outside person** and MFF picks the number.

The button beside the tick says where things stand: ready, to be done, take over?, waiting (a machine is off), conflict, failed or not checked yet. Open it to see each server. Unticking switches the account off in MFF and deletes nothing. When a switched-off account is still signed in somewhere, its details show where, with **End their open sessions**: programs running in those sessions are stopped; jobs in the job system are not touched. A tick on a group or role only lists its members as "to be added": each one is still confirmed one by one.

A user name with a Linux account can no longer be changed.

Accounts of outside people can be made on machines that keep them to a password held on that machine. It is the same password as in MFF, and a change of it follows by itself. People at the university keep their university password.

## Workstation sign-in {#workstations}
How many workstations a person, group or role may sign in to. Click the number and tick the workstations. A greyed tick comes from their group or role. A new tick waits under **Changes waiting for your yes**.

## Windows PCs {#windows-pcs}
Windows computers are not in the **Workstation sign-in** column. They have their own tab, with two boxes for each computer: see [Windows computers](core/resources#windows-computers).

## Windows computers {#windows-computers}
Once a computer has been set up from its tab in Fleet, and a person's row says Done, they can sign in there with their University user name and password. Each person's row says how far their account is: for example that it is not made, or that it is made but cannot be signed into yet.

Open **Users & Groups**, then **Resources**, then **Windows computers**. Here you choose who may sign in at each Windows computer, and who is an administrator there. The tab is always there. With no computer it says: "No Windows computer is listed yet. The computers come from Fleet: add one there." A computer that is off, unmanaged or not read yet is listed with its state. The computers are read by themselves, shortly after a restart and then every 5 minutes, so a newly added one can take up to 5 minutes to appear.

The boxes are the same as under **Setup → Preferences → Access**. Each computer has:
- **Administrators** (the small box): the few people who administer that computer.
- **Users** (the big box): everybody else who may sign in.
- **No access**: every other role, group and person.

Click a name in **No access** to add it to **Users**, or drag it to **Administrators** to make an administrator. Drag a name between boxes to move it. To take one out, click it in its box or drag it to **No access**. Roles can be chosen too. Then click **Save and apply**.

The **Users** and **Administrators** boxes also take [equipment groups](core/equipment-groups), shown with a microscope icon. Members follow the group.

Someone in both boxes is an administrator. Both boxes start empty: nobody can sign in until you add them. Being an MFF administrator or developer gives no access to a Windows computer by itself.

### A computer attached to Lab equipment {#windows-equipment}
A Windows computer can be attached to one piece of Lab equipment. This is chosen in Fleet, not here. For such a computer the **Users** box is not shown. Instead you see "Users come from <equipment> (groups: A, B)" and the names of the people. Those people are every active member of every equipment group (not archived) of that equipment. The **Administrators** box works as before. Someone who is both in the groups and in **Administrators** is an administrator. Being an MFF administrator or developer gives no access here by itself.

When someone joins or leaves one of those groups, or a group is archived, access follows by itself within a few minutes. You do not need to save. If the computer is detached from the equipment in Fleet, the **Users** box you had before comes back.

Changes in the boxes are only a draft. "Unsaved changes: nothing has been sent to the computer yet." shows until you click **Save and apply**. The draft is kept if you leave the page or reload. Only MFF administrators can change the boxes. **Save and apply** asks nothing further.

Under the boxes, each person shows how it went:
- **Done**.
- **Failed**, with the reason.
- **Waiting**: the computer has not yet confirmed what was asked, for example because it is off or the account is not made. The row says which.
- **Blocked**: for example the user name cannot be a Linux name, or the home folder that is there belongs to another account. The reason says which.

**Done** means the computer itself has reported that the account is there. Until then the person shows **Waiting** with what is true, for example that the account is not yet made.

If somebody joins or leaves a group in a box, or their role changes, they gain or lose access without another **Save and apply** (within about a minute).

A person with no Linux account gets one by itself, only to hold their files for the Windows computers, with a home folder and windows_home. The account made for them cannot be used to sign in to any Linux machine. It has no password of its own and is closed, so the University password and SSH keys are refused too, and it has no command line. An existing account is used as it is; only a missing folder is made in it. MFF never deletes or renames a Linux account or home folder. New folders use the place and main group most accounts on the app server already use; both can be set in Linux settings ("Machines and settings", Linux settings: the home folder, and "Main group of university accounts").

After **Save and apply**, "Saved and applied." appears only when everyone is done. Otherwise the message names each person who is Blocked, Failed or Waiting, with the reason. **Delete from this computer** answers the same way.

A protected account (marked by the machine, listed under "Names MFF must never touch", or the account MFF runs as) that already exists on the app server can be added. MFF changes nothing in the account. If it is the account MFF itself runs as, MFF makes its empty windows_home folder when it is missing. For any other protected account no windows_home folder is made: it has to be made by hand.

Saving can take several minutes when an account on the computer has to be changed or deleted. If you see 'No answer came back in time', the change may still be going on: look at the list again in a few minutes before saving again.

Saving one computer holds only that computer. Its button reads "Saving and applying…" until the answer comes, usually within a minute, and the answer appears under the button. You can change and save the other computers meanwhile. If you change the boxes of the computer while it is being saved, the newer change is not sent: it stays marked as unsaved until you click **Save and apply** again.

### Setting up a computer {#windows-setting-up}
A computer is set up from its own tab in Fleet, not from this list: this list only says who may use which computer. See [Signing in on a Windows computer](fleet/machine#signing-in-on-a-windows-computer).

### No longer have access {#windows-lost}
Lists people who had access and lost it. The reason is one of "Taken out of a box", "Left the group or role", "MFF user disabled" or "MFF user deleted". The columns are Person, Login, Since (dd/MM/yyyy), Why, and On the computer: **Blocked** means they cannot sign in; **Waiting** means the computer has not yet confirmed it (from 0.1.372).

A person taken out shows **Waiting** until the computer has confirmed that they cannot sign in there. A computer that is off has not been changed yet.

Their Windows account is kept (switched off), so adding them back brings it back as it was. A deleted MFF user stays in this list with their login and date.

**Delete from this computer** asks first, because it is permanent: the person's Windows account on that computer is removed for good. Their Linux account, Linux files and windows_home folder are never deleted or changed.

## Sign-in rule {#sign-in-rule}
In the machines table, each machine has a sign-in rule. **only report** lists who would be let in or refused, and changes nothing. **enforce** applies it, but choosing it shuts nobody out by itself: who would be refused is listed under **Changes waiting for your yes**, and happens only on **Make these changes**. Try it on the test machine first, with an administrator session kept open there. MFF's own server lets in everyone with an account; compute servers only administrators; workstations only those ticked.

To undo, set the rule back to **only report**: MFF then lists "let them sign in" for those it refused, and making that change lifts it. Do this before switching off the machine's own permission to be changed, which lifts nothing by itself.

## Test machine {#linux-change}
MFF changes every machine that allows it; there is nothing to switch on. A machine that only allows comparing says so under its State.

Before the first change, tick one machine under **Test machine**. Until a change has worked there, no other machine is changed. The sign-in rule is tried on it in the same way. While ticked, that machine gets every account and is changed only when you press **Make these changes**. Once both have worked, the column goes away. Keep an administrator session open on the test machine while you try it.

New accounts are listed under **Changes waiting for your yes**, with what would be done on which machine. **Make these changes** does it. **Held back** says why something is not done: for example, a conflict on one machine means nothing is made anywhere, and accounts of outside people wait for sign-in rules. Machines that were off catch up by themselves. Switching an account off needs no second yes.

## The job system {#job-system}
Shown where MFF has a module that runs jobs; the column carries that module's name. It says whether a person can run jobs. Open their row, choose the account (their group's is offered), check what would be run, then press **Add**. **Block** stops new jobs and cancels queued ones; tick the box to cancel running ones too. Nothing is deleted. On a group or role, a tick lists its members as "to be added".

What the button says:
- **ready**: the person can run jobs;
- **waiting**: server storage or the Linux account must come first, or a server lacks the account;
- **working**: being done now;
- **failed**: with the reason, and **Retry**;
- **blocked**, **not added**, or **not read** (the job system could not be asked).

**Draining:** a compute server that lacks someone's account should not take jobs. With draining on, MFF drains such a server (only one it is allowed to change) and brings it back when the account is there. With it off, MFF only lists them.

## Service accounts {#service-accounts}
Accounts nobody signs in to. Type a name, press **Look up**, then add it or take it over.

## Machines and settings {#machines}
**Machines and settings** shows what each machine last said. The machines are read by themselves, shortly after a restart and then every 5 minutes. **Removed machines that still hold accounts** lists machines taken out of the fleet module that still have accounts on them. The settings: where home folders go, the main group of university accounts (name:number), the extra groups every person gets, and the names MFF must never touch.

## The app's own pages {#app-pages}
On the **Roles** list: which of MFF's own pages each role can open. This is changed under **Setup**, **Preferences**, **Access**: see [Access](core/access).
