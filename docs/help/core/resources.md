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

## The app's own pages {#app-pages}
On the **Roles** list: which of MFF's own pages each role can open. This is changed under **Setup**, **Preferences**, **Access**: see [Access](core/access).
