---
title: Experiments
audience: all
updated: 19/12/2026
---

**Experiments: see** on MFF's Access page opens the tab; **Experiments: manage** creates and changes experiments and the facility list.

## The list {#list}
An experiment is one visit (one microscope session) at a facility: eBIC, another facility or our own. The list shows facility, visit number, title, dates, microscope, who leads, status, number of samples and number of datasets. Search, filter by facility or status, and sort by any column. Press **Open** to see one. People who manage experiments add one with **+ New experiment**.

## Summary {#summary}
The summary shows the values, with an **Edit** button that opens a window over the page. **Save** closes it; **Cancel**, the × and Escape close it without saving. A new experiment, and a facility (**Experiments > Facilities**), open in a window the same way.

Facility, visit or proposal number, title, start and end (dd/mm/yyyy hh:mm), microscope, who leads, status (Planning, Shipped, Collected, Processing, Closed) and notes. **Still missing** lists what is not filled in yet, and also names missing sample proposals and the session report, samples taken forward that have no parcel (once there is a parcel), the sending date when the status is Shipped, and the datasets when the status is Collected or Processing. What you type is kept until you press **Save**. **Delete experiment** removes only the experiment: samples, forms and data stay.

## Samples {#samples}
One line per sample, from any project; samples are made in Science first. **+ Add samples** offers the ones you may see, in a window. Type in the search box above the list to see only the rows with your words; the words stay when you come back. Set the decision on the line (Not decided, Taken forward, Reserve, Not taken). **Edit** (**Details** if you can only look) opens the reason and the **Grid boxes** in a window: press **Save**. Add the boxes the sample used. Each box's grid type, glow discharge, device and blot values are then shown, and used in the Methods text and in the eBIC proposal. Grid boxes are made on the [Grid boxes](cryoem/gridboxes) tab. Values typed before grid boxes existed are kept and shown as "Typed before grid boxes existed" until a box is added. **Also put on…** copies the sample to another experiment. Everyone who can see experiments sees each sample's name, owner and decision; its own details only if they can see its project.

## Screening {#screening}
Tundra screening is optional. It is usually the first experiment, but not always. Add one record for each grid screened, with:
- the sample, and the grid box and its position (1 to 4);
- the day;
- the magnification for acquiring particles (kept for documentation);
- how the grid looked;
- the screening dataset that was processed (its result then shows in the table);
- notes;
- pictures: an atlas screenshot, square images, hole images and other pictures. Paste with Ctrl+V, drop files or upload; each at most 8 MB.

**Delete** removes a screening record and its pictures for good. It asks first: "Delete this screening and its pictures for good?"

For now these are entered by hand; TemControl will send them later. For facilities that use the sample proposal, the **Summary** lists "Processed screening results for N samples taken forward" while a sample has none.

## Forms {#forms}
A new form and a form's editor open in a window over the page too.

Shown for facilities that use the eBIC forms. These are the same forms as on the Forms tab, saved in their projects; opening them needs the Forms right and access to the project.

- **eBIC session report**: choose the project at the top and press **New report from this experiment** (visit, dates, microscope, who leads and one column per dataset are filled in; one per sample taken forward while there is no dataset), or attach a report you already have.
- **eBIC sample proposals**: one per sample. **New from sample** starts one in the sample's own project with what the sample already holds. The grid foil, metal, mesh and holes are filled in from the sample's grid boxes, but only where all its boxes agree. The sample's atlas screenshot is copied into **Atlas**, and its square and hole images into **Screening micrographs**. **Attach** links one you already have.

**Open** edits a form here, **← Back to the forms** returns, **Export .docx** downloads it. **Detach** only removes the link: the form itself is kept. Without the Forms right you see that a form exists and its status, nothing more.

## Shipping {#shipping}
Leave it empty if nothing travels. **+ Add parcel or dewar** opens a window: a label, the days it was sent, arrived and returned (dd/mm/yyyy), carrier, tracking number and notes. **Edit** changes one; **Remove parcel** takes it away and leaves its samples without a place. Under **Which sample is where**, choose each sample's parcel and type its puck and slot, then press **Save places**. You are told if two samples are in the same puck and slot. Samples marked Not taken are listed only if they already have a place.

## Data {#data}
The datasets list has a search box, and so do the results and the proposals per sample; what you typed is kept for you.

One line per dataset collected on the visit. People who manage experiments press **+ Add dataset** (a window opens), choose the incoming session folder (needs the EPU import right) or the Raw data dataset (needs the Raw data right), the sample, the kind (single particle, tomography or screening) and a name. Folders dated from the visit's start on are listed first. Without those rights a dataset can still be added by name and filled by hand.

The columns **Downloaded**, **Copied** and **In cryoSPARC** are filled from what MFF recorded. **Details** shows the records themselves (first seen, newest file, copy, Raw data folder, cryoSPARC exports). A date MFF did not record, or recorded wrongly, can be typed: it is marked **typed**.

Under **Data collection**, **Read values from the files** fills in what the data files say; type the rest, or type over a value, and press **Save**. A copy of what was read is kept, so the experiment still shows it if the folder is deleted later. **Remove dataset** removes only the line and what was typed in it: the data are not touched.

A dataset's folder, values and records are shown only to people who may see the sample's project, or who have the EPU import or Raw data right. Others see its sample, kind and dates.

## Results {#results}
One line per dataset (add the datasets on Data first). People who manage experiments press **Edit** (**Details** for viewers), which opens a window, choose the cryoSPARC project and the **final job**, and press **Use this job**. The projects the dataset was sent to from MFF are offered; with the cryoSPARC right every project is, for data sent to cryoSPARC another way.

MFF reads the figures from cryoSPARC and keeps them: resolution, B-factor, particles, micrographs, box and pixel size, symmetry, defocus range and cryoSPARC version. If the chosen job does not hold a resolution itself (for example local resolution), the one of the refinement before it is shown, and the page says so. A figure cryoSPARC does not record shows **not recorded**.

**Read again** reads the job afresh, **Choose another job** replaces it, **Remove choice** forgets it. Nothing in cryoSPARC is changed. Results are shown only to people who may see the sample's project.

## Methods {#methods}
**Text of** chooses the whole experiment or one sample; each has its own text.

**Data collection** is a table built from the datasets (one column per dataset), with no AI. **missing** means nothing recorded or typed that value: add it on the Data sub-tab.

**Materials and methods** is the text. People who manage experiments can type it and press **Save**, or press **Write with AI**. The AI writes from what the experiment holds: facility and its acknowledgement wording, grid preparation, data collection values and the cryoSPARC jobs behind each final map. It usually takes a few minutes, longer when it is busy. You can leave the page: the draft arrives there when you next open it, and is kept 30 days if you do not.

If there is already text, a new draft does not replace it: it waits above the box, and you choose **Use this draft** or **Discard draft**. **Use this draft** replaces the text at once.

A value nobody recorded appears as **[to check: …]**. Check every sentence of a draft before using it.

The text about a sample is shown only to people who may see its project; the whole-experiment text only to people who may see all of them.

## Facilities {#facilities}
Kept by people who manage experiments. Name, microscopes (one per line), acknowledgement wording (used later in the methods text), whether it is our own, and which eBIC parts it uses. A facility is retired rather than deleted: it is no longer offered for new experiments and stays on old ones.
