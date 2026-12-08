// Contents: every module with help, its pages in core's order, then the
// articles about it; with a wiki, also the developer documentation (staff)
// and the facility wiki by category. A module's pages are read when it is
// first opened.
import React, { useEffect, useRef, useState } from 'react';
import { linkButtonStyle, mutedStyle } from './ui';
import { articleId } from './docs';

const moduleStyle = { ...linkButtonStyle, display: 'block', width: '100%', padding: '3px 0', color: 'var(--ink)', fontWeight: 600 };
const pageStyle = { ...linkButtonStyle, display: 'block', width: '100%', padding: '2px 4px 2px 18px' };
const currentStyle = { ...pageStyle, background: 'var(--surface-alt)', fontWeight: 600 };
const groupStyle = { ...mutedStyle, padding: '4px 0 0 18px' };
const sectionStyle = { ...mutedStyle, fontWeight: 600, textTransform: 'uppercase', padding: '12px 0 4px', borderTop: '1px solid var(--line)', marginTop: '8px' };
const categoryStyle = { ...moduleStyle, fontWeight: 'normal' };

// Keys of the open groups that are not modules.
export const DEVELOPER_GROUP = 'wiki:developer';
export const categoryGroup = name => `wiki:category:${name}`;

// `articles`: this module's own articles (no wiki); `wikiIndex`: the wiki's
// contents ({ developer, facility }) or null.
function DocsTree({ coreApi, modules, articles, wikiIndex, current, open, onToggle, onOpen }) {
  const { api } = coreApi;
  const [pages, setPages] = useState({}); // module id -> its help pages

  const asked = useRef(new Set());

  useEffect(() => {
    for (const { id } of modules) {
      if (!open.includes(id) || asked.current.has(id)) continue;
      asked.current.add(id);
      api.get(`/user-help/${id}`)
        .then(res => setPages(prev => ({ ...prev, [id]: res.data.pages })))
        .catch(() => setPages(prev => ({ ...prev, [id]: [] }))); // no help pages
    }
  }, [api, modules, open]);

  const item = (doc, title) => {
    const here = doc.wiki ? current.wiki === doc.wiki : current.module === doc.module && current.page === doc.page;
    return (
      <button type="button" key={doc.wiki || doc.page} style={here ? currentStyle : pageStyle} aria-current={here ? 'page' : undefined}
        onClick={() => onOpen(doc)}>
        {title}
      </button>
    );
  };
  const group = (key, label, style, body) => {
    const shown = open.includes(key);
    return (
      <div key={key}>
        <button type="button" style={style} aria-expanded={shown} onClick={() => onToggle(key)}>
          <span aria-hidden="true">{shown ? '▾' : '▸'}</span> {label}
        </button>
        {shown && <div>{body()}</div>}
      </div>
    );
  };

  return (
    <nav aria-label="Contents">
      {modules.map(({ id, label }) => group(id, label, moduleStyle, () => {
        const all = pages[id] || [];
        const own = all.filter(p => articleId(p.page) === null);
        // Articles: with a wiki, the facility pages tagged for this module (from
        // core); without, this module's own. An article with no module is general.
        const about = wikiIndex
          ? all.filter(p => articleId(p.page) !== null).map(p => ({ page: p.page, title: p.title }))
          : articles.filter(a => a.modules.includes(id) || (id === 'core' && a.modules.length === 0))
            .map(a => ({ page: `article-${a.id}`, title: a.title }));
        return (
          <>
            {!pages[id] && <div style={groupStyle}>Loading...</div>}
            {own.map(p => item({ module: id, page: p.page }, p.title))}
            {about.length > 0 && <div style={groupStyle}>Articles</div>}
            {about.map(a => item({ module: id, page: a.page }, a.title))}
          </>
        );
      }))}
      {wikiIndex && wikiIndex.developer.length > 0 && (
        <>
          <div style={sectionStyle}>For staff</div>
          {group(DEVELOPER_GROUP, 'Developer documentation', moduleStyle, () => wikiIndex.developer.map(p => item({ wiki: p.title }, p.name)))}
        </>
      )}
      {wikiIndex && wikiIndex.facility.length > 0 && (
        <>
          <div style={sectionStyle}>Facility wiki</div>
          {wikiIndex.facility.map(({ category, pages: list }) => group(categoryGroup(category), category, categoryStyle,
            () => list.map(p => item({ wiki: p.title }, p.name))))}
        </>
      )}
    </nav>
  );
}
export default DocsTree;
