// Small named values the wiki parts keep (help_wiki_state).
async function get(pool, name) {
  const rows = await pool.query('SELECT value FROM help_wiki_state WHERE name = ?', [name]);
  return rows.length ? rows[0].value : null;
}

async function set(pool, name, value) {
  await pool.query(
    'INSERT INTO help_wiki_state (name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = VALUES(value)',
    [name, value === null ? null : String(value)]
  );
}

module.exports = { get, set };
