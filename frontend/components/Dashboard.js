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
// "cryoem", "write", "feedback", "editwiki" and "wiki" pages declared in
// module.manifest.json. With a wiki set up, "Write articles" is gone (its
// articles moved to the wiki) and the "Wiki" tab shows to those given it.
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import DocsTab from './DocsTab';
import CryoemTab from './CryoemTab';
import WriteTab from './WriteTab';
import FeedbackTab from './FeedbackTab';
import WikiTab from './WikiTab';
import { HELP_PATH, readLink } from './docs';

const TABS = [
  { key: 'read', label: 'Documentation', component: DocsTab },
  { key: 'cryoem', label: 'CryoEM reference', page: 'cryoem', component: CryoemTab },
  { key: 'write', label: 'Write articles', page: 'write', noWiki: true, component: WriteTab },
  { key: 'feedback', label: 'Feedback', page: 'feedback', component: FeedbackTab },
  { key: 'wiki', label: 'Wiki', page: 'wiki', wikiOnly: true, component: WikiTab }
];

// Colours are core's theme variables (docs/MFF-Core_module-ui-guide.md,
// "Theme and layout"), never hex, so dark mode works.
const tabBarStyle = {
  display: 'flex',
  borderBottom: '1px solid var(--line)',
  marginBottom: '8px',
  backgroundColor: 'var(--surface-alt)'
};

function tabStyle(isActive) {
  return {
    padding: '6px 14px',
    cursor: 'pointer',
    color: isActive ? 'var(--brand)' : 'var(--ink)',
    backgroundColor: isActive ? 'var(--surface)' : 'transparent',
    borderBottom: isActive ? '2px solid var(--brand)' : 'none',
    fontWeight: isActive ? 600 : 'normal',
    fontSize: '13px'
  };
}

const helpIconStyle = { alignSelf: 'center', marginLeft: '8px' };

const contentPanelStyle = {
  backgroundColor: 'var(--surface)',
  color: 'var(--ink)'
};

const loadingStyle = { textAlign: 'center', padding: '20px' };

// Older cores have no help components.
const NoHelpIcon = () => null;

function Dashboard({ coreApi }) {
  const HelpIcon = coreApi.ui?.HelpIcon || NoHelpIcon;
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

  if (loading || wiki === undefined) return <div style={loadingStyle}>Loading...</div>;

  const wikiOn = !!wiki?.enabled;
  const visibleTabs = TABS.filter(tab => (!tab.page || pages === null || pages.includes(tab.page))
    && !(tab.noWiki && wikiOn) && !(tab.wikiOnly && !wikiOn));
  // A link to a documentation page shows it, whichever tab was open before.
  const currentTab = visibleTabs.find(t => t.key === (linked ? 'read' : activeTab)) || visibleTabs[0];
  const ActiveComponent = currentTab.component;

  return (
    <div>
      <div style={tabBarStyle}>
        {visibleTabs.map(tab => (
          <div
            key={tab.key}
            style={tabStyle(tab.key === currentTab.key)}
            onClick={() => pickTab(tab.key)}
          >
            {tab.label}
          </div>
        ))}
        {/* "?" for the inner tab shown; core draws nothing while it has no page. */}
        <span style={helpIconStyle}>
          <HelpIcon module="help" page={currentTab.key} label={currentTab.label} />
        </span>
      </div>
      <div style={contentPanelStyle}>
        <ActiveComponent coreApi={coreApi} wiki={wiki} />
      </div>
    </div>
  );
}

export default Dashboard;
