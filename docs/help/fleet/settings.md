---
title: Settings
audience: all
updated: 23/12/2026
---

The list of machines and the limits of the traffic light. Settings is for administrators unless access is given. With read access you see the machine list, disc roles and limits, with the note "You can look at these settings but not change them."

## Machines {#machines}
The machines table is one list in sections, with a heading for each: GPU nodes, Other compute nodes, Workstations, Windows workstations, Servers, Storage, Switches and Other, the same categories and order as the Summary page. The number of machines is in each heading. Sorting a column sorts inside each section. The search box above the table (the same shared search box as everywhere in MFF) also finds people by the names in the **Access** and **Administrators** columns. Results filter as you type, it shows "N of M" while you type, a × button clears it, every word you type must match (in any order, ignoring capitals and accents), and what you typed is remembered for you.

For a Windows PC there are two columns. **Access** shows core's own answer: the groups in the PC's Users and Administrators boxes, and everybody who may sign in, however they got that right. **Administrators** lists everybody who is an administrator on that PC, however they got it; point at the cell to see the administrator groups. Names are short (first names; two people with the same first name get the first letter of the last name), and pointing at a cell shows the full list. Nothing is changed here: access and administrators are set only in core. Other machines show a dash.

- **Add machine** (above the table) and **Edit** (on the machine's own row) open the machine window: name, nickname, address, type, section, notes and a few options. **Save** keeps the changes and closes it. Nothing in Fleet opens a form at the top of a page: each opens as a window over the page. **Cancel**, the × and Escape close it without saving. What you typed and did not save is kept for next time; **Discard my changes** in the window throws it away.
- **Leave out of the daily report**: the machine is not mentioned in MFF's daily report; monitoring, traffic light and alerts stay as they are.
- Among the types, **Ping only (switch)** is for a network switch and **Management controller** for a server's built-in controller (see [Management controllers](fleet/machine#management-controllers)).
- To move a machine into another section, open Settings, click **Edit** on its row, choose the **Section** (for example Windows workstations) and click **Save**. The section is changed in the machine's Edit window; the table has no Section column, the heading says it. A section only groups the list: it changes nothing on the machine.
- **Login name on the PC** (Windows PCs only): the name of the administrator account that Fleet signs in with over SSH. Fill it in only for a PC that has been set up to accept Fleet. While it is empty, Fleet does not sign in to the PC and shows it grey: nothing is read.
- **Hostname the machine should report** also applies to Windows PCs: it is the PC's computer name. Fleet never takes the name a machine reports. For a Windows PC the name Fleet expects is the name of its record in the DHCP list, and Fleet gives a renamed PC that name itself (see [The name of a Windows PC](fleet/machine#windows-name)). Any other machine that reports another name is blocked until it has the right name.
- A machine is listed once: a second entry under the same host name is refused.
- **Drain first** (compute servers only, off to start with): see [Drain first](fleet/machine#drain) on the machine tab. Try it on one server first.

<!-- staff -->
The place of the DHCP list is `DHCP_CONF` in the `.env` (the path of dhcpd.conf, `/etc/dhcp/dhcpd.conf` if it is not set). `SERVER_PC_HELPER` in the `.env` is the helper that Join Fleet uses for the server step; it is normally not changed.
<!-- /staff -->

## Lab equipment (Windows computers) {#equipment}
Each Windows PC row in the machines table also shows its **Lab equipment**, the room and the groups that use it, read live from Lab and from Users & Groups; with no link it says "No equipment linked", and if Lab no longer has the item, "not found in Lab". The search box also finds a PC by its equipment or group name.

A Windows computer can be attached to one piece of Lab equipment, and a piece of equipment can have only one computer. If you choose equipment that already has another computer, **Save** says "That equipment already has a computer: <name>. Unlink it first." Clear the **Lab equipment** field on that other computer first. The link is also shown, and can be changed, in Lab's **Edit equipment** window; Fleet's Settings shows the same link. Choose it in the **Lab equipment** box when you edit the computer, or leave it empty. When it is attached, the people who may sign in to the computer are the people in the groups of that equipment: core works them out, and Fleet puts the list on the computer. Who is an administrator of the computer is still set in Users & Groups, Resources, Windows computers.

When you save the Lab equipment (here, or from Lab's **Edit equipment** window), the answer is immediate: the link is stored first. Putting the right people on the computer then takes up to a minute or more and runs in the background. While it runs, the Settings page says "<PC>: core is updating the computer for its equipment…". Then it says "Computer brought into line: N done, M failed", followed by the failed logins with their reason and the ones waiting for the computer (a computer that is off is brought into line when it answers again). If it cannot be done, it says "the equipment is saved, but core could not update the computer: …" with the reason. The result stays visible for about ten minutes. If the equipment has no group, nobody gets in through it. Only Windows computers have this box.

## Disc roles {#discs}
- **Discs** opens **Disc roles**: choose whether each disc is for the system (OS), temporary files (Cache) or data (Data storage). OS discs have two limits, Cache discs have their own limit, and Data storage has no limit and never raises a warning (see [Traffic-light limits](fleet/settings#limits)). A change is saved at once, and **Close** closes the window.

## Other buttons {#other}
- **Verify** opens **SSH verification**: see Verifying a machine below.
- **Remove** opens **Remove <machine>** with its buttons: see [Removing a machine](fleet/settings#remove) below.

## Traffic-light limits {#limits}
- The box lists the limits with an **Edit limits** button. The window has **Cancel**, **Use defaults** (puts the standard values back) and **Save limits**. Change the numbers at which a light turns amber or red, then **Save limits**.
- **Load per CPU thread: warning / critical** (1 and 2 by default): the work waiting for the processors, divided by their threads.
- **Memory %: warning / critical** (90 and 95 by default).
- **OS disc %: warning** and **OS disc %: critical** (85 and 95 by default): the two limits of the system discs.
- **Cache disc %: warning (only at this value)** (100 by default): a cache disc, and its inodes, is flagged only when it is this full, and then as a warning. A cache disc that is 95% full is not a warning.
- **CPU °C: warning / critical** (80 and 90 by default): used for processor temperatures that the machine's own sensors report, and for the processors of a management controller that gives no limit of its own.
- **GPU °C: warning / critical** (80 and 90 by default): the temperature of a graphics card.
- Data storage has no limit.

## Removing a machine {#remove}
**Remove** takes a machine off Fleet's list and keeps its action log. A machine where MFF made and took over no Linux accounts is removed as soon as you press Remove. It changes nothing on the computer. If MFF made or took over Linux accounts there, Fleet lists them first: you can **Disable the accounts, then remove** or **Disable the accounts, end their sessions, then remove**, or **Remove, leave the accounts**. Nothing is deleted either way.

When a Windows PC is removed from Fleet, or its address is changed, what Join Fleet set up on the MFF server for the old address (the firewall rule, the sign-in entry and the home-folder access) is taken away.

## Accounts left on removed computers {#left-accounts}
Lists the accounts still on computers that are no longer in Fleet. **Forget computer** deletes only this record, for example after the computer was wiped; it does not touch the computer.

## Verifying a machine {#verify}
The buttons of a machine stay off until it is verified, so that Fleet only runs things on the right machine. Many machines are verified automatically. Fleet records the machine's security key at the first contact by itself. A person is needed only when the key has changed. Such a machine shows a red warning. A person with write access to Fleet can check and accept the new key on the red line of the machine's own page (see The host key has changed there). A machine whose name does not match is not dealt with here: see The name of a Windows PC.

For a Windows PC Fleet checks the PC's computer name and remembers its SSH identity the first time it connects, as for Linux machines, and warns if either ever changes.

1. Find out why it changed, for example a reinstall. If nobody knows, ask for help before accepting.
2. In Settings, open **Verify** for the machine.
3. Compare the key shown with the one on the machine itself.
4. Accept it only if they are the same.

## Windows setup recipe {#recipe}
The Windows setup recipe is the list of things we want on every Windows PC in the facility. Nothing in it runs by itself. It runs on a PC only when someone with access to Settings presses the setup button in the Actions row at the top of that PC's own tab (**Join Fleet**, or **Update Fleet setup** once the PC has joined).

**Settings:** each line has a tick. Smart App Control off, no automatic sleep on mains power, Start button and taskbar on the left, the old right-click menu, Copilot off, the taskbar search box off, the Desktop on each PC, the six standard folder links shown, and a plain blue desktop background. They are set for everyone who already has an account on the PC and for people who sign in for the first time later. People see the change the next time they sign in. Smart App Control is not ticked at first, because once it is off Windows cannot turn it on again without resetting the PC.

**Taskbar search box off (for everybody, by policy)** is ticked to start with. It hides the search box on the taskbar, the one that searches the computer and the internet. It is set for the whole PC by Windows' own policy "Configure search on the taskbar", so it holds for everyone who has an account on the PC and for people who sign in for the first time later, and a person cannot turn it back on. The search in the Start menu and Copilot are not changed. People see it gone the next time they sign in. It is applied with the rest by **Update Fleet setup**, and **Check again** shows whether a PC has it.

**Desktop on each PC, not on the file server** is ticked to start with. The Desktop is local to each PC. Fleet's sign-in program no longer points the Desktop into the person's Linux home (Documents, Downloads, Pictures, Music and Videos still live in windows_home there). This tick puts back everybody who already had it there, for every account on the PC and for new people. Nothing is deleted: what was on the Desktop folder in the Linux home stays there (see Folders that Fleet does not delete, on the machine page help). People see it at their next sign-in. A PC needs the new sign-in programs too (Fleet shows the sign-in setup as out of date; update it), otherwise the old program points the Desktop away again at the next sign-in.

**Standard folder links shown (in This PC and Explorer: Desktop, Documents, Downloads, Music, Pictures, Videos; on the desktop: This PC, the person's files, Network, Recycle Bin)** is ticked to start with. It makes sure This PC and Explorer show the six standard folders, as Windows does by default. It also puts four icons on every person's desktop, new people included: This PC, the person's own files folder, Network and the Recycle Bin (Windows 11 shows only the Recycle Bin by default). People see them at their next sign-in. A person can still hide an icon themselves afterwards, but **Check again** then shows the PC as not in line and **Update Fleet setup** shows them again. **Check again** says which of them the PC hides; **Update Fleet setup** shows them again. If Windows refuses to change a setting, the line says "failed" and which folders stay hidden.

**Desktop background: plain facility blue** is ticked to start with. Every person's desktop background is one plain colour, the facility blue (the same blue as the buttons in MFF), with no picture, for everybody, new people included. It is seen at the next sign-in.

For all three, **Check again** shows whether a PC has them and **Update Fleet setup** does them.

**Programs to install:** Google Chrome, Mozilla Firefox and WPS Office to start with. Untick one to stop installing it. To add another program, press **Add a program** (above the list of programs to install) to open a window, and give its name, the official download address (it must start with https), the name of the company that signs the file (shown in the file's properties, under Digital Signatures), whether the file is an msi or an exe, and the silent options (an exe needs them; an msi does not). A program is installed only if the file's signature is valid and comes from the signer you wrote; otherwise it is thrown away and the line shows "Failed". Optional boxes: a checksum to compare, a file whose presence means "already installed", and Start menu entries (one per line: name | full path of the file).

**Programs to remove:** Copilot is ticked to start with. Everything else is chosen from the list of programs Fleet has read from the PCs, so nobody types a name. Press "Check again" on a PC's tab to read it. The list has a search box; programs you have ticked for removal always stay in the list while you search. Parts of Windows, Windows Security, drivers, the Microsoft Store, the NFS client, OpenSSH and our sign-in program are never in this list. Nothing is removed until you tick it here and someone presses **Update Fleet setup**. A program that no PC has any more stays ticked until you untick it.

**Printer:** tick **Facility printer (HP Color LaserJet M552)** to have it added by **Update Fleet setup**. It is off until ticked. It is added with colour and two-sided printing and set to A4 paper. Nothing is downloaded, it is not made the default printer and no test page is printed. A printer put on a PC earlier by mistake (the Brother, or this one without colour) is cleared away at the same time. A PC that already has the printer keeps it as it is; if the printer moves, change **Address of the printer**, click **Save the recipe**, and on a PC that no longer prints, remove the printer in Windows and apply again. If a PC cannot reach the printer, its tab says so and the printer is not set up there.

Save the recipe with the button at the bottom. Unsaved changes are kept if you leave the page.

## Munin pages {#munin}
The folder on the MFF server where Munin writes its web pages and graphs. The Munin tab shows what is in this folder. Normally /var/www/munin. **Use default** puts that back. A red note under the folder name says the folder is missing or Munin has not written its pages there. Only administrators can change it.
