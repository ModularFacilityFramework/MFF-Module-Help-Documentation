---
title: Questions and answers
audience: all
updated: 21/12/2026
---

## Why is my job still waiting? {#faq-waiting}
A pending job is waiting for free resources, for its turn, or for you to be below your limit. Check on **Monitor** and **Partitions** whether nodes are free. This module does not show the reason for one particular job.

## How many GPUs may I use? {#faq-gpus}
There can be a limit on you, one on your group's account and one for a single job, and the lowest counts. Your group's number comes from its grants in Finance, and nobody in the group can have more than that. Ask facility staff what yours is.

## My job was refused and says it asks for too many GPUs {#faq-refused}
The job asked for more GPUs than you or your group may use at once, so it was refused when you sent it, instead of waiting for ever. The message says how many you may ask for, for example "Ask for 3 or fewer." Ask for that number or fewer and send it again. If you need more, ask facility staff to change the limit. You see the message in the output of `sbatch`, or in cryoSPARC's job event log.

## It says I am not a Slurm user {#faq-not-user}
You can log in to MFF but you have no account on the cluster yet. Ask facility staff to add you, and give them the message.

## It says I have no association, or I am blocked {#faq-blocked}
You are known to the cluster but cannot send jobs. Ask facility staff.

## Why do I not see a tab? {#faq-tabs}
Each tab is given on the facility's Access page. "You don't have access to any tab in this module" means none has been given to you. Ask facility staff.

## Why are the figures old? {#faq-refresh}
Press **Refresh**. The page does not update by itself.

## Can I cancel a job here? {#faq-cancel}
No. Use the tool that started the job, or ask facility staff.

## A job says it cannot be run under my account {#faq-account}
Jobs run under your own account on the server. Ask facility staff if you have no account there, or if it is an administrator account.

## A job says it may or may not have been sent {#faq-maybe-sent}
The cluster did not answer in time. Look for the job in the queue before you send it again.

## My user name was changed and my jobs are refused {#faq-renamed}
Jobs run under the server account and cluster user that have your current user name. Ask facility staff to set them up under the new name. Jobs already sent stay yours and carry on.

## I can open a tab but there are no buttons to change anything {#faq-look-only}
Your access to that tab is to look only. Ask facility staff if you need to make changes.

## What is in the SLURM part of the daily report? {#faq-daily-report}
One sentence with the jobs that finished and failed that day, the jobs running and waiting at the end of it, and how many nodes are up. A cancelled or preempted job counts as neither finished nor failed. Below it: nodes that are down or drained, with the reason, and any 5 or more failures of one kind. It is marked as a problem when a node is down, a node was drained after an error, or 5 or more jobs of one kind failed. It is marked to watch when a node is drained on purpose, a job failed because of its node, or something could not be read. A node accepted on the **Runtime** tab is left out.
