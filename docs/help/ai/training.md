---
title: Training data
audience: all
updated: 18/12/2026
---

Every table longer than 8 rows has a **Search this table** box above it. It filters as you type, over every column, shows "n of m", and what you typed is kept when you leave the page and when you reload.

The Training data sub-tab of the AI tab has four sub-tabs:
- **Overview**
- **Review**
- **Dataset versions**
- **Nucleo records**: the earlier page, unchanged.

You see it only if the facility has given you the page "Training data".

## Overview {#bank-bank}
The training-data bank collects examples for training the facility's own AI models. An example is one image with its answer, for example:
- whether a crystallisation drop holds crystals;
- where the loop is in an X-ray camera picture;
- where the hole is when TemControl centres the stage.

CrystalEye, Scouteum, TemControl and the CryoEM module send examples by themselves.

Each example is kept as three files:
- the image itself, at its full quality;
- the same image with the answer drawn on it;
- a details file (when, with which settings, who or what gave the answer).

**Nothing in an example names a project, a sample or a person.** The AI module removes such details when an example arrives, before anything is saved. It also removes the hidden details stored inside image files, and blanks any text printed on the image that the program points out. Examples of one session (a plate inspection, a grid) share a random session code instead of a name.

The table shows, for each area and task, how many examples there are, how many wait for review, how many are accepted and rejected, and from how many sessions. Click a number to review those examples.

## Review {#bank-review}
Look at each example and decide whether its answer is right:
- **Accept** when the answer is right. Only accepted examples go into dataset versions.
- **Reject** when the answer is wrong or the image is unusable. A rejected example is kept, but is never used for training.
- **Back to review** undoes a decision.

After a decision, the next example still to review opens by itself.

You can add a short note. It is kept in MFF only, never with the example's files.

- **Labelled by "automatic, corrected by a person"**: the program gave an answer and a person corrected it. Both answers are kept and shown.
- **The image**: shown with its contrast stretched so that you can see it. The file itself is not changed.
- **Left out on arrival**: lists the details the AI module removed because they could name a project, a sample, a person or a place.

The filters choose the task, the status, the source program and who gave the answer.

## Dataset versions {#bank-datasets}
A dataset version is a frozen copy of the accepted examples of one task, numbered v1, v2, and so on. It is what a model is trained and tested on.

- Choose a task and click **Make a new version**. A window opens with the task, the label kind, a note and **Include unreviewed automatic labels**. **Save** closes it; **Cancel**, the × and Escape close it without saving.
- **Include unreviewed automatic labels**: tick it to add the examples a program labelled and nobody has reviewed yet. This gives far more examples, but some answers may be wrong. Each example keeps who gave its answer and whether it was reviewed, so training can trust it less or leave it out. Accepted examples always go in; rejected ones never do. The table shows how many unreviewed automatic labels each version holds.
- **Splits**: the examples are split into training, validation and test sets (about 80, 10 and 10 %). All examples of one session go to the same set, so a model is never tested on images from a session it was trained on.
- **Formats**: positions and boxes are written in COCO format; classes as one folder per class; numbers as JSON lines.
- **Frozen**: a version never changes. When more examples have been accepted, make a new version.
- **Where**: the versions are in the training-data folder, under `_datasets`.

## Nucleo records {#bank-nucleo}
The earlier Training data page: images marked by people and instruments and kept by Nucleo. Unchanged.

It is for people who check images used to train and test the facility's AI. Examples: crystallisation drops with their crystal positions, loop centrings, cryo-EM atlases and squares, and beam-centring episodes. MFF keeps no copy of these records; every change is recorded in the facility's training-data store.

If your access to the Training data page is read only, you can look at the records but not review them: the review
buttons are not shown.

### Finding records {#training-find}
- Filter by case, status (unchecked, validated, edited, rejected), app, who marked it, and one field of what the image shows (for example sample = ABC-1).
- **Show more** loads more records. Every column can be sorted up or down.
- Click a row to open the record.

### Reading a record {#training-record}
You see the image with its marks drawn on it (points, boxes and outlines), what the image shows, the score and class, where it came from and who marked it. For an episode with several frames, use **Previous** and **Next**.

### Correcting a record {#training-correct}
1. Choose a tool: **Add point** (click on the image), **Add box** (drag), **Draw contour** (click the corners, then close on the first corner, double-click, or press Enter) or **Trace contour** (hold the button down and draw round the object).
2. **Select** picks a mark. On a selected contour: drag a corner to move it, drag a midpoint to add a corner, double-click a corner to remove it.
3. In the marks table you can change a mark's label, number or position, or remove it. You can also change the score, the class and the fields of what the image shows.
4. Press **Save as edited**, with a note if you like. The record becomes "edited".

### Deciding {#training-decide}
- **Validate as it is**: the record is right.
- **Reject**: the record must not be used. Records are never deleted; a wrong one is rejected.
- **Back to unchecked**: undo a decision.
- A note can say why. The record shows who decided and when.
- **History** lists every change: who, when and what. **Show** opens an earlier version, read-only.

### Rotations: several views of one crystal {#training-views}
Some records hold many images of one crystal as it turns (for example a 360° rotation). They are checked view by view.
- **The result** gives the crystal's volume, the overall agreement of the outlines (0 to 1), the number of views and the pixel size.
- **The score strip** has one bar per view. Low or odd views are flagged. Click a bar to go to that view.
- **Approve view** or **Reject view** records your verdict and moves to the next view. To fix a bad outline, redraw it on its view: the new outline replaces the old one, and the view counts as approved.
- **Approve episode** approves every view not rejected. **Reject episode** rejects the whole record. **Save view verdicts** saves your verdicts without deciding the whole record.

| Key | What it does |
|---|---|
| ← / → | previous / next view |
| A / R | approve / reject this view, then go to the next one |
| U | clear this view's verdict |
| F / N | next flagged view / next view without a verdict |
| E | redraw this view's outline |
| Esc | back to Select |
| Z | zoom 1x, 2x or 4x |
| Shift+A / Shift+R | approve / reject the whole record |
| Ctrl+S | save an edited outline |

Keys do nothing while you are typing in a field.

### If something goes wrong {#training-problems}
- **Saving is refused because someone else changed the record**: another person saved it while you were working. Note your changes, undo them, and start again from the new version.

### Your page is remembered {#remembered}
Your filters, sort order, the open record, the drawing tool, an unsaved correction and verdicts not sent yet are kept if you leave the page or reload it.

So are the earlier revision of a record you are reading, "show all marks", an unsaved review note on a training example, and how many pages **Show more** opened in Nucleo records.
