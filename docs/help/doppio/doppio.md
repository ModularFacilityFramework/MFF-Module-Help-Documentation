---
title: The Doppio page
audience: all
updated: 23/12/2026
---

Here you work in your own Doppio. People who have been given **Doppio setup** also see a second tab of that name.

## Before you start {#before-you-start}
- You need the Doppio module and your own account on the facility's server. See [what you need](doppio/overview#what-you-need).
- For help while you work, press a **?** button, or open the **Help** tab.

## Opening Doppio {#start-and-stop}
Open **Doppio** in MFF's menu. This starts your own Doppio, or uses the one that is already running. The page says "Starting Doppio..." while it starts, usually for less than half a minute. Then Doppio fills the page. There is nothing else to click.

The page has no buttons. Closing the page or signing out of MFF does not close Doppio.

## Working in Doppio {#working}
- The screen is Doppio itself, with your projects, jobs and results.
- Doppio opens where you were when you last used it.
- For more room, use MFF's Focus mode: click outside Doppio, then press F. Press Esc to leave it.
- Moorhen, Doppio's 3D viewer, does not work here yet.
- Some job reports may appear without all their pictures or data.
- Dates in Doppio's own pages, viewers and data grid are shown as day/month/year. In text that Doppio itself writes (logs and results), downloaded files and job reports, dates are shown as Doppio wrote them.

## Running a job {#jobs}
Doppio's jobs go to the cluster queue (SLURM) and run as you. In a job's queue options there are two fields:
- **Partition**: `cpu` (the default), `gpu` or `bulk`.
- **GPUs**: how many GPUs the job needs. The default is 0. If it is more than 0, use the `gpu` partition.

## When Doppio stops by itself {#stopping}
- After a long time without use: 12 hours, unless the facility has chosen another time. It is not closed while a job it started on the server is still running.
- When the server or MFF is updated or restarted. This can also end jobs running on the server itself. Jobs sent to the cluster queue are not affected.
- When you no longer have the Doppio module.
- When your MFF user name is changed. Doppio then runs under the account on the server with the new name.

Open the Doppio page again to start it again.

## If something goes wrong {#problems}
If Doppio cannot start, the page tells you why in plain words.
- Doppio is not set up on this server: tell facility staff.
- You have no account on the server (the message names the account): ask facility staff. The same if a message says MFF is not allowed to run Doppio for you.
- "Doppio could not be started: ..." (followed by the reason), "Doppio is no longer running.", or another message that Doppio has stopped: open the Doppio page again to start it. If it fails again, send facility staff the message the page shows.
- Doppio is not started by an MFF that runs as root: tell facility staff.
- The message "Only you, in the Doppio module itself, can start, open or stop your Doppio": Doppio can only be started by the person themselves, not for or on behalf of someone else. Open Doppio from MFF's menu while signed in as yourself.
- The Doppio screen stays blank or stops answering: reload the MFF page in your browser. Anything you typed in Doppio and did not save is lost.
- A message that a file or folder must be changeable by you alone: run `chmod go-w` on the file or folder it names, or ask facility staff.
- "Missing, invalid or expired ticket", "Open Doppio from its start page" or "Doppio is not running": go back to the Doppio page in MFF.

## Doppio setup {#setup}
The **Doppio setup** tab explains how Doppio is run. It is shown only to people who have been given it on MFF's Access page; developers and administrators always have it. With read access you can see the setting but not change it; changing it needs write access. Most users do not need it.

<!-- staff -->
## Setup for staff {#setup-staff}
- **Who can use Doppio**, and who sees **Doppio setup**, is set on MFF's Access page (Setup → Preferences → Access).
- **Stop an unused Doppio** sets how long Doppio may be unused before it is closed. Choose the time and press **Save**. **Discard changes** drops an unsaved choice.
- Doppio cannot be opened while you view MFF as another user.
<!-- /staff -->
