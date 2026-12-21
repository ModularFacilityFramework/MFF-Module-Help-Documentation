// The Knowledge base: every article, each tagged with the parts of MFF it is
// about, with core's search box over the list. An article opens to its full
// text in the same tab. Inside a part's own help only that part's articles
// show (the backend gives them to core as pages). The open article, the search
// and the sort are kept per user.
import React, { useEffect, useState } from 'react';
import { Loading, Empty, ErrorText, errorMessage, ArticleText } from './ui';

const isSlug = value => typeof value === 'string' && /^[a-z0-9][a-z0-9_-]{0,100}$/.test(value);
const iso = date => { const found = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(date || ''); return found ? `${found[3]}-${found[2]}-${found[1]}` : ''; };

function KnowledgeTab({ coreApi }) {
  const { api, usePageState, useSortedRows, useSearchedRows } = coreApi;
  const { SortHeader, SearchBox, HelpIcon } = coreApi.ui;
  const [open, setOpen] = usePageState('help.knowledge.open', '', isSlug);
  const [articles, setArticles] = useState(null);
  const [labels, setLabels] = useState({});
  const [article, setArticle] = useState(null); // the open article in full
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/help/knowledge').then(res => setArticles(res.data)).catch(err => { setArticles([]); setError(errorMessage(err)); });
    api.get('/help/modules').then(res => setLabels(Object.fromEntries(res.data.map(m => [m.id, m.label])))).catch(() => {});
  }, [api]);

  const nameOf = id => labels[id] || id.charAt(0).toUpperCase() + id.slice(1);
  const rows = (articles || []).map(a => ({ ...a, tags: a.modules.map(nameOf).join(', ') }));
  const search = useSearchedRows(rows, {
    rememberAs: 'help.knowledge.table',
    text: r => `${r.title} ${r.tags} ${r.updated} ${r.summary} ${r.text}`
  });
  const table = useSortedRows(search.rows, {
    title: r => r.title,
    tags: r => r.tags,
    updated: { value: r => iso(r.updated), type: 'date' }
  }, { rememberAs: 'help.knowledge.table' });

  // The open article's full text; one that is gone is let go without an error.
  useEffect(() => {
    if (!open) { setArticle(null); return undefined; }
    let live = true;
    setError('');
    api.get(`/help/knowledge/${open}`)
      .then(res => live && setArticle(res.data))
      .catch(err => {
        if (!live) return;
        if (err.response?.status === 404) setOpen(''); else setError(errorMessage(err));
      });
    return () => { live = false; };
  }, [api, open, setOpen]);

  if (articles === null) return <Loading />;

  if (open) {
    return (
      <div style={{ maxWidth: '60em', lineHeight: 1.5 }}>
        <div className="mff-toolbar">
          <button type="button" className="mff-btn" onClick={() => setOpen('')}>← All articles</button>
          <HelpIcon module="help" page="knowledge" label="Knowledge base" />
        </div>
        <ErrorText>{error}</ErrorText>
        {article ? (
          <>
            <h2 style={{ fontSize: '18px', margin: '8px 0' }}>{article.title}</h2>
            <p>
              {article.modules.map(id => <span key={id} className="mff-chip mff-chip-outline" style={{ marginRight: '6px' }}>{nameOf(id)}</span>)}
              {article.updated && <span style={{ color: 'var(--ink-muted)', fontSize: '12px' }}>Updated {article.updated}</span>}
            </p>
            <ArticleText coreApi={coreApi} text={article.markdown} module={article.modules[0]} page={`kb-${article.slug}`} />
          </>
        ) : !error && <Loading />}
      </div>
    );
  }

  const header = (column, label) => <SortHeader table={table} column={column} label={label}>{label}</SortHeader>;
  return (
    <div>
      <div className="mff-toolbar">
        <span>Articles about how things work and how to tune them, each tagged with the part of MFF it is about.</span>
        <HelpIcon module="help" page="knowledge" label="Knowledge base" />
      </div>
      <ErrorText>{error}</ErrorText>
      {rows.length === 0 ? <Empty>There are no articles yet.</Empty> : (
        <>
          <SearchBox search={search} placeholder="Search the articles" />
          <div className="mff-table-wrap">
            <table className="mff-table">
              <thead><tr>{header('title', 'Article')}{header('tags', 'About')}{header('updated', 'Updated')}<th>Summary</th></tr></thead>
              <tbody>
                {table.rows.map(r => (
                  <tr key={r.slug}>
                    <td><button type="button" className="mff-btn-link" onClick={() => setOpen(r.slug)}>{r.title}</button></td>
                    <td>{r.modules.map(id => <span key={id} className="mff-chip mff-chip-outline" style={{ marginRight: '4px' }}>{nameOf(id)}</span>)}</td>
                    <td>{r.updated}</td>
                    <td>{r.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

export default KnowledgeTab;
