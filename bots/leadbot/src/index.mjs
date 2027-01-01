/**
 * Restaurant Repair USA lead bot.
 *   POST /lead                a copy of each form the site delivered by email
 *   GET/POST /bot/approve/…   review page; only its Send button emails a customer
 */
import { buildReply } from "./templates.mjs";
import { sendMail } from "./mailer.mjs";
import { TOKEN_TTL_SEC, newNonce, signToken, parseToken, verifyToken } from "./token.mjs";
import { reviewPage, donePage } from "./pages.mjs";
import { TOPIC_LABELS, recentDuplicate, insertLead, insertDraft, addEvent, getDraft, claimForSend, finishSend, setStatus, leadsSince } from "./ledger.mjs";

const MAX_BODY = 16 * 1024;
const MAX_LEADS_PER_HOUR = 30;
const MAX_REPLY = 5000;

const text = (status, body, headers = {}) => new Response(body, { status, headers: { "content-type": "text/plain; charset=utf-8", ...headers } });
const html = (status, body) => new Response(body, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex", "referrer-policy": "no-referrer" } });
const clean = (v, max = 200) => String(v ?? "").trim().slice(0, max);

const allowed = (env, origin) => String(env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).includes(origin);

async function takeLead(request, env, url, now) {
  const origin = request.headers.get("origin") || "";
  if (!allowed(env, origin)) return text(403, "Forbidden");
  const cors = { "access-control-allow-origin": origin, vary: "origin" };
  if (Number(request.headers.get("content-length") || 0) > MAX_BODY) return text(413, "Too large", cors);
  let data;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) return text(413, "Too large", cors);
    data = JSON.parse(raw);
  } catch {
    return text(400, "Bad request", cors);
  }
  if (!data || typeof data !== "object" || data._honey) return text(200, "ok", cors);

  const db = env.LEDGER;
  const topic = Object.hasOwn(TOPIC_LABELS, data.topic) ? data.topic : "service";
  const f = data.fields && typeof data.fields === "object" ? data.fields : {};
  const row = {
    form: topic, topic,
    name: clean(f.name, 80), phone: clean(f.phone, 40), email: clean(f.email, 254), business: clean(f.business, 120),
    city: clean(f.city, 80), product: clean(f.equipment, 300), sku: clean(f.model, 120), page: clean(data.page),
    message: clean(f.details, 2000),
    summary: Object.entries(f).slice(0, 20).map(([k, v]) => `${clean(k, 40)}: ${clean(v, 300)}`).join("\n"),
    route_to: String(env.REPLY_FROM || ""), status: "new"
  };
  if (!row.name || (!row.phone && !row.email)) return text(422, "Missing contact", cors);
  if (row.email && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(row.email)) row.email = "";
  if ((await leadsSince(db, now - 3600_000)) >= MAX_LEADS_PER_HOUR) return text(429, "Busy", cors);

  if (await recentDuplicate(db, row, now)) {
    row.status = "duplicate";
    await insertLead(db, row, now);
    return text(200, "ok", cors);
  }

  const leadId = await insertLead(db, row, now);
  const reply = buildReply({ topic, name: row.name, lang: data.lang });
  const nonce = newNonce();
  const draftId = await insertDraft(db, { lead_id: leadId, topic, to_email: row.email, from_email: row.route_to, subject: reply.subject, body: reply.body, nonce }, now);

  if (!env.APPROVAL_SECRET || !env.APPROVER_EMAIL) {
    await addEvent(db, leadId, "notify_failed", "APPROVER_EMAIL or APPROVAL_SECRET not set", now);
    return text(200, "ok", cors);
  }
  const token = await signToken(env.APPROVAL_SECRET, draftId, nonce, Math.floor(now / 1000) + TOKEN_TTL_SEC);
  const sent = await sendMail(env, {
    from: { email: env.NOTIFY_FROM, name: "RR Lead Bot" },
    to: env.APPROVER_EMAIL,
    subject: `Approve reply · ${TOPIC_LABELS[topic]} · ${row.business || row.name}`.replace(/[\r\n]+/g, " "),
    text: [row.summary, "", `Draft: ${reply.subject}`, "", reply.body, "", `Review and send: ${url.origin}/bot/approve/${token}`, "Nothing goes to the customer until you press Send."].join("\n")
  });
  await addEvent(db, leadId, sent.ok ? "notified" : "notify_failed", sent.ok ? sent.via : sent.error, now);
  return text(200, "ok", cors);
}

async function approve(request, env, url, token, now) {
  const invalid = () => html(404, donePage("Link not valid", "This link isn't valid or has expired."));
  if (!env.APPROVAL_SECRET) return invalid();
  const parsed = parseToken(token);
  const found = parsed && (await getDraft(env.LEDGER, parsed.draftId));
  if (!found || !(await verifyToken(env.APPROVAL_SECRET, parsed, found.draft.nonce, Math.floor(now / 1000)))) return invalid();
  const { draft, lead } = found;
  const page = (over = {}, status = 200) => html(status, reviewPage({ lead, draft, topicLabel: TOPIC_LABELS[draft.topic], action: url.pathname, ...over }));
  if (request.method === "GET") return page();
  if (request.method !== "POST") return text(405, "Method not allowed");
  const origin = request.headers.get("origin");
  if (origin && origin !== url.origin && origin !== "null") return text(403, "Forbidden");
  if (!["pending", "held", "send_failed"].includes(draft.status)) return page({}, 409);

  const data = await request.formData();
  const choice = String(data.get("action") || "");
  if (choice === "hold") {
    await setStatus(env.LEDGER, draft.id, "held", now);
    return html(200, donePage("Held", "The draft is saved. This link stays good for a week."));
  }
  if (choice === "handled" && !draft.to_email) {
    await setStatus(env.LEDGER, draft.id, "handled", now);
    return html(200, donePage("Marked handled", "Done."));
  }
  const body = String(data.get("body") ?? "").replace(/\r\n/g, "\n").trim();
  if (choice !== "send" || !draft.to_email || !body || body.length > MAX_REPLY) return page({ notice: "Enter a reply and press Send, or Hold.", body }, 422);
  if (!(await claimForSend(env.LEDGER, draft.id))) return page({}, 409);
  const res = await sendMail(env, { from: { email: draft.from_email, name: "Restaurant Repair USA" }, to: draft.to_email, replyTo: draft.from_email, subject: draft.subject, text: body });
  await finishSend(env.LEDGER, draft.id, { ok: res.ok, messageId: res.id, error: res.error, finalBody: body, edited: body !== draft.body.trim() }, now);
  await addEvent(env.LEDGER, lead.id, res.ok ? "reply_sent" : "send_failed", res.ok ? res.via : res.error, now);
  if (!res.ok) {
    draft.status = "send_failed";
    return page({ notice: `It didn't send: ${res.error}. Try again.`, body }, 502);
  }
  return html(200, donePage("Sent", `Your reply went to ${draft.to_email}.`));
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const now = Date.now();
    if (url.pathname === "/lead" && request.method === "POST") return takeLead(request, env, url, now);
    const m = /^\/bot\/approve\/([^/]+)\/?$/.exec(url.pathname);
    if (m) return approve(request, env, url, m[1], now);
    return text(404, "Not found");
  }
};
