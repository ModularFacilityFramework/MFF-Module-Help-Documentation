// The wiki's page HTML made safe and simple, then cut into parts at its
// headings (the form core's help takes, and this module's reader draws).
//
// Kept: text, lists, tables, code, links and images (as data: URIs). Links to
// help pages become  help:<module>/<page>#<anchor>,  links to other wiki pages
// wiki:<title>#<anchor>.  Staff blocks (<div class="mff-staff">) become parts
// of their own with audience 'staff'.
const { parse, NodeType } = require('node-html-parser');
const { helpPageOf, norm } = require('./convert');

const KEEP = new Set(['p', 'br', 'hr', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'dl', 'dt', 'dd',
  'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'caption', 'pre', 'code', 'kbd', 'samp', 'var', 'blockquote',
  'b', 'strong', 'i', 'em', 'u', 's', 'del', 'ins', 'sub', 'sup', 'small', 'span', 'div', 'a', 'img', 'figure', 'figcaption']);
const DROP = new Set(['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'textarea', 'select',
  'noscript', 'template', 'svg', 'math', 'link', 'meta', 'audio', 'video', 'source', 'canvas', 'map', 'area', 'base']);
const DROP_CLASSES = ['mw-editsection', 'toc', 'catlinks', 'mff-generated', 'mff-meta', 'mw-empty-elt', 'printfooter'];
const HEADING = /^h([1-6])$/;
const ANCHOR = /^[a-z0-9-]{1,150}$/;
const IMAGE = /^data:image\/(png|jpeg|gif|webp);base64,[a-z0-9+/=]+$/i;
// node-html-parser keeps a <pre>'s inside as raw text by default, so the
// wiki's highlighted code (<pre> full of <span>s) came out as escaped HTML.
// Parse <pre> like any element; its spans are then reduced to their text.
const OPTIONS = { blockTextElements: { script: true, noscript: true, style: true } };
const parseHtml = html => parse(html, OPTIONS);

const escapeHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = s => String(s).toLowerCase().replace(/%[0-9a-f]{2}/gi, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 150);

function classes(el) {
  return String(el.getAttribute?.('class') || '').split(/\s+/).filter(Boolean);
}

// The page and anchor a wiki link points to.
function linkTarget(el, baseTitle) {
  const href = el.getAttribute('href') || '';
  if (/^(https?:|mailto:)/i.test(href) && classes(el).some(c => c === 'external' || c === 'extiw' || c.startsWith('external'))) return href;
  const hash = href.includes('#') ? decodeURIComponent(href.slice(href.indexOf('#') + 1)) : '';
  if (href.startsWith('#')) return { title: baseTitle, anchor: hash };
  if (classes(el).includes('new')) return null; // a page that does not exist
  const title = el.getAttribute('title');
  if (!title) return /^(https?:|mailto:)/i.test(href) ? href : null;
  return { title: norm(title), anchor: hash };
}

function wikiHref({ title, anchor }) {
  const help = helpPageOf(title);
  const tail = anchor ? `#${ANCHOR.test(anchor) ? anchor : slug(anchor)}` : '';
  if (help) return `help:${help.module}/${help.page}${tail}`;
  return `wiki:${encodeURIComponent(title)}${tail}`;
}

// The anchor of a heading: our own <span id> inside it, else the wiki's id.
function headingAnchor(el) {
  for (const span of el.querySelectorAll('span[id]')) {
    const id = span.getAttribute('id');
    if (ANCHOR.test(id) && !classes(span).includes('mw-headline')) return id;
  }
  const own = el.getAttribute('id') || el.querySelector('.mw-headline')?.getAttribute('id') || '';
  return slug(own) || slug(el.text);
}

// Rebuilds the HTML from an allowlist. `images(src)` gives a data: URI or null.
function clean(node, ctx) {
  if (node.nodeType === NodeType.TEXT_NODE) return escapeHtml(node.text);
  if (node.nodeType !== NodeType.ELEMENT_NODE) return '';
  const tag = (node.rawTagName || '').toLowerCase();
  const kids = () => node.childNodes.map(child => clean(child, ctx)).join('');
  if (!tag) return kids();
  if (DROP.has(tag)) return '';
  if (classes(node).some(c => DROP_CLASSES.includes(c)) || node.getAttribute('id') === 'toc') return '';
  // The page wrapper and MediaWiki 1.44+ heading wrappers.
  if (tag === 'div' && classes(node).some(c => c === 'mw-heading' || c === 'mw-parser-output')) return kids();
  if (!KEEP.has(tag)) return kids();

  const heading = HEADING.exec(tag);
  if (heading) {
    const anchor = headingAnchor(node);
    const inner = node.childNodes.map(child => clean(child, ctx)).join('');
    return `<${tag}${anchor ? ` data-anchor="${anchor}"` : ''}>${inner.replace(/<span>\s*<\/span>/g, '')}</${tag}>`;
  }
  if (tag === 'a') {
    if (classes(node).includes('mw-file-description') || classes(node).includes('image')) return kids();
    const target = linkTarget(node, ctx.title);
    if (!target) return kids();
    const href = typeof target === 'string' ? target : wikiHref(target);
    return `<a href="${escapeHtml(href)}">${kids()}</a>`;
  }
  if (tag === 'img') {
    const src = ctx.images(node.getAttribute('src') || '');
    const alt = node.getAttribute('alt') || '';
    if (!src || !IMAGE.test(src)) return alt ? `<span>[${escapeHtml(alt)}]</span>` : '';
    const size = ['width', 'height'].map(a => (/^\d{1,4}$/.test(node.getAttribute(a) || '') ? ` ${a}="${node.getAttribute(a)}"` : '')).join('');
    return `<img src="${src}" alt="${escapeHtml(alt)}"${size}>`;
  }
  if (tag === 'span') return kids(); // plain spans (nowiki and anchor wrappers) carry nothing
  let attrs = '';
  if (tag === 'th' || tag === 'td') {
    for (const a of ['colspan', 'rowspan']) {
      const v = node.getAttribute(a);
      if (/^\d{1,3}$/.test(v || '')) attrs += ` ${a}="${v}"`;
    }
  }
  if (tag === 'div' && classes(node).includes('mff-staff')) attrs = ' class="mff-staff"';
  if (tag === 'br' || tag === 'hr') return `<${tag}>`;
  return `<${tag}${attrs}>${kids()}</${tag}>`;
}

// What the writer put on a page it made: { title, updated, audience, source }.
function metaOf(root) {
  const el = root.querySelector('.mff-meta');
  if (!el) return null;
  return {
    title: el.getAttribute('data-title') || '',
    updated: el.getAttribute('data-updated') || '',
    audience: el.getAttribute('data-audience') === 'staff' ? 'staff' : 'all',
    source: el.getAttribute('data-source') || ''
  };
}

const textOf = html => parseHtml(html).text.replace(/\s+/g, ' ').trim();

// Parts: [{ anchor, level, title, audience, html, text }]. A part with level 0
// and no heading belongs to the section before it (or is the text before the
// first heading). A staff block is such a part of its own, with audience
// 'staff', so "?" shows it with its section.
function cut(cleanHtml) {
  const root = parseHtml(`<div>${cleanHtml}</div>`).firstChild;
  const parts = [];
  let current = { anchor: '', level: 0, title: '', audience: 'all', html: '' };
  const push = () => {
    if (current.html.trim() || current.title) parts.push(current);
  };
  for (const node of root.childNodes) {
    const tag = node.nodeType === NodeType.ELEMENT_NODE ? node.rawTagName.toLowerCase() : '';
    const heading = HEADING.exec(tag);
    if (heading) {
      push();
      current = { anchor: node.getAttribute('data-anchor') || '', level: Number(heading[1]), title: node.text.trim(), audience: 'all', html: node.toString() };
      continue;
    }
    if (tag === 'div' && node.getAttribute('class') === 'mff-staff') {
      push();
      const inner = node.querySelector('h1,h2,h3,h4,h5,h6');
      parts.push({
        anchor: inner?.getAttribute('data-anchor') || '',
        level: inner ? Number(inner.rawTagName[1]) : 0,
        title: inner ? inner.text.trim() : '',
        audience: 'staff',
        html: node.innerHTML
      });
      current = { anchor: '', level: 0, title: '', audience: 'all', html: '' };
      continue;
    }
    current.html += node.nodeType === NodeType.TEXT_NODE ? (node.text.trim() ? escapeHtml(node.text) : '') : node.toString();
  }
  push();
  return parts.map(p => ({ ...p, text: textOf(p.html) }));
}

// A parsed wiki page: { meta, parts }. `images(src)` maps an image source to
// a data: URI (already fetched) or null.
function readPage(title, html, images = () => null) {
  const root = parseHtml(html);
  const meta = metaOf(root);
  const cleaned = root.childNodes.map(node => clean(node, { title, images })).join('');
  return { meta, parts: cut(cleaned) };
}

// Image sources on a page, to fetch before readPage.
function imageSources(html) {
  return [...new Set(parseHtml(html).querySelectorAll('img').map(img => img.getAttribute('src')).filter(Boolean))];
}

module.exports = { readPage, imageSources, escapeHtml, slug, wikiHref };
