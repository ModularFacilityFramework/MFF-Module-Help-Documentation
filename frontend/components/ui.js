// Small pieces. Styles are core's shared `mff-` classes
// (docs/MFF-Core_module-ui-guide.md, "Shared styles"), never written here.
import React from 'react';

// Module id of the general articles in core's help.
export const GENERAL = 'core';

export const Loading = () => <div className="mff-loading">Loading...</div>;
export const Empty = ({ children }) => <div className="mff-empty">{children}</div>;
export const ErrorText = ({ children }) => (children ? <p className="mff-danger-text" role="alert">{children}</p> : null);

// Draws a page with core's help renderer, so it looks as in the help panel.
// `module` and `page` say whose text it is, and `onLink` takes its links to
// other help.
export function ArticleText({ coreApi, text, module, page, onLink }) {
  const { HelpMarkdown } = coreApi.ui;
  // The staff markers are not text to read.
  const shown = (text || '').split('\n').filter(line => !/^<!-- \/?staff -->$/.test(line.trim())).join('\n');
  return <HelpMarkdown text={shown} module={module} page={page} onLink={onLink} />;
}

export const errorMessage = err => err.response?.data?.error || err.message;
