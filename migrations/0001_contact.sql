-- The site's contact form inbox: one row per message a visitor sends.
CREATE TABLE IF NOT EXISTS shipsite_contact_messages (
  id TEXT PRIMARY KEY,
  path TEXT NOT NULL DEFAULT '',
  payload TEXT NOT NULL DEFAULT '{}',
  visitor_key TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT ''
);

CREATE INDEX IF NOT EXISTS idx_shipsite_contact_created_at
  ON shipsite_contact_messages (created_at);

CREATE INDEX IF NOT EXISTS idx_shipsite_contact_visitor_key
  ON shipsite_contact_messages (visitor_key);
