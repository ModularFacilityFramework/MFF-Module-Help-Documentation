---
title: Tips
audience: all
updated: 13/12/2026
---

## file-upload
- category: What kind of file this is. It helps you and others find it.
- description: A few words saying what is in the file.
- roles: Everyone with one of these roles can open the file, besides its owner and administrators.

## tickets
- priority: How urgent it is. Use High when you cannot carry on working.

## users
- linux-account (staff): The full name of the server (Linux) account with the same user name, or "no Linux account".
- blocked-name (staff): One user name that nobody may register or be approved with. Capital letters make no difference.
- user-search (staff): Type a few letters of a name, user name, e-mail, group or role to show only the matching people.

## resources
- server-storage (staff): A folder on the server for the person's files. On a group or role it counts for every member. Removing it deletes no files.
- sign-in (staff): Whether the person can sign in to MFF. On: they get an e-mail with a link to set a password (7 days). Off: their password and two-factor sign-in are removed and they are signed out everywhere. Not for your own account, nor while a registration awaits approval.
- workstation-sign-in (staff): How many workstations this person, group or role may sign in to. Click the number and tick them. A greyed tick comes from their group or role. A new tick waits in "Changes waiting for your yes". Windows PCs: only people with a campus login can sign in; the others have no tick there.
- sign-in-rule (staff): "only report" lists who would be let in or refused and changes nothing. "enforce" shuts nobody out by itself: who would be refused waits in "Changes waiting for your yes" until "Make these changes". To undo, set it back to "only report" and make the listed "let them sign in" changes, before switching off the machine's own permission. Keep an administrator session open there. MFF's server lets in everyone with an account; compute servers only administrators; workstations only those ticked. A Windows PC has no rule to choose: its list is always applied, and a removal takes effect at the next sign-in.
- job-system (staff): Whether this person can run jobs. Open their row, choose the account (their group's is offered), check what would be run, then Add. Block stops new jobs and cancels queued ones; tick the box to cancel running ones too. Nothing is deleted. On a group or role, a tick lists its members as "to be added".
- draining (staff): A compute server that lacks someone's account should not take jobs. With this on, MFF drains such a server (only one it is allowed to change) and brings it back when the account is there. Off, it only lists them.
- app-pages (staff): Which of MFF's own pages the role can open. Changed under Setup, Preferences, Access.
- linux-account (staff): An account on the facility's Linux servers under the person's user name. Every machine that allows it is changed. Ticking looks on the machines first; unticking deletes nothing.
- linux-change (staff): Test machine: the machine changes are tried on first. Until a change has worked there, MFF changes no other machine. Keep an administrator session open on it.
- linux-settings (staff): Where home folders go, the main group of university accounts (name:number), the extra groups every person gets, and the names MFF must never touch.
- windows-admins (staff): The few people who administer this Windows computer. Pick a person or a group, then Add. Someone in both boxes is an administrator. Coming with 0.1.363.
- windows-users (staff): Everybody else who may sign in at this Windows computer. Empty at first: nobody can sign in until you add them. Coming with 0.1.363.
- windows-save (staff): Nothing is sent to the computer until you click this. The draft is kept if you leave the page. Coming with 0.1.363.
- windows-number (staff): Type the person's University number once. It makes a no-login account on the app server only, to hold their windows_home folder. Coming with 0.1.363.
- windows-delete (staff): Removes this person's Windows account on this computer for good. Their Linux account, files and windows_home folder are not touched. Coming with 0.1.363.

## tags
- name: A short word or two. Everyone who can sign in sees it.

## suppliers
- tags (staff): Press a tag to put it on this supplier or take it off. New tags are made under Supplier tags, below.

## feedback
- rating: How happy you are with what you are writing about. Five stars is best.
- anonymous: Your name is not kept or sent. You will not see this in your list or get a response.
- response (staff): The sender reads this, unless the feedback is anonymous.
