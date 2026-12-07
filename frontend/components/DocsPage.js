// One documentation page in full: links to its sections, the text, and the
// feedback buttons. Help pages come from core; articles from this module, so
// that every article is readable here.
import React, { useEffect, useState } from 'react';
import PageFeedback from './PageFeedback';
import { articleId, headings, docKey } from './docs';
import { CATEGORY_LABELS, linkButtonStyle, buttonStyle, mutedStyle, Loading, ErrorText, errorMessage, ArticleText } from './ui';

const tocStyle = { border: '1px solid var(--line)', borderRadius: '4px', padding: '8px 12px', marginBottom: '12px', fontSize: '13px' };
const tocRow = level => ({ display: 'flex', gap: '8px', alignItems: 'baseline', padding: `2px 0 2px ${Math.max(0, level - 2) * 14}px` });
const copyStyle = { ...buttonStyle, padding: '0 6px', fontSize: '11px', color: 'var(--ink-muted)' };

// `onLoaded(key)` is called once the page's text is on screen; `onGone` when
// there is no such page for this person.
function DocsPage({ coreApi, doc, moduleLabel, onOpen, onLoaded, onGone, linkTo }) {
  const { api, dates } = coreApi;
  const key = docKey(doc);
  const [loaded, setLoaded] = useState(null); // { key, title, text, about }
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(null); // the anchor last copied
  const { module, page } = doc;

  useEffect(() => {
    let live = true;
    setError('');
    setCopied(null);
    const id = articleId(page);
    const request = id === null
      ? api.get(`/user-help/${module}/page/${page}`).then(({ data }) => ({
        title: data.title,
        text: data.markdown,
        about: () => [data.updated && `Updated ${data.updated}`]
      }))
      : api.get(`/help/articles/${id}`).then(({ data }) => ({
        title: data.title,
        text: data.body,
        about: label => [
          CATEGORY_LABELS[data.category],
          data.modules.map(label).join(', ') || 'General',
          `Updated ${dates.formatDate(data.updated_at)}`,
          data.audience === 'staff' && 'Staff only'
        ]
      }));
    request
      .then(result => live && setLoaded({ ...result, key: `${module}/${page}` }))
      .catch(err => {
        if (!live) return;
        if (err.response?.status === 404) onGone(); else setError(errorMessage(err));
      });
    return () => { live = false; };
  }, [api, dates, module, page, onGone]);

  const ready = loaded?.key === key;
  const contents = ready ? headings(loaded.text) : [];

  useEffect(() => {
    if (ready) onLoaded(key);
  }, [ready, key, onLoaded]);

  // Without a secure address the browser cannot copy; show the link instead.
  function copy(anchor) {
    const url = linkTo(doc, anchor);
    const shown = () => window.prompt('Link', url);
    if (!navigator.clipboard) { shown(); return; }
    navigator.clipboard.writeText(url).then(() => setCopied(anchor), shown);
  }

  if (error) return <ErrorText>{error}</ErrorText>;
  if (!ready) return <Loading />;

  const copyButton = (anchor, label) => (
    <button type="button" style={copyStyle} aria-label={label} title={label} onClick={() => copy(anchor)}>
      {copied === anchor ? 'Link copied' : 'Copy link'}
    </button>
  );

  return (
    <article>
      <h2 style={{ fontSize: '20px', margin: '0 0 4px' }}>{loaded.title}</h2>
      <p style={mutedStyle}>
        {[moduleLabel(module), ...loaded.about(moduleLabel)].filter(Boolean).join(' · ')} {copyButton('', 'Copy a link to this page')}
      </p>
      {contents.length > 0 && (
        <nav aria-label="On this page" style={tocStyle}>
          <strong>On this page</strong>
          {contents.map(h => (
            <div key={h.anchor} style={tocRow(h.level)}>
              <button type="button" style={linkButtonStyle} onClick={() => onOpen(doc, h.anchor)}>{h.title}</button>
              {copyButton(h.anchor, `Copy a link to ${h.title}`)}
            </div>
          ))}
        </nav>
      )}
      <ArticleText coreApi={coreApi} text={loaded.text} module={module} page={page}
        onLink={(toModule, toPage, anchor) => onOpen({ module: toModule, page: toPage }, anchor || '')} />
      <PageFeedback key={key} coreApi={coreApi} module={module} page={page} />
    </article>
  );
}
export default DocsPage;
