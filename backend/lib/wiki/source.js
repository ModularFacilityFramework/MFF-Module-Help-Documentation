// The help core shows (its Help panel, "?", tips and search) comes from here
// (core's registerHelpProvider `source`). A help page is answered from MFF's
// copy of the wiki when the writer has put it there, else from its file in
// docs/help/, exactly as core read it before. Field tips always come from the
// files. Core keeps access control, staff filtering and search.
const fs = require('fs');
const path = require('path');
const convert = require('./convert');
const knowledge = require('../knowledge');
const { DOCS } = require('./writer');

const HELP = path.join(DOCS, 'help');
const MAX_PAGE = 100 * 1024;
const PAGE_FILE = /^([a-z0-9][a-z0-9_.-]{0,149})\.md$/;

function readFile(full, max) {
  try {
    const st = fs.lstatSync(full);
    if (!st.isFile() || st.size > max) return null;
    return fs.readFileSync(full, 'utf8');
  } catch {
    return null;
  }
}

const moduleDir = id => (convert.MODULE.test(id) ? path.join(HELP, id) : null);

function fileModules() {
  let names = [];
  try { names = fs.readdirSync(HELP); } catch { return []; }
  return names.filter(name => {
    if (!convert.MODULE.test(name)) return false;
    try { return fs.lstatSync(path.join(HELP, name)).isDirectory(); } catch { return false; }
  }).sort();
}

function filePages(id) {
  const dir = moduleDir(id);
  if (!dir) return [];
  let names = [];
  try { names = fs.readdirSync(dir).sort(); } catch { return []; }
  return names
    .map(name => PAGE_FILE.exec(name))
    .filter(found => found && found[1] !== 'tips')
    .map(found => ({ page: found[1], markdown: readFile(path.join(dir, found[0]), MAX_PAGE) }))
    .filter(p => p.markdown !== null);
}

function createSource({ wiki, reader, dates }) {
  const fromWiki = (page, entry) => ({
    page,
    title: reader.shownTitle(entry),
    updated: reader.updated(entry, dates),
    audience: reader.isStaffPage(entry) ? 'staff' : 'all',
    parts: reader.partsFor(entry, true).map(({ text, ...p }) => p)
  });

  return {
    async modules() {
      const ids = new Set([...fileModules(), ...knowledge.modules().filter(m => convert.MODULE.test(m))]);
      if (wiki.enabled()) {
        // Modules that have only facility pages tagged for them.
        for (const entry of reader.index(true).facility.flatMap(g => g.pages)) {
          for (const id of reader.get(entry.title)?.categories
            .map(c => /^MFF module (.+)$/.exec(c)?.[1]).filter(Boolean) || []) {
            const module = id.toLowerCase().replace(/ /g, '_');
            if (convert.MODULE.test(module)) ids.add(module);
          }
        }
      }
      return [...ids].sort();
    },

    async pages(id) {
      // The Knowledge base articles tagged for this module are pages of its help.
      const files = [...filePages(id), ...knowledge.pagesFor(id)];
      if (!wiki.enabled()) return files;
      const pages = files.map(file => {
        const entry = reader.helpPage(id, file.page);
        return entry && entry.meta ? fromWiki(file.page, entry) : file;
      });
      for (const entry of reader.taggedFor(id)) pages.push(fromWiki(`article-${entry.pageId}`, entry));
      return pages;
    },

    async tips(id) {
      const dir = moduleDir(id);
      return dir ? readFile(path.join(dir, 'tips.md'), MAX_PAGE) : null;
    }
  };
}

module.exports = { createSource };
