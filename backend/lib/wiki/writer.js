// Writes this repo's documentation to the wiki. Run as the module's update
// step (after Install, Update or Update all) and by "Write again".
//
// It compares every doc file with the list of pages it wrote before
// (help_wiki_owned: file, title, hash of the source), so:
//   a new file creates its page; a changed file updates it; a deleted file
//   deletes it; a renamed file (git, since the last commit written) moves it,
//   with a redirect and its /Notes page.
// It writes only pages on that list, or a page that carries the writer's own
// mark for the same file (written by another MFF, or before the list was
// lost): never a page someone else made, never a /Notes page. Pages it creates
// are protected (edit and move: administrators; the service account may still
// edit them).
// An installation with MODULE_HELP_WIKI_WRITE=off reads the wiki but never
// writes the docs to it (for a development MFF sharing the facility wiki).
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const convert = require('./convert');
const state = require('./state');

const REPO = path.resolve(__dirname, '../../..');
const DOCS = path.join(REPO, 'docs');
const MAX_FILE = 2 * 1024 * 1024;
const MAX_FAILED_KEPT = 500;

function git(args) {
  return new Promise(resolve => {
    execFile('git', args, { cwd: REPO, timeout: 30000, maxBuffer: 10 * 1024 * 1024 },
      (err, stdout) => resolve(err ? null : stdout));
  });
}

// Every doc file that has a wiki page, as repo paths (docs/...).
function docFiles() {
  const found = [];
  const regular = full => {
    try {
      const st = fs.lstatSync(full);
      return st.isFile() && st.size <= MAX_FILE;
    } catch { return false; }
  };
  const list = dir => { try { return fs.readdirSync(dir).sort(); } catch { return []; } };
  for (const name of list(DOCS)) {
    if (name.endsWith('.md') && regular(path.join(DOCS, name))) found.push(`docs/${name}`);
  }
  const help = path.join(DOCS, 'help');
  if (regular(path.join(help, 'README.md'))) found.push('docs/help/README.md');
  for (const module of list(help)) {
    const dir = path.join(help, module);
    let st;
    try { st = fs.lstatSync(dir); } catch { continue; }
    if (!st.isDirectory()) continue;
    for (const name of list(dir)) {
      if (name.endsWith('.md') && regular(path.join(dir, name))) found.push(`docs/help/${module}/${name}`);
    }
  }
  return found.filter(file => convert.titleOf(file));
}

// Files renamed between two commits: [[old, new]].
async function renames(from, to) {
  if (!from || !to || from === to) return [];
  if ((await git(['cat-file', '-e', `${from}^{commit}`])) === null) return [];
  const out = await git(['diff', '--name-status', '-M', '-z', from, to, '--', 'docs']);
  if (!out) return [];
  const parts = out.split('\0');
  const found = [];
  for (let i = 0; i < parts.length - 1;) {
    const status = parts[i];
    if (status.startsWith('R')) { found.push([parts[i + 1], parts[i + 2]]); i += 3; } else i += 2;
  }
  return found;
}

const PROTECTION = 'edit=sysop|move=sysop';
const writingOn = config => String(config.WIKI_WRITE || 'on').trim().toLowerCase() !== 'off';
const escapeAttr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const hashOf = (file, text) => crypto.createHash('sha256').update(`${convert.CONVERTER_VERSION}\0${file}\0${text}`).digest('hex');

// Right after a restart the database may not take connections yet (seen on
// production: "pool failed to retrieve a connection"). Try a few times.
const DB_TRIES = 6;
const DB_WAIT_MS = 10000;
async function whenDatabaseReady(pool, log, wait = ms => new Promise(r => setTimeout(r, ms))) {
  for (let i = 1; ; i += 1) {
    try {
      await pool.query('SELECT 1');
      return;
    } catch (err) {
      if (i >= DB_TRIES) throw new Error(`The database could not be reached: ${err.message}`);
      log(`Wiki: the database is not ready (${err.message}); trying again in ${DB_WAIT_MS / 1000} s.`);
      await wait(DB_WAIT_MS);
    }
  }
}

function createWriter({ pool, wiki, getConfig = () => ({}), onWritten = () => {}, extraSteps = [], wait }) {
  let running = null;
  // A run that failed before it could record itself (kept until the next run).
  let lastFailure = null;
  const enabled = () => wiki.enabled() && writingOn(getConfig());

  // Is the page on the wiki one this writer made from `file`?
  async function carriesMark(title, file) {
    const data = await wiki.call({ action: 'query', titles: title, prop: 'revisions', rvprop: 'content', rvslots: 'main' });
    const content = data.query?.pages?.[0]?.revisions?.[0]?.slots?.main?.content || '';
    return content.includes('class="mff-meta"') && content.includes(`data-source="${escapeAttr(file)}"`);
  }
  const protect = (title, reason) => wiki.write({ action: 'protect', title, protections: PROTECTION, expiry: 'infinite', reason });
  async function isProtected(title) {
    const data = await wiki.call({ action: 'query', titles: title, prop: 'info', inprop: 'protection' });
    const levels = data.query?.pages?.[0]?.protection || [];
    return ['edit', 'move'].every(type => levels.some(p => p.type === type && p.level === 'sysop'));
  }

  async function owned() {
    const rows = await pool.query('SELECT file, title, source_hash FROM help_wiki_owned');
    return new Map(rows.map(r => [r.file, r]));
  }
  async function keep(file, title, hash) {
    await pool.query('DELETE FROM help_wiki_owned WHERE title = ? AND file <> ?', [title, file]);
    await pool.query(
      `INSERT INTO help_wiki_owned (file, title, source_hash) VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE title = VALUES(title), source_hash = VALUES(source_hash), written_at = CURRENT_TIMESTAMP`,
      [file, title, hash]
    );
  }
  const forget = file => pool.query('DELETE FROM help_wiki_owned WHERE file = ?', [file]);

  async function work({ reason, by, log }) {
    const startedAt = new Date().toISOString();
    await whenDatabaseReady(pool, log, wait);
    const head = ((await git(['rev-parse', 'HEAD'])) || '').trim() || null;
    const subject = ((await git(['log', '-1', '--format=%h %s'])) || '').trim();
    const summary = subject ? `MFF docs ${subject}`.slice(0, 250) : 'MFF docs';
    const last = await state.get(pool, 'last_commit');
    const result = { reason, by: by || null, commit: head, startedAt, written: 0, created: 0, unchanged: 0, moved: 0, deleted: 0, failed: [] };
    const fail = (item, err) => {
      result.failed.push({ item, error: String(err?.message || err).slice(0, 500) });
      log(`Wiki: ${item}: ${err?.message || err}`);
    };
    const touched = new Set();

    const files = docFiles();
    const present = new Set(files);
    let list = await owned();
    log(`Wiki: ${files.length} documentation files, ${list.size} pages written before.`);

    // Renamed files: move their page (and its /Notes) to the new title. A
    // page whose move failed is not deleted below.
    const keepOld = new Set();
    for (const [oldFile, newFile] of await renames(last, head)) {
      const before = list.get(oldFile);
      const title = convert.titleOf(newFile);
      if (!before || !title || list.has(newFile) || before.title === title) continue;
      try {
        await wiki.write({ action: 'move', from: before.title, to: title, reason: summary, movetalk: '1', movesubpages: '1' });
        await pool.query('UPDATE help_wiki_owned SET file = ?, title = ? WHERE file = ?', [newFile, title, oldFile]);
        result.moved += 1;
        touched.add(before.title); touched.add(title);
      } catch (err) {
        if (err.code === 'missingtitle') await forget(oldFile);
        else { keepOld.add(oldFile); fail(`${before.title} -> ${title}`, err); }
      }
    }
    list = await owned();

    // New and changed files.
    let done = 0;
    for (const file of files) {
      done += 1;
      if (done % 50 === 0) log(`Wiki: ${done} of ${files.length} files checked.`);
      let text;
      try { text = fs.readFileSync(path.join(REPO, file), 'utf8'); } catch (err) { fail(file, err); continue; }
      const hash = hashOf(file, text);
      const mine = list.get(file);
      if (mine && mine.source_hash === hash) { result.unchanged += 1; continue; }
      try {
        const page = await convert.convert(file, text);
        const params = { action: 'edit', title: page.title, text: page.wikitext, summary, bot: '1', contentmodel: 'wikitext' };
        if (!mine || mine.title !== page.title) params.createonly = '1';
        let answer;
        let adopted = false;
        try {
          answer = await wiki.write(params);
        } catch (err) {
          if (err.code !== 'articleexists') throw err;
          if (!await carriesMark(page.title, file)) throw new Error('A page with this title is already on the wiki and was not written by MFF. Rename or move that page, then press Write again.');
          delete params.createonly;
          answer = await wiki.write(params);
          adopted = true;
        }
        if (answer.edit?.result !== 'Success') throw new Error('The wiki did not save the page.');
        await keep(file, page.title, hash);
        if (answer.edit.new) result.created += 1; else result.written += 1;
        touched.add(page.title);
        if (answer.edit.new || adopted) {
          try {
            if (answer.edit.new || !await isProtected(page.title)) await protect(page.title, summary);
          } catch (err) { fail(`${page.title} (locking)`, err); }
        }
      } catch (err) {
        fail(file, err);
      }
    }

    // Deleted files: delete their page. Their /Notes page stays.
    for (const [file, row] of await owned()) {
      if (present.has(file) || keepOld.has(file)) continue;
      try {
        await wiki.write({ action: 'delete', title: row.title, reason: summary });
        result.deleted += 1;
        touched.add(row.title);
        await forget(file);
      } catch (err) {
        if (err.code === 'missingtitle') await forget(file); else fail(row.title, err);
      }
    }

    for (const step of extraSteps) {
      try {
        const extra = await step({ log, summary });
        for (const title of extra?.touched || []) touched.add(title);
        for (const item of extra?.failed || []) fail(item.item, item.error);
      } catch (err) {
        fail('Write articles', err);
      }
    }

    if (result.failed.length === 0 && head) await state.set(pool, 'last_commit', head);
    result.finishedAt = new Date().toISOString();
    result.failed = result.failed.slice(0, MAX_FAILED_KEPT);
    await state.set(pool, 'last_run', JSON.stringify(result));
    try { await onWritten([...touched]); } catch (err) { log(`Wiki: could not refresh MFF's copy: ${err.message}`); }
    return result;
  }

  // One run at a time; a second call waits for the one running.
  function run({ reason = 'update', by = null, log = () => {} } = {}) {
    if (!enabled()) return Promise.resolve(null);
    if (!running) {
      const startedAt = new Date().toISOString();
      running = work({ reason, by, log })
        .then(result => { lastFailure = null; return result; })
        .catch(err => {
          lastFailure = { reason, by: by || null, startedAt, finishedAt: new Date().toISOString(), error: String(err?.message || err).slice(0, 500) };
          throw err;
        })
        .finally(() => { running = null; });
    }
    return running;
  }

  async function status() {
    const raw = await state.get(pool, 'last_run');
    let last = null;
    try { last = raw ? JSON.parse(raw) : null; } catch { last = null; }
    return { running: !!running, last, lastFailure, lastCommit: await state.get(pool, 'last_commit') };
  }

  return { run, status, enabled, isRunning: () => !!running };
}

// What the update step tells core.
function describe(result) {
  if (!result) return { message: 'Wiki: nothing written (no wiki set up, or writing is off here).', failed: [] };
  const parts = [
    result.created && `${result.created} created`,
    result.written && `${result.written} updated`,
    result.moved && `${result.moved} moved`,
    result.deleted && `${result.deleted} deleted`,
    `${result.unchanged} unchanged`
  ].filter(Boolean).join(', ');
  const failed = result.failed.length ? `; ${result.failed.length} failed` : '';
  return { message: `Wiki: ${parts}${failed}.`, failed: result.failed };
}

module.exports = { createWriter, describe, docFiles, REPO, DOCS };
