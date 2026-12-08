// What a documentation page is called, its address, and its headings.
// A help page is { module, page }; articles are pages named "article-<id>".
// A facility wiki page (not MFF help) is { wiki: <title> }.
// Addresses: /help?doc=<module>/<page>#<anchor> and /help?wiki=<title>#<anchor>.
export const HELP_PATH = '/help';
export const START = { module: 'core', page: 'overview' };
export const NOTES = 'Notes';

const DOC = /^([a-z0-9][a-z0-9_.-]{0,63})\/([a-z0-9][a-z0-9_.-]{0,149})$/;
const ANCHOR = /^[a-z0-9-]{1,150}$/;
const ARTICLE = /^article-(\d{1,15})$/;
const HEADING = /^(#{1,6})\s+(.*?)\s*\{#([a-z0-9-]+)\}\s*$/;
const MAX_TITLE = 255;

const isWikiDoc = value => typeof value?.wiki === 'string' && value.wiki.trim().length > 0 && value.wiki.length <= MAX_TITLE;
export const docKey = doc => (doc.wiki ? `wiki:${doc.wiki}` : `${doc.module}/${doc.page}`);
export const isDoc = value => value === null
  || (typeof value === 'object' && (isWikiDoc(value) || DOC.test(`${value?.module}/${value?.page}`)));
export const plainDoc = doc => (doc.wiki ? { wiki: doc.wiki } : { module: doc.module, page: doc.page });
export const articleId = page => { const found = ARTICLE.exec(page); return found ? Number(found[1]) : null; };

// The page and section named by an address, or null.
export function readLink(search, hash) {
  const params = new URLSearchParams(search);
  const anchor = (hash || '').replace(/^#/, '');
  const shownAnchor = ANCHOR.test(anchor) ? anchor : '';
  const wiki = params.get('wiki');
  if (wiki && wiki.length <= MAX_TITLE) return { wiki, anchor: shownAnchor };
  const found = DOC.exec(params.get('doc') || '');
  if (!found) return null;
  return { module: found[1], page: found[2], anchor: shownAnchor };
}

export const linkSearch = doc => (doc.wiki ? `?wiki=${encodeURIComponent(doc.wiki)}` : `?doc=${docKey(doc)}`);

// The wiki page a help page is written to, as the writer names it.
export const helpWikiTitle = (module, page) => `MFF:${module.charAt(0).toUpperCase()}${module.slice(1)}/${page}`.replace(/_/g, ' ');

// The headings that can be linked to. Those inside code blocks do not count.
export function headings(text) {
  const found = [];
  let inCode = false;
  for (const line of String(text || '').split('\n')) {
    if (/^\s*```/.test(line)) inCode = !inCode;
    const heading = !inCode && HEADING.exec(line);
    if (!heading) continue;
    const title = heading[2].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '');
    found.push({ level: heading[1].length, title, anchor: heading[3] });
  }
  return found;
}

// The headings of a page cut into parts (from the wiki).
export const partHeadings = parts => (parts || [])
  .filter(p => p.level > 0 && p.anchor && p.title)
  .map(p => ({ level: p.level, title: p.title, anchor: p.anchor }));

// The help page a wiki title is, or null: MFF:Lab/benches -> { module: 'lab', page: 'benches' }.
export function helpOfWikiTitle(title) {
  const found = /^MFF:([^/]+)\/([^/]+)$/.exec(String(title).replace(/_/g, ' '));
  if (!found || ['Developer', 'Facility'].includes(found[1])) return null;
  const module = `${found[1].charAt(0).toLowerCase()}${found[1].slice(1)}`.replace(/ /g, '_');
  const page = found[2].replace(/ /g, '_');
  return DOC.test(`${module}/${page}`) ? { module, page } : null;
}

// Where to go after saving a page: the page, or for a Notes page, its notes
// under the page they belong to.
export function afterSave(title) {
  const notes = `/${NOTES}`;
  if (!title.endsWith(notes)) return { doc: { wiki: title }, anchor: '' };
  const parent = title.slice(0, -notes.length);
  return { doc: helpOfWikiTitle(parent) || { wiki: parent }, anchor: 'facility-notes' };
}
