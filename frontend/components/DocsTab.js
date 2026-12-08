// The full-page documentation: contents on the left, the page or the search
// results on the right, each scrolling on its own. At /help the address names
// the open page (/help?doc=<module>/<page>#<anchor> or /help?wiki=<title>#<anchor>,
// which core's "?" panel links to); the open page, the opened groups, the search
// and the place read to on each page are remembered per user. With a wiki, its
// facility pages and the developer documentation (staff) are listed too.
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useHref, useLocation, useNavigate } from 'react-router-dom';
import DocsTree from './DocsTree';
import DocsPage from './DocsPage';
import DocsSearch from './DocsSearch';
import WikiEditor, { isEditing } from './WikiEditor';
import { HELP_PATH, START, docKey, isDoc, plainDoc, readLink, linkSearch, afterSave } from './docs';
import { inputStyle, buttonStyle, toolbarStyle, mutedStyle, GENERAL } from './ui';

const NoHelp = () => null;
const KEPT_PLACES = 50;
const isFind = value => typeof value?.q === 'string' && typeof value.open === 'boolean';
const isList = value => Array.isArray(value) && value.every(v => typeof v === 'string');
const isPlaces = value => !!value && typeof value === 'object' && Object.values(value).every(Number.isFinite);

const frameStyle = { display: 'flex', gap: '12px', alignItems: 'stretch' };
const sideStyle = { flex: '0 0 260px', maxWidth: '40%', overflow: 'auto', borderRight: '1px solid var(--line)', paddingRight: '8px' };
const mainStyle = { flex: 1, minWidth: 0, overflow: 'auto', paddingRight: '8px' };
const readingStyle = { maxWidth: '60em', lineHeight: 1.5 };

// As tall as what is left of the window, so the two sides scroll by themselves.
function useFillHeight() {
  const ref = useRef(null);
  const [height, setHeight] = useState(480);
  useLayoutEffect(() => {
    const measure = () => {
      if (ref.current) setHeight(Math.max(320, window.innerHeight - ref.current.getBoundingClientRect().top - 12));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);
  return [ref, height];
}

const noticeStyle = { ...mutedStyle, border: '1px solid var(--line)', borderRadius: '4px', padding: '4px 8px', marginBottom: '8px' };

function DocsTab({ coreApi, wiki = null }) {
  const { api, usePageState, dates } = coreApi;
  const wikiMode = !!wiki?.enabled;
  const HelpTip = coreApi.ui.HelpTip || NoHelp;
  const location = useLocation();
  const navigate = useNavigate();
  const helpHref = useHref(HELP_PATH);
  const atHelp = location.pathname === HELP_PATH;
  const linked = atHelp ? readLink(location.search, location.hash) : null;

  const [saved, setSaved] = usePageState('help.read.doc', null, isDoc);
  const [find, setFind] = usePageState('help.read.find', { q: '', open: false }, isFind);
  const [open, setOpen] = usePageState('help.read.open', [GENERAL], isList);
  const [places, setPlaces] = usePageState('help.read.scroll', {}, isPlaces);
  // The wiki page being edited, with the unsaved text (see WikiEditor).
  const [editing, setEditing, resetEditing] = usePageState('help.wiki.editor', null, isEditing);

  const current = linked || saved || START;
  const key = docKey(current);
  const query = find.q.trim();
  const searching = !!query && find.open;

  const [articles, setArticles] = useState([]);
  const [wikiIndex, setWikiIndex] = useState(null);
  const [names, setNames] = useState({});
  const [helpModules, setHelpModules] = useState([]);
  const [missing, setMissing] = useState(''); // key of a page that is not there
  const [shownKey, setShownKey] = useState(''); // key of the page on screen
  const [jump, setJump] = useState(null); // { key, anchor } still to scroll to
  const [frameRef, height] = useFillHeight();
  const mainRef = useRef(null);
  const placed = useRef(''); // key whose remembered place has been applied
  const pending = useRef(null); // { key, top } not yet saved

  const [indexAsked, setIndexAsked] = useState(0); // asked again after a save
  useEffect(() => {
    if (wikiMode) {
      api.get('/help/wiki/index').then(res => setWikiIndex(res.data)).catch(() => setWikiIndex({ developer: [], facility: [] }));
    } else {
      api.get('/help/articles').then(res => setArticles(res.data)).catch(() => {});
    }
  }, [api, wikiMode, indexAsked]);

  useEffect(() => {
    api.get('/help/article-modules')
      .then(res => setNames(Object.fromEntries(res.data.map(m => [m.id, m.label]))))
      .catch(() => {}); // modules then show as their ids
    api.get('/user-help')
      .then(res => setHelpModules(res.data.modules))
      .catch(() => {}); // an older core has no help pages to list
  }, [api]);

  const moduleLabel = useCallback(id => (id === GENERAL ? 'General' : names[id] || id), [names]);
  const modules = [
    GENERAL,
    ...[...new Set([...helpModules, ...(wikiMode ? [] : articles.flatMap(a => a.modules))])]
      .filter(id => id !== GENERAL)
      .sort((a, b) => moduleLabel(a).localeCompare(moduleLabel(b), undefined, { sensitivity: 'base', numeric: true }))
  ].map(id => ({ id, label: moduleLabel(id) }));

  // Write down the place read to, a moment after scrolling stops and on leaving.
  const timer = useRef(null);
  const savePlace = useCallback(() => {
    clearTimeout(timer.current);
    const place = pending.current;
    if (!place) return;
    pending.current = null;
    setPlaces(prev => Object.fromEntries([...Object.entries(prev).filter(([k]) => k !== place.key), [place.key, place.top]].slice(-KEPT_PLACES)));
  }, [setPlaces]);
  useEffect(() => savePlace, [savePlace]);

  function onScroll() {
    if (searching || shownKey !== key) return;
    placed.current = key; // the reader has moved: leave them where they are
    pending.current = { key, top: Math.round(mainRef.current.scrollTop) };
    clearTimeout(timer.current);
    timer.current = setTimeout(savePlace, 400);
  }

  // A link from elsewhere: remember its page and note the section to go to,
  // then drop the section from the address, so a reload keeps the reading place.
  const linkedKey = linked ? docKey(linked) : '';
  useEffect(() => {
    if (!linked) return;
    if (!saved || docKey(saved) !== linkedKey) setSaved(plainDoc(linked));
    if (linked.module && !open.includes(linked.module)) setOpen(prev => [...prev, linked.module]);
    // Searching takes the page name off the address, so an address that has one
    // always means "show this page".
    if (find.open) setFind(prev => ({ ...prev, open: false }));
    if (location.hash) {
      setJump({ key: linkedKey, anchor: linked.anchor });
      navigate({ pathname: HELP_PATH, search: location.search }, { replace: true });
    }
    // Only a new address counts here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key]);

  const openDoc = useCallback((doc, anchor = '') => {
    savePlace();
    const target = docKey(doc);
    setMissing('');
    setFind(prev => ({ ...prev, open: false }));
    setSaved(plainDoc(doc));
    if (doc.module) setOpen(prev => (prev.includes(doc.module) ? prev : [...prev, doc.module]));
    if (anchor) setJump({ key: target, anchor });
    // On the Dashboard tab there is no address to keep up to date.
    if (atHelp) navigate({ pathname: HELP_PATH, search: linkSearch(doc) });
  }, [atHelp, navigate, savePlace, setFind, setOpen, setSaved]);

  // Once the page is on screen: to the section asked for, else to where the
  // reader was.
  useEffect(() => {
    const main = mainRef.current;
    if (!main || searching || shownKey !== key) return;
    if (jump?.key === key) {
      const heading = jump.anchor && main.querySelector(`[data-anchor="${jump.anchor}"]`);
      main.scrollTop = heading ? heading.getBoundingClientRect().top - main.getBoundingClientRect().top + main.scrollTop : 0;
      placed.current = key;
      setJump(null);
    } else if (placed.current !== key) {
      main.scrollTop = places[key] || 0;
      if (places[key] !== undefined) placed.current = key;
    }
  }, [key, shownKey, searching, jump, places]);

  const onLoaded = useCallback(loadedKey => setShownKey(loadedKey), []);
  const onGone = useCallback(() => setMissing(key), [key]);
  // A page left for another starts from its remembered place when reopened.
  useEffect(() => {
    placed.current = '';
    setShownKey(prev => (prev === key ? prev : ''));
  }, [key]);
  useEffect(() => { if (searching) { setShownKey(''); placed.current = ''; } }, [searching]);

  // A page that is gone, or not for this person, falls back to the start page.
  useEffect(() => {
    if (missing !== key || key === docKey(START)) return;
    setSaved(null);
    if (atHelp) navigate(HELP_PATH, { replace: true });
  }, [missing, key, atHelp, navigate, setSaved]);

  function search(q) {
    savePlace();
    setFind({ q, open: true });
    if (atHelp && location.search) navigate(HELP_PATH, { replace: true });
  }

  // Editing: '' starts a new page. Another unsaved edit is given up only when the person agrees.
  function onEdit(title) {
    if (editing?.dirty && !window.confirm('Discard the wiki page you are editing?')) return;
    setEditing(title
      ? { title, isNew: false, loaded: false, askTitle: false, dirty: false }
      : { title: 'MFF:Facility/', isNew: true, loaded: true, askTitle: true, dirty: false, wikitext: '', summary: '' });
  }
  function onSaved(title) {
    resetEditing();
    setIndexAsked(n => n + 1);
    const { doc, anchor } = afterSave(title);
    openDoc(doc, anchor);
  }

  const linkTo = (doc, anchor) => `${window.location.origin}${helpHref}${linkSearch(doc)}${anchor ? `#${anchor}` : ''}`;
  const toggle = id => setOpen(prev => (prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]));

  return (
    <div>
      {wikiMode && wiki.reachable === false && (
        <p style={noticeStyle} role="status">
          The facility wiki cannot be reached just now. You are reading MFF's copy{wiki.lastRefresh ? ` from ${dates.formatDateTime(wiki.lastRefresh)}` : ''}.
        </p>
      )}
      <div style={toolbarStyle}>
        <input type="search" style={{ ...inputStyle, width: '24em', maxWidth: '100%' }} aria-label="Search the documentation"
          placeholder="Search the documentation" value={find.q} onChange={e => search(e.target.value)} />
        <HelpTip module="help" tab="read" tipKey="search" />
        {query && !find.open && (
          <button type="button" style={buttonStyle} onClick={() => search(find.q)}>Back to the results</button>
        )}
        {wiki?.mayEdit && (
          <button type="button" style={buttonStyle} onClick={() => onEdit('')}>New wiki page</button>
        )}
        {wiki?.mayEdit && <HelpTip module="help" tab="read" tipKey="new_page" />}
      </div>
      <div ref={frameRef} style={{ ...frameStyle, height }}>
        <div style={sideStyle}>
          <DocsTree coreApi={coreApi} modules={modules} articles={articles} wikiIndex={wikiMode ? wikiIndex : null}
            current={current} open={open} onToggle={toggle} onOpen={openDoc} />
        </div>
        <div ref={mainRef} data-reader style={mainStyle} onScroll={onScroll}>
          {editing && wiki?.mayEdit && (
            <div style={readingStyle}>
              <WikiEditor key={editing.askTitle ? 'new' : editing.title} coreApi={coreApi} state={editing} setState={setEditing}
                onDone={onSaved} onCancel={resetEditing} />
            </div>
          )}
          {!(editing && wiki?.mayEdit) && searching && <DocsSearch coreApi={coreApi} query={query} moduleLabel={moduleLabel} onOpen={openDoc} wikiMode={wikiMode} />}
          {!(editing && wiki?.mayEdit) && !searching && missing === key && <p style={mutedStyle}>Pick a page from the contents, or search the documentation.</p>}
          {!(editing && wiki?.mayEdit) && !searching && missing !== key && (
            <div style={readingStyle}>
              <DocsPage coreApi={coreApi} doc={current} moduleLabel={moduleLabel} onOpen={openDoc}
                onLoaded={onLoaded} onGone={onGone} linkTo={linkTo} wiki={wiki} onEdit={onEdit} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default DocsTab;
