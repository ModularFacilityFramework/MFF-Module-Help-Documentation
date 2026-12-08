// Moves the articles of the old "Write articles" tab to the wiki, as
// MFF:Facility/<title>, once a wiki is set up. Runs with every wiki write
// until every article is moved. The rows stay in help_articles, marked with
// the page they went to.
//   category  procedure -> [[Category:Procedures]], policy -> [[Category:Policies]]
//   modules   each -> [[Category:MFF module <id>]], none -> MFF module core
//   audience  staff -> [[Category:Staff only]]; staff blocks stay staff blocks
const convert = require('./convert');

const CATEGORIES = { procedure: 'Procedures', policy: 'Policies' };

const safeTitle = title => convert.norm(String(title).replace(/[#<>[\]|{}]/g, '-')).slice(0, 200);

async function toWikitext(article, modules) {
  const body = convert.protect(await convert.pandoc(convert.prepare(article.body))).trim();
  const tags = [
    CATEGORIES[article.category],
    ...(modules.length ? modules : ['core']).map(id => `MFF module ${id}`),
    article.audience === 'staff' && convert.STAFF_CATEGORY
  ].filter(Boolean);
  return `${body}\n\n${tags.map(t => `[[Category:${t}]]`).join('\n')}\n`;
}

function moveArticlesStep({ pool, wiki }) {
  return async ({ log }) => {
    const rows = await pool.query(
      'SELECT id, title, body, category, audience FROM help_articles WHERE wiki_title IS NULL ORDER BY id'
    );
    if (!rows.length) return { touched: [], failed: [] };
    log(`Wiki: moving ${rows.length} articles from "Write articles".`);
    const touched = [];
    const failed = [];
    for (const article of rows) {
      const links = await pool.query('SELECT module_id FROM help_article_modules WHERE article_id = ? ORDER BY module_id', [article.id]);
      const base = `MFF:Facility/${safeTitle(article.title)}`;
      try {
        const text = await toWikitext(article, links.map(l => l.module_id));
        let title = null;
        for (let n = 1; n <= 5 && !title; n += 1) {
          const candidate = n === 1 ? base : `${base} (${n})`;
          try {
            await wiki.write({ action: 'edit', title: candidate, text, summary: 'Moved from MFF "Write articles"', createonly: '1', contentmodel: 'wikitext' });
            title = candidate;
          } catch (err) {
            if (err.code !== 'articleexists') throw err;
          }
        }
        if (!title) throw new Error('Pages with this title are already on the wiki.');
        await pool.query('UPDATE help_articles SET wiki_title = ? WHERE id = ?', [title, article.id]);
        touched.push(title);
      } catch (err) {
        failed.push({ item: `Article "${article.title}"`, error: err.message });
      }
    }
    return { touched, failed };
  };
}

module.exports = { moveArticlesStep, safeTitle };
