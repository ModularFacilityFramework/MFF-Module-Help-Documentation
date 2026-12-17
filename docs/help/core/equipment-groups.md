---
title: Equipment groups
audience: staff
updated: 17/12/2026
---

*Coming with 0.1.378:* everything on this page.

Open **Users & Groups**, then **Equipment groups**. An equipment group is for the people who use one piece of equipment. It is separate from a research group: everyone keeps one research group and can be in any number of equipment groups. PIs, storage and computing allowances are not affected.

Developers, administrators and facility managers can make changes here. Facility staff can look.

*Coming with 0.1.383:* a group that is in a Windows computer's **Administrators** box can be changed only by an administrator or developer, because its members get administrator rights on that computer. This covers putting people in or taking them out, saving, archiving and restoring. The group's page says so, and its buttons are off for others. Facility managers manage all other equipment groups as before.

## Add a group {#add}
*Coming with 0.1.386:* choose **Add an equipment group**: an empty form opens. Fill it in and press **Create**. The form closes and the new group is in the list.

- **Name**: the name of the group.
- **Equipment**: picked from Lab's equipment list. If Lab is not there, or you cannot open Lab's Equipment page, the group works by its name.
- **Booking needed**: tick it if this equipment must be booked.

## Change a group {#change}
*Coming with 0.1.386:* open a group by clicking its name. It shows the equipment and whether booking is needed. Press **Edit** to change the name, equipment or booking, then **Save**, or **Cancel** to leave it as it was.

## People {#people}
*Coming with 0.1.385:* this is the same list as when you share something. **In this group** lists the people in it; **Remove** takes someone out at once. Under **Add people**, type a name in the search box and press **Add**; someone already in the group shows **Added**. No question is asked. Someone with no login is marked "no login". An account that is not active stays listed, marked "does not count".

## Archive {#archive}
Nobody gets access through an archived group. **Restore** brings it back. **Show archived** lists the archived groups.

## Computers {#computers}
**Computers** shows each Windows computer the group is on, as users or as administrators, and for each member **Done**, **Waiting**, **Failed** or **Blocked**, with the reason. An administrator puts a group on a computer under **Users & Groups**, then **Resources**, then [Windows computers](core/resources#windows-computers).

## Questions {#questions}
- **Does a new member need a Linux account first?** No. If they have none, one that cannot be used to sign in to a Linux machine is made by itself when the group is on a computer.
- **Why is someone Blocked?** The reason is beside the name. An outside person with no campus login cannot sign in to a Windows computer.
- **Are files deleted when someone is removed?** No.
