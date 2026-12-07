---
title: AlphaPulldown
audience: all
updated: 07/12/2026
---

This tab is for the screen of your bait against the candidates. Today it does the first step: preparing the **features** (the sequence searches). The screen itself is not built yet.

## Features {#features}
- The tab opens once the bait is confirmed. Pick one of the bait's saved lists of candidates; your choice is remembered for each bait.
- The screen needs the features of the bait's chains and of every candidate. Proteins the shared library already has features for are used as they are, so nobody searches the same protein twice. The missing ones are computed by a job in your own name and added to the shared library for everybody.
- The panel under the list says how many proteins already have features, how many have to be searched and how long it should take. **Start** runs it. You can follow the run, and it goes on if you leave the page.
- A bait chain you edited (a mutation, or your own sequence) is not a protein of the proteome: it is searched for your project alone and not shared.
- You are no longer asked for a template cut-off date: a proteome keeps one shared set of features, and new proteins use its date. Staff move the cut-off by changing the feature set tag.
- The bait and the candidates should come from one proteome. If their feature sets have different dates, the run is refused with a message saying so.

## What is not built yet {#not-built}
The screen itself, its scores and the shortlist are still being built. The **Modelling** and **Summary** tabs stay locked.
