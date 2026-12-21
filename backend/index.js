// Module entry point. mff-core's auto-loader (App_backend/src/core/services/moduleLoader.js)
// requires this file and calls register(coreApi) once at startup - see docs/MFF-Core_module-core-api.md
// for the full coreApi contract. This file is the ONLY place this module talks to core.
const express = require('express');
const manifest = require('../module.manifest.json');
const createModulePool = require('./config/database');
const registerHelpProvider = require('./lib/helpProvider');
const buildFeedbackRouter = require('./routes/feedbackRoutes');
const buildModulesRouter = require('./routes/modulesRoutes');
const buildWikiRouter = require('./routes/wikiRoutes');
const buildKnowledgeRouter = require('./routes/knowledgeRoutes');
const { createClient } = require('./lib/wiki/client');
const { createReader } = require('./lib/wiki/reader');
const { createWriter, describe } = require('./lib/wiki/writer');
const { createEditor } = require('./lib/wiki/editor');
const { whenDatabaseReady } = require('./lib/dbReady');
const { createSource } = require('./lib/wiki/source');
const buildDailyReport = require('./dailyReport');

// "Write articles" is gone: articles live on the wiki only. Its two tables are
// no longer in schema.sql; drop them here once, but only while they are empty.
async function dropOldArticleTables(pool) {
  try {
    const found = await pool.query("SELECT COUNT(*) AS n FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name = 'help_articles'");
    if (!Number(found[0].n)) { console.log('help: the old article tables are gone.'); return; }
    const rows = await pool.query('SELECT COUNT(*) AS n FROM help_articles');
    if (Number(rows[0].n)) {
      console.warn(`help: help_articles still has ${rows[0].n} rows; it is left in place and no longer used.`);
      return;
    }
    await pool.query('DROP TABLE IF EXISTS help_article_modules');
    await pool.query('DROP TABLE IF EXISTS help_articles');
    console.log('help: dropped the empty tables of "Write articles".');
  } catch (err) {
    console.warn('help: could not drop the old article tables:', err.message);
  }
}

// The CryoEM reference tab (magnifications, hole sizes, session outcomes) is
// gone: its reference topics are Knowledge base articles now. Drop its three
// tables once, but only while all are empty; one with rows is left and logged.
async function dropCryoemReferenceTables(pool) {
  const tables = ['help_hole_sizes', 'help_magnifications', 'help_session_outcomes'];
  try {
    for (const name of tables) {
      const found = await pool.query('SELECT COUNT(*) AS n FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name = ?', [name]);
      if (!Number(found[0].n)) continue;
      const rows = await pool.query(`SELECT COUNT(*) AS n FROM ${name}`);
      if (Number(rows[0].n)) {
        console.warn(`help: ${name} still has ${rows[0].n} rows; the CryoEM reference tables are left in place and no longer used.`);
        return;
      }
    }
    for (const name of tables) await pool.query(`DROP TABLE IF EXISTS ${name}`);
    console.log('help: dropped the empty tables of the CryoEM reference.');
  } catch (err) {
    console.warn('help: could not drop the CryoEM reference tables:', err.message);
  }
}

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
    onWritten: titles => reader.refreshTitles(titles)
  });
  const editor = createEditor({ pool, wiki, reader });
  const source = createSource({ wiki, reader, dates: coreApi.dates });
  // Start-up database work waits until the database takes connections.
  const dbReady = whenDatabaseReady(pool, { log: line => console.warn(`help: ${line}`) })
    .then(tries => { console.log(`help: database ready${tries > 1 ? ` after ${tries} tries` : ''}.`); });
  dbReady.catch(err => console.error(`help: ${err.message}; start-up work skipped.`));
  reader.start(dbReady);
  dbReady.then(() => dropOldArticleTables(pool)).catch(() => {});
  dbReady.then(() => dropCryoemReferenceTables(pool)).catch(() => {});

  // Update all (and Install / Update) writes the docs to the wiki once this
  // module's new code is running.
  coreApi.registerUpdateStep(async ({ log = () => {} } = {}) => describe(await writer.run({ reason: 'update', log })));

  // Our part of core's daily report. A fault here must not stop the module.
  try {
    coreApi.registerDailyReport(buildDailyReport({ pool, writer }), { area: 'people' });
  } catch (err) {
    console.warn('help: no daily report:', err.message);
  }

  registerHelpProvider(coreApi, moduleApi, { source });
  const router = express.Router();
  router.use(buildModulesRouter(moduleApi));
  router.use(buildFeedbackRouter(moduleApi));
  router.use(buildKnowledgeRouter(moduleApi));
  router.use(buildWikiRouter(moduleApi, { wiki, reader, writer, editor }));
  return {
    router,
    moduleId: manifest.id,
    label: manifest.label,
    version: manifest.version
  };
};
