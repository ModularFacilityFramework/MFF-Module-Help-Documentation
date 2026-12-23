## common
- refresh: Reads the machines again now. Nothing on them is changed.

## summary
- name: The machine's name, with its nickname. Click it to open the machine's tab.
- search: Type any words to show only the rows that match. Every word you type must match, in any order; capitals and accents are ignored. The box shows "N of M" while you type, and the × button clears it. What you typed is remembered for you.
- status: OK, WARNING, CRITICAL, DOWN, UNKNOWN or SHUT DOWN. A machine takes the colour of its worst check.
- group: The section: GPU nodes and Other compute nodes come from SLURM, the rest from Settings. Compute nodes also show their partitions.
- reason: Why the light is not OK.
- cpu: How busy the processors are. Above 100% means more work is waiting than there are processor threads.
- memory: Share of the working memory in use.
- diskOs: How full the system discs are. They turn amber at the OS disc warning limit and red at the critical limit (85% and 95% by default).
- diskCache: How full the discs for temporary files are. A cache disc, and its inodes, is flagged only when it is at its own limit, 100% by default, and then as a warning.
- diskData: How full the data storage is. It is shown but never raises a warning.
- gpu: Number of graphics cards and how busy the busiest one is, or their state where the driver is not working.
- updates: Number of software updates waiting to be installed. For a Windows PC, only the updates that the Windows Update button would install are counted.
- reboot: Whether the machine needs a restart to finish an update.
- uptime: Time since the machine was last started.
- speed: Speed of the network connection Fleet uses to reach the machine.
- read: When the values shown were read.

## machine
- light: The traffic light of this check.
- inlet: The temperature of the air the server breathes in from the room. If it is over the limit, the room or the rack is too warm, or air is blocked.
- exhaust: The temperature of the air leaving the server. It is always warmer than the air in; it is only shown, unless the controller gives it a limit.
- cpu_temp: The temperature of one processor. Where the controller gives no limit, Fleet uses its own CPU limits from Settings (80 warning, 90 critical).
- fans: Fan speed in RPM (turns per minute). A fan below the controller's lower limit is stopped or failing.
- collect_now: Reads the machine's hardware details again. Nothing on it is changed.
- status: Waiting, Running, Succeeded, Failed, Refused or Result unknown.
- exit: A number from the command. 0 means it finished without an error.
- accept_key: Pins the new key shown on this line, writes it in the Action log, and lets Fleet log in again at once.
- windows_update_button: Installs the updates Windows Update recommends for this PC, at once. It is greyed only when a search found nothing it can install, while the very first search is running, or before any search was made; the reason is written beside it. Drivers, feature upgrades, optional updates and ones that ask a question are not installed by this button: do those on the PC, in Settings > Windows Update.
- windows_setup_button: The button is greyed when there is nothing for it to do: the PC has its right name, the sign-in setup is current and our Windows setup is applied. It becomes usable again when one of these is behind, for example after the Windows setup recipe in Settings or Fleet's setup scripts change.
- signout: Not set leaves the PC as it is. None: nobody is signed out automatically. After minutes unused: 5 to 1440. Every day at a time: 24-hour time such as 08:00. Set by Update Fleet setup.

## log
- search: Type any words to show only the rows that match. Every word you type must match, in any order; capitals and accents are ignored. The box shows "N of M" while you type, and the × button clears it. What you typed is remembered for you.
- status: Waiting, Running, Succeeded, Failed, Refused or Result unknown.
- exit: A number from the command. 0 means it finished without an error.

## settings
- search: Type any words to show only the rows that match. Every word you type must match, in any order; capitals and accents are ignored. The box shows "N of M" while you type, and the × button clears it. What you typed is remembered for you.
- drainFirst: Wait for the job system to free this compute server before an update, restart or driver installation.
- reportOff: The machine is left out of MFF's daily report. Monitoring, the traffic light and alerts stay as they are.
- end_sessions: Also signs these people out of this computer. Unsaved work in their sessions is lost.
- name: The machine's name.
- access: Core's own answer: the groups in this Windows PC's Users and Administrators boxes, and everybody who may sign in, however they got that right. Point at the cell for the members. Set only in core.
- admins: Everybody who is an administrator on this Windows PC, however they got it. Point at the cell for the administrator groups and the full names. Set only in core.
- nickname: A friendlier name, shown with the machine's real name.
- address: The network address or name Fleet uses to reach the machine.
- os: What the machine is. Fleet logs in to Linux machines, and to Windows PCs that have a login name.
- group: The section the machine is listed under. For a compute node SLURM decides, whatever is chosen here.
- network: Which of the facility's networks the machine is on.
- expectedHostname: The name the machine should report; for a Windows PC, its computer name. If it reports another name, Fleet gives a Windows PC with a record in the DHCP list that name itself; any other machine is blocked until it has the right name. Empty if it is the same as the name.
- sshUser: Windows only. The administrator account Fleet signs in with over SSH. Fill it in only for a PC set up to accept Fleet. While empty, Fleet does not sign in and shows the PC grey: nothing is read.
- equipment: The piece of Lab equipment this Windows computer belongs to, or none. A computer has at most one piece of equipment and a piece of equipment has at most one computer: if the equipment already has another computer, Save refuses and you clear that computer's field first. The same link is in Lab's Edit equipment window. The people who may sign in to it are then the people in that equipment's groups. The PC's card, row and tab show it with its room and the groups that use it; "No equipment linked" means there is no link. Saving answers at once; putting the right people on the PC then runs in the background and its result shows on the Settings page for about ten minutes.
- muninAddress: Only if the usage monitoring answers at another address than the machine.
- muninName: Only if the usage graphs are kept under another name.
- nfsExports: The shared folders this storage device offers. Leave empty to use those the Linux machines use.
- uncheckedNote: Say why nobody has checked this entry yet. Such a machine is never shown red while it answers.
- checked: Whether a person has checked this entry.
- munin_dir: Full path of the folder on the MFF server that holds Munin's index.html and one folder per computer group. Normally /var/www/munin.
- notes: Shown to the person confirming an action, so write warnings here.
- enabled: Untick to stop checking the machine.
- shutDown: Tick for a machine that is off on purpose. It is grey, not checked and has no buttons.
- verification: Whether Fleet has confirmed this is the right machine. Its buttons stay off until then.
- printerAddress: The network address of the facility printer (numbers or a host name). Change it here if the printer moves; it is used when the printer is added to a PC.
- diskWarn: OS disc %: the percentage at which a system disc turns amber. 85 by default.
- diskCrit: OS disc %: the percentage at which a system disc turns red. 95 by default.
- cacheWarn: Cache disc %: warning (only at this value). A cache disc, and its inodes, is flagged only when it is this full. 100 by default.
