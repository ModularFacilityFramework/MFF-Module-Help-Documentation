---
title: Users
audience: staff
updated: 18/12/2026
---

Open **Users & Groups**, then **Users**.

## Find a person {#search}
Type a few letters in **Search** at the top of the page. All three lists narrow as you type, by user name, first or last name, e-mail, group or role. Capital letters make no difference. **N of M users** shows how many of all the users are shown. Clear the box to see everyone again. The page remembers what you typed, so if a person seems to be missing, check the box first.

The search finds people by any words you type, in any order, and shows how many are left, for example "2 of 5". The × clears it.

## New accounts {#approve}
People who registered are listed under **Pending Approval**. Check who they are, then **Approve** or **Reject** them. **Approve** and **Approve & merge** open in a window. **Approve & merge** joins the new account to a person already recorded without sign-in.

Before you approve, look at **Linux account**: it says whether the server has an account with the same user name as the person's. You see that account's full name, so you can check it is the same person, or **no Linux account**. **could not check** means the server could not answer: reload the page to try again. If it says **this name is a system account** or **this name is blocked**, the person cannot be approved under that name: reject the registration and ask them to register with another user name. If it says **could not check**, approval is refused until the server can check; try again later. It is shown in the Pending Approval table, on the approval screen and on Approve & merge.

## Blocked user names {#blocked-names}
Nobody can register, be added or be approved with the name of a system account of the server (such as root or a service account): the message says **This name is a system account**. Under **Blocked user names** at the bottom of the Users page you can add other names to refuse: type the name and press **Block this name**; **Remove** takes it off again. Accounts that already exist are not changed.

## Existing accounts {#edit}
- **Edit**, on the person's row, opens **Edit User** in a window over the page, where you change their details and role. It opens in a window over the page: **Save** closes it; **Cancel**, the × and Escape close it without saving, and what you typed is kept if you leave the page.
- **Username**, in Edit user: administrators and developers can change a user name. It is 1 to 50 letters, digits, '.', '_' or '-', with at least one letter, not starting with '.' or '-', and no other account may have it (capitals do not make it different). System and blocked names are refused, and so is a name that belongs to a Linux account on record with no current person (a service account, or a deleted person's): "This name belongs to a Linux account on record. Choose another user name." A user name with a Linux account, or one that is in the job system (see [Resources](core/resources#linux)), cannot be changed. The person signs in with the new name from then on; their files, projects and settings stay theirs. If a change is refused, the reason is shown beside the Save button.
- **Make inactive** stops them signing in. Their work is kept.
- **Group**, **status**, **account type**, **job position** and **role** are all set in the **Edit User** window, not in the list. The rows show them as text.
- **Server storage** is now given on the [Resources](core/resources#server-storage) tab, also to a whole group or role.

## Accounts without sign-in {#no-login}
**+ Create No-Login User** opens a window and records a person who does not sign in, so that work and costs can be put under their name.
