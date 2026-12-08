// MFF's copy of the wiki: every content page (main and MFF: namespaces), kept
// in memory and in help_wiki_pages, refreshed every few minutes and right
// after MFF writes a page. Help is read from this copy, so it still shows when
// the wiki is down.
const convert = require('./convert');
const { readPage, imageSources } = require('./html');

const DEFAULT_MINUTES = 15;
const MAX_IMAGE = 1.5 * 1024 * 1024;
const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];
const PARALLEL = 4;
const MODULE_CATEGORY = /^MFF module (.+)$/;

const categoryName = c => convert.norm(typeof c === 'string' ? c : c.category || c.title || '').replace(/^Category:/, '');

function createReader({ pool, wiki, getConfig }) {
  const pages = new Map(); // title -> { title, pageId, revid, touched, categories, meta, parts, fetchedAt }
  const status = { lastRefresh: null, reachable: null, error: '' };
  let refreshing = null;
  let timer = null;
  let namespaces = null;

  function remember(row) {
    let parsed;
    try { parsed = readPage(row.title, row.html, src => (src.startsWith('data:') ? src : null)); } catch { parsed = { meta: null, parts: [] }; }
    pages.set(row.title, {
      title: row.title,
      pageId: Number(row.page_id),
      revid: Number(row.revid),
      touched: row.touched,
      categories: JSON.parse(row.categories || '[]'),
      meta: parsed.meta,
      parts: parsed.parts,
      fetchedAt: row.fetched_at
    });
  }

  async function load() {
    const rows = await pool.query('SELECT title, page_id, revid, touched, categories, html, fetched_at FROM help_wiki_pages');
    for (const row of rows) remember(row);
    const last = rows.reduce((max, r) => (!max || r.fetched_at > max ? r.fetched_at : max), null);
    if (last) status.lastRefresh = new Date(last).toISOString();
  }

  // Images are stored in the copy as data: URIs (the wiki is not reachable from browsers).
  async function inlineImages(html) {
    let out = html;
    for (const src of imageSources(html)) {
      let uri = null;
      try {
        const file = await wiki.fetchFile(src, MAX_IMAGE);
        if (file && IMAGE_TYPES.includes(file.type)) uri = `data:${file.type};base64,${file.buffer.toString('base64')}`;
      } catch { uri = null; }
      const escaped = src.replace(/&/g, '&amp;');
      out = out.split(`src="${escaped}"`).join(uri ? `src="${uri}"` : 'src=""');
      out = out.split(`src="${src}"`).join(uri ? `src="${uri}"` : 'src=""');
    }
    return out.replace(/\s(srcset|data-src)="[^"]*"/g, '');
  }

  async function fetchPage(info) {
    const { parse } = await wiki.call({
      action: 'parse', pageid: String(info.pageid), prop: 'text|categories|revid',
      disableeditsection: '1', disablelimitreport: '1', disabletoc: '1'
    });
    const html = await inlineImages(parse.text || '');
    const row = {
      title: convert.norm(info.title),
      page_id: info.pageid,
      revid: parse.revid || info.lastrevid || 0,
      touched: info.touched || '',
      categories: JSON.stringify((parse.categories || []).map(categoryName)),
      html,
      fetched_at: new Date()
    };
    await pool.query(
      `INSERT INTO help_wiki_pages (title, page_id, revid, touched, categories, html, fetched_at) VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE page_id = VALUES(page_id), revid = VALUES(revid), touched = VALUES(touched),
       categories = VALUES(categories), html = VALUES(html), fetched_at = VALUES(fetched_at)`,
      [row.title, row.page_id, row.revid, row.touched, row.categories, row.html, row.fetched_at]
    );
    remember(row);
  }

  async function forget(title) {
    pages.delete(title);
    await pool.query('DELETE FROM help_wiki_pages WHERE title = ?', [title]);
  }

  // The content namespaces read: main, and MFF if the wiki has it.
  async function contentNamespaces() {
    if (!namespaces) {
      const { query } = await wiki.call({ action: 'query', meta: 'siteinfo', siprop: 'namespaces' });
      const mff = Object.values(query.namespaces || {}).find(ns => ns.name === 'MFF' || ns.canonical === 'MFF');
      namespaces = [0, ...(mff ? [mff.id] : [])];
    }
    return namespaces;
  }

  async function listWiki() {
    const found = new Map();
    for (const ns of await contentNamespaces()) {
      const list = await wiki.queryAll(
        { generator: 'allpages', gapnamespace: String(ns), gaplimit: 'max', gapfilterredir: 'nonredirects', prop: 'info' },
        data => data.query?.pages || []
      );
      for (const p of list) if (!p.missing) found.set(convert.norm(p.title), p);
    }
    return found;
  }

  async function inTurns(items, work) {
    const queue = [...items];
    const workers = Array.from({ length: PARALLEL }, async () => {
      while (queue.length) await work(queue.shift());
    });
    await Promise.all(workers);
  }

  async function refreshAll() {
    if (!wiki.enabled()) return;
    try {
      const listed = await listWiki();
      const stale = [...listed.values()].filter(p => pages.get(convert.norm(p.title))?.revid !== p.lastrevid);
      const failed = [];
      await inTurns(stale, info => fetchPage(info).catch(err => failed.push(`${info.title}: ${err.message}`)));
      for (const title of [...pages.keys()]) if (!listed.has(title)) await forget(title);
      status.reachable = true;
      status.lastRefresh = new Date().toISOString();
      status.error = failed.length ? `${failed.length} pages could not be read: ${failed.slice(0, 3).join('; ')}` : '';
    } catch (err) {
      status.reachable = false;
      status.error = err.message;
    }
  }

  function refresh() {
    if (!refreshing) refreshing = refreshAll().finally(() => { refreshing = null; });
    return refreshing;
  }

  // After MFF wrote these pages (and their /Notes): read them again now.
  async function refreshTitles(titles) {
    if (!wiki.enabled() || !titles.length) return;
    const wanted = [...new Set(titles.map(convert.norm))];
    for (let i = 0; i < wanted.length; i += 50) {
      const batch = wanted.slice(i, i + 50);
      const { query } = await wiki.call({ action: 'query', titles: batch.join('|'), prop: 'info' });
      for (const info of query?.pages || []) {
        const title = convert.norm(info.title);
        if (info.missing || info.redirect || info.invalid) await forget(title);
        else await fetchPage(info);
      }
    }
  }

  // `ready`: a promise that settles once the database takes connections.
  function start(ready = Promise.resolve()) {
    const minutes = Math.max(1, Number(getConfig().WIKI_READ_MINUTES) || DEFAULT_MINUTES);
    ready.then(load)
      .then(() => console.log(`help wiki: copy loaded (${pages.size} pages).`))
      .catch(err => console.error('help wiki: could not load the copy:', err.message))
      .finally(() => {
        if (!wiki.enabled()) return;
        refresh();
        timer = setInterval(refresh, minutes * 60 * 1000);
        if (timer.unref) timer.unref();
      });
  }

  // --- reading the copy ---------------------------------------------------

  const isStaffPage = page => page.categories.includes(convert.STAFF_CATEGORY) || page.meta?.audience === 'staff';
  const isNotes = title => title.endsWith(`/${convert.NOTES}`);
  const isDeveloper = title => title.startsWith('MFF:Developer/');
  const isHelp = title => !!convert.helpPageOf(title);
  const modulesOf = page => page.categories.map(c => MODULE_CATEGORY.exec(c)?.[1]).filter(Boolean).map(id => id.toLowerCase().replace(/ /g, '_'));

  function shownTitle(page) {
    if (page.meta?.title) return page.meta.title;
    return page.title.replace(/^MFF:(Facility|Developer)\//, '');
  }
  function updated(page, dates) {
    if (page.meta?.updated) return page.meta.updated;
    return page.touched ? dates.formatDate(page.touched) : '';
  }

  // A page's parts for one reader: staff parts only for staff; with its /Notes.
  function partsFor(page, staff) {
    const own = page.parts.filter(p => staff || p.audience === 'all');
    const notes = pages.get(`${page.title}/${convert.NOTES}`);
    if (!notes || (!staff && isStaffPage(notes))) return own;
    const audience = isStaffPage(notes) ? 'staff' : 'all';
    const noteParts = notes.parts.filter(p => staff || p.audience === 'all');
    if (!noteParts.length) return own;
    return [
      ...own,
      { anchor: 'facility-notes', level: 2, title: 'At this facility', audience, html: '<h2 data-anchor="facility-notes">At this facility</h2>', text: '' },
      ...noteParts.map(p => ({
        ...p,
        audience: p.audience === 'staff' ? 'staff' : audience,
        level: p.level === 0 ? 0 : Math.min(6, Math.max(3, p.level + 1))
      }))
    ];
  }

  const get = title => pages.get(convert.norm(title)) || null;

  // The help page written from docs/help/<module>/<page>.md, if the copy has it.
  const helpPage = (module, page) => get(convert.helpTitle(module, page));

  // Facility pages tagged for a module (category "MFF module <id>").
  const taggedFor = module => [...pages.values()].filter(p => !isHelp(p.title) && !isDeveloper(p.title) && !isNotes(p.title) && modulesOf(p).includes(module));

  // The contents of the reader, for one person.
  function index(staff) {
    const facility = new Map();
    const developer = [];
    for (const page of pages.values()) {
      if (isHelp(page.title) || isNotes(page.title)) continue;
      if (!staff && isStaffPage(page)) continue;
      const item = { title: page.title, name: shownTitle(page) };
      if (isDeveloper(page.title)) { developer.push(item); continue; }
      const groups = page.categories.filter(c => c !== convert.STAFF_CATEGORY && !MODULE_CATEGORY.test(c));
      for (const group of groups.length ? groups : ['Other']) {
        if (!facility.has(group)) facility.set(group, []);
        facility.get(group).push(item);
      }
    }
    const byName = (a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base', numeric: true });
    return {
      developer: developer.sort(byName),
      facility: [...facility.entries()]
        .map(([category, list]) => ({ category, pages: list.sort(byName) }))
        .sort((a, b) => (a.category === 'Other') - (b.category === 'Other') || a.category.localeCompare(b.category, undefined, { sensitivity: 'base' }))
    };
  }

  // One page that is not MFF help, for one person; null when not for them.
  function page(title, staff, dates) {
    const found = get(title);
    if (!found || isHelp(found.title) || isNotes(found.title) || (!staff && isStaffPage(found))) return null;
    return {
      title: found.title,
      name: shownTitle(found),
      updated: updated(found, dates),
      staff: isStaffPage(found),
      categories: found.categories.filter(c => !MODULE_CATEGORY.test(c)),
      modules: modulesOf(found),
      generated: !!found.meta,
      parts: partsFor(found, staff).map(({ text, ...p }) => p)
    };
  }

  // Pages that are not MFF help, whose title or text has every word.
  function search(q, staff) {
    const words = String(q).toLowerCase().split(/\s+/).filter(Boolean).slice(0, 8);
    if (!words.length) return [];
    const results = [];
    for (const found of pages.values()) {
      if (isHelp(found.title) || isNotes(found.title) || (!staff && isStaffPage(found))) continue;
      const parts = found.parts.filter(p => staff || p.audience === 'all');
      const all = `${shownTitle(found)}\n${parts.map(p => `${p.title}\n${p.text}`).join('\n')}`.toLowerCase();
      if (!words.every(w => all.includes(w))) continue;
      const part = parts.find(p => words.some(w => `${p.title}\n${p.text}`.toLowerCase().includes(w))) || parts[0];
      const text = part?.text || '';
      const at = Math.max(0, text.toLowerCase().indexOf(words[0]) - 60);
      results.push({
        title: found.title,
        name: shownTitle(found),
        heading: part?.title || '',
        anchor: part?.anchor || '',
        snippet: (at > 0 ? '...' : '') + text.slice(at, at + 180) + (text.length > at + 180 ? '...' : '')
      });
      if (results.length >= 100) break;
    }
    return results;
  }

  return {
    start, refresh, refreshTitles, status: () => ({ ...status }), size: () => pages.size,
    get, byPageId: id => [...pages.values()].find(p => p.pageId === Number(id)) || null, helpPage, taggedFor, partsFor, shownTitle, updated, isStaffPage, isHelp, isNotes, isDeveloper, index, page, search
  };
}

module.exports = { createReader };
