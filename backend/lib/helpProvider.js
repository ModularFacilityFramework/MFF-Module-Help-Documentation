// Core's help (core v0.1.322) gets from here:
// - `source`: every help page, "?" section and field tip (from MFF's copy of
//   the wiki once written there, else from docs/help/), and the facility's
//   wiki articles tagged for a module; see lib/wiki/source.js;
// - `feedback`: the answers of every help page's feedback buttons.
const feedback = require('./feedback');

// coreApi is core's own object; moduleApi is the same with this module's pool.
module.exports = function registerHelpProvider(coreApi, moduleApi, { source }) {
  if (typeof coreApi.registerHelpProvider !== 'function') return; // older core
  coreApi.registerHelpProvider({
    feedback: async (user, message) => {
      const result = await feedback.add(moduleApi, user, message);
      if (result.error) throw new Error(result.error);
    },
    source
  });
};
