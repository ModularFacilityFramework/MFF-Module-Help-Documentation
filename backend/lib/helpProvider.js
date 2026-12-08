// Core's help (core v0.1.305) gets from here:
// - `source`: every help page, "?" section and field tip (from MFF's copy of
//   the wiki once written there, else from docs/help/); see lib/wiki/source.js;
// - `list`: the articles of the old "Write articles" tab not yet moved to the
//   wiki (all of them while no wiki is set up), shown in the help of the
//   modules they are tagged with;
// - `feedback`: the answers of every help page's feedback buttons.
const articles = require('./articles');
const feedback = require('./feedback');

const MAX_ARTICLES = 500; // core's limit

// coreApi is core's own object; moduleApi is the same with this module's pool.
module.exports = function registerHelpProvider(coreApi, moduleApi, { wiki, source }) {
  if (typeof coreApi.registerHelpProvider !== 'function') return; // older core
  coreApi.registerHelpProvider({
    // Everything, with its audience: core decides who sees what.
    list: async () => {
      const rows = await articles.list(moduleApi.pool, { staff: true, unmovedOnly: wiki.enabled() });
      return rows.slice(0, MAX_ARTICLES).map(a => ({
        id: a.id, title: a.title, text: a.body, updated: a.updated_at, audience: a.audience, modules: a.modules
      }));
    },
    feedback: async (user, message) => {
      const result = await feedback.add(moduleApi, user, message);
      if (result.error) throw new Error(result.error);
    },
    source
  });
};
