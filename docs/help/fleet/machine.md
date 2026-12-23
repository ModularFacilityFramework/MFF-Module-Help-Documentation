---
title: A machine's tab
audience: all
updated: 23/12/2026
---

At the top: the name, the light with its reason, the address, how long the machine has been running and when it last answered. **Refresh** reads it again now.

- **Identity card**: what the machine is (system, processors, memory, discs, RAID, graphics cards, network ports). It is collected once a day. **Collect now** collects it again.
- **Health**: read every 12 seconds while the tab is open. It has gauges, the connected network port and a list of checks with the reading and its limit. Each disc is shown against the limit of its role: system discs have a warning and a critical limit, cache discs only a warning limit (100% by default), and data storage none. Discs are real storage only: memory, firmware and other system areas that look like discs (such as /run, /dev/shm or /boot/efi) are not listed, drawn or counted in the traffic light.
- **Usage**: graphs for 24 hours, 7 days or 30 days.
- **Action history**: what has been run on this machine. **Show** opens the output of a run.

Click a section title to fold it away or open it again.

## The host key has changed {#host-key}
If a machine presents another SSH host key than the one Fleet pinned (for example after it was reinstalled or replaced), its page shows a red line: **The host key has changed**. It shows the pinned key (fingerprint, key type, who accepted it and when) and the new key as the machine presents it now (key type and fingerprint). Fleet reads the new key without trusting it and does not log in with it, so the machine's buttons stay off.

If you know why the key changed, press **Accept the new key** on that line (anybody who may use the machine buttons can). The new key is pinned at once, Fleet logs in again, and the Action log gets a line "Accept the new SSH host key" with who pressed it and when. There is no question first: check the fingerprint against the machine itself (`ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` on it) when you are not sure. Someone who can only look at the page sees the line without the button.

After a reinstall, a Windows PC usually has another name as well as a new key. **Accept the new key** is the only button on the red line. After it, the rename follows in the same click, as described in The name of a Windows PC below.

Fleet never takes the name a machine reports: a machine's name is always the one in the DHCP list.

## The name of a Windows PC {#windows-name}
A Windows PC's name is the name of its record in the DHCP server's list (dhcpd.conf on the MFF server, matched by the PC's address, or by its network card's MAC address). Fleet only reads that list. When you add a Windows PC in Settings, the name Fleet expects is that name.

A PC that reports another name than Fleet expects (Windows picks a random one after a reinstall) is given the name of its record in the DHCP list by Fleet itself, without waiting for the next check: when you open its page, when Fleet starts, and at every regular pass of Fleet (the page tries again at most every two minutes). When Fleet does this by itself (page opened, Fleet start, regular pass), it restarts the PC only if nobody is signed in (the PC takes the new name at the restart). If somebody is signed in, Fleet does not restart it: the PC keeps its old name until its next restart, and the Action log says so. The setup button of the page (**Join Fleet**, or **Update Fleet setup** once the PC has joined) is different: when its step 2 changes the name, it restarts the PC at once, even if someone is signed in, and waits until the PC answers again (up to 15 minutes) before it goes on. The Action log has its own line "Rename the PC to <name> (its name in dhcpd.conf)", with the reason when it could not.

The red line on the machine's page says what Fleet is doing or why it could not:
- "Fleet is giving this PC the name <name> now".
- "Fleet tried to give this PC the name <name> and could not: <reason>".
- "dhcpd.conf could not be read on the MFF server (<reason>)".
- "dhcpd.conf has no record for its address or its network cards: give the PC the name Fleet expects, or add its record".

The line has no button for the name. The setup button is never refused for a name, not even on a PC that is blocked only because its name is wrong: its run gives the PC its name as its second step (after what the PC needs on the MFF server), and when it cannot it stops at that step and says why in the Action log.

A machine that reports another name and has no record in the list is blocked: it reports another name than the one Fleet expects. A Windows PC with a record in dhcpd.conf is given that name by Fleet itself; any other machine needs the right name on the machine. Windows allows only letters, digits and dashes, 15 characters at most: a DHCP name that is not like that is not applied, and the Action log says why.

## The action buttons {#actions}
Linux machines have buttons labelled with exactly what they run. The update, restart, driver and Fleet software buttons appear only if you have write access to the machine tabs. Join fleet also needs write access to Settings.

**Update**, **Reboot** and **Install NVIDIA driver** start at once when you press them, on Windows PCs and on Linux machines: there is no confirmation window and no typed machine name. Check that nobody is relying on the machine first, because anyone signed in loses what is not saved. A Linux server with **Drain first** ticked in Settings still waits for its jobs to end first. **Join fleet** and **Update Fleet on this machine** act as soon as you press them too. The page shows the progress line and the result. The output appears on the tab while it runs. You can leave the page and come back.

- **Update**: installs the waiting updates without asking questions. It may remove packages. After a kernel or driver update, programs using the graphics card may stop until a restart.
- **Reboot**: restarts the machine. Everything running on it stops at once (with Drain first, jobs of the job system are waited for).
- **Install NVIDIA driver**: shown only on machines with an NVIDIA graphics card. It installs NVIDIA's latest driver and then **restarts the machine**. If someone is using a desktop on it, the desktop is closed first and unsaved work in it is lost. The restart ends everything running on the machine. After the restart Fleet checks that the new driver works, and the run says which version is running. A job that starts using the graphics card during the installation may fail, so hold back jobs first (or tick **Drain first** in Settings). It then switches on the graphics card health check.

If a button is greyed out, point at it to see why.

## Windows PCs {#windows}
Under the PC's name its tab shows the **Lab equipment** it is linked to. Every Windows PC shows the Lab equipment it is linked to, with the room, and the groups that use that equipment, for example "Lab equipment: Microscope (Room 4.12) · Groups: Cryo users, Staff". It is read live from Lab and from Users & Groups, so changing the groups or the item there shows here within seconds. With no link it says "No equipment linked" (set the link in Settings, Edit, Lab equipment, or in Lab's Edit equipment window). If Lab no longer has the item it says "not found in Lab". The room appears once core provides it.

A Windows PC is read once its **Login name on the PC** is filled in under [Settings](fleet/settings#machines). Its tab shows the same top line and the same sections.

- **Identity card**: the system, hardware, memory, discs, network and the last installed update.
  - **Lab equipment**: the piece of equipment this Windows PC is attached to, shown only when it has one.
- **Health**: memory; each disc (C: is the system disc, and the others are data storage, as set under Discs); the drives' own health report; a few essential Windows services; Windows Security (on, real-time protection, and the age of the virus definitions); the **Updates** check (see below); and whether a restart is waiting.

The light of a Windows PC:
- **Red, "no answer"**: only when the PC does not answer on the SSH port. These PCs do not reply to ping, so ping is not used. While Fleet has restarted a PC for its new name, the page says "Restarting (Fleet restarted it at <date time> for its new name). Fleet waits for it to answer again." instead of "It is asleep, switched off or disconnected".
- **Grey, with a reason**: the PC answers but Fleet cannot read it yet, for example because it is not verified or the login was refused.
- **Amber, "answers, but SSH refuses"**: the PC is on, but its SSH service is not accepting Fleet.

Its action buttons (you need write access to the machine tabs):
- **Join Fleet** (**Update Fleet setup** once the PC has joined): the one setup button of a Windows PC. See Signing in on a Windows computer below.
- **Windows Update**: a click runs it at once, with no question. It asks Windows Update for the recommended software updates and installs them without asking questions, and shows the PC's log while it runs. Drivers, feature upgrades, optional updates and updates that ask a question are not installed by this button: do those on the PC, in Settings > Windows Update. It does not restart the PC: the restart check says when one is needed. If the connection is lost during an update, the result is "unknown": the update keeps going on the PC.

The button follows the **Updates** line. It is greyed out only when a search found nothing it can install, while the very first search is running, or before any search was made, and the reason is written beside it. It is enabled when a search has found updates to install, and it stays usable while a new search runs if the last one already found updates. If the search failed, the button stays enabled so you can still try, and the **Updates** line says why it failed. If someone presses it anyway (for example from another page that was already open), Fleet refuses and says there is nothing to install. To search again, press **Refresh**.

The **Updates** check of a Windows PC asks Microsoft: it is a real search of Windows Update. It starts when you open the PC's page and when you press **Refresh**, and it does not wait: the page shows the answer as soon as Windows gives it (the page checks every 12 seconds). The search can take a minute or more. While it searches, the line says "Searching Windows Update…" and shows the last result with the date and time it was found; a PC searched for the first time says there is no earlier result. The count is what the **Windows Update** button would install. Drivers, feature upgrades, optional updates and updates that ask a question are left to a person and counted separately. If the search fails, the line says why and the PC shows amber, with the last result next to it (a PC that is off or asleep cannot be searched). The result is kept for each PC, so it is still there after MFF restarts. If the page stays open and the result is over 4 hours old, it searches again by itself, and it searches again right after a **Windows Update** run, so after a run that installed everything it shows "No updates to install". Any count above 0 stays a warning.
- **Restart**: restarts the computer. Every Windows computer in Fleet has this button. It starts at once, with no question; programs are closed after ten seconds and unsaved work is lost for anyone signed in. The page then says **Restarting**, and **Back** once the computer answers again. If after 15 minutes it has not come back, or has not restarted, the page says so. It cannot be restarted while something else is running on it (joining or updating Fleet, the Windows setup, an account change, a Windows update): the button is greyed out or the reason is shown. On a computer with no login name in Settings, or one marked as shut down, the button is greyed out. Fleet has no button that shuts a computer down.

## Windows setup (Windows PCs) {#windows-setup}
This panel appears on the tab of a Windows PC for people who can change Settings. The table lists every item of the Windows setup recipe, with what the PC really has now: Done, To do, Failed (with the reason) or Not read yet.

"Check again" reads the PC and changes nothing. The recipe is applied by the setup button in the Actions row at the top of the page (**Join Fleet**, or **Update Fleet setup** once the PC has joined; see Signing in on a Windows computer below), which does what is still to do, and only that: pressing it twice changes nothing the second time. It signs nobody out except by the restart that follows a rename (see step 2). If an item needs the next sign-in or a restart, its line says so. The run is shown live below and kept in the Action log. The **Printer** line says whether the facility printer is there, or that the PC cannot reach it.

**Per-person settings.** **Check again** and the setup button read every account that has signed in to the PC, plus the settings new people get. The line of each per-person setting (This PC and folder icons on the desktop, folder links, Desktop on this PC, desktop background, taskbar search) names the accounts it covers. An account that is missing a setting shows as "to do" with its name. If no account can be read, the line says "failed" and why: it is never "done". For a person who is signed in at that moment, Fleet also refreshes their desktop and puts Desktop, Documents, Downloads, Pictures, Music and Videos in Explorer's Quick access where they are now, without signing out. If an icon still does not show, it shows at the next sign-in.

**Folders that Fleet does not delete:** an old Desktop folder in a person's Linux home (windows_home/Desktop) stays. Windows cannot delete it while it is the person's Desktop (until their next sign-in), and it cannot delete files with a colon in the name, such as "name.exe:Zone.Identifier". Those have to be removed from Linux by the person.

**Sign-out rule of this PC** is one line with an **Edit** button. The window has the rule's fields and **Save the rule**. **Cancel**, the × and Escape close it without saving. The rule: "Not set" leaves the PC as it is. "None" means nobody is signed out automatically. "After some minutes unused" signs a person out when the keyboard and mouse have not been used for that long (5 to 1440 minutes); it starts at each person's next sign-in. "Every day at a time" signs everybody out at that time, using 24-hour time such as 08:00. The rule is applied when the setup button runs.

## Management controllers {#management-controllers}
A management controller (the small built-in computer that looks after a server) is only pinged; Fleet never logs in to it. **Open its web page**, on its row, its card and its tab, opens the controller's own web page in a new tab. It works only if your computer can reach the controller's network.

## Controller temperatures and fans {#controller-sensors}
On the machine's tab, under **Health**, below the Gauges. Many servers have a small separate computer inside, the management controller (iDRAC, iLO, BMC). It measures the temperature of the air going in, the air coming out and each processor, and the speed of every fan. Fleet reads these every 5 minutes and shows them here.
- Each dial shows the real temperature in °C and writes the lower limit on the dial (for example "limit 33 °C"). The note under it gives both the controller's warning limit and its critical limit.
- All the dials (air in, air out, each processor and the fans) are in one row.
- The fan dial gives the speed of the fastest fan in RPM. A fan that turns slower than its own limit is written in red.
- The limits are the ones each controller carries; they are not set in Fleet, so they differ from machine to machine.

Two checks in the Health table, and so in the machine's light, the Summary page and the daily report:
- **Controller temperatures**: amber over the controller's warning limit, red over its critical limit. The reason names the sensor, for example "Inlet Temp 38 °C over the controller's critical limit 37 °C".
- **Controller fans**: amber or red when a fan is under its lower limit.

The **Usage** tab has three charts for 24 hours, 7 days or 30 days: **Controller temperatures: air in and out**, **Controller temperatures: processors** and **Controller fans**. The controller's limits are the dashed lines.

## Signing in on a Windows computer {#signing-in-on-a-windows-computer}
A computer is set up from its own tab here, in the panel **Sign-in program**, not from the **Windows computers** tab under Resources. The panel appears for the same people as **Windows setup**, who also need write access to Fleet's **Settings** page. It is not shown for a computer with no login name in Settings, or one marked as shut down.

On a joined computer the Desktop is local to that PC: the sign-in program no longer points it into the person's Linux home. Documents, Downloads, Pictures, Music and Videos still live in windows_home there. A computer whose sign-in setup is out of date must be brought up to date with **Update Fleet setup** (see below), otherwise the old program points the Desktop away again at the next sign-in. The recipe tick **Desktop on each PC, not on the file server** in Settings puts back people who already had it there.

On a Windows PC there is one setup button. It is in the Actions row at the top of the machine page, next to Windows Update and Restart, and nowhere else: the Windows setup box has only **Check again**, and the sign-in program box only **Undo the setup**. On a PC that has not joined it reads **Join Fleet**; once the PC has joined it reads **Update Fleet setup**. It is the same button and the same run. It is greyed when there is nothing for it to do: the PC has its right name, the sign-in setup is current and our Windows setup is applied. It becomes usable again when one of these is behind, for example after the Windows setup recipe in Settings or Fleet's setup scripts change. While it is greyed, **Up to date** is shown beside it. One click does everything, in four steps:

1. What this PC needs on the MFF server. Before it renames or sets up the PC, Fleet makes sure the MFF server accepts that PC: it opens the server's firewall for the PC's sign-in checks, adds the PC to the sign-in service's list of computers, and allows the PC to use the shared home folders. Each of the three is only changed if it was not right already, and the Action log line "Set up this PC on the MFF server (firewall for the sign-in service, the sign-in service's list, the NFS export)" says which. If this step stops, the PC cannot sign in yet and the run stops there with the reason.
2. The PC's name becomes its name in the DHCP list (see The name of a Windows PC above; a PC with no record keeps its name). When this step changes the PC's name, Fleet restarts the PC at once, whether or not someone is signed in (anyone signed in is signed out by the restart), and waits until it answers again with its new name (up to 15 minutes). The Action log has a line "Restart the PC so that it takes its new name". The run then carries on with the sign-in setup and our Windows setup. If the PC does not come back, the run stops there and says so ("Not back: ...").
3. The sign-in setup, so that people can sign in with a university user name and password (left out when it is up to date).
4. Our Windows setup: the whole recipe from Settings, doing what is not done yet.

The run reads the PC again right after the rename and at the end (also when it stops), so the page no longer keeps saying the name is wrong after a rename that waits for a restart. Each step has its own line in the Action log, and the run has a line "Join Fleet: the name, the sign-in setup and our Windows setup" that shows the steps. It stops with the reason at the first step that fails, and the next click goes on from there: what is done stays done. Steps that are already current are skipped, so the same button also runs the sign-in setup and the recipe again when they are out of date. There is no separate **Update Fleet join** and no **Apply our Windows setup** button. **Check again** only reads the PC. A changed host key is still accepted first, with **Accept the new key** on the red line, because that is a person's decision. The button shows for a PC Fleet logs in to, to people who may write both the Machines and the Settings pages. It works also on a PC that is blocked only because its name is wrong (the run gives it the right name first), and it can be pressed again at any time.

Only one run at a time works on a PC. While this run goes on a PC, Fleet's own automatic rename leaves it alone, and the buttons of that PC (Restart, updates and so on) are refused with "Join Fleet is running on this computer: it may restart it. Try again when it has ended."

Once a computer has joined, the panel says one of:

- **Joined, up to date**, with the version and date. **Update Fleet setup** is greyed, with **Up to date** beside it, while the PC's name, the sign-in setup and our Windows setup are all current.
- **Update required**, with why. Press **Update Fleet setup**.

When Fleet itself is updated, it updates every joined computer by itself. A computer that is switched off or cannot be reached is updated when it can be reached again. Until then its page shows **Update required** and, if the last try failed, why. Computers are updated one at a time, and each is checked afterwards: the sign-in service runs, the new files are there and the sign-in screen is working. If nothing could be done on a computer because it was not reached, Fleet tries again after half an hour. If an update ran on a computer and did not work, Fleet puts the previous sign-in back and updates no computer by itself until somebody has pressed **Update Fleet setup** on that computer and it has worked (or a newer Fleet version arrives). The reason is shown on its page and on the pages of the computers that are waiting.

When a computer needs an update and is waiting, the panel says why: Fleet is updating another computer (one at a time), another computer's update did not work, Fleet tried a short while ago, or the computer could not be read. If a run was recorded as failed but a later reading finds the computer set up and up to date, Fleet marks it as done by itself; nothing is run again.

An update never restarts a computer and signs nobody out: the page says when a restart is needed for something to take effect, and some changes are used from each person's next sign-in. If an update fails part-way, Fleet puts back what worked before.

Fleet does not put things back by itself when somebody has taken them off the computer by hand: the page then shows **Update required**, and **Update Fleet setup** puts them back. A newer version of Fleet does put them back, so to keep a computer out, press **Undo the setup**.

**Undo the setup** takes the sign-in program off and puts the sign-in screen back as it was. Accounts already made and people's files stay, and the computer is no longer joined.

None of **Join Fleet**, **Update Fleet setup** and **Undo the setup** asks you to confirm, and both can be pressed again safely. The progress shows live on the page.

The panel says what the computer has: **Set up**, **Partly set up**, **Not set up** or **Not known** (the computer could not be read). Under it, a table **Part / On this PC / Note** shows **Yes**, **No** or **Not read** for: Programs on the computer, Sign-in service running, Sign-in screen registered, Home drive registered, Reaches the server, and One entry per account on the sign-in screen (its note says why Windows' own password box stays, when it does; on a new computer it stays until the first university account is made). It is read again when you open the page and the last reading is older than two minutes.

On a joined computer, **Save and apply** (under **Users & Groups → Resources → Windows computers**) makes a ticked person's account at once, and they sign in with their university user name and password. The university checks the password; MFF never handles it, and it is not stored on the computer or in MFF. On a computer that is not set up, the person reads "Recorded, waiting for the PC: it is not set up yet for signing in with a university password."

On a joined computer, the sign-in and locked screens show each person once, under their own name.

- People with a university account pick their name and type their university password.
- The computer's own accounts (the local administrators) pick their name and type that computer's password, also when the network or the sign-in service is down.
- To let a second person in on a locked computer, pick their name on the locked screen or use **Switch user**.
- Someone new has no name on the screen until they are on the computer's list and Fleet has reached the computer.

If nobody can sign in at a computer, press **Undo the setup** and restart the computer.

## GPU {#gpu}
Fleet asks the machine itself what graphics cards it has, every time it reads its health. Nothing has to be set up. A machine without one shows nothing about it.
- An NVIDIA card with no driver is shown with its model and "no driver installed"; **Install NVIDIA driver** installs one.
- With a working driver you see the driver and CUDA versions, how busy each GPU is, its memory and temperature, and the programs computing on it, with who runs them.
- "installed but not running" or "nvidia-smi does not answer" means the driver is there but not working; restarting the machine often fixes it.
- Cards from other makers are only named.

Some GPU cards are split into slices (MIG), and each slice is used like a small GPU of its own. On the machine's page, under Gauges, each slice of a split card has its own gauge, grouped under its card. The figure is how busy the slice's processors are, and the memory used is written below. Where how busy it is cannot be read, the gauge shows the memory used instead and says busy: not available. The temperature belongs to the whole card and is written beside the card's name.

## Drain first {#drain}
For compute servers of the job system, if **Drain first** is ticked for the machine in Settings. Before an update, restart or driver installation Fleet asks the job system to stop giving the server new jobs, and runs it only when the jobs already there have ended. That can take days; the run shows as **Waiting** and you can leave the page. Programs started outside the job system are not waited for. Afterwards the server takes jobs again.
- **Cancel the wait**: nothing is run and the server takes jobs again.
- **Return to the job system**: shown when Fleet left the server out of service, for example after a run that failed or did not end well. Check the machine first.

Nothing is run if the job system cannot drain the server; the reason is shown.

## Join fleet {#join-fleet}
**Join fleet** is needed once for a machine: a new one, or one that was reinstalled. The button appears only where Fleet's software is not there. Press it and it starts: there is nothing to fill in. It installs the software and sets up the usage graphs. You need access to both the machine tabs and Settings.

The machine needs:
- Debian or Ubuntu, switched on, with remote login (SSH) running;
- the sign-in key of the account MFF runs as accepted there, and that account allowed to administer it without a password (the person who looks after the machines sets this up);
- access to its software updates.

Follow the output. It ends with the result, including a line for Munin (the usage graphs). If a machine is missing the key or the permission, Fleet says so in one line with the machine's name.

The first time, Fleet records the machine's security key. If that key later changes, Fleet sends nothing and shows a warning; see [Settings](fleet/settings).

### Fleet keeps itself up to date {#updates-itself}
After that you never need to join again. When the software on a machine is out of date or incomplete, Fleet updates it by itself, within 5 minutes of a new version of Fleet (it looks at every machine every 5 minutes) and always before an update or driver installation. A machine that is busy or does not answer is tried again after 5 minutes; one where the update ran and failed, after 30 minutes. It waits while other software is being installed there. **Update Fleet on this machine** appears meanwhile: press it only if you do not want to wait, or to try again after a failure.

## Linux account changes {#account-changes}
MFF makes and manages Linux accounts on every machine in Fleet, from the **Resources** page. There is nothing to switch on in Fleet.

MFF can make an account, switch it off and on again, set the password of an outside person (the same as in MFF) and, where the machine's **Sign-in rule** is **enforce**, refuse sign-in to people who are not allowed on it. It never deletes an account or its files, never gives administrator rights and leaves administrators' accounts alone.

To let refused people in again, set the sign-in rule back to **only report** and make the changes listed on the Resources page.

A Linux account without a login cannot be used to sign in to the servers at all, by password or by key. Windows files on the server are not affected.
