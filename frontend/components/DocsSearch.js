// Search results: core's help pages (by section) and the facility's articles.
import React, { useEffect, useState } from 'react';
import { wrapperStyle, tableStyle, theadStyle, thStyle, tdStyle, linkButtonStyle, mutedStyle, ErrorText, errorMessage } from './ui';
import { articleId } from './docs';

function Results({ coreApi, rows, moduleLabel, onOpen }) {
  const { useSortedRows } = coreApi;
  const { SortHeader } = coreApi.ui;
  const table = useSortedRows(rows, {
    module: r => moduleLabel(r.module),
    title: r => r.title,
    heading: r => r.heading,
    snippet: r => r.snippet
  }, { rememberAs: 'help.read.results' });
  const header = (column, label) => <SortHeader table={table} column={column} label={label} style={thStyle}>{label}</SortHeader>;
  return (
    <div style={wrapperStyle}>
      <table style={tableStyle}>
        <thead style={theadStyle}><tr>
          {header('module', 'Module')}{header('title', 'Page')}{header('heading', 'Section')}{header('snippet', 'Text found')}
        </tr></thead>
        <tbody>
          {table.rows.map(r => (
            <tr key={`${r.module}/${r.page}/${r.anchor || ''}/${r.heading || ''}/${r.snippet || ''}`}>
              <td style={tdStyle}>{moduleLabel(r.module)}</td>
              <td style={tdStyle}>
                <button type="button" style={linkButtonStyle} onClick={() => onOpen({ module: r.module, page: r.page }, r.anchor || '')}>{r.title}</button>
              </td>
              <td style={tdStyle}>{r.heading}</td>
              <td style={tdStyle}>{r.snippet}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DocsSearch({ coreApi, query, moduleLabel, onOpen }) {
  const { api } = coreApi;
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let live = true;
    setError('');
    const wait = setTimeout(() => {
      Promise.all([
        // An older core has no help search.
        api.get('/user-help/_search', { params: { q: query } }).then(res => res.data.results).catch(() => []),
        api.get('/help/articles', { params: { q: query } }).then(res => res.data)
      ]).then(([pages, articles]) => live && setRows([
        ...pages.filter(r => articleId(r.page) === null),
        ...articles.map(a => ({ module: a.modules[0] || 'core', page: `article-${a.id}`, title: a.title, heading: '', snippet: '' }))
      ])).catch(err => live && setError(errorMessage(err)));
    }, 300);
    return () => { live = false; clearTimeout(wait); };
  }, [api, query]);

  return (
    <div>
      <h2 style={{ fontSize: '16px', marginTop: 0 }}>Search results{rows ? ` (${rows.length})` : ''}</h2>
      <ErrorText>{error}</ErrorText>
      {rows === null && !error && <p style={mutedStyle}>Searching...</p>}
      {rows && rows.length === 0 && <p style={mutedStyle}>Nothing matches your search.</p>}
      {rows && rows.length > 0 && <Results coreApi={coreApi} rows={rows} moduleLabel={moduleLabel} onOpen={onOpen} />}
    </div>
  );
}
export default DocsSearch;
