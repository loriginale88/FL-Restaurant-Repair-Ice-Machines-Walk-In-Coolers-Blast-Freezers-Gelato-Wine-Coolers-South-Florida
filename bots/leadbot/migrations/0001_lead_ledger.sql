-- Bot 1: the lead ledger. Every delivered lead form, the reply drafted for it,
-- and what happened next. Apply with:
--   npx wrangler d1 migrations apply rr-leads --remote
-- Timestamps are ISO-8601 UTC text written by the Worker.

CREATE TABLE IF NOT EXISTS leads (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at  TEXT NOT NULL,
  form        TEXT NOT NULL,                 -- service | plan | monitoring | wine
  topic       TEXT NOT NULL,                 -- service | plan | monitoring | wine
  name        TEXT NOT NULL,
  phone       TEXT NOT NULL DEFAULT '',
  email       TEXT NOT NULL DEFAULT '',
  business    TEXT NOT NULL DEFAULT '',
  city        TEXT NOT NULL DEFAULT '',
  product     TEXT NOT NULL DEFAULT '',
  sku         TEXT NOT NULL DEFAULT '',
  page        TEXT NOT NULL DEFAULT '',      -- the page the visitor sent it from
  message     TEXT NOT NULL DEFAULT '',
  summary     TEXT NOT NULL DEFAULT '',      -- every answer on the form, one per line
  route_to    TEXT NOT NULL,                 -- reply-from address
  status      TEXT NOT NULL DEFAULT 'new'    -- new | duplicate
);
CREATE INDEX IF NOT EXISTS leads_created ON leads (created_at);
CREATE INDEX IF NOT EXISTS leads_email ON leads (email);

CREATE TABLE IF NOT EXISTS drafts (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id     INTEGER NOT NULL REFERENCES leads (id),
  created_at  TEXT NOT NULL,
  topic       TEXT NOT NULL,
  to_email    TEXT NOT NULL DEFAULT '',      -- empty: phone-only lead, nothing to email
  from_email  TEXT NOT NULL,
  subject     TEXT NOT NULL,
  body        TEXT NOT NULL,                 -- the template draft as generated
  nonce       TEXT NOT NULL,                 -- binds the approval link to this draft
  status      TEXT NOT NULL DEFAULT 'pending', -- pending | held | sending | sent | send_failed | handled
  final_body  TEXT,                          -- what was actually sent (after any edit)
  edited      INTEGER NOT NULL DEFAULT 0,
  decided_at  TEXT,
  sent_at     TEXT,
  message_id  TEXT,
  error       TEXT
);
CREATE INDEX IF NOT EXISTS drafts_lead ON drafts (lead_id);
CREATE INDEX IF NOT EXISTS drafts_status ON drafts (status);

CREATE TABLE IF NOT EXISTS events (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id     INTEGER NOT NULL REFERENCES leads (id),
  at          TEXT NOT NULL,
  type        TEXT NOT NULL,                 -- notified | notify_failed | draft_held | reply_sent | send_failed
                                             -- | handled | reply_received | quote_sent | won | lost
  note        TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS events_lead ON events (lead_id);
