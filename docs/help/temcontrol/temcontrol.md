---
title: The TemControl page
audience: all
updated: 23/12/2026
---

The page has four parts, from top to bottom: the connection, control, sending a command, and the list of replies and events.

## Before you start {#before-you-start}
- Access to TemControl, given by facility staff. Read access lets you watch; write access also lets you take control and send commands.
- Training on the microscope. Commands sent from here act on the real instrument, unless the page shows **SIMULATED**.

## The connection {#connection}
The light at the top says whether MFF can reach the microscope:
- **Green, "Connected: … is online":** everything works.
- **Amber, "… is offline":** the instrument service answers, but the TemControl program at the microscope is not connected. The page says when it was last seen.
- **Red:** no connection. The message under it says why (for example "The MFF server does not answer").
- **Grey, "Not set up":** TemControl has not been set up on this MFF yet. Tell facility staff.
- **Grey, "Set up two-factor sign-in to use TemControl":** MFF needs two-factor sign-in on your account first. Set it up, then reload the page.

A **SIMULATED** badge means you are connected to a practice microscope: nothing you send reaches the real instrument. The line under the light names the instrument you are connected to.

## Control {#control}
The Control box says who has control now:
- **Nobody has remote control.** Press **Take control** to have it.
- **You have control (until …).** You can send any command. The time is when it ends if it is not renewed.
- **Someone else has control (until …).** You can still read, but not change anything. Wait until they release it.
- **Local operator has control.** The person at the microscope is using it. Nobody can control it from MFF until they give it back.

While you have control:
- MFF renews it every 30 seconds while you use the page (mouse, keyboard or touch).
- After **10 minutes without use** it is no longer renewed, and you see a warning. Move the mouse to keep it. Otherwise it ends by itself about two minutes later.
- **Leaving the page releases it.** Signing out of MFF releases it too.
- A reload keeps it: the page finds your control again.
- If the person at the microscope takes control back, or your control runs out, the page tells you. Commands of yours that were still waiting are cancelled.

Press **Release control** as soon as you have finished.

## Sending a command {#send-a-command}
1. **Command:** choose one from the list. The list holds the commands the microscope offers. Under the arguments you see what the command does, which arguments it takes, and whether it **needs control**.
2. **Arguments:** type them as JSON, in curly brackets, for example `{"value": 5000}`. Leave the box empty for a command without arguments. MFF keeps what you typed for each command until you send it or clear it.
3. Press **Send**. The button is grey, with the reason next to it, while the command cannot be sent: no connection, the microscope is offline, no command chosen, control needed, or arguments that are not valid JSON.
4. "Nucleo accepted … as …" means the command was handed over to the microscope. Its progress and result appear in the list below.

Each press sends the command **once**. MFF never sends it again by itself.

## Replies and events {#replies-and-events}
The live list of what happens at the microscope, newest first (by the time of the entry): the commands sent (by anyone), the microscope's replies, its events, changes of control, the program connecting and disconnecting, and regular snapshots of the microscope's state.
- **Show:** which kinds of entries to list. The default, "All but state snapshots", hides the snapshots that arrive every few seconds. Choose **State** to see them.
- **Search:** finds entries by type, command or details. Type one or more words: an entry is listed when it has all of them, in any order. Capitals and accents do not matter. While you type, the box says how many of the listed entries match ("3 of 40"); the × clears it. MFF keeps your search when you leave the page or reload.
- Sort any column with its two arrows. "No." is the order in which entries arrived.
- **Show** on a row opens the whole entry; **Hide** closes it.
- The list keeps the latest 500 entries and the latest 20 state snapshots.

## Read access {#read-only}
With read access you see the connection, who has control, and the list of replies and events. The Take control button and the "Send a command" part are not shown, and the page says "You can watch only: you have read access to TemControl." Ask facility staff for write access if you need to use the microscope.

<!-- staff -->
## Setup {#setup}
Administrators see a Setup part under the connection, with one choice, **Microscope**:
- **Automatic** (the default): the real microscope when the instrument service has it, otherwise the practice microscope. It says which one it uses now.
- **temcontrol**: always the real microscope. If the instrument service does not have it, the choice says "not in Nucleo".
- **temcontrol-sim**: always the practice microscope (the page shows SIMULATED).

People with only read access to the setup page see the choice but cannot change it. The choice is saved as soon as you make it, for everyone. If the server has its own setting for the microscope, the choice is greyed out and the page says which microscope the server uses.

Who sees Setup is the page **TemControl setup** on core's Access page: administrators and developers, and nobody else until it is given; read access shows the choice, write access changes it.
<!-- /staff -->

## If something goes wrong {#problems}
- **"Take control first."** The command changes the microscope. Press Take control, then send.
- **"Local operator has control. The command was not sent."** The person at the microscope is using it. Wait, or talk to them.
- **"You do not have control, so the command was not sent."** Your control ended (it ran out, or was released). Take control again.
- **"It is not known whether the command was sent: check the list below before sending it again."** MFF lost the answer. Look for your command in the list before you press Send again, so that it does not run twice.
- **"Not used for 10 minutes: your control is no longer renewed."** Move the mouse or press a key to keep control.
- **"The list is not updating"**: the list stopped following the microscope. It starts again by itself when the connection is back.
- **"Nucleo started a new stream: the list was read again."** The instrument service restarted. Nothing is lost on the microscope; the list starts again from what the service has.
- **"Some entries are missing"**: the list was away too long and the service no longer had them.
- **"You do not have access to TemControl."** Ask facility staff for access.
- **"Set up two-factor sign-in to use TemControl."** Set up two-factor sign-in for your MFF account, then reload the page.
- **"The instrument is offline." (in the Control box)**: you have control, but the TemControl program at the microscope is not connected. Commands cannot be sent until it is back.
- **"This Nucleo has no control lease."** The instrument service is too old for remote control. Tell facility staff.
- **"The MFF server did not answer."** MFF could not be reached from your browser. The Control box shows who has control again when it answers. If you pressed Send, look at the list before sending again (see above).
- **"Choose a command." / "The arguments are not valid JSON." / "The arguments must be a JSON object, in { }."** Send is grey until you fix it.
- **"Nothing matches the filter."** No entry fits the chosen kind and your search words. Clear the search (×) or choose "Everything" in Show.
- **"Nucleo refuses this server." / "Nucleo refused the request." / "No connection to Nucleo."** The instrument service is not accepting MFF. Tell facility staff.

<!-- staff -->
## For staff {#for-staff}
- TemControl needs MFF-core 0.1.406 or later.
- Access is the page **TemControl** of the TemControl module, on core's Access page. Read lets a person watch; write lets them take control and send commands. Nobody but administrators and developers has it until it is given. Access given to the old TemControl tab of CryoEM (before 03/12/2026) does not carry over.
- TemControl uses MFF's own Nucleo address, and the microscope chosen in Setup (Automatic by default). The settings `MODULE_TEMCONTROL_NUCLEO_URL` (an address for TemControl only) and `MODULE_TEMCONTROL_NUCLEO_INSTRUMENT` (a fixed microscope, which wins over Setup) are optional; change them in core's settings file, then restart the backend.
- Control is held by the instrument service (Nucleo 0.22.0 or later). It decides who holds control, for how long (two minutes unless set otherwise), and refuses commands from anyone else.
- Every command sent is logged on the MFF server with the user's name and the command's request number.
<!-- /staff -->
