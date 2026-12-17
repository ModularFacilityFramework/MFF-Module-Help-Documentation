// Draws a page cut into parts (from the wiki) with core's HelpContent.
import React from 'react';

function WikiContent({ coreApi, module, page, data, onLink, onWikiLink }) {
  const { HelpContent } = coreApi.ui;
  return <HelpContent module={module} page={page} data={data} onLink={onLink} onWikiLink={onWikiLink} />;
}
export default WikiContent;
