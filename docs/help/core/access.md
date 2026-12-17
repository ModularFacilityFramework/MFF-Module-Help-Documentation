---
title: Access: who sees what
audience: staff
updated: 17/12/2026
---

Open **Setup**, **Preferences**, then **Access**. This is the one place where access to every page of MFF and of every module is set. Modules have no access settings of their own.

## Who always has access {#always}
Developers and administrators always have access to every page, of the app and of every module, except Desk (below). They are shown with a lock, and this cannot be changed.

## Desk is private {#private}
Desk is private. Only the accounts named for it can see it; developers and administrators do not have it by themselves. Its line shows **Private** and cannot be changed here.

## Core pages {#core}
The **Core** tab has one line for each page of the app. Press **Edit access**.
- With no role listed, everyone can open the page.
- List roles to limit it to them. *Coming with 0.1.387:* move roles between **Roles with access** and **Roles with no access**: click one, or drag it across.
- Untick **Page enabled** to close the page to everyone except developers and administrators.
- Press **Save Changes**.

## Modules {#modules}
There is one tab for each installed module. A module that is removed disappears from this page. **Module access** says who sees the module at all: roles, groups or single people. With nothing chosen, only developers and administrators see the module.

*Coming with 0.1.387:* roles are moved between those two boxes. People and groups are added and removed in the list **People and groups**, as when you share something. Nothing is saved until **Save Changes**.

## Pages of a module {#module-pages}
Under **Pages**, each page of the module is listed. **Pages** says who may open each one. Press **Edit access** on a page to choose. Each role, group or person named gets a level: **None**, **Look only** or **Change**. (*Coming with 0.1.387:* on a page of a module, each person or group named has its level on its own line; roles' levels stay listed below with **Everyone else with the module**.) **Everyone else with the module** sets what all others get; **Not set** means the page's normal starting value. The same grants can be set per person, group or role on [Users & Groups, Resources](core/resources).

## "The module itself also limits who may use this" {#module-limits}
This warning means someone you grant here may still be refused by the module. It never applies to developers or administrators.

## Announcements and reports {#announcements}
Developers can manage announcements and open the user and file reports, as administrators can.

## What people notice {#effect}
Someone without access has no menu entry or tab for it. The help of a closed page is not shown to them either.
