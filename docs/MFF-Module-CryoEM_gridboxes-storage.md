# CryoEM module: grid boxes and storage

Module `cryoem`. User help: `docs/help/cryoem/gridboxes.md`, `storage.md`, `setup.md`. Needs Lab (optional call `lab`) for the pucks and the shelf.

## Pages (core's Access page)

`gridboxes` (Grid boxes tab), `storage` (Storage tab), `setup` (Setup tab, the colour list). Read shows the tab, write changes. A box can be changed by whoever made it, its user, people of its group, administrators and developers.

## Tables

- `cryoem_grid_boxes`: the box (kind usual or `clipped4`, number or name, colour, user, group, `science_sample_id` and `sample_name`, grid type, glow discharge, freezing device and its settings, notes, `version`, archived). `cryoem_grid_box_grids`: its four positions. `cryoem_grid_box_colours`: the colour list (Setup).
- `cryoem_grid_box_clearings`: one row each time a box was cleared: `snapshot` is the box as it was (JSON), who and when. Read only, kept when the box is deleted.
- `cryoem_experiment_line_boxes.frozen_clearing_id`: set on every line that used the box when it is cleared; such a line reads the box from that clearing's snapshot.
- `cryoem_puck_clearings`: one row each time a puck was cleared: `removed` is JSON `[{position, box_id, box_number}]`, who and when. The pucks, shelves and wells themselves are Lab's: this module keeps no puck table.

## Clear

- Box, `POST /gridboxes/:id/clear` (rights as above): in one transaction, writes the clearing (snapshot), freezes the experiment lines that use the box, then sets `science_sample_id` NULL, `sample_name` '' and `version` + 1. Nothing else on the box changes; nothing in Science or Lab changes. Answers with every box.
- Puck, `POST /storage/pucks/:id/clear` (Storage write): reads the puck from Lab, empties each filled well one by one with `PUT /external/cryoem-pucks/:id/positions/:position` `{ boxId: null, version }` (taking the new version from each answer), then logs what came out. If Lab refuses a well, what was already taken out stays out and is logged, and Lab's message is returned. The boxes keep their samples.

## Routes (all under /api/cryoem)

`GET /gridboxes`, `GET /gridboxes/sample-choices`, `POST /gridboxes`, `PUT /gridboxes/:id` (needs `version`; 409 `changed`), `DELETE /gridboxes/:id`, `POST /gridboxes/:id/clear`, `GET /gridboxes/:id/clearings`, `GET /gridboxes/:id/clearings/:clearingId`, `GET|POST /gridbox-colours`, `PUT|DELETE /gridbox-colours/:id`.

`GET /storage` (shelves and pucks as Lab has them, with our box colours and grids), `POST|PUT /storage/shelves[/:id]`, `PUT /storage/slots`, `GET /storage/box-choices` (boxes in no puck), `PUT /storage/pucks/:id/wells/:position` (`{ box_id|null, version }`), `PUT /storage/pucks/:id` (number, barcode, kind, status, notes; saved through Lab), `POST /storage/pucks/:id/clear`, `GET /storage/pucks/:id/clearings`.

For Lab: `GET /external/grid-boxes`, `GET /external/grid-boxes/:id`.

## Lab calls (module `lab`, as the person who clicks)

`GET /external/cryoem-storage`, `POST /external/cryoem-storage/shelves`, `PUT /external/cryoem-storage/shelves/:id`, `PUT /external/cryoem-storage/slots`, `GET|PUT /external/cryoem-pucks/:id`, `PUT /external/cryoem-pucks/:id/positions/:position`. Editing a puck needs Lab 0.1.62. The 4 clipped drawing and the pool drag need MFF-core 0.1.437.
