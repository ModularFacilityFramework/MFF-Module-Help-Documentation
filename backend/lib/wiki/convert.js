// Turns a documentation file (Markdown) into a wiki page (wikitext) with
// pandoc, and names the page:
//   docs/help/<module>/<page>.md  ->  MFF:<Module>/<page>        (user help)
//   docs/<file>.md                ->  MFF:Developer/<file>       (staff only)
//   docs/help/README.md           ->  MFF:Developer/User-help-writing-guide
// Section anchors ({#id}) stay as fixed anchors, staff blocks become
// <div class="mff-staff">, and links between docs point to their wiki pages.
const { execFile } = require('child_process');
const path = require('path');

// Bump when the conversion changes, so the next run writes every page again.
const CONVERTER_VERSION = '2'; // 2: the notice no longer says "do not edit"
const PANDOC_TIMEOUT_MS = 30000;
const MODULE = /^[a-z0-9][a-z0-9_.-]{0,63}$/;
const PAGE = /^[a-z0-9][a-z0-9_.-]{0,149}$/;
const RESERVED = ['developer', 'facility'];
const STAFF_CATEGORY = 'Staff only';
const NOTES = 'Notes';

const capital = s => s.charAt(0).toUpperCase() + s.slice(1);
// A title as the wiki writes it: underscores are spaces.
const norm = title => String(title).replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
const helpTitle = (module, page) => norm(`MFF:${capital(module)}/${page}`);
const devTitle = name => norm(`MFF:Developer/${name}`);

// Which wiki page a file in docs/ becomes; null for files that are not written.
function titleOf(file) {
  const parts = file.split('/');
  if (parts[0] !== 'docs' || !file.endsWith('.md')) return null;
  if (parts.length === 2) return devTitle(parts[1].slice(0, -3));
  if (parts.length === 3 && parts[1] === 'help' && parts[2] === 'README.md') return devTitle('User-help-writing-guide');
  if (parts.length !== 4 || parts[1] !== 'help') return null;
  const [, , module, name] = parts;
  const page = name.slice(0, -3);
  if (!MODULE.test(module) || RESERVED.includes(module) || !PAGE.test(page) || page === 'tips') return null;
  return helpTitle(module, page);
}

// The help page a wiki title is, or null: MFF:Lab/benches -> { module: 'lab', page: 'benches' }.
function helpPageOf(title) {
  const found = /^MFF:([^/]+)\/([^/]+)$/.exec(norm(title));
  if (!found) return null;
  const module = found[1].charAt(0).toLowerCase() + found[1].slice(1).replace(/ /g, '_');
  const page = found[2].replace(/ /g, '_');
  if (!MODULE.test(module) || RESERVED.includes(module) || !PAGE.test(page)) return null;
  return { module, page };
}

function frontMatter(text) {
  const found = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  if (!found) return { meta: {}, body: text };
  const meta = {};
  for (const line of found[1].split(/\r?\n/)) {
    const pair = /^([a-z_]+):\s*(.*?)\s*$/i.exec(line);
    if (pair) meta[pair[1].toLowerCase()] = pair[2].replace(/^["']|["']$/g, '');
  }
  return { meta, body: text.slice(found[0].length) };
}

const firstHeading = body => (/^#{1,6}\s+(.*?)\s*(\{#[^}]*\})?\s*$/m.exec(body) || [])[1];

// Link targets in Markdown, rewritten to wiki titles:
//   lab/benches#x  -> MFF:Lab/benches#x
//   MFF-Core_api.md#y, docs/MFF-Core_api.md, ../MFF-Core_api.md -> MFF:Developer/MFF-Core_api#y
function rewriteTarget(target) {
  const [where, anchor] = target.split('#');
  const tail = anchor ? `#${anchor}` : '';
  const help = /^([a-z0-9][a-z0-9_.-]{0,63})\/([a-z0-9][a-z0-9_.-]{0,149})$/.exec(where);
  if (help && !where.endsWith('.md') && !RESERVED.includes(help[1])) return helpTitle(help[1], help[2]) + tail;
  const dev = /^(?:\.\.\/|\.\/|docs\/)?([A-Za-z0-9_.-]+)\.md$/.exec(where);
  if (dev) return devTitle(dev[1]) + tail;
  if (/^help\/README\.md$/.test(where)) return devTitle('User-help-writing-guide') + tail;
  return null;
}

// Outside code: links rewritten, staff comments made into divs.
function prepare(body) {
  const out = [];
  let fence = null;
  let staffOpen = false;
  for (const line of body.replace(/\r\n?/g, '\n').split('\n')) {
    const fenceMark = /^\s*(```+|~~~+)/.exec(line);
    if (fence) {
      if (fenceMark && fenceMark[1][0] === fence[0] && fenceMark[1].length >= fence.length) fence = null;
      out.push(line);
      continue;
    }
    if (fenceMark) { fence = fenceMark[1]; out.push(line); continue; }
    const mark = line.trim();
    if (mark === '<!-- staff -->') { if (!staffOpen) { out.push('', '::: {.mff-staff}'); staffOpen = true; } continue; }
    if (mark === '<!-- /staff -->') { if (staffOpen) { out.push(':::', ''); staffOpen = false; } continue; }
    out.push(line.replace(/\]\(([^)\s]+)\)/g, (all, target) => {
      const title = rewriteTarget(target);
      return title ? `](${title.replace(/ /g, '_')})` : all;
    }));
  }
  if (staffOpen) out.push(':::'); // an unclosed block hides the rest, as in the app
  return out.join('\n');
}

function pandoc(markdown) {
  return new Promise((resolve, reject) => {
    const child = execFile('pandoc', ['-f', 'markdown-auto_identifiers-raw_html-smart+lists_without_preceding_blankline', '-t', 'mediawiki', '--wrap=none'],
      { timeout: PANDOC_TIMEOUT_MS, maxBuffer: 20 * 1024 * 1024 },
      (err, stdout, stderr) => (err ? reject(new Error(`pandoc: ${stderr || err.message}`.slice(0, 500))) : resolve(stdout)));
    child.stdin.end(markdown);
  });
}

// What pandoc leaves that the wiki would read as its own markup: templates,
// signatures and magic words in the text, and markup inside inline code.
function protect(wikitext) {
  return wikitext.split(/(<pre>[\s\S]*?<\/pre>)/).map((chunk, i) => {
    if (i % 2 === 1) return chunk;
    return chunk
      .replace(/\{\{/g, '&#123;&#123;').replace(/\}\}/g, '&#125;&#125;')
      .replace(/~~~/g, '&#126;~~')
      .replace(/__([A-Z]+)__/g, '&#95;_$1__')
      .replace(/<code>([\s\S]*?)<\/code>/g, (all, inner) => `<code><nowiki>${inner}</nowiki></code>`)
      // Anchors go inside their heading, so the heading is the section start.
      .replace(/<span id="([a-z0-9-]+)"><\/span>\n(=+) /g, '$2 <span id="$1"></span>');
  }).join('');
}

const escapeAttr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// { title, wikitext } for one file. `file` is its path in the repo (docs/...).
async function convert(file, text) {
  const title = titleOf(file);
  if (!title) throw new Error(`${file} is not written to the wiki.`);
  const { meta, body } = frontMatter(text);
  const developer = title.startsWith('MFF:Developer/');
  const shownTitle = meta.title || firstHeading(body) || path.basename(file, '.md');
  const staff = developer || meta.audience === 'staff';
  const updated = /^\d{2}\/\d{2}\/\d{4}$/.test(meta.updated || '') ? meta.updated : '';
  const converted = protect(await pandoc(prepare(body)));
  const notice = developer
    ? 'This page is written by MFF from its developer documentation. A change made here is kept: updates leave the page as it is until the documentation says the same.'
    : `This page is written by MFF from its user help. A change made here is kept: updates leave the page as it is until the help says the same. Notes about how things are done at this facility go on [[${title}/${NOTES}]].`;
  const wikitext = [
    `<div class="mff-meta" data-title="${escapeAttr(shownTitle)}" data-updated="${updated}" data-audience="${staff ? 'staff' : 'all'}" data-source="${escapeAttr(file)}"></div>`,
    `<div class="mff-generated">${notice}</div>`,
    '',
    converted.trim(),
    '',
    staff ? `[[Category:${STAFF_CATEGORY}]]` : ''
  ].join('\n').trim() + '\n';
  return { title, wikitext };
}

module.exports = {
  CONVERTER_VERSION, STAFF_CATEGORY, NOTES, MODULE, PAGE,
  norm, titleOf, helpPageOf, helpTitle, devTitle, frontMatter, convert, pandoc, protect, prepare
};
