// The parts of MFF this user has, with their names: the Documentation
// contents and the editor's "Also show in" tick boxes use them.
const express = require('express');

module.exports = function buildRouter(coreApi) {
  const router = express.Router();
  router.get('/modules', coreApi.authenticateToken, async (req, res) => {
    try {
      const modules = await coreApi.getModulesForUser(req.user);
      res.json([{ id: 'core', label: 'General (MFF itself)' }, ...modules.map(m => ({ id: m.id, label: m.label }))]);
    } catch (err) {
      console.error('help modules:', err.message);
      res.status(500).json({ error: 'Something went wrong. Try again.' });
    }
  });
  return router;
};
