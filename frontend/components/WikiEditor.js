// Editing a wiki page in MFF (staff with "Edit wiki"). The text is wiki
// markup; the tick boxes add or remove the page's categories ("MFF module
// <id>" shows the page in that module's help, "Staff only" hides it from
// others). The unsaved edit is kept per user (page state) when it is small
// enough; a larger one holds the page's automatic reload instead.
import React, { useEffect, useRef, useState } from 'react';
import WikiContent from './WikiContent';
import {
  toolbarStyle, inputStyle, primaryButtonStyle, buttonStyle, mutedStyle, Loading, ErrorText, errorMessage
} from './ui';

const KEPT_CHARS = 45000; // page state holds at most 64 KB
const STAFF = 'Staff only';
const NEW_PREFIX = 'MFF:Facility/';
const fieldStyle = { display: 'block', marginBottom: '8px', fontSize: '13px' };
const textStyle = { ...inputStyle, width: '100%', boxSizing: 'border-box', fontFamily: 'monospace', fontSize: '13px', minHeight: '24em' };
const boxesStyle = { display: 'flex', flexWrap: 'wrap', gap: '4px 14px', margin: '4px 0 8px', fontSize: '13px' };
const previewStyle = { border: '1px solid var(--line)', borderRadius: '4px', padding: '8px 12px', margin: '8px 0' };
const NoHelp = () => null;
const noHold = () => {};

export const isEditing = value => value === null || (typeof value === 'object'
  && typeof value.title === 'string' && typeof value.isNew === 'boolean' && typeof value.loaded === 'boolean');

const categoryLine = name => `[[Category:${name}]]`;
const escapeRegex = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const categoryPattern = name => new RegExp(`\\[\\[\\s*Category\\s*:\\s*${escapeRegex(name).replace(/\\? /g, '[ _]+')}\\s*(\\|[^\\]]*)?\\]\\]\\n?`, 'gi');
const hasCategory = (text, name) => categoryPattern(name).test(text);
function setCategory(text, name, on) {
  const without = text.replace(categoryPattern(name), '');
  return on ? `${without.replace(/\s*$/, '')}\n${categoryLine(name)}\n` : without;
}

// `state`/`setState`: the edit in page state; `onDone(title)` after a save,
// `onCancel()`. The parent gives it a new `key` for each page opened.
function WikiEditor({ coreApi, state, setState, onDone, onCancel }) {
  const { api } = coreApi;
  const HelpTip = coreApi.ui?.HelpTip || NoHelp;
  const tip = key => <HelpTip module="help" tab="editwiki" tipKey={key} />;
  const [text, setText] = useState(state.wikitext || '');
  const [modules, setModules] = useState([]);
  const [preview, setPreview] = useState(null);
  const [conflict, setConflict] = useState(null); // their current page
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const fetched = useRef(false);
  const big = text.length > KEPT_CHARS;
  const dirty = !!state.dirty;
  const useHoldReload = coreApi.useHoldReload || noHold; // older core
  useHoldReload(dirty && big, 'A wiki page is being edited.');

  const update = patch => setState(prev => ({ ...prev, ...patch }));

  // Opening: read the page's text and when it was last changed (again after a
  // reload if the text was too long to keep).
  useEffect(() => {
    if (state.isNew || (state.loaded && state.wikitext) || fetched.current) return;
    fetched.current = true;
    api.get('/help/wiki/edit', { params: { title: state.title } })
      .then(({ data }) => {
        setText(data.wikitext);
        update({
          title: data.title, isNew: !data.exists, loaded: true, dirty: false, summary: '',
          wikitext: data.wikitext.length > KEPT_CHARS ? '' : data.wikitext,
          baseTimestamp: data.baseTimestamp, startTimestamp: data.startTimestamp
        });
      })
      .catch(err => setError(errorMessage(err)));
    // Read once per page opened.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [api, state.title, state.loaded, state.isNew]);

  useEffect(() => {
    api.get('/help/article-modules').then(res => setModules(res.data)).catch(() => {});
  }, [api]);

  function change(next) {
    setText(next);
    setPreview(null);
    update({ wikitext: next.length > KEPT_CHARS ? '' : next, dirty: true });
  }

  function showPreview() {
    setError('');
    setBusy(true);
    api.post('/help/wiki/preview', { title: state.title, wikitext: text })
      .then(res => setPreview(res.data))
      .catch(err => setError(errorMessage(err)))
      .finally(() => setBusy(false));
  }

  function save() {
    setError('');
    setBusy(true);
    api.post('/help/wiki/save', {
      title: state.title,
      wikitext: text,
      summary: state.summary || '',
      baseTimestamp: state.isNew ? '' : state.baseTimestamp,
      startTimestamp: state.startTimestamp || ''
    })
      .then(res => {
        setConflict(null);
        coreApi.refreshHelp?.();
        onDone(res.data.title);
      })
      .catch(err => {
        setError(errorMessage(err));
        if (err.response?.data?.conflict) setConflict(err.response.data.current || { wikitext: '' });
      })
      .finally(() => setBusy(false));
  }

  // After comparing: save over their version, with this text.
  function keepMine() {
    update({
      isNew: !conflict.exists,
      baseTimestamp: conflict.baseTimestamp || '',
      startTimestamp: conflict.startTimestamp || ''
    });
    setConflict(null);
    setError('');
  }

  function cancel() {
    if (dirty && !window.confirm('Discard your changes to this page?')) return;
    onCancel();
  }

  if (!state.isNew && !(state.loaded && (state.wikitext || text))) return error ? <><ErrorText>{error}</ErrorText><button type="button" style={buttonStyle} onClick={onCancel}>Back</button></> : <Loading />;

  const checked = name => hasCategory(text, name);
  return (
    <div>
      <h2 style={{ fontSize: '18px', margin: '0 0 8px' }}>{state.isNew ? 'New wiki page' : `Editing ${state.title}`}</h2>
      {state.askTitle && (
        <label style={fieldStyle}>Title {tip('title')}<br />
          <input style={{ ...inputStyle, width: '40em', maxWidth: '100%' }} value={state.title} maxLength={230}
            onChange={e => update({ title: e.target.value, dirty: true })} placeholder={`${NEW_PREFIX}...`} />
        </label>
      )}
      <div style={boxesStyle} role="group" aria-label="Where the page shows">
        <label><input type="checkbox" checked={checked(STAFF)} onChange={e => change(setCategory(text, STAFF, e.target.checked))} /> Staff only</label>
        {tip('staff_only')}
        <span style={mutedStyle}>Shown in the help of:</span>{tip('modules')}
        {modules.map(m => {
          const name = `MFF module ${m.id}`;
          return (
            <label key={m.id}>
              <input type="checkbox" checked={checked(name)} onChange={e => change(setCategory(text, name, e.target.checked))} /> {m.label}
            </label>
          );
        })}
      </div>
      <label style={fieldStyle}>Text (wiki markup) {tip('text')}
        <textarea style={textStyle} value={text} onChange={e => change(e.target.value)} spellCheck />
      </label>
      {big && <p style={mutedStyle}>This text is too long to be kept if you leave the page: save it before you go.</p>}
      <label style={fieldStyle}>What changed {tip('summary')}<br />
        <input style={{ ...inputStyle, width: '40em', maxWidth: '100%' }} maxLength={200} value={state.summary || ''}
          onChange={e => update({ summary: e.target.value, dirty: true })} />
      </label>
      <ErrorText>{error}</ErrorText>
      {conflict && (
        <div style={previewStyle}>
          <strong>The page as it is now</strong>
          <textarea style={{ ...textStyle, minHeight: '12em' }} value={conflict.wikitext || ''} readOnly aria-label="The page as it is now" />
          <p style={mutedStyle}>Your text is unchanged above. Copy what you need from theirs, then save over their version.</p>
          <button type="button" style={buttonStyle} onClick={keepMine}>Save over their version next time</button>
        </div>
      )}
      <div style={toolbarStyle}>
        <button type="button" style={primaryButtonStyle} disabled={busy || !!conflict} onClick={save}>Save</button>
        <button type="button" style={buttonStyle} disabled={busy} onClick={showPreview}>Preview</button>
        <button type="button" style={buttonStyle} disabled={busy} onClick={cancel}>Cancel</button>
        {busy && <span style={mutedStyle}>Working...</span>}
      </div>
      {preview && (
        <div style={previewStyle} aria-label="Preview">
          <WikiContent coreApi={coreApi} module="wiki" page={state.title} data={{ parts: preview.parts }}
            onLink={() => {}} onWikiLink={() => {}} />
        </div>
      )}
    </div>
  );
}
export default WikiEditor;
