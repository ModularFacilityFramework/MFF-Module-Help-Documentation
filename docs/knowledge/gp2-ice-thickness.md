---
title: Leica EM GP2: settings, how they work, and how to tune ice thickness
audience: all
modules: cryoem
updated: 21/12/2026
---

*Knowledge base · cryoEM · grids*

The Leica EM GP2 is a plunge freezer. It holds the grid in a closed chamber at a set temperature and humidity. After you apply your sample, it removes most of the liquid with filter paper ("blotting") and then drops the grid into liquid ethane or propane. What stays on the grid after blotting becomes your ice. Every setting below changes how much liquid stays, and how evenly it stays.

The aim is a water layer of roughly 100 nm or less (the manual says "in the 100 nm range"). It should be just thick enough to hold your particles in random orientations, and no thicker.

## 1. The settings, one by one

### Chamber temperature
- **Range:** +4 to +60 °C.
- **Most proteins:** 4–10 °C. Published GP2 protocols use 4 °C (Haynes et al. 2024) and 10 °C (ZMB Zurich).
- **Effect on ice:** small. Temperature mainly protects the sample. A colder chamber also slows evaporation.

### Chamber relative humidity
- **Range:** 1–99 %. The GP2 can only add moisture; it cannot dry the chamber.
- **Leica's advice:** set humidity as high as possible, especially at room temperature and above. The thin layer left after blotting evaporates very quickly. That changes the salt and protein concentration and makes ice uneven.
- **Low humidity for thinner ice?** Leica advises against using low humidity to get thinner ice by evaporation. Typical settings are 90–99 %.
- **Fill the humidifier before you start,** with distilled water (90 ml for the first fill). Give the chamber time to reach its set point.
- **Watch the paper:** high humidity makes the filter paper warp, which changes how hard it presses on the grid. The sensor mode (below) was made to cope with that.

### Cryogen temperature
- **Set it as cold as possible while the cryogen stays fully liquid.** Ethane melts at −183 °C and propane at −188 °C.
- The best value can vary with the gas supply.
- **Effect on ice:** this controls how well the water vitrifies, not how thick it is. Too warm gives crystalline ice.

### Which side gets the sample, which side gets blotted
- The forceps can turn the grid 180° before and after you apply the sample. So you choose:
  - the side you apply the sample to (the support-film side or the back);
  - the side the paper touches.
- **Same side (front blotting):** the usual choice, and the paper takes liquid straight off the film.
- **Back-side blotting:** the paper touches the side without the support film. This is used for cells and for samples that the paper would damage or pull off. It usually leaves somewhat thicker ice.

### Pre-blotting time ("delay time before blotting")
- **Range:** 0–600 s; most people use 0–60 s.
- This is the time between applying the sample and blotting. It lets particles stick to the support film, which helps at low concentration.
- **Effect on ice:** small, as long as the humidity is high. At low humidity, a long delay lets the drop evaporate and concentrate.

### Blot time (the main setting)
- **Range:** 0–200 s.
- **Leica's usual range:** 0.5–3.0 s for 3–5 µl of aqueous sample.
- **Other ranges:**
  - Haynes et al. (2024) say 2–6 s gives reasonable ice for most samples.
  - ZMB Zurich uses 3.5–4 s.
- **Longer blot = thinner ice; shorter blot = thicker ice.**
- Blot time has the strongest effect of all the blotting settings. Blot force, or the GP2's equivalent, has less.

### Blotting modes

**a) Single blotting without the sensor**
- The paper moves to a fixed position that you calibrate once.
- You set the horizontal position (how far the paper moves in, in 0.2 mm steps) and the vertical position (where the grid sits on the paper).
- The right position is where the paper touches the whole grid, and preferably the tips of the forceps too. Use the stereo microscope to check it.
- This is simple and predictable, but a warped paper or a bent grid changes the pressure from one grid to the next.

**b) Single blotting with the sensor**
- This is the most automatic and most repeatable mode.
- As the paper approaches, it slows down and a sensor watches for the moment the paper gets wet. From that point, the paper moves on by a set **"additional move"** (in mm).
- **The additional move sets the blotting pressure:** more move means more pressure, which means thinner ice.
  - It is the GP2's version of the Vitrobot's "blot force".
  - ZMB Zurich uses 1.4 mm.
- **The sensor needs:**
  - **Whatman No. 1 paper.** Other paper may not trigger it.
  - **More than 3 µl on the grid.** It may also fail with solvents other than water.
  - **The right height:** the top edge of the grid lined up with the top edge of the paper. Users report it only works reliably that way.
- **The "blotting window"** is how far the sensor searches. The default rarely needs changing.
- **If the sensor misses the drop,** some units cancel the blot but still plunge. The result is very thick ice. If one grid in a batch is far too thick, suspect this.

**c) Multiple blotting**
- Blots the grid several times, on one or both sides (home and 180° positions), up to 10 blots per filter paper.
- **Use it for viscous samples** (glycerol, high protein or high detergent) that one blot can't thin.
- The sensor can't be used here, because after the first blot less than 3 µl is left. Both blot positions must therefore be calibrated carefully.

### Post-blotting time
- **Range:** 0–200 s, used with "automatically plunge after blotting".
- A short wait after blotting lets the water layer even out before freezing.
- **It needs high humidity,** or the layer evaporates. Leica says it isn't needed for typical work.
- **For thinner ice,** a few seconds of post-blotting time at high humidity can help smooth out the layer. At lower humidity it causes evaporation and uneven, concentrated ice, so use it with care.

### Filter paper
- Use a fresh Whatman No. 1 ring. Each paper has 10 positions, one per blot.
- **Let a new paper sit in the humid chamber for a while before you blot,** for reproducible results.
- **Thin paper problem:** some pre-punched papers are thinner than Vitrobot paper (users name Whatman 595). Thin paper takes up less liquid and warps more.
- **Fixes users report:**
  - two papers stacked;
  - a thin plastic washer behind the paper to keep it flat at high humidity.

## 2. Things outside the GP2 that change ice just as much

- **Glow discharge:** a well glow-discharged grid lets the drop spread instead of beading, and gives thinner, more even ice.
  - If the drop beads up, glow discharge again.
  - The right settings differ between grid batches (Frontiers in Mol. Biosci. 2022), so test each new box.
- **Grid type and hole size:**
  - Smaller holes (1.2/1.3) hold thinner ice than larger holes (2/2).
  - Gold supports and graphene or graphene-oxide films behave differently from holey carbon.
  - Re-optimise blot time for each grid type.
- **Volume:** less volume means less liquid to remove, so thinner ice. But below 3 µl the sensor won't work.
- **Sample composition:**
  - Glycerol, sucrose and high protein make the sample viscous and the ice thick.
  - A small amount of detergent makes ice thickness more consistent (2025 study, Microscopy).
  - Detergent also lowers surface tension, which can make ice thinner.
- **Repeatability:** even with fixed settings, blotting leaves some variation across a grid and from grid to grid. Always screen several grids.

## 3. What to change

### To get the thinnest ice
Change one thing at a time, in this order:
1. **Blot longer:** add 0.5–1 s steps, for example 2 → 3 → 4 → 6 s.
2. **Press harder:** in sensor mode, raise the additional move in small steps, for example 1.0 → 1.4 → 1.8 mm.
3. **Make sure the grid is well glow-discharged,** so the drop spreads evenly.
4. **Apply a little less sample,** for example 3 µl instead of 4 µl. Keep it above 3 µl if you use the sensor.
5. **Blot both sides** with multiple blotting, or add a second blot, if the sample is viscous.
6. **Keep humidity high** (95–99 %). Don't lower humidity to thin the ice.
7. **If the ice becomes too thin** (empty holes, broken film, particles pushed to the edges or denatured), go back one step.

### To make the ice slightly thicker
1. **Blot shorter:** remove 0.5 s at a time.
2. **Press less:** use a smaller additional move, or move the paper position back a little in non-sensor mode.
3. **Blot only once,** from one side.
4. **Use back-side blotting:** it usually leaves more liquid on the film side.
5. **Apply a little more volume.**
6. **Use the post-blotting time only at high humidity,** or not at all.

### Quick reference

| You see | Likely cause | Change |
|---|---|---|
| Ice too thick everywhere | Blot too short or too gentle | +0.5–1 s blot time, or a larger additional move |
| One grid much thicker than the others | Sensor missed the drop, or the paper is warped | Check the paper's flatness and height alignment; try the sensor off |
| Empty or broken holes | Blot too long or too hard | −0.5 s, or a smaller additional move |
| Thick and thin areas across the grid | Uneven spreading, or evaporation | Glow discharge again; higher humidity; check the paper is flat |
| Crystalline ice | Cryogen too warm, or contaminated | Cryogen colder; fresh ethane; check the GN2 flow |
| Thick ice with a viscous sample | Glycerol, sucrose or high protein | Multiple blotting; dilute; reduce glycerol |

## 4. A starting program

For a new sample on 1.2/1.3 holey carbon, freshly glow-discharged:
- **Chamber:** 4 °C, 95 % humidity, equilibrated.
- **Sample:** 3.5–4 µl on the support-film side, blotted from the same side.
- **Pre-blotting time:** 0–10 s (longer at low concentration).
- **Mode:** single blotting with the sensor, additional move about 1.0–1.4 mm.
- **Blot time series:** 2, 3, 4 and 6 s, one grid each. The manual's own suggestion for a first series is 0.7, 1.0, 1.5 and 2.2 s, which suits low-viscosity samples.
- **Post-blotting time:** 0 s. Plunge automatically into ethane at the coldest fully liquid temperature.

Screen the series on the Tundra. Keep the best value and fine-tune it in 0.5 s steps. Save the result as a named program on the GP2, and write the settings in the grid box record in MFF.

## Sources
- Leica EM GP2 operating manual, version 11/17, sections 5.2–5.4.
- Leica Microsystems, EM GP2 product page.
- Haynes et al. 2024, GP2 protocol: 4 °C, 95 %, 3 µl, 2–6 s blot.
- ZMB, University of Zurich, GP2 settings: 10 °C, 99 %, 3.5–4 s, additional move 1.4 mm.
- Grid batch-dependent tuning of glow discharge parameters, Frontiers in Molecular Biosciences, 2022 (doi:10.3389/fmolb.2022.910218).
- Effect of blot force, blot time and detergent on ice thickness, Microscopy, 2025 (degruyterbrill.com, doi:10.1515/mim-2025-0028).
- 3DEM mailing list threads on the GP2, December 2021 and August 2024: sensor misdetection, thin paper, paper warping at high humidity.
- MicroED protocol (PMC12173078), on correcting thick ice.
