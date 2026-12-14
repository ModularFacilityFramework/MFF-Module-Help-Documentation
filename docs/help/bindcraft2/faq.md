---
title: Questions and answers
audience: all
updated: 14/12/2026
---

## Why was a campaign "Not sent"? {#not-sent}
Slurm did not accept the job; the reason is on the run. Open the run and press **Resubmit**. If the message says the job may or may not be in the queue, check your queue before resubmitting.

## Why was my first campaign slow? {#first-slow}
From version 0.1.5, the first campaign you run on each type of GPU takes longer: BindCraft2 prepares itself once for that GPU and keeps the result in a private store of your own. Your later campaigns on that type of GPU start faster.
