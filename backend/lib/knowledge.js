// The Knowledge base: articles written as files in docs/knowledge/, each tagged
// with the parts of MFF it is about. Front matter:
//   title:    the article's title
//   modules:  module ids, comma separated (core = about MFF as a whole)
//   updated:  dd/MM/yyyy
//   summary:  optional; else the first paragraph is used
// The files are read each time (a handful of small files, no cache to go stale).
const fs = require('fs');
const path = require('path');
const { DOCS } = require('./wiki/writer');

const DIR = path.join(DOCS, 'knowledge');
const MAX_FILE = 100 * 1024;
const FILE = /^([a-z0-9][a-z0-9_-]{0,100})\.md$/;
const MODULE = /^[a-z0-9][a-z0-9_.-]{0,63}$/;
const SUMMARY_LENGTH = 240;

function split(text) {
  const found = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text.replace(/\r\n/g, '\n'));
  if (!found) return { meta: {}, body: text };
  const meta = {};
  for (const line of found[1].split('\n')) {
    const pair = /^([a-z_]+):\s*(.*)$/.exec(line.trim());
    if (pair) meta[pair[1]] = pair[2].trim();
  }
  return { meta, body: found[2] };
}

const plain = text => String(text)
  .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/[*_`#>|]/g, '')
  .replace(/^\s*[-+]\s+/gm, '')
  .replace(/\s+/g, ' ')
  .trim();

function firstParagraph(body) {
  const paragraphs = body.split(/\n\s*\n/).map(p => p.trim()).filter(p => p && !/^[#|<]/.test(p) && !/^\*[^*]+\*$/.test(p));
  const text = plain(paragraphs[0] || '');
  return text.length > SUMMARY_LENGTH ? `${text.slice(0, SUMMARY_LENGTH - 1).trim()}…` : text;
}

function read(name) {
  const found = FILE.exec(name);
  if (!found) return null;
  const full = path.join(DIR, name);
  let text;
  try {
    const st = fs.lstatSync(full);
    if (!st.isFile() || st.size > MAX_FILE) return null;
    text = fs.readFileSync(full, 'utf8');
  } catch {
    return null;
  }
  const { meta, body } = split(text);
  const modules = (meta.modules || '').split(',').map(m => m.trim().toLowerCase()).filter(m => MODULE.test(m));
  return {
    slug: found[1],
    title: meta.title || found[1],
    modules: modules.length ? [...new Set(modules)] : ['core'],
    updated: /^\d{2}\/\d{2}\/\d{4}$/.test(meta.updated || '') ? meta.updated : '',
    summary: meta.summary || firstParagraph(body),
    body: body.replace(/^\n+/, ''),
    // The file as core's help reads a page: only the keys core knows.
    page: `---\ntitle: ${meta.title || found[1]}\naudience: all\n${/^\d{2}\/\d{2}\/\d{4}$/.test(meta.updated || '') ? `updated: ${meta.updated}\n` : ''}---\n\n${body.replace(/^\n+/, '')}`
  };
}

// Every article, by title.
function articles() {
  let names = [];
  try { names = fs.readdirSync(DIR); } catch { return []; }
  return names.map(read).filter(Boolean).sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base', numeric: true }));
}

const get = slug => (/^[a-z0-9][a-z0-9_-]{0,100}$/.test(slug) ? read(`${slug}.md`) : null);

// The articles tagged for one part of MFF, as pages of its help.
const pagesFor = module => articles().filter(a => a.modules.includes(module)).map(a => ({ page: `kb-${a.slug}`, markdown: a.page }));

// Every module id that has an article.
const modules = () => [...new Set(articles().flatMap(a => a.modules))];

module.exports = { articles, get, pagesFor, modules, plain };
