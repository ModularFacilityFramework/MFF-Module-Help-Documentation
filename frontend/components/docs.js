// What a documentation page is called, its address, and its headings.
// A page is { module, page }; articles are pages named "article-<id>".
// The address of a section is /help?doc=<module>/<page>#<anchor>.
export const HELP_PATH = '/help';
export const START = { module: 'core', page: 'overview' };

const DOC = /^([a-z0-9][a-z0-9_.-]{0,63})\/([a-z0-9][a-z0-9_.-]{0,149})$/;
const ANCHOR = /^[a-z0-9-]{1,150}$/;
const ARTICLE = /^article-(\d{1,15})$/;
const HEADING = /^(#{1,6})\s+(.*?)\s*\{#([a-z0-9-]+)\}\s*$/;

export const docKey = doc => `${doc.module}/${doc.page}`;
export const isDoc = value => value === null || (typeof value === 'object' && DOC.test(`${value?.module}/${value?.page}`));
export const articleId = page => { const found = ARTICLE.exec(page); return found ? Number(found[1]) : null; };

// The page and section named by an address, or null.
export function readLink(search, hash) {
  const found = DOC.exec(new URLSearchParams(search).get('doc') || '');
  if (!found) return null;
  const anchor = (hash || '').replace(/^#/, '');
  return { module: found[1], page: found[2], anchor: ANCHOR.test(anchor) ? anchor : '' };
}

export const linkSearch = doc => `?doc=${docKey(doc)}`;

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
