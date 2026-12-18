// Answers to "Was this useful?" and problem reports. Shown, and served, only
// for people with the "feedback" page.
import React, { useCallback, useEffect, useState } from 'react';
import { Loading, Empty, ErrorText, errorMessage } from './ui';

const KIND_LABELS = { problem: 'Problem', useful: 'Useful', not_useful: 'Not useful' };
const FILTERS = { open: 'Problems to deal with', problems: 'All problems', all: 'Everything' };

function FeedbackTab({ coreApi }) {
  const { api, usePageState, useSortedRows, useSearchedRows, dates } = coreApi;
  const { SortHeader, SearchBox } = coreApi.ui;
  const { HelpIcon, HelpTip } = coreApi.ui;
  const [rows, setRows] = useState(null);
  const [filter, setFilter] = usePageState('help.feedback.filter', 'open', Object.keys(FILTERS));
  const [error, setError] = useState('');

  const load = useCallback(() => api.get('/help/feedback')
    .then(res => setRows(res.data))
    .catch(err => { setRows([]); setError(errorMessage(err)); }), [api]);
  useEffect(() => { load(); }, [load]);

  const shown = (rows || []).filter(r => filter === 'all'
    || (r.kind === 'problem' && (filter === 'problems' || !r.handled_at)));
  const search = useSearchedRows(shown, { rememberAs: 'help.feedback.table' });
  const table = useSortedRows(search.rows, {
    date: { value: r => r.created_at, type: 'date' },
    where: r => `${r.module_id}/${r.page}`,
    kind: r => KIND_LABELS[r.kind],
    message: r => r.message,
    from: r => r.from,
    done: { value: r => r.handled_at, type: 'date' }
  }, { rememberAs: 'help.feedback.table' });

  function mark(row, handled) {
    setError('');
    api.put(`/help/feedback/${row.id}`, { handled }).then(load).catch(err => setError(errorMessage(err)));
  }

  if (rows === null) return <Loading />;

  const header = (column, label) => <SortHeader table={table} column={column} label={label}>{label}</SortHeader>;
  return (
    <div>
      <div className="mff-toolbar">
        <label>Show{' '}
          <select className="mff-input" value={filter} onChange={e => setFilter(e.target.value)}>
            {Object.entries(FILTERS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
        <HelpTip module="help" tab="feedback" tipKey="show" />
        <HelpIcon module="help" page="feedback" label="Feedback" />
      </div>
      <ErrorText>{error}</ErrorText>
      {shown.length === 0 ? <Empty>Nothing to show.</Empty> : (
        <>
        <SearchBox search={search} placeholder="Search the feedback" />
        <div className="mff-table-wrap">
          <table className="mff-table">
            <thead><tr>
              {header('date', 'Date')}{header('where', 'Help page')}{header('kind', 'Answer')}
              {header('message', 'Message')}{header('from', 'From')}{header('done', 'Done')}
            </tr></thead>
            <tbody>
              {table.rows.map(r => (
                <tr key={r.id}>
                  <td>{dates.formatDateTime(r.created_at)}</td>
                  <td>{r.module_id} / {r.page}</td>
                  <td>{KIND_LABELS[r.kind]}</td>
                  <td style={{ whiteSpace: 'pre-wrap' }}>{r.message}</td>
                  <td>{r.from}</td>
                  <td>
                    {r.kind === 'problem' && (r.handled_at
                      ? <>{dates.formatDate(r.handled_at)}{' '}<button type="button" className="mff-btn mff-btn-small" onClick={() => mark(r, false)}>Reopen</button></>
                      : <button type="button" className="mff-btn mff-btn-small" onClick={() => mark(r, true)}>Mark done</button>)}
                  </td>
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
export default FeedbackTab;
