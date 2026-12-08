// The Wiki tab, for those given the "wiki" page on core's Access page, once a
// wiki is set up: how MFF's documentation was last written to the wiki (by
// Update all or "Write again"), what failed, "Write again", and the edits saved
// through MFF.
import React, { useCallback, useEffect, useState } from 'react';
import {
  wrapperStyle, tableStyle, theadStyle, thStyle, tdStyle, toolbarStyle, primaryButtonStyle, mutedStyle, Loading, Empty, ErrorText, errorMessage
} from './ui';

const REASONS = { update: 'Update', 'write-again': 'Write again' };
const POLL_MS = 5000;
const NoHelp = () => null;
const sectionTitle = { fontSize: '15px', margin: '16px 0 6px' };

function Failed({ coreApi, rows }) {
  const { useSortedRows } = coreApi;
  const { SortHeader } = coreApi.ui;
  const table = useSortedRows(rows, { item: r => r.item, error: r => r.error }, { rememberAs: 'help.wiki.failed' });
  const header = (column, label) => <SortHeader table={table} column={column} label={label} style={thStyle}>{label}</SortHeader>;
  return (
    <div style={wrapperStyle}>
      <table style={tableStyle}>
        <thead style={theadStyle}><tr>{header('item', 'File or page')}{header('error', 'What went wrong')}</tr></thead>
        <tbody>{table.rows.map((r, i) => <tr key={i}><td style={tdStyle}>{r.item}</td><td style={tdStyle}>{r.error}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

function Edits({ coreApi, rows }) {
  const { useSortedRows, dates } = coreApi;
  const { SortHeader } = coreApi.ui;
  const table = useSortedRows(rows, {
    saved: { value: r => r.saved_at, type: 'date' },
    title: r => r.title,
    by: r => r.by,
    summary: r => r.summary,
    kind: r => (r.created_page ? 'New page' : 'Change')
  }, { rememberAs: 'help.wiki.edits', defaultSort: { column: 'saved', direction: 'desc' } });
  const header = (column, label) => <SortHeader table={table} column={column} label={label} style={thStyle}>{label}</SortHeader>;
  return (
    <div style={wrapperStyle}>
      <table style={tableStyle}>
        <thead style={theadStyle}><tr>
          {header('saved', 'Saved')}{header('title', 'Page')}{header('kind', 'Kind')}{header('by', 'By')}{header('summary', 'What changed')}
        </tr></thead>
        <tbody>{table.rows.map(r => (
          <tr key={r.id}>
            <td style={tdStyle}>{dates.formatDateTime(r.saved_at)}</td>
            <td style={tdStyle}>{r.title}</td>
            <td style={tdStyle}>{r.created_page ? 'New page' : 'Change'}</td>
            <td style={tdStyle}>{r.by}</td>
            <td style={tdStyle}>{r.summary}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

function WikiTab({ coreApi }) {
  const { api, dates } = coreApi;
  const HelpIcon = coreApi.ui.HelpIcon || NoHelp;
  const HelpTip = coreApi.ui.HelpTip || NoHelp;
  const [status, setStatus] = useState(null);
  const [edits, setEdits] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(() => Promise.all([
    api.get('/help/wiki/status').then(res => setStatus(res.data)),
    api.get('/help/wiki/edits').then(res => setEdits(res.data)).catch(() => setEdits([]))
  ]).catch(err => setError(errorMessage(err))), [api]);
  useEffect(() => { load(); }, [load]);

  // While writing, look again every few seconds.
  const running = !!status?.writer?.running;
  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => api.get('/help/wiki/status').then(res => setStatus(res.data)).catch(() => {}), POLL_MS);
    return () => clearInterval(timer);
  }, [api, running]);

  function writeAgain() {
    setError('');
    api.post('/help/wiki/write-again').then(load).catch(err => setError(errorMessage(err)));
  }

  if (!status && !error) return <Loading />;
  if (!status) {
    // The status could not be read: still offer the button (the server decides).
    return (
      <div>
        <div style={toolbarStyle}>
          <button type="button" style={primaryButtonStyle} onClick={writeAgain}>Write again</button>
          <HelpIcon module="help" page="wiki" anchor="write-again" label="Write again" />
        </div>
        <ErrorText>{error}</ErrorText>
      </div>
    );
  }
  const last = status.writer?.last;
  const failure = running ? null : status.writer?.lastFailure;
  const whyNot = running ? '' : !status.writes ? 'Writing to the wiki is turned off on this MFF (MODULE_HELP_WIKI_WRITE=off).'
    : !status.mayWrite ? 'Nothing can be written while viewing as someone else.' : '';
  const counts = last && [
    `${last.created} created`, `${last.written} updated`, `${last.moved} moved`, `${last.deleted} deleted`, `${last.unchanged} unchanged`
  ].join(', ');

  return (
    <div>
      <div style={toolbarStyle}>
        <button type="button" style={primaryButtonStyle} disabled={running || !status.mayWrite} onClick={writeAgain}>
          {running ? 'Writing...' : 'Write again'}
        </button>
        <HelpTip module="help" tab="wiki" tipKey="write_again" />
        <HelpIcon module="help" page="wiki" anchor="write-again" label="Write again" />
      </div>
      {whyNot && <p style={mutedStyle}>{whyNot}</p>}
      <ErrorText>{error}</ErrorText>
      {status.writerError && <ErrorText>{status.writerError}</ErrorText>}
      {failure && (
        <ErrorText>
          The run of {dates.formatDateTime(failure.finishedAt)} (by {REASONS[failure.reason] || failure.reason}{failure.by ? `, ${failure.by}` : ''}) stopped: {failure.error} Press Write again.
        </ErrorText>
      )}
      <h3 style={sectionTitle}>Documentation written to the wiki</h3>
      {!last ? <Empty>The documentation has not been written to the wiki yet. It is written by Update all, or now with Write again.</Empty> : (
        <>
          <p style={{ fontSize: '13px', margin: '0 0 6px' }}>
            Last run: {dates.formatDateTime(last.finishedAt || last.startedAt)}, by {REASONS[last.reason] || last.reason}{last.by ? ` (${last.by})` : ''}.
            {' '}{counts}. {last.failed.length ? `${last.failed.length} failed.` : 'Nothing failed.'}
          </p>
          {last.commit && <p style={mutedStyle}>Documentation version: {last.commit.slice(0, 10)}</p>}
          {last.failed.length > 0 && <Failed coreApi={coreApi} rows={last.failed} />}
        </>
      )}
      <h3 style={sectionTitle}>MFF's copy of the wiki</h3>
      <p style={{ fontSize: '13px', margin: 0 }}>
        {status.pages} pages, last read {status.lastRefresh ? dates.formatDateTime(status.lastRefresh) : 'never'}.
        {' '}{status.reachable === false ? 'The wiki cannot be reached just now: readers see this copy.' : ''}
      </p>
      {status.error && <p style={mutedStyle}>{status.error}</p>}
      <h3 style={sectionTitle}>Edits saved in MFF</h3>
      {edits === null ? <Loading /> : edits.length === 0 ? <Empty>No page has been saved through MFF yet.</Empty> : <Edits coreApi={coreApi} rows={edits} />}
    </div>
  );
}
export default WikiTab;
