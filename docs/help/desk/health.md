---
title: Health
audience: staff
updated: 23/12/2026
---

Use this tab when the desktop is slow or will not open.

## Chain status {#chain-status}
Shows whether each part needed for a remote desktop is working: **OK** or **problem**. **Test Guacamole sign-in** checks that MFF can sign in to the remote desktop service and counts the connections available. A test result is reused for a minute.

## Connections {#connections}
Lists your own recent connections with the time taken by each step. The slowest step is highlighted. Choose to show 10, 25, 50 or 100, and sort any column with its two sort buttons. The list updates by itself. Type in the search box above the table to show only the connections that match: it looks in the start time (day/month/year), the type, the result and the slowest step. It narrows as you type, and what you typed is remembered the next time you come back.

The steps, in order:

1. **MFF sign-in:** MFF checks who you are.
2. **Guacamole page:** the new tab loads the remote desktop program.
3. **Guacamole token:** MFF signs in to the remote desktop service for you.
4. **Open tunnel:** the connection is started. Time spent choosing from a list counts here.
5. **guacd:** the service gets ready.
6. **RDP/xrdp connect:** until the first picture arrives.
7. **Attach + first frame:** until the desktop is drawn. This one is an estimate.

The **Result** column says:

- **connected:** it worked.
- **connected, HTTP tunnel:** it worked using the slower fallback route, so the last two steps cannot be timed.
- **failed** or **closed before a picture:** the desktop did not appear.
- **interrupted:** timing stopped early, for example because the tab was reloaded.
- **tab loading**, **waiting for guacd**, **waiting for a picture**, **measuring:** still in progress.

The **Type** column says "new tab" or "reconnect".

## Details and logs {#details}
Click **Details** on a row to see each step explained, when the picture arrived, and the server's log lines from that time. If the connection had an error, it is shown in red at the top. **Read again** reloads the logs.

Each log is in its own box. It scrolls by itself and follows the newest line; if you scroll up it stops, and **↓ Latest** takes you back to the end. The first number on a line (for example +1.2s) is how long after the connection started that line was written. Dates in the logs are shown day/month/year.

A log marked **no times found: last lines of the file** has no times that can be matched, so you see its last lines whatever the time. A log that cannot be read says why in red; it needs a permission set by whoever runs the server. Send them the connection's date and time when you report a problem.

## Daily report {#daily-report}
Desk adds one line to the nightly daily report, shown only to the Desk user. It says how many remote desktop connections were made the day before and how many did not work, with the typical total time.
- **Green:** all worked, or none was made.
- **Amber:** some failed.
- **Red:** none worked.

Connections still being made or lost half-way are not counted. The link goes to this Health tab, where each connection shows which step was slow or stopped.
