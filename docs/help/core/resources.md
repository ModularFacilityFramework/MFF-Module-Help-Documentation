---
title: Resources
audience: staff
updated: 08/12/2026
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
Gives a person their own folder on the server, used by modules that work with files. On a group or role it counts for every member, and you are asked first. Removing it deletes no files.

## Sign-in {#sign-in}
On the **Users** list: whether the person can sign in to MFF. Switching it on sends them an e-mail with a link to set a password, valid 7 days. Switching it off removes their password and two-factor sign-in, and signs them out everywhere. You cannot change your own, nor that of someone whose registration still waits for approval.

## Linux accounts {#linux}
Shown only where MFF has a module that manages machines. The **Linux account** column is about an account on the facility's Linux servers under the person's user name. MFF changes a machine only if that is switched on for it: see [May MFF change it](core/resources#linux-change).

Ticking someone first looks on the machines:
- if the account is already there, check it is the same person and choose **Take over**;
- if not, choose **University person** and type their university number, or **Outside person** and MFF picks the number.

The button beside the tick says where things stand: ready, to be done, take over?, waiting (a machine is off), conflict, failed or not checked yet. Open it to see each server. Unticking switches the account off in MFF and deletes nothing. A tick on a group or role only lists its members as "to be added": each one is still confirmed one by one.

A user name with a Linux account can no longer be changed.

## May MFF change it {#linux-change}
Each machine has a setting **May MFF change it**:
- **no, compare only** (the default): MFF looks, and changes nothing;
- **yes, as the test machine**: MFF may change this one machine, to try it;
- **yes**: only after a successful test.

Keep an administrator session open on the machine while you try it. The machine itself must also allow it.

New accounts are listed under **Changes waiting for your yes**, with what would be done on which machine. **Make these changes** does it. **Held back** says why something is not done: for example, a conflict on one machine means nothing is made anywhere, and accounts of outside people wait for sign-in rules. Machines that were off catch up by themselves. Switching an account off needs no second yes.

## Service accounts {#service-accounts}
Accounts nobody signs in to. Type a name, press **Look up**, then add it or take it over.

## Machines and settings {#machines}
**Machines and settings** shows what each machine last said; **Check machines now** asks them again. The settings: where home folders go, the main group of university accounts (name:number), the extra groups every person gets, and the names MFF must never touch.

## The app's own pages {#app-pages}
On the **Roles** list: which of MFF's own pages each role can open. This is changed under **Setup**, **Preferences**, **Access**: see [Access](core/access).
