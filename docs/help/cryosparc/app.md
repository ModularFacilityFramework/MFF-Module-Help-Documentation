---
title: The cryoSPARC page
audience: all
updated: 23/12/2026
---

When you open the page, MFF signs you in to cryoSPARC automatically and cryoSPARC appears right on the page, filling it. A short "Opening cryoSPARC..." shows first. There is no button to press, no new tab, and you do not leave MFF. What you do in cryoSPARC is cryoSPARC's own; MFF does not change it.

## Full screen {#focus-mode}
Press **F** to use **Focus mode**, which gives cryoSPARC the whole window. Press **Esc** to leave it.

## Messages {#messages}
If a message appears instead of cryoSPARC, it is shown in place of cryoSPARC on the page.

| Message | What it means | What to do |
|---|---|---|
| You do not have a cryoSPARC account yet. Ask the facility to create one. | cryoSPARC has no account with your MFF user name. | Ask the facility to create it, then open the page again. |
| cryoSPARC is not running on this server right now. Try again in a few minutes... | cryoSPARC is stopped or restarting. | Wait a few minutes and open the page again. If it stays like this, tell the facility. |
| cryoSPARC is not answering: it may be busy or restarting. Try again in a minute. Also: cryoSPARC did not finish setting up your sign-in in time... | cryoSPARC is up but slow or busy. | Wait a minute and open the page again. |
| cryoSPARC has no account with the e-mail ..., although it is in cryoSPARC's list of accounts | cryoSPARC lists an account that it will not use for you. | Ask the facility to check your cryoSPARC account. |
| MFF could not read cryoSPARC's list of accounts with cryoSPARC's own command, so it cannot find yours. Tell an administrator. | A set-up problem. | Tell an administrator. |
| cryoSPARC keeps asking for a sign-in and does not accept the one MFF gives. Tell an administrator. | cryoSPARC refused MFF's automatic sign-in three times in a row. | Tell an administrator. |
| Messages that end "Tell an administrator": MFF could not find the folder cryoSPARC is installed in; MFF cannot run cryoSPARC's own password command, or it failed; cryoSPARC did not accept the password MFF set; cryoSPARC accepted the sign-in but gave no session (possibly a cryoSPARC version MFF does not know); MFF cannot keep your cryoSPARC password safely (core's store for passwords is not available, or core is too old); an unexpected error | This is a set-up problem, not a temporary one. Waiting will not fix it. | Tell an administrator and pass on the message. |

## Coming back {#leaving}
When you leave the page and come back, or reload, cryoSPARC opens again, signed in, on the page you were last looking at inside cryoSPARC. You should never see cryoSPARC's sign-in page. If cryoSPARC's session ends (or you sign out inside cryoSPARC), MFF signs you in again by itself within a second or two and brings you back to where you were. Signing out of MFF ends your cryoSPARC session too (see `cryosparc/faq#sign-out`).

<!-- staff -->
## In the daily report {#daily-report}
Each night the daily report has one line for cryoSPARC: how many people opened cryoSPARC through MFF that day. Its three figures are: people who opened it, people newly linked to a cryoSPARC account, and all people linked so far.
- The light is always green: the report does not list sign-in problems, because a person who cannot get in is told so on the cryoSPARC page itself.
- A quiet day just says nobody opened it.
- The line links to the cryoSPARC page.
- If a person opens cryoSPARC again later the same day or on a later day, only their latest visit is counted, so a day's figure can be lower when a report is run again days afterwards.
<!-- /staff -->
