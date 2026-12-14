---
title: BindCraft2
audience: all
updated: 14/12/2026
---

BindCraft2 designs small protein binders (nanobody-like or de novo) against a target protein, on the facility's GPU cluster. You set up a campaign, the cluster runs it (minutes to many hours), and the accepted designs appear ranked on the Runs page. A design is accepted only if it passes the confidence thresholds. Each campaign uses one GPU slice, for up to 24 hours. Nothing runs on the web server.

## How to start {#how-to-start}
1. On **New campaign**, name the campaign, choose the kind of binder and the target, and press **Run campaign**.
2. On **Runs**, follow the campaign while the cluster works on it.
3. Open the run to see its ranked designs, statistics and logs.

See [New campaign](bindcraft2/new#campaign), [Runs](bindcraft2/runs) and [Run details](bindcraft2/run-detail#designs).
