// One documentation page in full: links to its sections, the text, and the
// feedback buttons.
// - Help pages come from core (GET /user-help/<module>/page/<page>): Markdown
//   from the docs, or parts from MFF's copy of the wiki (with its Notes).
// - Facility wiki pages (not MFF help) come from this module (GET /help/wiki/page).
// With a wiki, people with "Edit wiki" can edit the facility's pages; the pages
// that come from MFF's documentation are read-only (their Notes page is not).
import React, { useEffect, useState } from 'react';
import PageFeedback from './PageFeedback';
import WikiContent from './WikiContent';
import { articleId, headings, partHeadings, docKey, helpWikiTitle, NOTES } from './docs';
import { linkButtonStyle, buttonStyle, mutedStyle, Loading, ErrorText, errorMessage, ArticleText } from './ui';

const tocStyle = { border: '1px solid var(--line)', borderRadius: '4px', padding: '8px 12px', marginBottom: '12px', fontSize: '13px' };
const tocRow = level => ({ display: 'flex', gap: '8px', alignItems: 'baseline', padding: `2px 0 2px ${Math.max(0, level - 2) * 14}px` });
const copyStyle = { ...buttonStyle, padding: '0 6px', fontSize: '11px', color: 'var(--ink-muted)' };
const actionsStyle = { display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '0 0 12px' };

function request(api, doc, wikiMode) {
  if (doc.wiki) {
    return api.get('/help/wiki/page', { params: { title: doc.wiki } }).then(({ data }) => ({
      title: data.name,
      data: { title: data.name, updated: data.updated, parts: data.parts },
      about: () => [
        data.categories.filter(c => c !== 'Staff only').join(', ') || 'Facility wiki',
        data.updated && `Updated ${data.updated}`,
        data.staff && 'Staff only'
      ],
      editTitle: data.locked ? null : data.title,
      fromDocs: !!data.locked,
      notesTitle: data.title.startsWith('MFF:Developer/') ? `${data.title}/${NOTES}` : null
    }));
  }
  const { module, page } = doc;
  const article = articleId(page); // a wiki article tagged for a module, or null
  // An article's wiki title, to edit it (none if it cannot be found).
  const articleTitle = wikiMode && article !== null
    ? api.get('/help/wiki/title', { params: { pageid: article } }).then(res => (res.data.locked ? null : res.data.title)).catch(() => null)
    : Promise.resolve(null);
  return Promise.all([api.get(`/user-help/${module}/page/${page}`), articleTitle]).then(([{ data }, title]) => ({
    title: data.title,
    data,
    about: () => [data.updated && `Updated ${data.updated}`, data.staff && 'Staff only'],
    editTitle: wikiMode && article !== null ? title : null,
    fromDocs: wikiMode && article === null,
    notesTitle: wikiMode && article === null ? `${helpWikiTitle(module, page)}/${NOTES}` : null
  }));
}

// `onLoaded(key)` is called once the page's text is on screen; `onGone` when
// there is no such page for this person. `wiki` is the wiki status (or null),
// `onEdit(title)` opens the editor.
function DocsPage({ coreApi, doc, moduleLabel, onOpen, onLoaded, onGone, linkTo, wiki, onEdit }) {
  const { api } = coreApi;
  const key = docKey(doc);
  const wikiMode = !!wiki?.enabled;
  const [loaded, setLoaded] = useState(null); // { key, title, data, about, editTitle, notesTitle }
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(null); // the anchor last copied

  useEffect(() => {
    let live = true;
    setError('');
    setCopied(null);
    request(api, doc, wikiMode)
      .then(result => live && setLoaded({ ...result, key }))
      .catch(err => {
        if (!live) return;
        if (err.response?.status === 404) onGone(); else setError(errorMessage(err));
      });
    return () => { live = false; };
    // `doc` is described by `key`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [api, key, wikiMode, onGone]);

  const ready = loaded?.key === key;
  const contents = !ready ? [] : (loaded.data.parts ? partHeadings(loaded.data.parts) : headings(loaded.data.markdown));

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
  const openHelp = (toModule, toPage, anchor) => onOpen({ module: toModule, page: toPage }, anchor || '');
  const openWiki = (title, anchor) => onOpen({ wiki: title }, anchor || '');
  const where = doc.wiki ? null : moduleLabel(doc.module);
  const hasNotes = loaded.data.parts?.some(p => p.anchor === 'facility-notes');
  const mayEdit = !!wiki?.mayEdit;

  return (
    <article>
      <h2 style={{ fontSize: '20px', margin: '0 0 4px' }}>{loaded.title}</h2>
      <p style={mutedStyle}>
        {[where, ...loaded.about(moduleLabel)].filter(Boolean).join(' · ')} {copyButton('', 'Copy a link to this page')}
      </p>
      {mayEdit && loaded.fromDocs && (
        <p style={mutedStyle}>This page comes from the MFF documentation and is replaced at each update, so it cannot be edited here. Facility notes can be added below it.</p>
      )}
      {mayEdit && (loaded.editTitle || loaded.notesTitle) && (
        <div style={actionsStyle}>
          {loaded.editTitle && <button type="button" style={buttonStyle} onClick={() => onEdit(loaded.editTitle)}>Edit this page</button>}
          {loaded.notesTitle && (
            <button type="button" style={buttonStyle} onClick={() => onEdit(loaded.notesTitle)}>
              {hasNotes ? 'Edit the facility notes' : 'Add facility notes'}
            </button>
          )}
        </div>
      )}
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
      {loaded.data.parts
        ? <WikiContent coreApi={coreApi} module={doc.wiki ? 'wiki' : doc.module} page={doc.wiki || doc.page} data={loaded.data}
          onLink={openHelp} onWikiLink={openWiki} />
        : <ArticleText coreApi={coreApi} text={loaded.data.markdown} module={doc.module} page={doc.page} onLink={openHelp} />}
      {!doc.wiki && <PageFeedback key={key} coreApi={coreApi} module={doc.module} page={doc.page} />}
    </article>
  );
}
export default DocsPage;
