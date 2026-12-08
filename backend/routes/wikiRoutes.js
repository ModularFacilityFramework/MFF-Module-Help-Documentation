// The facility wiki in MFF. Everyone with the module reads; pages in the
// category "Staff only" and staff blocks are text for staff (the audience
// core's help uses too), not page access. Who may edit, write again and see
// the writer's report is set on core's Access page only: the pages "editwiki"
// and "wiki". Nothing is saved while viewing as someone else.
const express = require('express');
const { isStaff } = require('../lib/staff');
const { describe, docFiles } = require('../lib/wiki/writer');
const { EditError } = require('../lib/wiki/editor');

module.exports = function buildRouter(coreApi, { wiki, reader, writer, editor }) {
  const router = express.Router();
  const { pool, authenticateToken, dates } = coreApi;

  const handle = fn => async (req, res) => {
    try {
      await fn(req, res);
    } catch (err) {
      if (err instanceof EditError) {
        return res.status(err.status).json({ error: err.message, conflict: !!err.conflict, current: err.current || null });
      }
      console.error('help wiki:', err.message);
      res.status(502).json({ error: wiki.enabled() ? `The wiki could not be reached or refused: ${err.message}` : 'No wiki is set up.' });
    }
  };
  const viewingAs = req => !!req.user.viewAs;
  const staffOf = req => isStaff(req.user);
  const mayEdit = async req => !viewingAs(req) && wiki.enabled() && await coreApi.hasPage(req.user, 'editwiki');
  const mayWiki = req => coreApi.hasPage(req.user, 'wiki');
  const needWiki = (req, res, next) => (wiki.enabled() ? next() : res.status(404).json({ error: 'No wiki is set up.' }));
  const needEdit = async (req, res, next) => {
    try {
      if (await mayEdit(req)) return next();
      res.status(403).json({ error: viewingAs(req) ? 'Nothing can be saved while viewing as someone else.' : 'You may not edit the wiki.' });
    } catch (err) {
      res.status(500).json({ error: 'Something went wrong. Try again.' });
    }
  };
  const needWikiPage = coreApi.requirePage('wiki');
  const notViewingAs = (req, res, next) => (viewingAs(req) ? res.status(403).json({ error: 'Nothing can be done while viewing as someone else.' }) : next());

  async function personName(userId) {
    const users = await coreApi.listUsers();
    const u = users.find(x => x.id === userId);
    return u ? `${`${u.first_name || ''} ${u.last_name || ''}`.trim()} (${u.username})` : `User ${userId}`;
  }

  router.get('/wiki/status', authenticateToken, handle(async (req, res) => {
    const wikiPage = await mayWiki(req);
    const enabled = wiki.enabled();
    const s = reader.status();
    const body = {
      enabled,
      reachable: s.reachable,
      lastRefresh: s.lastRefresh,
      pages: reader.size(),
      wikiPage,
      mayEdit: enabled && await mayEdit(req),
      mayWrite: writer.enabled() && wikiPage && !viewingAs(req),
      writes: writer.enabled()
    };
    if (wikiPage) {
      body.error = s.error;
      // A failed read of the last run must not hide the Wiki tab.
      try {
        body.writer = enabled ? await writer.status() : null;
      } catch (err) {
        console.error('help wiki: status of the writer:', err.message);
        body.writer = null;
        body.writerError = `The last run could not be read: ${err.message}`;
      }
    }
    res.json(body);
  }));

  router.get('/wiki/index', authenticateToken, needWiki, handle(async (req, res) => {
    res.json(reader.index(staffOf(req)));
  }));

  router.get('/wiki/page', authenticateToken, needWiki, handle(async (req, res) => {
    const page = reader.page(String(req.query.title || ''), staffOf(req), dates);
    if (!page) return res.status(404).json({ error: 'This page is not there, or not for you.' });
    res.json(page);
  }));

  // The wiki title of an article core shows as "article-<page id>".
  router.get('/wiki/title', authenticateToken, needWiki, handle(async (req, res) => {
    const found = reader.byPageId(req.query.pageid);
    const page = found && reader.page(found.title, staffOf(req), dates);
    if (!page) return res.status(404).json({ error: 'This page is not there, or not for you.' });
    res.json({ title: page.title });
  }));

  router.get('/wiki/search', authenticateToken, needWiki, handle(async (req, res) => {
    res.json({ results: reader.search(String(req.query.q || '').slice(0, 200), staffOf(req)) });
  }));

  router.get('/wiki/edit', authenticateToken, needWiki, needEdit, handle(async (req, res) => {
    res.json(await editor.open(String(req.query.title || '')));
  }));

  router.post('/wiki/preview', authenticateToken, needWiki, needEdit, handle(async (req, res) => {
    res.json(await editor.preview(String(req.body.title || ''), String(req.body.wikitext || '')));
  }));

  router.post('/wiki/save', authenticateToken, needWiki, needEdit, handle(async (req, res) => {
    res.json(await editor.save(req.user, await personName(req.user.id), req.body || {}));
  }));

  // "Write again": write the docs to the wiki now. Answers at once; the
  // status shows the run and its result.
  router.post('/wiki/write-again', authenticateToken, needWiki, needWikiPage, notViewingAs, handle(async (req, res) => {
    if (!writer.enabled()) return res.status(409).json({ error: 'This MFF does not write the documentation to the wiki (MODULE_HELP_WIKI_WRITE=off).' });
    if (writer.isRunning()) return res.status(409).json({ error: 'The wiki is being written already.' });
    // With `file`: write that doc file over a person's edit of its page.
    const file = req.body?.file;
    if (file !== undefined && (typeof file !== 'string' || !docFiles().includes(file))) return res.status(400).json({ error: 'No such documentation file.' });
    const by = await personName(req.user.id);
    writer.run({ reason: file ? 'write-over' : 'write-again', by, force: file ? [file] : [], log: line => console.log(`help ${line}`) })
      .then(result => console.log(`help: write again by ${by}: ${describe(result).message}`))
      .catch(err => console.error('help: write again failed:', err.message));
    res.status(202).json({ started: true });
  }));

  // Edits saved through MFF, newest first.
  router.get('/wiki/edits', authenticateToken, needWiki, needWikiPage, handle(async (req, res) => {
    const [rows, users] = await Promise.all([
      pool.query('SELECT id, title, revid, summary, created_page, user_id, saved_at FROM help_wiki_edits ORDER BY saved_at DESC, id DESC LIMIT 1000'),
      coreApi.listUsers()
    ]);
    const names = new Map(users.map(u => [u.id, `${`${u.first_name || ''} ${u.last_name || ''}`.trim()} (${u.username})`]));
    res.json(rows.map(({ user_id: userId, ...row }) => ({ ...row, by: names.get(userId) || 'Former user' })));
  }));

  return router;
};
