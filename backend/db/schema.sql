-- This module's own tables. No migrations, ever - this file is the single
-- source of truth for this module's schema, edited directly (same rule as
-- mff-core's own App_backend/install/schema.sql). Every table MUST be
-- prefixed with module.manifest.json's tablePrefix ("help_").
--
-- Imported by mff-core's own moduleDatabaseProvisioner.js, against this
-- module's own dedicated database (mff_module_<id>) created for it at
-- Install/Update time. User ids point into core's database, so no foreign keys
-- to them.

-- "Was this useful?" answers and "Report a problem" messages on help pages.
CREATE TABLE IF NOT EXISTS help_feedback (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  module_id VARCHAR(64) NOT NULL,
  page VARCHAR(150) NOT NULL,
  kind VARCHAR(12) NOT NULL,
  message VARCHAR(2000) NOT NULL DEFAULT '',
  user_id BIGINT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  handled_at TIMESTAMP NULL DEFAULT NULL,
  handled_by BIGINT NULL DEFAULT NULL,
  KEY help_feedback_page (user_id, module_id, page)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- The facility wiki. Pages this module wrote from the docs in this repo: it
-- writes, moves and deletes only these.
CREATE TABLE IF NOT EXISTS help_wiki_owned (
  file VARCHAR(300) NOT NULL PRIMARY KEY,   -- docs/help/lab/benches.md
  title VARCHAR(255) NOT NULL,              -- MFF:Lab/benches
  source_hash CHAR(64) NOT NULL,
  written_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY help_wiki_owned_title (title)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- The last commit written, the last run's result.
CREATE TABLE IF NOT EXISTS help_wiki_state (
  name VARCHAR(64) NOT NULL PRIMARY KEY,
  value MEDIUMTEXT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- MFF's copy of the wiki pages it shows, so help still shows when the wiki is
-- down. Refilled from the wiki; safe to empty.
CREATE TABLE IF NOT EXISTS help_wiki_pages (
  title VARCHAR(255) NOT NULL PRIMARY KEY,
  page_id BIGINT NOT NULL,
  revid BIGINT NOT NULL,
  touched VARCHAR(30) NOT NULL DEFAULT '',  -- the last change, ISO, from the wiki
  categories TEXT NOT NULL,                 -- JSON list
  html MEDIUMTEXT NOT NULL,
  fetched_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Edits saved through MFF's editor: who saved what, and when.
CREATE TABLE IF NOT EXISTS help_wiki_edits (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  revid BIGINT NULL DEFAULT NULL,
  summary VARCHAR(500) NOT NULL DEFAULT '',
  created_page TINYINT(1) NOT NULL DEFAULT 0,
  user_id BIGINT NOT NULL,
  saved_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY help_wiki_edits_title (title)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
