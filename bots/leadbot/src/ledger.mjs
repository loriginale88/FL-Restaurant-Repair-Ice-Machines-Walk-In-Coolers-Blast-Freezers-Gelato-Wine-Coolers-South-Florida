/**
 * Bot 1 ledger: thin D1 helpers. `db` is the D1 binding (env.LEDGER).
 * Every status change is a single guarded UPDATE, so two taps on a link or a
 * double-submit cannot send a reply twice.
 */
export const TOPIC_LABELS = {
  service: "Service request",
  plan: "Maintenance plan",
  monitoring: "Monitoring",
  wine: "Wine cooler quote"
};

export const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;

const iso = (ms) => new Date(ms).toISOString();

export async function recentDuplicate(db, { topic, email, phone }, nowMs) {
  if (!email && !phone) return null;
  return db
    .prepare(
      `SELECT id FROM leads
       WHERE status = 'new' AND topic = ? AND created_at >= ? AND ((? <> '' AND email = ?) OR (? <> '' AND phone = ?))
       ORDER BY id DESC LIMIT 1`
    )
    .bind(topic, iso(nowMs - DUPLICATE_WINDOW_MS), email, email, phone, phone)
    .first();
}

export async function insertLead(db, lead, nowMs) {
  const res = await db
    .prepare(
      `INSERT INTO leads (created_at, form, topic, name, phone, email, business, city, product, sku, page, message, summary, route_to, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      iso(nowMs), lead.form, lead.topic, lead.name, lead.phone, lead.email, lead.business, lead.city,
      lead.product, lead.sku, lead.page, lead.message, lead.summary, lead.route_to, lead.status
    )
    .run();
  return res.meta.last_row_id;
}

export async function insertDraft(db, draft, nowMs) {
  const res = await db
    .prepare(
      `INSERT INTO drafts (lead_id, created_at, topic, to_email, from_email, subject, body, nonce)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(draft.lead_id, iso(nowMs), draft.topic, draft.to_email, draft.from_email, draft.subject, draft.body, draft.nonce)
    .run();
  return res.meta.last_row_id;
}

export async function addEvent(db, leadId, type, note, nowMs) {
  await db
    .prepare(`INSERT INTO events (lead_id, at, type, note) VALUES (?, ?, ?, ?)`)
    .bind(leadId, iso(nowMs), type, String(note || "").slice(0, 500))
    .run();
}

export async function getDraft(db, draftId) {
  const draft = await db.prepare(`SELECT * FROM drafts WHERE id = ?`).bind(draftId).first();
  if (!draft) return null;
  const lead = await db.prepare(`SELECT * FROM leads WHERE id = ?`).bind(draft.lead_id).first();
  return lead ? { draft, lead } : null;
}

/** Take the draft for sending. False if someone else already did, or it is finished. */
export async function claimForSend(db, draftId) {
  const res = await db
    .prepare(`UPDATE drafts SET status = 'sending' WHERE id = ? AND status IN ('pending', 'held', 'send_failed')`)
    .bind(draftId)
    .run();
  return res.meta.changes === 1;
}

export async function finishSend(db, draftId, { ok, messageId, error, finalBody, edited }, nowMs) {
  await db
    .prepare(
      `UPDATE drafts SET status = ?, final_body = ?, edited = ?, decided_at = ?, sent_at = ?, message_id = ?, error = ?
       WHERE id = ?`
    )
    .bind(ok ? "sent" : "send_failed", finalBody, edited ? 1 : 0, iso(nowMs), ok ? iso(nowMs) : null, ok ? messageId || "" : null, ok ? null : error || "", draftId)
    .run();
}

/** held | handled, only while the draft is still open. */
export async function setStatus(db, draftId, status, nowMs) {
  const res = await db
    .prepare(`UPDATE drafts SET status = ?, decided_at = ? WHERE id = ? AND status IN ('pending', 'held', 'send_failed')`)
    .bind(status, iso(nowMs), draftId)
    .run();
  return res.meta.changes === 1;
}

/** Flood guard for the public endpoint. */
export async function leadsSince(db, sinceMs) {
  const row = await db.prepare(`SELECT COUNT(*) AS n FROM leads WHERE created_at >= ?`).bind(iso(sinceMs)).first();
  return row?.n ?? 0;
}
