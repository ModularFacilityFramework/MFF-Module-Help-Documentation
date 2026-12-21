// The Knowledge base: the list of articles (all of them, each with the parts of
// MFF it is tagged for) and one article in full. Anyone with the module reads
// it; inside a module's own help only that module's articles show (see
// lib/wiki/source.js).
const express = require('express');
const knowledge = require('../lib/knowledge');

module.exports = function buildRouter(coreApi) {
  const router = express.Router();

  router.get('/knowledge', coreApi.authenticateToken, (req, res) => {
    try {
      res.json(knowledge.articles().map(({ slug, title, modules, updated, summary, body }) => ({
        slug, title, modules, updated, summary, text: knowledge.plain(body)
      })));
    } catch (err) {
      console.error('help knowledge:', err.message);
      res.status(500).json({ error: 'Something went wrong. Try again.' });
    }
  });

  router.get('/knowledge/:slug', coreApi.authenticateToken, (req, res) => {
    try {
      const article = knowledge.get(req.params.slug);
      if (!article) return res.status(404).json({ error: 'This article is not there any more.' });
      const { slug, title, modules, updated, body } = article;
      res.json({ slug, title, modules, updated, markdown: body });
    } catch (err) {
      console.error('help knowledge:', err.message);
      res.status(500).json({ error: 'Something went wrong. Try again.' });
    }
  });

  return router;
};
