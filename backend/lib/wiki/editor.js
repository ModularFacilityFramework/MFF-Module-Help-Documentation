// Editing the wiki inside MFF, for people with the "Edit wiki" page on core's
// Access page. Saves go through the service account; the edit summary names
// the person. A save is refused when the page changed since it was opened.
// Every page can be edited, the pages MFF writes from its docs included (the
// writer never overwrites a person's edit). Not here: the wiki's own software
// settings (the MediaWiki: namespace) and script or style pages, which would
// run in the wiki's browser pages.
const convert = require('./convert');
const { readPage } = require('./html');

const MAX_TEXT = 1024 * 1024;
const MAX_SUMMARY = 200;
const MAX_TITLE = 230;
const MEDIAWIKI_NS = 8;
const SCRIPT_PAGE = /\.(js|css|json)$/i;

class EditError extends Error {
  constructor(status, message, extra = {}) {
    super(message);
    this.status = status;
    Object.assign(this, extra);
  }
}

function createEditor({ pool, wiki, reader }) {
  async function namespaceOf(title) {
    const { query } = await wiki.call({ action: 'query', titles: title, prop: 'info' });
    const page = (query.pages || [])[0] || {};
    if (page.invalid) throw new EditError(400, 'This is not a title the wiki accepts.');
    return { ns: page.ns, title: convert.norm(page.title || title), exists: !page.missing };
  }

  async function check(rawTitle) {
    const title = convert.norm(rawTitle);
    if (!title || title.length > MAX_TITLE) throw new EditError(400, 'Give the page a title.');
    const found = await namespaceOf(title);
    if (found.ns < 0 || found.ns === MEDIAWIKI_NS || SCRIPT_PAGE.test(found.title)) {
      throw new EditError(403, 'This is part of the wiki\'s own settings, not a page. Change it on the wiki itself.');
    }
    return found;
  }

  // The text to edit, with what is needed to refuse a save over someone else's.
  async function open(rawTitle) {
    const found = await check(rawTitle);
    const data = await wiki.call({
      action: 'query', titles: found.title, prop: 'revisions', rvprop: 'content|timestamp|ids', rvslots: 'main', curtimestamp: '1'
    });
    const page = (data.query.pages || [])[0] || {};
    const revision = (page.revisions || [])[0];
    return {
      title: found.title,
      exists: !page.missing,
      wikitext: revision?.slots?.main?.content || '',
      baseTimestamp: revision?.timestamp || '',
      startTimestamp: data.curtimestamp
    };
  }

  // The page as the wiki would draw it, as parts (staff parts marked).
  async function preview(rawTitle, text) {
    const title = convert.norm(rawTitle) || 'Preview';
    if (String(text).length > MAX_TEXT) throw new EditError(400, 'The text is too long.');
    const { parse } = await wiki.write({
      action: 'parse', title, text: String(text), pst: '1', prop: 'text|categories', contentmodel: 'wikitext',
      disableeditsection: '1', disablelimitreport: '1', disabletoc: '1'
    });
    const { parts } = readPage(title, parse.text || '');
    return {
      parts: parts.map(({ text: plain, ...p }) => p),
      categories: (parse.categories || []).map(c => convert.norm(c.category || ''))
    };
  }

  // The wiki sees every MFF save as the same account, and does not count an
  // edit by the same account as a conflict. So the page's latest revision is
  // checked here, and saves to one page run one at a time.
  const queues = new Map();
  function inTurn(title, work) {
    const result = (queues.get(title) || Promise.resolve()).then(work);
    const settled = result.catch(() => {}).then(() => { if (queues.get(title) === settled) queues.delete(title); });
    queues.set(title, settled);
    return result;
  }

  async function latestTimestamp(title) {
    const data = await wiki.call({ action: 'query', titles: title, prop: 'revisions', rvprop: 'timestamp' });
    return data.query?.pages?.[0]?.revisions?.[0]?.timestamp || '';
  }

  async function refuse(title, changed) {
    const current = await open(title).catch(() => null);
    throw new EditError(409, changed
      ? 'Someone changed this page since you opened it. Your text is kept: compare it with theirs, then save again.'
      : 'This page was created, deleted or moved since you opened it. Your text is kept.', { conflict: true, current });
  }

  async function save(user, name, input) {
    const found = await check(input.title);
    return inTurn(found.title, () => write(user, name, input, found));
  }

  async function write(user, name, input, found) {
    const text = String(input.wikitext || '').replace(/\r\n?/g, '\n');
    const what = String(input.summary || '').replace(/\s+/g, ' ').trim().slice(0, MAX_SUMMARY);
    if (!text.trim()) throw new EditError(400, 'The page has no text.');
    if (text.length > MAX_TEXT) throw new EditError(400, 'The text is too long.');
    const isNew = !input.baseTimestamp;
    if (isNew && found.exists) throw new EditError(409, 'A page with this title is already on the wiki. Open it to change it.', { conflict: true });
    if (!isNew) {
      const latest = await latestTimestamp(found.title);
      if (!latest) await refuse(found.title, false);
      if (latest !== String(input.baseTimestamp)) await refuse(found.title, true);
    }
    const params = {
      action: 'edit', title: found.title, text, contentmodel: 'wikitext',
      summary: `${name} via MFF${what ? `: ${what}` : ''}`.slice(0, 480)
    };
    if (input.startTimestamp) params.starttimestamp = String(input.startTimestamp);
    if (isNew) params.createonly = '1'; else { params.basetimestamp = String(input.baseTimestamp); params.nocreate = '1'; }
    let answer;
    try {
      answer = await wiki.write(params);
    } catch (err) {
      if (['editconflict', 'articleexists', 'pagedeleted', 'missingtitle'].includes(err.code)) await refuse(found.title, err.code === 'editconflict');
      throw err;
    }
    if (answer.edit?.result !== 'Success') throw new EditError(502, 'The wiki did not save the page.');
    await pool.query(
      'INSERT INTO help_wiki_edits (title, revid, summary, created_page, user_id) VALUES (?, ?, ?, ?, ?)',
      [found.title, answer.edit.newrevid || null, what, answer.edit.new ? 1 : 0, user.id]
    );
    const parent = found.title.endsWith(`/${convert.NOTES}`) ? found.title.slice(0, -(convert.NOTES.length + 1)) : null;
    await reader.refreshTitles([found.title, ...(parent ? [parent] : [])]).catch(() => {});
    return { title: found.title, revid: answer.edit.newrevid || null, nochange: !!answer.edit.nochange };
  }

  return { open, preview, save };
}

module.exports = { createEditor, EditError };
