---
title: 2D classification in cryoSPARC
audience: all
updated: 13/12/2026
---

2D classification sorts your particles into groups and averages each group, so you can keep the real particles and drop the junk. This page gives general starting points from the cryoSPARC guide and the cryoSPARC forum (see [Sources](cryoem/cryosparc_2d_classification#sources)). They are not fixed rules: every sample is different, so look at the classes and adjust. Where a value is a forum consensus rather than the guide's own advice, this page says so.

## How many classes {#classes}
More particles need more classes, but there is a ceiling: too many classes make each one noisy and the job slow.

| Particles | Classes to start with |
|---|---|
| under 50,000 | 20 to 50 |
| 100,000 to 1 million | 100 to 200 |
| 2 to 3 million | 150 to 200 |
| 4 to 6 million | 300 to 400 |

- The table is a forum consensus, not official advice. The cryoSPARC guide itself says 50 to 200 classes is a good start for hundreds of thousands of particles.
- Stay at or below about 400 classes. Above that, jobs get slow, and 1,000 or more classes is too many.
- Too few classes for a very large set does not work either: one forum answer says 6.5 million particles in 50 classes "will not go well".
- For small sets, aim for about 1,000 particles per class.

## Batch size per class {#batch}
In each iteration, cryoSPARC uses a batch of particles: the number of classes times the **batch size per class**.
- The default is 100 per class.
- Use 200 to 500 when the particles have low contrast (low signal-to-noise), when rare views matter, or when **Force max over poses/shifts** is off.

## Online-EM iterations {#online-em}
- The default is 20 online-EM iterations. For hard data (small or low-contrast particles), about 40 helps.
- **Number of final full iterations** is 1 by default.

## Initial classification uncertainty factor (ICUF) {#icuf}
- Raise it when good particles and junk look alike, for example when junk ends up inside classes that look good.

## Force max over poses/shifts {#force-max}
- Before cryoSPARC v5.1, it turns itself off when you ask for 20 classes or fewer. That is why 20 and 30 classes can give very different results on the same particles.
- When it is off, use a larger batch size per class (see [Batch size per class](cryoem/cryosparc_2d_classification#batch)).

## Large datasets: try settings on a subset first {#subset}
With millions of particles, each try takes a long time.
- First take a random subset of a few percent of the particles and try your settings on it.
- When the classes look right, run once on all the particles with those settings.
- For very large sets, a forum answer suggests about 300 to 400 classes, 200 to 400 particles per class per batch, and about 40 online-EM iterations.
- 2D does not need full resolution. Running it on particles Fourier-cropped to about 3 to 4 Å per pixel saves time and memory.

## The order of rounds {#rounds}
1. **Remove junk.** The first 2D round separates particles from ice, carbon, aggregates and noise. Keep anything that looks like a particle, including faint classes: they may be rare views.
2. **Clean up.** Run 2D again on the particles you kept, to sort out what is left and see the views more clearly.
3. **Go to 3D.** One or two rounds of 2D are usually enough. Further sorting, especially of different states of your protein, is better done in 3D (ab initio and heterogeneous refinement).

- Several rounds of 2D are fine.
- If you see only a few distinct views, your particles may lie in a narrow range of orientations on the grid (preferred orientation).

## In MFF {#in-mff}
Where the AI chat is installed, it can run and tune 2D classification for you in an AI run (see [AI runs](cryoem/rawdata#ai-runs)). It follows the same rules: it picks the number of classes from the particle count as in the table above, never more than 400. From 1 million particles it uses a batch of 200 per class and 40 online-EM iterations. When it carries on by itself with more than 200,000 particles, it first tunes the 2D on a random subset of 100,000 particles, then runs all of them once with the best settings. If you ask for a number of classes yourself, it uses yours, unless it is far too few for more than a million particles. See [cryoSPARC from the chat](ai/ai#cryosparc).

## Sources {#sources}
- cryoSPARC guide, 2D Classification job: https://guide.cryosparc.com/processing-data/all-job-types-in-cryosparc/particle-curation/job-2d-classification
- cryoSPARC forum, advice on the number of classes: https://discuss.cryosparc.com/t/advice-on-number-of-classes/14038
- cryoSPARC forum, pixelated 2D classes: https://discuss.cryosparc.com/t/pixelated-2d-classes/12460
- cryoSPARC forum, batch size: https://discuss.cryosparc.com/t/questions-about-appropriate-batchsize/6501
- cryoSPARC forum, the number of classes affects results: https://discuss.cryosparc.com/t/number-of-classes-affects-results-significantly/10948
- cryoEM 101, chapter 5: https://cryoem101.org/chapter-5/
