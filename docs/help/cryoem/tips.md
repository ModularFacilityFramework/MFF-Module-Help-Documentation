## common
- sort: Each column has two sort buttons, up and down. Your choice is remembered.

## forms
- title: Only for finding your draft again. It is not printed on the form.
- pixel_size: The pixel size you would like the data collected at.
- grid: Foil, metal, mesh and hole size. UltrAuFoil grids are gold only.
- pictures: Paste with Ctrl+V, drop files or upload. PNG, JPEG or GIF, up to 8 MB, 12 per area.
- new_form: Choose the type of form: a sample proposal or a session report.
- bag_session: Optional. The BAG session ID, to find the form again, for example BI00000-1. Not printed in a session report.
- status: Your own marker: Draft, Ready or Submitted. MFF sends nothing anywhere.
- people: Who led the session. Printed as "Led by ...".
- magnification_note: A few words on the magnification used. Printed in the report's first line.
- report_title: One or two sentences on the session. Printed in the report's first line.
- paragraph: About one paragraph on how collection and first processing went. No biological interpretation.

## gridboxes
- sortby: Sort by puts the grid box cards in order. ↑ is first to last, ↓ is last to first. Press the pressed button again to take the sort off. Kept for you.
- clearings: What the box held each time it was cleared, with the date, time and who cleared it. Open shows it; it is read only and stays even if the box is deleted.
- box_type: Grid box (with a number) is the usual box. 4 clipped grid box (with a name) holds four clipped grids only and has a name instead of a number. New boxes start as the usual kind.
- name: The name people use for a 4 clipped grid box, which usually has no number. Required for that kind.
- number: The number written on the grid box.
- sample: The sample on the grids. You can choose the samples you may see. Filled in with Edit on the box's card, not when you add the box.
- storage: Where the box is kept. It is shown only: the puck and position (1 to 12) are set in Lab.
- side: Which side of the grid the sample goes on, carbon or metal. Filled in with Edit on the box's card.
- colour: The colour of the real box in your hand. Choose it from the list; if you choose nothing, the box is shown grey. The list is kept in the Setup tab.

## setup
- colours: The colours a grid box can have, so the picture of the box looks like the real one. Boxes with no colour are shown grey.
- colour_name: What people call the colour, for example Pink. Two colours cannot have the same name.
- colour_value: Pick the colour in the colour box, or type its code, for example #ECC0C7.

## storage
- shelf: The PUCK shelf as a column of slots. The top of the list is the top slot; slot 1 is at the bottom. Edit shelf changes its name and number of slots; it cannot be shorter than its highest slot that holds a puck.
- shelf_name: The name of the new shelf, up to 255 characters.
- shelf_slots: How many slots the shelf has, 1 to 200. They start empty, with slot 1 at the bottom.
- well: A place on the puck. Click it to see the grid box in it. With the right to change Storage, drag a grid box from the list onto it, or drag the box out of it back onto the list.
- pool: The grid boxes that are in no puck. Drag one onto a place of the puck to put it there. Search by box number or protein.
- away: Every cryo-EM puck that is in no slot. Drag a puck onto an empty slot to give it one, or edit the slot.
- box_edit: Edit opens the same box window as on the Grid boxes tab: sample, grid type, glow discharge, freezing device, the four grids and notes. Save updates Storage. Clear takes the sample off the box at once; the box and its grids stay.
- puck_number: The number engraved on the puck. Required, up to 50 characters. It is also the puck's name.
- puck_barcode: The barcode on the puck. Optional. Another item cannot have the same barcode.
- puck_kind: MiTeGen has 12 places, Molecular Dimensions has 11. A kind with fewer places is refused while a grid box sits in a place that would go.
- puck_status: Available, Checked out, In maintenance, Retired or Broken. Checked out does not take the puck out of its slot; drag it to Pucks in no slot. A checked-out puck cannot be put in a slot.
- puck_clearings: Every time the puck was cleared, with the date, time and person, and which grid box came out of which place. Read only.
- puck_notes: Free text about the puck. It shows below the puck on the shelf, two lines at most; point at it to read it all.
- puck: The cryo-EM puck in this slot, by its puck number, or Empty. The pucks are made in Lab. Drag a puck onto an empty slot to move it, or click it to see its grid boxes. A checked-out puck cannot be placed.

## experiments
- screening_magnification: The magnification used for acquiring particles. It is kept for documentation.
- cassette_position: The place of the grid in the microscope's cassette, 1 to 12.
- grid_collected: Collected means data was taken on the grid. Atlas only means only the atlas was taken.
- grid_raw_folder: The raw data folder of the data collected on this grid.
- grid_atlas: Where atlases come from: the atlas folder of a Raw data dataset linked on the Data part, Sample<cassette position>. At most 3 pictures, jpg or png up to 8 MB. Running it again adds nothing twice.
- results_update: Update makes a new results record and keeps the old ones as the history.
- decision: Whether this sample goes: Taken forward, Reserve or Not taken.
- grid_preparation: How the grids were made. The methods text is written from this later.
- acknowledgement: The wording this facility asks for in publications. It is copied as written.
- downloaded: When MFF first saw the data on our server, which can be later than the transfer itself. A typed date replaces it.
- typed_dates: Fill only what MFF did not record or recorded wrongly. Empty keeps MFF's own date.
- final_job: The job that made the map you report, usually the last refinement. Its figures and the jobs before it feed the methods text.
- write_ai: Asks the AI for a draft of the text from what this experiment holds. Check every sentence before using it.

## epu
- state: How far the session has come: arrived, imported, copied, in Raw data.
- dry_run: Meant to run the copy step without copying anything.

## rawdata
- place: Guessed from the folder name. Staff can correct it.
- date_check: "check" means the date in the folder name is not certain.
- movies: Files that look like movies. The kind is a guess from the name.
- state: Whether the last scan of the dataset went through.
- rescan (staff): All datasets of the folder wait until they are really scanned again.

## cryosparc_export
- mailtick: Untick to send this person no e-mail from this export. Their access does not change.
- gain: Choose None only if the movies are already gain-corrected.
- psize: Pixel size in ångström. Check it: all later processing depends on it.
- dose: Total dose per movie, in electrons per square ångström.
- cs: Spherical aberration of the microscope, in millimetres.
- flip: MFF sets no flip or rotation. Set them if your gain needs it.
- trial: Process only this many movies as a quick test. Empty means all.
- cutoff: Micrographs with a CTF fit resolution worse than this are left out. Empty means 7 Å.
- lane: The cluster queue the cryoSPARC jobs run on.
- sharing: Who has access to the destination project, and who can be added. For a new project, access is given after the last job has finished; for an existing project, at once. Access is only ever added.
- notify: People and e-mail addresses who get an e-mail when the export is finished or has failed.
- pick: Finds particles as round or elliptical blobs of the size you give, after the Junk Detector.
- box: Side of the square cut around each particle, in pixels before cropping. Worked out from the largest diameter; you can change it.

## cryosparc
- shared_with: A warning sign marks people who are not in the project's group.
- size: "≥" means the count was incomplete, so the real figure is at least this.
- no_record (staff): No cryoSPARC record was seen. This does not mean the folder is safe to remove.

## temcontrol
- control: Only one person can control the microscope remotely. The operator at the microscope comes first.
- arguments: JSON in curly brackets. Leave empty for a command with no arguments.
