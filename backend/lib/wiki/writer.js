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
// lost): never a page someone else made, never a /Notes page.
// No page is locked: anyone with "Edit wiki" may change these pages too (pages
// locked by older versions are unlocked). A person's edit is never lost: when
// a page's latest revision is not the one MFF saved, the writer leaves the
// page as it is (no update, move or delete) and lists it as "edited on the
// wiki" until the docs say the same, or staff press "Write the docs over it".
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

const UNPROTECTED = 'edit=all|move=all';
const BATCH = 50;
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

function createWriter({ pool, wiki, getConfig = () => ({}), onWritten = () => {}, wait }) {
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
  const unprotect = (title, reason) => wiki.write({ action: 'protect', title, protections: UNPROTECTED, reason });

  // The service account's user name, as the wiki shows it in a page's history.
  const botName = () => {
    const name = convert.norm(String(getConfig().WIKI_BOT_USER || '').split('@')[0]);
    return name ? name[0].toUpperCase() + name.slice(1) : '';
  };

  // The latest revision of each title, and whether the page is protected.
  async function latestOf(titles) {
    const found = new Map();
    for (let i = 0; i < titles.length; i += BATCH) {
      const data = await wiki.call({
        action: 'query', titles: titles.slice(i, i + BATCH).join('|'), prop: 'revisions|info', rvprop: 'ids|user|timestamp|comment', inprop: 'protection'
      });
      for (const page of data.query?.pages || []) {
        const rev = (page.revisions || [])[0];
        if (page.missing || !rev) continue;
        found.set(convert.norm(page.title), {
          revid: Number(rev.revid), user: rev.user || '', timestamp: rev.timestamp || '', comment: rev.comment || '',
          protected: (page.protection || []).some(p => p.type === 'edit' || p.type === 'move')
        });
      }
    }
    return found;
  }
  async function contentOf(title) {
    const data = await wiki.call({ action: 'query', titles: title, prop: 'revisions', rvprop: 'content', rvslots: 'main' });
    return data.query?.pages?.[0]?.revisions?.[0]?.slots?.main?.content || '';
  }

  async function owned() {
    const rows = await pool.query('SELECT file, title, source_hash, written_revid FROM help_wiki_owned');
    return new Map(rows.map(r => [r.file, r]));
  }
  async function keep(file, title, hash, revid) {
    await pool.query('DELETE FROM help_wiki_owned WHERE title = ? AND file <> ?', [title, file]);
    await pool.query(
      `INSERT INTO help_wiki_owned (file, title, source_hash, written_revid) VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE title = VALUES(title), source_hash = VALUES(source_hash), written_revid = VALUES(written_revid), written_at = CURRENT_TIMESTAMP`,
      [file, title, hash, revid || null]
    );
  }
  const setRevid = (file, revid) => pool.query('UPDATE help_wiki_owned SET written_revid = ? WHERE file = ?', [revid, file]);

  // Pages whose latest revision is a person's edit: { file -> about it }. A
  // page written before revisions were recorded counts as MFF's when its latest
  // revision is the service account's own, not a save from MFF's editor.
  async function editedPages(list, latest) {
    const revids = [...latest.values()].map(l => l.revid);
    const viaMff = new Map();
    if (revids.length) {
      const rows = await pool.query(`SELECT revid, user_id FROM help_wiki_edits WHERE revid IN (${revids.map(() => '?').join(',')})`, revids);
      for (const r of rows) viaMff.set(Number(r.revid), r.user_id);
    }
    const bot = botName();
    const edited = new Map();
    for (const [file, row] of list) {
      const now = latest.get(row.title);
      if (!now) continue;
      const theirs = row.written_revid
        ? Number(row.written_revid) !== now.revid
        : !(now.user === bot && !viaMff.has(now.revid));
      if (theirs) {
        edited.set(file, {
          file, title: row.title, revid: now.revid, at: now.timestamp,
          by: viaMff.has(now.revid) ? (now.comment.split(' via MFF')[0] || 'someone') + ' (in MFF)' : now.user
        });
      } else if (!row.written_revid) {
        await setRevid(file, now.revid);
        row.written_revid = now.revid;
      }
    }
    return edited;
  }
  const forget = file => pool.query('DELETE FROM help_wiki_owned WHERE file = ?', [file]);

  async function work({ reason, by, log, force = [] }) {
    const startedAt = new Date().toISOString();
    await whenDatabaseReady(pool, log, wait);
    const head = ((await git(['rev-parse', 'HEAD'])) || '').trim() || null;
    const subject = ((await git(['log', '-1', '--format=%h %s'])) || '').trim();
    const summary = subject ? `MFF docs ${subject}`.slice(0, 250) : 'MFF docs';
    const last = await state.get(pool, 'last_commit');
    const result = { reason, by: by || null, commit: head, startedAt, written: 0, created: 0, unchanged: 0, moved: 0, deleted: 0, unlocked: 0, failed: [], edited: [] };
    const forced = new Set(force);
    const fail = (item, err) => {
      result.failed.push({ item, error: String(err?.message || err).slice(0, 500) });
      log(`Wiki: ${item}: ${err?.message || err}`);
    };
    const touched = new Set();

    const files = docFiles();
    const present = new Set(files);
    let list = await owned();
    log(`Wiki: ${files.length} documentation files, ${list.size} pages written before.`);

    // Who changed each page last. A person's edit is left alone.
    const latest = await latestOf([...list.values()].map(r => r.title));
    const edited = await editedPages(list, latest);
    for (const file of forced) edited.delete(file);
    if (edited.size) log(`Wiki: ${edited.size} pages were edited on the wiki and are left as they are.`);

    // Unlock the pages older versions locked.
    for (const [file, row] of list) {
      if (!latest.get(row.title)?.protected) continue;
      try {
        await unprotect(row.title, summary);
        result.unlocked += 1;
        if (!edited.has(file)) {
          const now = (await latestOf([row.title])).get(row.title);
          if (now) await setRevid(file, now.revid);
        }
      } catch (err) { fail(`${row.title} (unlocking)`, err); }
    }

    // Renamed files: move their page (and its /Notes) to the new title. A
    // page whose move failed is not deleted below.
    const keepOld = new Set();
    for (const [oldFile, newFile] of await renames(last, head)) {
      const before = list.get(oldFile);
      const title = convert.titleOf(newFile);
      if (!before || !title || list.has(newFile) || before.title === title) continue;
      if (edited.has(oldFile)) { keepOld.add(oldFile); continue; }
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
      const theirs = edited.get(file);
      if (mine && mine.source_hash === hash && !theirs && !forced.has(file)) { result.unchanged += 1; continue; }
      try {
        const page = await convert.convert(file, text);
        if (theirs && mine && mine.title === page.title) {
          // The docs now say what the person wrote: the page is MFF's again.
          if ((await contentOf(page.title)).trim() === page.wikitext.trim()) {
            await keep(file, page.title, hash, theirs.revid);
            edited.delete(file);
            result.unchanged += 1;
          }
          continue;
        }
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
        let revid = Number(answer.edit.newrevid) || null;
        if (!revid) revid = (await latestOf([page.title])).get(page.title)?.revid || null; // no change made
        await keep(file, page.title, hash, revid);
        if (adopted) log(`Wiki: ${page.title} was already there with MFF's mark; taken over.`);
        if (answer.edit.new) result.created += 1; else result.written += 1;
        touched.add(page.title);
      } catch (err) {
        fail(file, err);
      }
    }

    // Deleted files: delete their page. Their /Notes page stays.
    for (const [file, row] of await owned()) {
      if (present.has(file)) continue;
      if (edited.has(file)) { edited.get(file).fileGone = true; continue; }
      if (keepOld.has(file)) continue;
      try {
        await wiki.write({ action: 'delete', title: row.title, reason: summary });
        result.deleted += 1;
        touched.add(row.title);
        await forget(file);
      } catch (err) {
        if (err.code === 'missingtitle') await forget(file); else fail(row.title, err);
      }
    }

    result.edited = [...edited.values()].slice(0, MAX_FAILED_KEPT);
    if (result.failed.length === 0 && head) await state.set(pool, 'last_commit', head);
    result.finishedAt = new Date().toISOString();
    result.failed = result.failed.slice(0, MAX_FAILED_KEPT);
    await state.set(pool, 'last_run', JSON.stringify(result));
    try { await onWritten([...touched]); } catch (err) { log(`Wiki: could not refresh MFF's copy: ${err.message}`); }
    return result;
  }

  // One run at a time; a second call waits for the one running.
  // `force`: files to write even over a person's edit ("Write the docs over it").
  function run({ reason = 'update', by = null, log = () => {}, force = [] } = {}) {
    if (!enabled()) return Promise.resolve(null);
    if (!running) {
      const startedAt = new Date().toISOString();
      running = work({ reason, by, log, force })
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
    result.unlocked && `${result.unlocked} unlocked`,
    `${result.unchanged} unchanged`,
    result.edited?.length && `${result.edited.length} edited on the wiki, left as they are`
  ].filter(Boolean).join(', ');
  const failed = result.failed.length ? `; ${result.failed.length} failed` : '';
  return { message: `Wiki: ${parts}${failed}.`, failed: result.failed };
}

module.exports = { createWriter, describe, docFiles, REPO, DOCS };
