// Module entry point. mff-core's auto-loader (App_backend/src/core/services/moduleLoader.js)
// requires this file and calls register(coreApi) once at startup - see docs/MFF-Core_module-core-api.md
// for the full coreApi contract. This file is the ONLY place this module talks to core.
const express = require('express');
const manifest = require('../module.manifest.json');
const createModulePool = require('./config/database');
const registerHelpProvider = require('./lib/helpProvider');
const buildArticleRouter = require('./routes/articleRoutes');
const buildFeedbackRouter = require('./routes/feedbackRoutes');
const buildCryoemRouter = require('./routes/cryoemRoutes');
const buildWikiRouter = require('./routes/wikiRoutes');
const { createClient } = require('./lib/wiki/client');
const { createReader } = require('./lib/wiki/reader');
const { createWriter, describe } = require('./lib/wiki/writer');
const { createEditor } = require('./lib/wiki/editor');
const { createSource } = require('./lib/wiki/source');
const { moveArticlesStep } = require('./lib/wiki/articles');

module.exports = function register(coreApi) {
  // backend/index.js shadows coreApi.pool with this module's own pool.
  const moduleApi = { ...coreApi, pool: createModulePool(coreApi.getModuleConfig()) };
  const { pool } = moduleApi;

  // The facility wiki (MODULE_HELP_WIKI_URL, _BOT_USER, _BOT_PASSWORD). With
  // no URL, all of this stays idle and the module works without a wiki.
  const getConfig = () => coreApi.getModuleConfig();
  const wiki = createClient(getConfig);
  const reader = createReader({ pool, wiki, getConfig });
  const writer = createWriter({
    pool,
    wiki,
    getConfig,
    onWritten: titles => reader.refreshTitles(titles),
    extraSteps: [moveArticlesStep({ pool, wiki })]
  });
  const editor = createEditor({ pool, wiki, reader });
  const source = createSource({ wiki, reader, dates: coreApi.dates });
  reader.start();

  // Update all (and Install / Update) writes the docs to the wiki once this
  // module's new code is running.
  if (typeof coreApi.registerUpdateStep === 'function') {
    coreApi.registerUpdateStep(async ({ log = () => {} } = {}) => describe(await writer.run({ reason: 'update', log })));
  }

  registerHelpProvider(coreApi, moduleApi, { wiki, source });
  const router = express.Router();
  router.use(buildArticleRouter(moduleApi));
  router.use(buildFeedbackRouter(moduleApi));
  router.use(buildCryoemRouter(moduleApi));
  router.use(buildWikiRouter(moduleApi, { wiki, reader, writer, editor }));
  return {
    router,
    moduleId: manifest.id,
    label: manifest.label,
    version: manifest.version
  };
};
