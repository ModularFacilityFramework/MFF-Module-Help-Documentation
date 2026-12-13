# AI module: the training-data bank (API and meta.json schema 1)

AI module 0.1.167 and later (multipart, `id` and MRC: 0.1.168; unreviewed automatic labels in datasets and the new default folder: 0.1.170). Code: `backend/lib/trainingBank.js`, `backend/lib/training_image.py`, `backend/routes/trainingBankRoutes.js`.

The AI module keeps one bank of training examples for the facility's own models. Each example is one image with a label. Every source sends its examples to the AI module's intake, which alone anonymises, checks, writes to disc and indexes them in MFF. Sources never write to the bank's folder themselves.

## Who may send what

| Source app (`source.app`) | Sends through | Tasks it may send |
|---|---|---|
| `crystaleye` | the `crystaleye` module, or Nucleo | `mx/crystallisation/...` |
| `scouteum` | the `scouteum` module, or Nucleo | `mx/xray/...` |
| `temcontrol` | the `temcontrol` module, or Nucleo | `cryoem/alignment/...` (for example `cryoem/alignment/centering`) |
| `cryoem` | the `cryoem` module, or Nucleo | `cryoem/processing/...` |

`area` is `mx` or `cryoem`. `task` is 1 to 3 parts of lower-case letters, digits and `-`, joined by `/`. A source names its own tasks below its prefix (for example `crystallisation/drop-class`, `xray/loop-centring`, `alignment/centering`, `alignment/eucentric-height`). Ask `mff-ai` to add a source or a prefix.

## Two ways in, the same body

**MFF modules**, through core as the person: `coreApi.callModule(token, 'ai', ...)` or `coreApi.callModuleAsUser(userId, 'ai', ...)`. The sending module lists `"ai"` in its manifest `"optionalCalls"` (or `"requires"`). The AI module accepts only the modules in the table, each for its own source app. The person is not stored anywhere. Base path: `/external/training`.

**Instrument apps through Nucleo**: Nucleo calls the AI module with core's service token for `nucleo` (manifest `serviceRoutes` `/internal`, a JSON body up to 40 MB). Base path: `/internal/training`. Nucleo may relay any source app in the table.

- Nucleo may also send `POST /internal/training/examples` as `multipart/form-data`, up to 300 MB, written to disc as it arrives. It has a text part `meta` (the example's JSON below, with `raw` and `marked` holding only `{ "type": ... }` or left out) and file parts `raw` and `marked` (optional). A file's type is taken from `meta`'s `raw.type` or `marked.type`, else from the part's own Content-Type.

| Method and path (after the base) | Body | Answer |
|---|---|---|
| `GET /schema` | none | `{ schemaVersion, areas, sources, labelKinds, labelledBy, fileTypes, limits }` |
| `POST /uploads` | `{ bytes, sha256, type }` | `201 { upload, chunkBytes, expiresInMinutes }` |
| `POST /uploads/:upload/chunks` | `{ index, data }` | `{ upload, received, complete }` |
| `POST /examples` | an example (below) | `201 { id, area, task, session, stripped, files }`, or `200` with `duplicate: true` |
| `GET /examples/:id` | none | `{ id, area, task, session, status }`, for this source's own examples only |

- **Files**: a file goes in the example as `{ "data": "<base64>", "type": "image/png" }` when it is small, or as `{ "upload": "<id>", "type": ... }` after an upload. Through a module, `data` may hold at most 700 KB, because core reads at most 1 MB of JSON from a module. Larger files go in chunks.
- **Uploads**:
  - `POST /uploads` with the file's size in bytes, its SHA-256 in lower-case hex and its type.
  - Then the chunks in order, `index` 0, 1, 2 ..., each with `data` in base64 and at most `chunkBytes` bytes: 512 KiB through a module, 16 MiB through Nucleo.
  - An upload is kept for an hour, then removed. It is removed as soon as an example uses it.
- **Types**: `image/png`, `image/tiff`, `image/jpeg`, `application/x-mrc`. The file must really be of that type. Send PNG, TIFF or MRC at full bit depth; send JPEG only when the source has nothing better. One image of at most 300 MB and 400 megapixels: one TIFF page, or one MRC section.
- **MRC**: modes 0 (int8), 1 (int16), 2 (float32), 6 (uint16) and 12 (float16, kept as float32). Rows are kept as stored, row 0 first: give label coordinates in that order. The MRC labels and any extended header are not read. The bank stores the image as a lossless PNG or TIFF.
- **Errors**: `{ error, code }` with `400` (the example is wrong, see `error`), `401` (on `/internal`, not Nucleo's token), `403` (a module that may not send this source app), `404` (unknown upload or example), `409` (a chunk out of order, or an `id` already used for other content), `413` (a file too large), 503: `busy` (the bank is writing other examples: pause for the Retry-After seconds, 5, then send again) or `root_unusable` (the bank's folder cannot be written: a person must fix Setup -> Training bank; retry much later). Nothing is written when an example is refused.
- **Duplicates**: the same image with the same label from the same source is the same example. Sending it again answers `200 { id, duplicate: true }` and writes nothing, so a source may simply retry.
- **Corrections**: an example sent before as `person` or `auto` without `autoLabel` can be corrected by sending it again: the same image and the same `label`, now with `labelledBy` `corrected` and the program's answer in `autoLabel`. The bank changes that example in place (`labelledBy` and `autoLabel` in meta.json and the index; its id, files, label and review stay) and answers `200 { id, corrected: true, was }`. Dataset versions made before are not changed. (0.1.175)
- **id** (optional): a sender may give its own random UUID as `id`. It becomes the example's id and folder name. A resend with the same id and content answers `200 duplicate`; other content under an id that is already used answers `409`.
- Every answer to POST .../training/examples has `timing_ms`: `{ total, checks, queue, image, files, db }`, the
  milliseconds spent on the checks and anonymising, waiting for a writing slot, the image step, the files, and the
  database (ai 0.1.179). A duplicate or corrected answer has only `total` and `checks`.
- Up to 4 examples are written at once, each at low CPU priority (nice 10); up to 16 more wait their turn. Past that
  the answer is 503 `busy` with the header `Retry-After: 5` and `retry_after_s: 5` in the body. Senders should pause
  on 503 (Nucleo pauses the whole relay). 503 `root_unusable` means the bank's folder cannot be written (Setup ->
  Training bank).
- The incoming files wait on the server's local temporary disc while the image is written (private, removed at once);
  the bank's folder only gets raw.*, marked.jpg and meta.json.
- Measured on the MFF server (local test folder, 1224 x 1024 JPEG): about 0.2 s per example, 4 a second one at a time,
  18 a second with 4 in flight. A 2448 x 2048 colour PNG takes about 0.26 s (1.3 s before 0.1.181).

## The example (POST /examples)

```json
{
  "schemaVersion": 1,
  "area": "cryoem",
  "task": "alignment/centering",
  "source": { "app": "temcontrol", "version": "0.9.0" },
  "instrument": { "name": "Glacios", "detector": "Falcon 4i" },
  "date": "2026-12-10",
  "session": "<the source's own key of the session>",
  "acquisition": { "magnification": 190, "pixelSize_A": { "value": 1500, "unit": "Å" }, "stage_um": [1.2, -3.4, 0] },
  "label": { "kind": "points", "units": "px", "points": [{ "x": 250, "y": 260, "class": "hole" }], "values": { "dx_um": 0.4, "dy_um": -1.1 } },
  "labelledBy": "corrected",
  "autoLabel": { "kind": "points", "units": "px", "points": [{ "x": 240, "y": 250, "class": "hole" }] },
  "raw": { "upload": "<upload id>", "type": "image/tiff" },
  "marked": { "data": "<base64>", "type": "image/jpeg" },
  "blank": [{ "x": 0, "y": 0, "w": 120, "h": 20 }]
}
```

- `schemaVersion`: 1.
- `id`: optional, a random UUID (see above).
- `area`, `task`: see "Who may send what".
- `source`: `app` (from the table) and `version` (the source program's version, optional).
- `instrument`: optional. Up to 20 fields, for example `name`, `model`, `detector`, `camera`, `objective`. The rules for `acquisition` below apply.
- `date`: the day the image was taken, `YYYY-MM-DD`. A full ISO time is cut to the day. Default: today.
- `session`: required. The source's own key for the session the image belongs to (a plate inspection, a grid, a data collection), or a code made from it (Nucleo sends its own HMAC). It is never stored. The bank turns it into a code `S-` + 16 hex characters, using a secret of its own. The same source app and key always give the same code, so the examples of one session stay together.
- `acquisition`: the settings the image was taken with. Up to 100 fields `name: value`.
  - A name has letters, digits, `_ . -`. Put the unit in the name, for example `exposure_ms`.
  - A value is a number, true or false, a short text (up to 64 characters), `{ "value": number, "unit": "text" }`, or a list of up to 16 numbers.
- `label`: the answer, as data. Coordinates are in pixels of the raw image: origin top left, x to the right, y down.
  - `kind` is one of:
    - `points`: `points: [{x, y, class?}]`;
    - `boxes`: `boxes: [{x, y, w, h, class?}]`;
    - `classes`: `class: "name"`, or `classes: ["name", ...]` for several;
    - `values`: `values: {name: number}`.
  - Any kind may also have `values` (for example a move in µm), and `confidence` from 0 to 1.
  - `units` is `"px"` for points and boxes.
  - A class is a short name: letters, digits, space, `_ . + -`, up to 40 characters.
  - Points and boxes must lie inside the image.
- `labelledBy`: `auto` (the program's own answer), `person` (marked by a person), or `corrected` (the program answered and a person corrected it). With `corrected`, `autoLabel` holds the program's answer, so both answers are kept.
- `raw`: the image. Required.
- `marked`: optional. The same image marked for people, PNG or JPEG, of any size. Without it, the bank draws the label on the image.
- `blank`: optional. Up to 20 areas of burned-in text (a scale bar caption, a name, a date), `{x, y, w, h}` in pixels of the raw image. They are filled with the image's lowest value, in the raw image and, scaled, in the marked one.

## What the bank removes (anonymisation)

- **Fields**:
  - Any field that is not in the schema is dropped.
  - In `instrument` and `acquisition`, a field is dropped when its name contains a word that may name a project, a sample, a person or a place: project, sample, specimen, protein, construct, compound, ligand, molecule, user, username, person, people, operator, owner, author, creator, pi, group, lab, customer, barcode, path, folder, dir, directory, file, filename, email, mail, login, account, proposal, visit, experiment, title, comment, note, description, text, remark, host, hostname, url, uri, address, ip, name.
  - `instrument.name` is allowed.
  - Names are split at capitals, `_ - .` and digits, so `plateBarcode`, `sample_id` and `imageFolder` are all dropped.
- **Values**: a text value is dropped when it is longer than 64 characters (no free text), looks like a path, holds an address (`@`, `://`), holds a number of 8 digits or more (a barcode), holds a time of day, or holds the user name, "First Last" or e-mail of anyone in MFF.
- **Answer**: `stripped` lists what was dropped (field names only, never values), so a source can stop sending it. The label is never changed: a label that breaks these rules (a class naming a person, a value name from the list above) refuses the whole example.
- **Images**: every image is decoded and written again, so no metadata from the file reaches the bank (EXIF, XMP, IPTC, PNG text, TIFF tags such as the description, software, date, artist or host computer). For a JPEG with nothing to blank, its image data is copied without any APP or comment segment. A PNG with nothing to blank (8-bit grey, RGB or RGBA, or 16-bit grey) is not compressed again: only its IHDR, PLTE, tRNS, IDAT and IEND chunks are copied, with their checksums checked, so the pixels are byte for byte the source's and no metadata chunk (text, time, EXIF, colour profile) is kept. Other PNGs, and any image with blanked areas, are written again (PNG at zlib level 1) (ai 0.1.181).
- **People**: no person is stored on disc. The MFF user who accepts or rejects an example is kept in MFF's table only.

## On disc

`<root>/<area>/<task parts>/<id>/`, where `<root>` is set on Setup → Training bank (its default is shown there and set in the AI module's code) and `<id>` is a random UUID:

- `raw.png`: 8-bit grey or colour, or 16-bit grey;
- or `raw.tif`: other pixel types, for example 32-bit float, or signed 16-bit kept as 32-bit integers; deflate, no metadata;
- or `raw.jpg`: when the source sent a JPEG;
- `marked.jpg`: 8-bit, for people;
- `meta.json`: below.

Folders of the bank itself: `<root>/.uploads/` (chunks waiting, an hour at most) and `<root>/_datasets/` (dataset versions).

## meta.json (schema 1)

```json
{
  "schemaVersion": 1,
  "id": "805b3787-db73-4b01-b877-c355acdb891d",
  "area": "cryoem",
  "task": "alignment/centering",
  "source": { "app": "temcontrol", "version": "0.9.0", "via": "nucleo" },
  "instrument": { "name": "Glacios", "detector": "Falcon 4i" },
  "date": "2026-12-10",
  "session": "S-f1fdfdd98ee917d5",
  "acquisition": { "magnification": 190, "pixelSize_A": { "value": 1500, "unit": "Å" }, "stage_um": [1.2, -3.4, 0] },
  "image": {
    "raw": { "file": "raw.tif", "type": "image/tiff", "width": 512, "height": 512, "channels": 1, "dtype": "float32", "bitDepth": 32, "bytes": 1001234, "sha256": "..." },
    "marked": { "file": "marked.jpg", "width": 512, "height": 512 },
    "blankedAreas": 1,
    "markedBy": "bank"
  },
  "label": { "kind": "points", "units": "px", "points": [{ "x": 250, "y": 260, "class": "hole" }], "values": { "dx_um": 0.4, "dy_um": -1.1 } },
  "labelledBy": "corrected",
  "autoLabel": { "kind": "points", "units": "px", "points": [{ "x": 240, "y": 250, "class": "hole" }] },
  "review": { "status": "accepted", "date": "2026-12-12" }
}
```

- `source.via`: `module` or `nucleo`.
- `image.markedBy`: `source` (the source sent it) or `bank` (drawn by the bank: from the label, or framed, see below).
- `image.remarked` (0.1.210, only on pictures the bank drew instead of the source's): `{by: "bank", recipe: "cryoEM 0.1.174", was: "clipped picture from the source" | "none sent", date}`.
- `review.status`: `unchecked`, `accepted` or `rejected`. It is set on the Training data page. Only `review` changes after an example is written, and `labelledBy` and `autoLabel` when the example is corrected (see Corrections).
- A later schema gets a new `schemaVersion`. Readers check it.

## cryoEM pictures from before cryoEM 0.1.174
- Before cryoEM 0.1.174, cryoEM drew its marked pictures clipped at mean ± 3 SD, so the inside of a particle was pure white. The raw images (32-bit TIFF) were always correct.
- From AI 0.1.210 the bank draws the marked picture itself for every `cryoem` example whose `source.version` is below 0.1.174, or has no version. It uses cryoEM 0.1.174's recipe, to the pixel:
  - grey = the raw stretched between its 0.5 and 99.5 percentiles, taken over the finite pixels with linear interpolation (min and max when 99.5 is not above 0.5);
  - non-finite pixels are black;
  - doubled (nearest neighbour) when the picture is 160 px wide or less;
  - a frame of 6 px per scale step outside the picture: green (22, 163, 74) for `selected`, `accepted` or `kept`, red (220, 38, 38) for `rejected`;
  - JPEG quality 90, no chroma subsampling.
- At intake, such an example's own marked picture is not used.
- At start-up (after 2 minutes, at low CPU priority) the bank draws the pictures of the examples already stored, once. Examples already drawn are skipped (`image.remarked`).
- Only marked.jpg and meta.json change; the label, the raw image, the review and the index row are kept. Both files are replaced by rename, so frozen dataset versions (hard links) keep the pictures they were made with.
- The count goes to the log ("training bank: cryoEM pictures redrawn N, already redrawn N, skipped N, failed N, of N from before cryoEM 0.1.174") and into the setting `trainingBank.remarkCryoem0174`: {examples, redrawn, already, skipped, failed, seconds, at, redrawnInAll}.
- An example whose label is not one of the four names is skipped, and one whose raw cannot be read counts as failed; neither stops the pass.

## Review and dataset versions (Training data page)

- **Overview**: the counts per area and task (examples, to review, accepted, rejected, sessions).
- **Review**: accept or reject each example, or put it back to review. Rejected examples stay on disc and in the index, and are left out of datasets.
- **Dataset versions**:
  - A dataset version is a frozen copy of the accepted examples of one area and task: `<root>/_datasets/<area>/<task>/v<N>/`, numbered per task.
  - **Unreviewed automatic labels**: an option, off by default (`includeUnreviewedAuto: true` on `POST /training/bank/datasets`). When it is on, the examples with `labelledBy` `auto` that nobody has reviewed go in too. Accepted examples always go in; rejected ones never do.
  - It holds `manifest.json` (counts, the ids of each split, `includeUnreviewedAuto`, `accepted`, `unreviewedAuto`), `examples.jsonl` (one `{example, file, split, session, labelledBy, review, classes?}` per example, so training can weight or filter them), `examples/<id>/` (raw image, marked.jpg and meta.json, hard links where possible), and the export:
    - points and boxes: COCO, `annotations_train.json`, `annotations_val.json` and `annotations_test.json`. A point is a keypoint annotation with `bbox [x, y, 0, 0]`. A missing class is `target`. Each image has `labelledBy` and `review`.
    - classes: one folder per class in each split, `train/<class>/<id>.<ext>`;
    - values: `train.jsonl`, `val.jsonl` and `test.jsonl`, one `{file, example, session, labelledBy, review, values}` per line.
  - Splits are made by session code: about 80 % train, 10 % val, 10 % test. All examples of one session go to the same split, so training and test sets never share a session.
  - Files and folders of a version are made read-only, and a version is never changed. Make a new version when more examples are accepted.

## Not in this version

- **Opt-out**: there is no opt-out per user or per project.
- **Deleting**: examples are not deleted from the page. A wrong example is rejected.
