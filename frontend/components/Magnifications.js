// The magnification table: one block per magnification, one line per hole size.
import React from 'react';
import { useEntries } from './CryoemForm';
import { Loading, Empty, ErrorText } from './ui';

const NUMBERS = [
  ['pixel_size', 'Pixel size (Å)', '0.001'],
  ['field_of_view', 'Field of view (nm²)', '0.01'],
  ['total_dose', 'Total dose (e/Å²)', '0.01']
];
const HOLES = [
  ['hole_size', 'Hole size (µm)', '0.01'],
  ['shots_center', 'Shots centre', '1'],
  ['movies_per_hour_center', 'Movies/hour centre', '1'],
  ['shots_sides', 'Shots sides', '1'],
  ['movies_per_hour_sides', 'Movies/hour sides', '1']
];
const emptyHole = () => Object.fromEntries(HOLES.map(([column]) => [column, '']));
const isDraft = value => value === null
  || (typeof value === 'object' && typeof value.magnification === 'string' && Array.isArray(value.holeSizes));
const smallInput = { width: '9em' };

// Hole columns sort a magnification by its smallest value in that column.
const smallest = (row, column) => (row.holeSizes.length ? Math.min(...row.holeSizes.map(h => Number(h[column]))) : null);

function Magnifications({ coreApi, canWrite }) {
  const { useSortedRows, useSearchedRows } = coreApi;
  const { SortHeader, TagPicker, HelpTip, Dialog, SearchBox } = coreApi.ui;
  const form = useEntries(coreApi, '/help/cryoem/magnifications', 'help.cryoem.magnificationDraft', isDraft);
  const { rows, draft } = form;

  const columns = {
    magnification: r => r.magnification,
    tag: r => r.tag
  };
  for (const [column] of NUMBERS) columns[column] = { value: r => r[column], type: 'number' };
  for (const [column] of HOLES) columns[column] = { value: r => smallest(r, column), type: 'number' };
  // The hole sizes sit one level deeper, so say what to search.
  const search = useSearchedRows(rows || [], {
    rememberAs: 'help.cryoem.magnifications',
    text: r => [r.magnification, r.tag, ...NUMBERS.map(([column]) => r[column]),
      ...r.holeSizes.flatMap(h => HOLES.map(([column]) => h[column]))].join(' ')
  });
  const table = useSortedRows(search.rows, columns, { rememberAs: 'help.cryoem.magnifications', defaultSort: { column: 'magnification', direction: 'asc' } });

  if (rows === null) return <Loading />;

  const setHole = (i, patch) => form.set({ holeSizes: draft.holeSizes.map((h, n) => (n === i ? { ...h, ...patch } : h)) });
  const startNew = () => form.open({ id: null, magnification: '', core_tag_id: null, pixel_size: '', field_of_view: '', total_dose: '', holeSizes: [emptyHole()] });
  const edit = r => form.open({ ...r, holeSizes: r.holeSizes.length ? r.holeSizes : [emptyHole()] });
  const header = (column, label) => (
    <SortHeader key={column} table={table} column={column} label={label}>
      <HelpTip module="help" tab="cryoem" tipKey={column}>{label}</HelpTip>
    </SortHeader>
  );
  const number = (value, onChange, step, label, required) => (
    <input type="number" min="0" step={step} className="mff-input" style={smallInput} required={required} aria-label={label}
      value={value} onChange={e => onChange(e.target.value)} />
  );

  return (
    <div>
      {canWrite && <div className="mff-toolbar"><button type="button" className="mff-btn mff-btn-primary" onClick={startNew}>Add magnification</button></div>}
      {!draft && <ErrorText>{form.error}</ErrorText>}

      {canWrite && draft && (
        <Dialog title={draft.id ? 'Edit magnification' : 'Add magnification'} width={960} onClose={form.cancel}
          actions={(
            <>
              <button type="submit" form="help-magnification-form" className="mff-btn mff-btn-primary" disabled={form.saving}>{form.saving ? 'Saving...' : 'Save magnification'}</button>
              <button type="button" className="mff-btn" disabled={form.saving} onClick={form.cancel}>Cancel</button>
            </>
          )}>
          <ErrorText>{form.error}</ErrorText>
          <form id="help-magnification-form" onSubmit={form.save}>
            <div className="mff-toolbar">
              <label>Magnification (k){' '}
                <input className="mff-input" style={smallInput} maxLength={50} required value={draft.magnification} onChange={e => form.set({ magnification: e.target.value })} />
              </label>
              {/* One tag per magnification: the last one picked wins. */}
              <TagPicker label="Tag" value={draft.core_tag_id ? [draft.core_tag_id] : []}
                onChange={ids => form.set({ core_tag_id: ids.length ? ids[ids.length - 1] : null })} />
              {NUMBERS.map(([column, label, step]) => (
                <label key={column}>{label}{' '}{number(draft[column], v => form.set({ [column]: v }), step, label, true)}</label>
              ))}
            </div>
            {draft.holeSizes.map((hole, i) => (
              <div key={i} className="mff-toolbar">
                {HOLES.map(([column, label, step]) => (
                  <label key={column}>{label}{' '}{number(hole[column], v => setHole(i, { [column]: v }), step, `${label}, row ${i + 1}`, false)}</label>
                ))}
                <button type="button" className="mff-btn mff-btn-small" onClick={() => form.set({ holeSizes: draft.holeSizes.filter((h, n) => n !== i) })}>Remove</button>
              </div>
            ))}
            <div className="mff-toolbar">
              <button type="button" className="mff-btn mff-btn-small" onClick={() => form.set({ holeSizes: [...draft.holeSizes, emptyHole()] })}>Add hole size</button>
            </div>
          </form>
        </Dialog>
      )}

      {rows.length === 0 ? <Empty>No magnifications yet.</Empty> : (
        <>
        <SearchBox search={search} placeholder="Search magnifications" />
        <div className="mff-table-wrap">
          <table className="mff-table">
            <thead><tr>
              {header('magnification', 'Magnification (k)')}{header('tag', 'Tag')}
              {NUMBERS.map(([column, label]) => header(column, label))}
              {HOLES.map(([column, label]) => header(column, label))}
              {canWrite && <th>Actions</th>}
            </tr></thead>
            {table.rows.map(r => {
              const holes = r.holeSizes.length ? r.holeSizes : [null];
              return (
                <tbody key={r.id}>
                  {holes.map((hole, i) => (
                    <tr key={hole ? hole.id : 'none'}>
                      {i === 0 && [r.magnification, r.tag, ...NUMBERS.map(([column]) => r[column])].map((v, n) => (
                        <td key={n} rowSpan={holes.length}>{v}</td>
                      ))}
                      {hole
                        ? HOLES.map(([column]) => <td key={column}>{hole[column]}</td>)
                        : <td colSpan={HOLES.length} style={{ color: 'var(--ink-muted)' }}>No hole sizes</td>}
                      {canWrite && i === 0 && (
                        <td rowSpan={holes.length} style={{ whiteSpace: 'nowrap' }}>
                          <button type="button" className="mff-btn mff-btn-small" onClick={() => edit(r)}>Edit</button>{' '}
                          <button type="button" className="mff-btn mff-btn-danger mff-btn-small"
                            onClick={() => form.remove(r.id, `Delete magnification ${r.magnification} and its hole sizes? This cannot be undone.`)}>Delete</button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              );
            })}
          </table>
        </div>
        </>
      )}
    </div>
  );
}
export default Magnifications;
