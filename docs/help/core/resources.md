---
title: Resources
audience: staff
updated: 15/12/2026
---

Open **Users & Groups**, then **Resources**. For developers and administrators. It shows what each person, group and role gets in MFF: which modules, which pages of them, and server storage. It uses the same grants as **Setup**, **Preferences**, **Modules** and **Access**: a change made here shows there too.

## The three lists {#lists}
**Users**, **Groups** and **Roles**, each with a search box and sortable columns. One tick is one change, saved at once. Removing a tick deletes nothing: no data and no files.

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

A **Windows PC** is listed too. Only people with a campus login can sign in on it: a person without one has no tick for it, and the page says so. A group or role tick counts only for its members who have a campus login.

## Windows PCs {#windows-pcs}
A Windows PC has no account made on it. MFF only keeps the list of people who may sign in, from the same workstation ticks, and the password is checked by the campus sign-in server. In the machines table its kind is **Windows PC** and its sign-in rule reads **always applied**. A new tick waits under **Changes waiting for your yes**. Unticking someone, or switching their account off, takes them off the list at once, but it only takes effect at their next sign-in: a session that is already open stays open.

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
**Machines and settings** shows what each machine last said; **Check machines now** asks them again. **Removed machines that still hold accounts** lists machines taken out of the fleet module that still have accounts on them. The settings: where home folders go, the main group of university accounts (name:number), the extra groups every person gets, and the names MFF must never touch.

## The app's own pages {#app-pages}
On the **Roles** list: which of MFF's own pages each role can open. This is changed under **Setup**, **Preferences**, **Access**: see [Access](core/access).
