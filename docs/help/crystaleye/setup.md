---
title: Setup
audience: all
updated: 08/12/2026
---

For people given the Setup page on MFF's Access page. It has three pages: **Plate links**, **Scoring** and **RockMaker users**.

With read access only, you can look at these pages but not change anything: Plate links says "You can see the plate links but not change them.", Scoring has no Save buttons, and RockMaker users says "You can see this page but not change it."

## Plate links {#plate-links}
Links RockMaker plates to MFF projects, so that they appear in the project. A plate is in one project at a time. This page does not follow the project chosen at the top.

- Left: the RockMaker folders. Right: the plates of the chosen folder (or **All plates**). Below: the projects you can add plates to.
- **How linked** says **Folder**, **This plate** or **MX request**.

### Link, move or remove {#linking}
1. Choose a project in the lower table.
2. For a whole folder, choose it on the left and press **Link folder**. This links the plates that are in it now.
3. For single plates, tick them and press **Link selected plates**.
4. To remove a project from plates, tick them and press **Unlink**.
5. Read the message under the buttons: it says how many plates were changed and why any were skipped.

- Linking a folder does not move plates that were linked one by one or by an MX request.
- Link selected plates moves a plate that is already in another project, including one linked by an MX request.
- Plates cannot be added to the Project template or to an archived project, and you need write access to each project concerned.
- Only the first 1000 plates are listed: search or choose a folder to see the others.
- One folder link can hold at most 5000 plates.

## Scoring {#scoring}
One scoring setup, shared by everyone and by the CrystalEye desktop program. Changing it needs write access to Setup on MFF's Access page, and CrystalEye allowing you (facility managers and administrators). Others see it read-only, without the Save buttons.

- **Score list**: a description and colour for each score 0 to 9. These colours mark single scores; the plate map colours are fixed.
- **Colour threshold**: drops below this value are not coloured on the plate map.
- **What each model's results count as**: for each class choose a score, or **Ignored**. **Scaled** counts 9 times the model's own value instead of the score chosen.

Press **Save** to apply. **Discard changes** drops your edits, and **Use the built-in values** fills in the standard setup (press Save to keep it). Unsaved edits are kept until you save or discard them. If someone else saved meanwhile, you are asked whether to show theirs or keep yours.

## RockMaker users {#rockmaker-users}
Shown only to people given the RockMaker users page. CrystalEye may still refuse a change. Use this when a person sees no plates because MFF has not matched them to their RockMaker user.

1. Find the person (use **Search users**).
2. Type their RockMaker user name and press **Save** on that row.
3. To remove it, empty the box and press **Save**.

A person with no match sees no plates.

If someone's MFF user name is changed and it used to be the same as their RockMaker user name, type their RockMaker user name here, or they will see no plates.

## If something goes wrong {#problems}
- **You may not change the scoring setup**: ask a facility manager or administrator.
- **The saved setup could not be read**: the built-in one is used; saving replaces the unreadable one.
- **Only plates that already have a project are shown**: RockMaker cannot be read just now, so folders cannot be linked. Try again later.
- **The project pages in Science could not be updated**: the links are saved. Tell an administrator if the project page stays wrong.
