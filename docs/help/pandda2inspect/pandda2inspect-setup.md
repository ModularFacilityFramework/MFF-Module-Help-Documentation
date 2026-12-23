---
title: Updating the app and downloading decisions
audience: all
updated: 23/12/2026
---

This tab updates the PanDDA2 Inspect app and downloads the saved decisions. Developers and administrators always have it. They can give it to other people on MFF's Access page, with read or write access. With **read** access you can see the tab and download every saved decision. With **write** access you can also update the app for everyone. Give either with care.

## Before you start {#before-you-start}
- To update the app you need write access to this tab. With read access only, the tab says so and **Update app** cannot be used.
- The app has to be set up on the server first. If the tab says **Update is not configured**, ask whoever manages the server.
- Choose a quiet time for an update. It can take a long time, up to some hours, and the app may not load properly for others while it runs.

## Updating the app {#update}
1. Choose a branch in the list. The one in use is marked **(current)**.
2. Click **Update app**. If you chose another branch, the button reads **Switch to ... and update**. The update starts at once, without asking you to confirm.
3. Watch the progress below the buttons: the step that is running and how long it has taken.
4. **Finished** means it worked. **Failed at** names the step that did not.

You can leave the tab or reload the page while an update runs; come back to follow it. Only one update can run at a time. The text of the update appears in a box below the progress line. It scrolls down by itself as new lines come in; scroll up to read earlier lines, and click **↓ Latest** to jump back to the end.

## Downloading all decisions {#download}
Click **Download all decisions**. You get one zip file with every saved decision, from all projects and all users. The dates in the file names are day first, in UTC. Handle the file with care: it holds other people's work.

## If something goes wrong {#problems}
| What you see | What to do |
|---|---|
| **Could not list branches** | The server could not reach the app's source repository. Try again later; if it stays, send the message to whoever manages the server. |
| **Failed at** a step | Select the text in the box below the progress line, copy it, and send it to whoever looks after the app. The app may be left incomplete until an update succeeds. |
| **Could not get the update's status** | The page could not reach MFF. The update may still be running. |
| **The backend has no record of this update** | MFF restarted during the update. Run the update again. |
| **No decisions have been saved yet** | There is nothing to download. |
| **PanDDA2 Inspect has not yet added ... earlier decision(s)** (when renaming a user) | Old decisions are still being put into Science under that name. Try again in 15 minutes. If it stays, tell whoever manages the server. |
