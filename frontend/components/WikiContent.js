// Draws a page cut into parts (from the wiki) with core's HelpContent
// (core v0.1.322). Without it, the parts' html (already cleaned by this
// module's server) is drawn here, with its help: and wiki: links handled.
import React from 'react';

const staffStyle = { borderLeft: '3px solid var(--accent)', paddingLeft: '8px', margin: '8px 0' };
const staffLabelStyle = { color: 'var(--ink-muted)', fontSize: '11px', textTransform: 'uppercase' };

function linkFrom(href) {
  if (href.startsWith('help:')) {
    const [where, anchor = ''] = href.slice(5).split('#');
    const [module, page] = where.split('/');
    return { help: { module, page, anchor } };
  }
  if (href.startsWith('wiki:')) {
    const [title, anchor = ''] = href.slice(5).split('#');
    return { wiki: { title: decodeURIComponent(title), anchor } };
  }
  return null;
}

function WikiContent({ coreApi, module, page, data, onLink, onWikiLink }) {
  const HelpContent = coreApi.ui?.HelpContent;
  if (HelpContent) return <HelpContent module={module} page={page} data={data} onLink={onLink} onWikiLink={onWikiLink} />;

  function onClick(event) {
    const a = event.target.closest?.('a');
    if (!a) return;
    const target = linkFrom(a.getAttribute('href') || '');
    if (!target) {
      if (/^https?:/i.test(a.getAttribute('href') || '')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      return;
    }
    event.preventDefault();
    if (target.help) onLink(target.help.module, target.help.page, target.help.anchor);
    else onWikiLink(target.wiki.title, target.wiki.anchor);
  }

  // The html comes from this module's own server, rebuilt from an allowlist.
  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div onClick={onClick} style={{ fontSize: '14px' }}>
      {(data.parts || []).map((part, i) => (
        <div key={i} style={part.audience === 'all' ? undefined : staffStyle}>
          {part.audience !== 'all' && <div style={staffLabelStyle}>Staff only</div>}
          {/* eslint-disable-next-line react/no-danger */}
          <div dangerouslySetInnerHTML={{ __html: part.html }} />
        </div>
      ))}
    </div>
  );
}
export default WikiContent;
