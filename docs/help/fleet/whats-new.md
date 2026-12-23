---
title: What's new in Fleet
audience: all
updated: 23/12/2026
---

## 22/12/2026
- New **Munin** tab: the Munin graphs of the facility inside MFF; the old /munin address now leads here. A new **Munin pages** box in Settings sets the folder where Munin writes its pages.

## 21/12/2026 (version 0.1.181)
- The Windows Update search now also finds drivers and counts them as left to a person. A PC with only drivers waiting no longer reads as having no updates.

## 21/12/2026 (version 0.1.178)
- On a machine's tab, the controller dials (air in, air out, each processor, the fans) are in one row.

## 21/12/2026 (version 0.1.177)
- A new version of Fleet now reaches every machine within 5 minutes (it was up to an hour).

## 21/12/2026 (version 0.1.182)
- The **Join Fleet** / **Update Fleet setup** button is now greyed when there is nothing for it to do, with **Up to date** beside it. It becomes usable again when the PC's name, the sign-in setup or our Windows setup is behind.
- The **Windows Update** button does not install drivers either: do those on the PC, in Settings > Windows Update.

## 21/12/2026
- The **Windows Update** button of a Windows PC now stays usable while a new search runs, if the last search already found updates. When it is greyed out, the reason is written beside it. A click runs it at once, with no question.

## 21/12/2026 (version 0.1.175)
- The controller temperature dials show the real temperature in °C, with the lower limit written on the dial.

## 21/12/2026 (version 0.1.174)
- Fleet reads the temperature and fan sensors of the servers' management controllers, shows them under Health, keeps their history in three charts on the Usage tab, and flags readings over the controller's limits with two new checks, **Controller temperatures** and **Controller fans**.

## 21/12/2026 (version 0.1.173)
- Cache discs now have their own limit, 100% by default, set in Settings under **Edit limits** as **Cache disc %: warning (only at this value)**. A cache disc (and its inodes) is flagged, as a warning, only when it is that full; 95% full is no longer a warning. The system discs keep their two limits, now called **OS disc %: warning** and **OS disc %: critical** (85 and 95 by default). Data storage still has no limit. The Summary heading reads **Cache discs (limit 100%)**, and the bars and the Machine tab show the limit of each disc's role.

## 18/12/2026 (version 0.1.172)
- Saving the Lab equipment of a Windows PC (in Edit machine, or from Lab's Edit equipment window) now answers at once, because the link is stored first. Putting the right people on the PC takes up to a minute or more and runs in the background. Settings shows "<PC>: core is updating the computer for its equipment…" while it runs, then the result, which stays visible for about ten minutes.

## 18/12/2026 (version 0.1.170)
- **Restart**, **Update** and **Install NVIDIA driver** now start at once when you press them, on Windows PCs and on Linux machines. There is no confirmation window, no typed machine name and no "who is signed in" question: anyone signed in loses what is not saved. The page shows only the progress line and the result. A Linux server with **Drain first** ticked in Settings still waits for its jobs to end first.

## 18/12/2026 (version 0.1.169)
- Every Windows PC (its Summary card and row, its Settings row and its own tab) now shows the Lab equipment it is linked to, with the room and the groups that use that equipment. It is read live, so a change in Lab or in Users & Groups shows within seconds. With no link it says "No equipment linked". The search boxes on Summary and Settings also find a PC by its equipment or group name.

## 18/12/2026 (version 0.1.168)
- A Windows computer can be linked to one piece of Lab equipment, and a piece of equipment can have only one computer. Choosing equipment that already has another computer is refused: "That equipment already has a computer: <name>. Unlink it first." The link can now also be shown and changed in Lab's **Edit equipment** window.

## 18/12/2026 (version 0.1.167)
- Every search box in Fleet is now MFF's shared search box: **Search machines** on Summary, the Settings machines table, the Action log, and the list of programs to remove in the Windows setup recipe. It shows "N of M" while you type, a × button clears it, every word must match in any order, and what you typed is remembered for you. In the list of programs to remove, programs you have ticked stay in the list while you search.

## 18/12/2026 (version 0.1.166)
- The **Access** and **Administrators** columns of a Windows PC in Settings now show core's own answer: Access lists the groups in the PC's Users and Administrators boxes and everybody who may sign in, however they got that right; Administrators lists everybody who is an administrator on that PC, however they got it.

## 18/12/2026 (version 0.1.165)
- The machines table in Settings is one list in sections, with a heading for each (the same order as the Summary page). The Section column is gone. For a Windows PC there are two new columns: **Access** (the groups that give access through its Lab equipment, and how many people may sign in) and **Administrators**. The search box also finds people by these names.

## 18/12/2026 (version 0.1.164)
- Nothing in Fleet opens a form at the top of a page any more. **Add machine**, **Edit**, **Verify**, **Discs**, **Remove**, **Edit limits**, **Add a program** and the sign-out rule of a Windows PC each open as a window over the page. **Cancel**, the × and Escape close it without saving, and what you typed is kept; **Discard my changes** throws it away.
- Summary has a **Search machines** box next to the Card and Table buttons.

## 18/12/2026 (version 0.1.163)
- The **Windows Update** button now follows the **Updates** line. When the last search says "No updates to install", the button is greyed out, and pointing at it shows when it was searched. While Fleet is searching Windows Update (or has not searched yet) the button is also greyed out and says so. It is enabled when the search found updates to install, and stays enabled if the search failed, so you can still try. To search again, press **Refresh**.

## 18/12/2026 (version 0.1.162)
- **Update Fleet setup** (and **Check again**) now reads every account that has signed in to the PC, plus the settings new people get. The line of each per-person setting names the accounts it covers, and an account that is missing a setting shows as "to do" with its name. If no account can be read, the line says "failed" and why: it is never "done". For a person who is signed in at that moment, Fleet also refreshes their desktop and puts Desktop, Documents, Downloads, Pictures, Music and Videos in Explorer's Quick access where they are now, without signing out; if an icon still does not show, it shows at the next sign-in. An old Desktop folder in a person's Linux home stays, and files with a colon in the name have to be removed from Linux by the person.

## 18/12/2026 (version 0.1.160)
- The **Updates** line of a Windows PC now searches Windows Update when you open the PC's page and when you press **Refresh**. It does not wait any more, and shows the answer as soon as Windows gives it. While it searches, the line says "Searching Windows Update…" and shows the last result with the date and time it was found. If the search fails, the line says why and the PC shows amber, with the last result next to it. The result is kept for each PC, so it is still there after MFF restarts. The page searches again by itself if it stays open and the result is over 4 hours old, and right after a Windows Update run.

## 18/12/2026 (version 0.1.159)
- **Join Fleet** on a Windows PC has a new first step, "what this PC needs on the MFF server". Before it renames or sets up the PC, Fleet makes sure the MFF server accepts that PC: it opens the server's firewall for the PC's sign-in checks, adds the PC to the sign-in service's list of computers, and allows the PC to use the shared home folders. Each of the three is only changed if it was not right already, and the Action log line says which. If this step stops, the PC cannot sign in yet and Join Fleet stops there with the reason. The steps are now numbered 1 server, 2 name, 3 sign-in setup, 4 our Windows setup. When a PC is removed from Fleet, or its address is changed, the old address's firewall rule, sign-in entry and home-folder access are taken away.

## 18/12/2026 (version 0.1.157)
- The **Updates** check of a Windows PC now asks Microsoft (a real search of Windows Update, which takes a minute or more and runs in the background) and counts only the updates that the **Windows Update** button would install. Feature upgrades, optional updates and updates that ask a question are not counted; the line says how many of those are left to a person, and when it was searched. Fleet searches again about every four hours (half an hour after a search that failed) and right after every Windows Update run, so after a run that installed everything it shows "No updates to install". Before the first search has ended the line says "Not searched yet: Fleet is searching Windows Update now"; if the search fails it says why.
- The setup button reads the PC again right after renaming it and at the end of every run (also when it stops), so the page no longer keeps saying the name is wrong after a rename that waits for a restart.

## 18/12/2026 (version 0.1.156)
- The Windows PC button that installs the recommended software updates is now called just **Windows Update**, and so is its line in the Action log. Earlier runs keep their old text in the log. The question "Run Windows Update?" still says that it installs the recommended updates without asking questions, leaves feature upgrades and optional updates alone, and does not restart the PC.

## 18/12/2026 (version 0.1.154)
- A Windows PC's one setup button is now in the Actions row at the top of the machine page, next to Windows Update and Restart, and nowhere else (the Windows setup box has only **Check again**, and the sign-in program box only **Undo the setup**). On a PC that has not joined it reads **Join Fleet**; once the PC has joined it reads **Update Fleet setup**. It is the same button and the same run: the name from the DHCP list (with the restart and the wait for a new name), the sign-in setup, then our Windows setup; steps that are already current are skipped. It works also on a PC that is blocked only because its name is wrong.

## 18/12/2026 (version 0.1.153)
- In **Join Fleet**, when step 1 changes the PC's name, Fleet restarts the PC at once, whether or not someone is signed in (anyone signed in is signed out by the restart), waits until it answers again with its new name (up to 15 minutes), and then carries on with the sign-in setup and our Windows setup in the same run. If the PC does not come back, Join Fleet stops with "Not back: ...". The automatic rename that Fleet does by itself when a page opens, at start and at its regular pass still restarts the PC only when nobody is signed in.

## 18/12/2026 (version 0.1.152)
- **Join Fleet** now has three steps and no separate restart step: the PC's name becomes its DHCP name (if it had another name and nobody is signed in, Fleet restarts the PC and waits up to 15 minutes until it answers again, then goes on); the sign-in setup; our Windows setup. If the PC does not come back, Join Fleet stops there and says so. While the PC restarts, its page says "Restarting ... Fleet waits for it to answer again" instead of "It is asleep, switched off or disconnected". Only one run at a time works on a PC: while Join Fleet runs, Fleet's own rename leaves the PC alone and the PC's other buttons are refused with "Join Fleet is running on this computer: it may restart it. Try again when it has ended."

## 18/12/2026 (version 0.1.151)
- A PC that reports another name than Fleet expects is given the name of its record in the DHCP list by Fleet itself, without waiting for the next check: when you open its page, when Fleet starts, and at every regular pass of Fleet. The red line says what Fleet is doing or why it could not, and has no button for the name. **Join Fleet** is never refused for a name: it gives the PC its name as its first step, and when it cannot it stops there and says why in the Action log.

## 18/12/2026 (version 0.1.150)
- A Windows PC's page now has one button, **Join Fleet**. One click does everything in order: the PC's name becomes its name in the DHCP list; the sign-in setup (left out when it is up to date); our Windows setup, the whole recipe from Settings, doing what is not done yet; and, if the PC was renamed and nobody is signed in, a restart so that it takes the new name. Each step has its own line in the Action log, and the run stops with the reason at the first step that fails; the next click goes on from there. There is no **Update Fleet join** and no **Apply our Windows setup** button any more. **Check again** and **Undo the setup** stay. A changed host key is still accepted first, with **Accept the new key** on the red line.

## 18/12/2026 (version 0.1.149)
- Fleet renames a Windows PC to its DHCP name by itself: there is no button. When the PC reports another name than its record in the DHCP list, Fleet gives it the right name when you press **Join Fleet** or any action on it, or at its next regular check, restarts it when nobody is signed in, and writes "Rename the PC to <name> (its name in dhcpd.conf)" in the Action log, with the reason when it could not. The red line on the machine's page says Fleet gives the PC that name by itself. The only button left on that line is **Accept the new key**, for a changed host key (after a reinstall); after it, the rename follows in the same click. A machine with another name and no record in the DHCP list has no button: give it the name Fleet expects.

## 18/12/2026 (version 0.1.148)
- A Windows PC with a record in the DHCP list whose name does not match is no longer refused. When you press **Join Fleet** (or any action), or when Fleet's own check of the PC finds the other name, Fleet first gives the PC its DHCP name, restarts it only if nobody is signed in, and carries on with what you asked in the same click. If somebody is signed in, the PC keeps the old name until its next restart and the Action log says so. There is no button to find for this. Any other machine with a wrong name is blocked until it has the right name.

## 18/12/2026 (version 0.1.147)
- The tick **Standard folder links shown** now also puts four icons on every person's desktop, new people included: This PC, the person's own files folder, Network and the Recycle Bin. People see them at their next sign-in. If a person hides an icon, **Check again** shows the PC as not in line and **Apply our Windows setup** shows them again.

## 18/12/2026 (version 0.1.146)
- Three new ticks in the Windows setup recipe, all on to start with: **Desktop on each PC, not on the file server** (the Desktop is local to each PC; the sign-in program no longer points it into the Linux home, and a PC needs the new sign-in programs), **Standard folder links shown** (This PC and Explorer show Desktop, Documents, Downloads, Music, Pictures and Videos), and **Desktop background: plain facility blue**. **Check again** shows whether a PC has them and **Apply our Windows setup** does them.

## 18/12/2026 (version 0.1.145)
- Fleet never takes the name a machine reports: a machine's name is always the one in the DHCP list. A machine with a wrong name and no record in the list gets no button: give it the name Fleet expects, or add its record. In Settings, the key dialog only accepts a key.

## 18/12/2026 (version 0.1.144)
- A Windows PC's name is now the name of its record in the DHCP list.

## 18/12/2026 (version 0.1.141)
- When a machine presents another SSH host key than the one Fleet pinned, its tab shows both keys and an **Accept the new key** button, so the key can be accepted from the machine's page instead of Settings. The Action log records who accepted it and when.

## 18/12/2026 (version 0.1.140)
- New tick in the Windows setup recipe, on to start with: **Taskbar search box off (for everybody, by policy)**. It hides the search box on the taskbar for everyone who has an account on the PC, now or later, and a person cannot turn it back on. The search in the Start menu and Copilot are not changed. It is applied by **Apply our Windows setup**, and **Check again** shows whether a PC has it.

## 18/12/2026 (version 0.1.139)
- A Windows computer can be attached to one piece of Lab equipment in Settings. The people in that equipment's groups may then sign in, and the computer is updated at once when you change it; the answer shows how many accounts were done, which failed and why, and which are waiting for the computer.

## 17/12/2026 (version 0.1.126)
- Fixed: a Windows computer that had been updated correctly was recorded as failed, which stopped the next computer from being updated.

## 17/12/2026 (version 0.1.124)
- Fleet now reads every machine once a day at 23:30, so the daily report has that day's state.

## 17/12/2026 (version 0.1.123)
- Fleet is part of MFF's daily report, with a link to each machine that needs someone. A machine can be left out of it in Settings.

## 17/12/2026 (version 0.1.120)
- Every Windows computer has a Restart button. It says who is signed in before restarting, then shows when the computer is back, or that it has not come back.

## 17/12/2026 (version 0.1.117)
- On a Windows computer's page, **Join Fleet** prepares it for signing in with a university password. After that, Fleet keeps it up to date by itself when Fleet is updated, without restarting it or signing anyone out. **Update Fleet join** appears only while an update is still required.
- **Undo the setup** no longer asks you to confirm.

## 17/12/2026 (version 0.1.115)
- Fixed: on a Windows computer that is set up, the H: drive now also appears for people who are administrators of that computer.

## 17/12/2026 (version 0.1.114)
- A machine's page now shows a gauge for each slice of a split GPU card.

## 16/12/2026 (version 0.1.113)
- Fixed: deleting a person from a Windows computer now works for people who have signed in on it.

## 16/12/2026 (version 0.1.112)
- On Windows computers that are set up, the sign-in screen shows each person once, under their own name; university accounts type their university password.

## 16/12/2026 (version 0.1.107)
- A Windows computer's page in Fleet has a new panel, **Sign-in program**: **Set up this computer** prepares it for signing in with a university user name and password, **Undo the setup** puts it back, and the panel shows what the computer has.

## 16/12/2026 (version 0.1.101)
- For Windows computers MFF shows a person as done only when the computer itself confirms it.
- Linux accounts that have no login are now closed completely: nobody can sign in with them, and Windows files on the server are not affected.

## 16/12/2026 (version 0.1.98)
- For a Windows computer, MFF now says whether the PC cannot be reached, would not let Fleet log in, or was reached but did not finish in time, instead of saying that it does not answer in every case.

## 16/12/2026 (version 0.1.97)
- The Windows setup recipe now adds the facility printer with colour and two-sided printing, set to A4, and replaces the earlier version of it on any PC that has it.

## 16/12/2026 (version 0.1.96)
- The Windows setup recipe now adds the right facility printer, the HP Color LaserJet M552, and removes the Brother printer from any PC that was given it by mistake.

## 16/12/2026 (version 0.1.95)
- Management controllers have their own type and a link to their web page.

## 16/12/2026 (version 0.1.94)
- The Windows setup recipe can add the facility printer.

## 16/12/2026 (version 0.1.93)
- The health page now shows real storage only; memory and system areas no longer appear as discs or raise warnings.

## 16/12/2026 (version 0.1.91)
- A new section, Windows workstations, groups the facility's Windows PCs.

## 15/12/2026 (version 0.1.86)
- Windows PCs: a recipe in Settings and a "Windows setup" panel on each Windows PC's tab (check what is installed and set, apply it, set an automatic sign-out).

## 15/12/2026 (version 0.1.66)
- Windows PCs with a login name can be updated and restarted from their tab: **Windows Update: install the recommended updates now**, and a restart after ten seconds.

## 15/12/2026 (version 0.1.65)
- Windows PCs with a login name are read: the identity card and the health checks.

## 14/12/2026 (version 0.1.61)
- Each machine is listed once. Duplicate entries were merged into the working one, and adding one again is refused.

## 14/12/2026 (version 0.1.60)
- The computer that runs MFF is now read like every other machine: services, updates, restart, RAID and its identity card. There is nothing to join.

## 13/12/2026 (version 0.1.59)
- MFF manages Linux accounts on every machine; the Allow and Stop buttons are gone.
- Machines of the job system are listed first, as **GPU nodes** and **Other compute nodes**, with their partitions.
- Where Fleet has no reading it shows nothing, or why, instead of "not available".

## 13/12/2026 (version 0.1.57)
- Fleet finds graphics cards by itself and shows each GPU's driver, CUDA version, use, memory, temperature and programs.
- The tick **Has an NVIDIA GPU** is gone from Settings.
- The notes written beside the buttons are gone; point at a greyed button to see why.

## 13/12/2026 (version 0.1.56)
- **Join fleet** is needed only once for a machine. Fleet then keeps its software there up to date by itself.
- Join fleet, Linux account changes and the other buttons act as soon as you press them. Only update, restart and driver installation still ask you to confirm.

## 13/12/2026 (version 0.1.55)
- **Update** no longer says it failed while it is still running, which could happen when the computer restarted some of its own services during the update. Press **Join fleet** on each machine to get this.
- **Install NVIDIA driver** now switches on the graphics card health check.
- **Join fleet** now sets up everything needed for the usage graphs by itself.

## 13/12/2026 (version 0.1.54)
- **Join fleet** and the other buttons no longer ask for an account or a password. Where a machine is not set up for this, Fleet says what is missing.

## 13/12/2026 (version 0.1.51)
- **Install NVIDIA driver** now works on machines with a desktop: it closes the desktop, installs the driver, restarts the machine and checks the new driver.

## 08/12/2026 (version 0.1.47)
- The automatic page reload after an update now waits only while Join fleet holds a typed password or your tick that the key was compared. It no longer waits for an open confirmation or a security key being compared in Settings.

## 08/12/2026 (version 0.1.46)
- **Drain first**: update, restart and driver installation can wait until a compute server has no jobs left (off until ticked).
- Removing a machine now offers to disable MFF's Linux accounts on it first, and remembers the ones left.
- When an account is switched off, its open sessions can be ended from the Resources page.

## 08/12/2026 (version 0.1.43)
- Where you allow it on a machine, MFF can now make, switch off and switch on Linux accounts there, and enforce who may sign in. Off until you switch it on (see [Linux account changes](fleet/machine#account-changes)).

## 08/12/2026 (version 0.1.39)
- In Settings, accepting a blocked machine's new security key now happens as soon as you press Accept, with no extra confirmation window.

## 08/12/2026 (version 0.1.38)
- Where the facility has set it up, **Join fleet** also installs the part that lets MFF compare the machine's Linux accounts with what they should be. It changes no account.
- After this update, machines show an older copy of Fleet's software until **Join fleet** is pressed again on each.

## 08/12/2026 (version 0.1.36)
- Access to Fleet can now be read or write. With read you can look at everything on a page and refresh readings. Changing something needs write.

## 08/12/2026 (version 0.1.34)
- Who may see each Fleet page is now set in one place for all of MFF: Setup, Preferences, Access. Fleet's own Page Access tab has gone.

## 04/12/2026 (version 0.1.30)
- Help: **?** icons and tips on Fleet's pages.

## 03/12/2026 (version 0.1.29)
- New layout to match the rest of MFF, with dark mode and Focus mode.
- Fleet recovers by itself if it was slow to start.

## 01/12/2026 (version 0.1.27)
- An automatic page reload now waits while you are filling in Join fleet, confirming an action or comparing a security key.

## 30/11/2026 (version 0.1.26)
- New **Join fleet** button to set up or repair Fleet's software and usage graphs on a Linux machine.
- New **Install NVIDIA driver** button on machines with an NVIDIA graphics card.
- All dates are shown day first.

## 28/11/2026 (version 0.1.18)
- **Refresh** buttons for one machine or all of them.
- Each disc has a role; only system and temporary discs raise warnings.
- Machines can have nicknames, and more kinds of device can be listed, including ones that are shut down on purpose.
- Many machines are now verified automatically.
- Fewer false DOWN alerts.

## 27/11/2026 (version 0.1.7)
- First version: Summary, one tab per machine, update and restart buttons, action log, settings and page access.
