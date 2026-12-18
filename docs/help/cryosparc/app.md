---
title: The cryoSPARC page
audience: all
updated: 18/12/2026
---

The page has one button, **Open cryoSPARC**. It signs you in to cryoSPARC for you and opens cryoSPARC in the same browser tab. While it works, the button says "Opening cryoSPARC...". cryoSPARC is not shown inside MFF, so you leave MFF's page; use the browser's Back button to return. What you do in cryoSPARC is cryoSPARC's own; MFF does not change it.

## Messages {#messages}
| Message | What it means | What to do |
|---|---|---|
| You do not have a cryoSPARC account yet. Ask the facility to create one. | Your MFF user name has no matching cryoSPARC account. | Ask the facility to create it, then open the page again. |
| cryoSPARC is not running on this server right now. Try again in a few minutes... | cryoSPARC is stopped or restarting. | Wait a few minutes and open the page again. If it stays like this, tell the facility. |
| cryoSPARC is not answering: it may be busy or restarting. Try again in a minute. Also: cryoSPARC did not finish setting up your sign-in in time... | cryoSPARC is up but slow or busy. | Wait a minute and open the page again. |
| The CryoEM module could not read the list of cryoSPARC accounts... | MFF asks the CryoEM module which cryoSPARC account is yours, and it could not read cryoSPARC. | Wait a minute and try again. |
| cryoSPARC has no account with the e-mail ... | CryoEM says you have a cryoSPARC account under that e-mail, but cryoSPARC does not know it. | Ask the facility to check your cryoSPARC account. |
| Messages that end "Tell an administrator": the CryoEM module is not installed or refused; cryoSPARC is not on the same server as MFF; MFF could not find or run cryoSPARC's own password command; cryoSPARC did not accept the password MFF set; core cannot keep passwords safely; a core that is too old; an unexpected error | This is a set-up problem, not a temporary one. Waiting will not fix it. | Tell an administrator and pass on the message. |

## Coming back {#leaving}
Open cryoSPARC again from this page whenever you need it. If cryoSPARC shows its own sign-in page, come back to MFF and press **Open cryoSPARC** again. Signing out of MFF ends your cryoSPARC session too (see `cryosparc/faq#sign-out`).
