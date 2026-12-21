// This module's top-level content - the component actually passed to
// registerDashboardTab/registerMenuPage in frontend/index.js. Renders inside
// core's own Dashboard content wrapper (registerDashboardTab case) or inside
// the persistent shell (registerMenuPage case) - either way core already
// applies the outer page padding/background, so this component starts
// directly with its own sub-tab bar, no full-page wrapper of its own. See
// docs/MFF-Core_module-ui-guide.md (sub-tab bar pattern) for where these style values
// come from - they're not invented, they match core's own Setup tab
// (Preferences/File Upload) exactly, so this stays visually native.
//
// Who sees what is set on core's Access page: the module itself, then the
// "cryoem", "cryoemedit", "feedback", "editwiki" and "wiki" pages declared
// in module.manifest.json. Articles live on the facility wiki only; the "Wiki"
// tab shows, once a wiki is set up, to those given it.
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import DocsTab from './DocsTab';
import CryoemTab from './CryoemTab';
import FeedbackTab from './FeedbackTab';
import KnowledgeTab from './KnowledgeTab';
import WikiTab from './WikiTab';
import { HELP_PATH, readLink } from './docs';

const TABS = [
  { key: 'read', label: 'Documentation', component: DocsTab },
  { key: 'knowledge', label: 'Knowledge base', component: KnowledgeTab },
  { key: 'cryoem', label: 'CryoEM reference', page: 'cryoem', component: CryoemTab },
  { key: 'feedback', label: 'Feedback', page: 'feedback', component: FeedbackTab },
  { key: 'wiki', label: 'Wiki', page: 'wiki', wikiOnly: true, component: WikiTab }
];

const helpIconStyle = { alignSelf: 'center', marginLeft: '8px' };

function Dashboard({ coreApi }) {
  const { HelpIcon } = coreApi.ui;
  const { usePageState, useModuleAccess } = coreApi;
  const { loading, pages } = useModuleAccess('help');
  const [activeTab, setActiveTab] = usePageState('help.dashboard.tab', 'read', TABS.map(t => t.key));
  const location = useLocation();
  const navigate = useNavigate();
  const linked = location.pathname === HELP_PATH && !!readLink(location.search, location.hash);
  const { api } = coreApi;
  const [wiki, setWiki] = useState(undefined); // the wiki status; null when it could not be read

  useEffect(() => {
    api.get('/help/wiki/status').then(res => setWiki(res.data)).catch(() => setWiki(null));
  }, [api]);

  // Leaving the documentation takes the page name off the address.
  function pickTab(key) {
    setActiveTab(key);
    if (linked && key !== 'read') navigate(HELP_PATH, { replace: true });
  }
  useEffect(() => {
    if (linked && activeTab !== 'read') setActiveTab('read');
    // Only a new address counts: choosing a tab must not be undone.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key]);

  if (loading || wiki === undefined) return <div className="mff-loading">Loading...</div>;

  const wikiOn = !!wiki?.enabled;
  const visibleTabs = TABS.filter(tab => (!tab.page || pages === null || pages.includes(tab.page))
    && !(tab.wikiOnly && !wikiOn));
  // A link to a documentation page shows it, whichever tab was open before.
  const currentTab = visibleTabs.find(t => t.key === (linked ? 'read' : activeTab)) || visibleTabs[0];
  const ActiveComponent = currentTab.component;

  return (
    <div>
      <div className="mff-tabs" role="tablist">
        {visibleTabs.map(tab => (
          <button
            type="button"
            role="tab"
            key={tab.key}
            className="mff-tab"
            aria-selected={tab.key === currentTab.key}
            onClick={() => pickTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
        {/* "?" for the inner tab shown; core draws nothing while it has no page. */}
        <span style={helpIconStyle}>
          <HelpIcon module="help" page={currentTab.key} label={currentTab.label} />
        </span>
      </div>
      <div>
        <ActiveComponent coreApi={coreApi} wiki={wiki} />
      </div>
    </div>
  );
}

export default Dashboard;
