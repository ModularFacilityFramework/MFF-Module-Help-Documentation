// Contents: every module with help, its pages in core's order, then the
// articles about it. A module's pages are read when it is first opened.
import React, { useEffect, useRef, useState } from 'react';
import { linkButtonStyle, mutedStyle } from './ui';
import { articleId } from './docs';

const moduleStyle = { ...linkButtonStyle, display: 'block', width: '100%', padding: '3px 0', color: 'var(--ink)', fontWeight: 600 };
const pageStyle = { ...linkButtonStyle, display: 'block', width: '100%', padding: '2px 4px 2px 18px' };
const currentStyle = { ...pageStyle, background: 'var(--surface-alt)', fontWeight: 600 };
const groupStyle = { ...mutedStyle, padding: '4px 0 0 18px' };

function DocsTree({ coreApi, modules, articles, current, open, onToggle, onOpen }) {
  const { api } = coreApi;
  const [pages, setPages] = useState({}); // module id -> its help pages

  const asked = useRef(new Set());

  useEffect(() => {
    for (const { id } of modules) {
      if (!open.includes(id) || asked.current.has(id)) continue;
      asked.current.add(id);
      api.get(`/user-help/${id}`)
        .then(res => setPages(prev => ({ ...prev, [id]: res.data.pages.filter(p => articleId(p.page) === null) })))
        .catch(() => setPages(prev => ({ ...prev, [id]: [] }))); // no help pages
    }
  }, [api, modules, open]);

  const item = (module, page, title) => {
    const here = current.module === module && current.page === page;
    return (
      <button type="button" key={page} style={here ? currentStyle : pageStyle} aria-current={here ? 'page' : undefined}
        onClick={() => onOpen({ module, page })}>
        {title}
      </button>
    );
  };

  return (
    <nav aria-label="Contents">
      {modules.map(({ id, label }) => {
        const shown = open.includes(id);
        // An article with no module is general.
        const about = articles.filter(a => a.modules.includes(id) || (id === 'core' && a.modules.length === 0));
        return (
          <div key={id}>
            <button type="button" style={moduleStyle} aria-expanded={shown} onClick={() => onToggle(id)}>
              <span aria-hidden="true">{shown ? '▾' : '▸'}</span> {label}
            </button>
            {shown && (
              <div>
                {!pages[id] && <div style={groupStyle}>Loading...</div>}
                {(pages[id] || []).map(p => item(id, p.page, p.title))}
                {about.length > 0 && <div style={groupStyle}>Articles</div>}
                {about.map(a => item(id, `article-${a.id}`, a.title))}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
export default DocsTree;
