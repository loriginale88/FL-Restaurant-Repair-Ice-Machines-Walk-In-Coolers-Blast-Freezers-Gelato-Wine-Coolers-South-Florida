/**
 * The approval page, opened from the link in the lead email. Opening it
 * changes nothing; only the buttons on it (a POST) do. Plain HTML, no
 * scripts, readable on a phone. Everything from the ledger is escaped.
 */
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const CSS = `
:root{color-scheme:dark}
*{box-sizing:border-box}
body{margin:0;background:#00143a;color:#f2efe8;font:16px/1.5 system-ui,-apple-system,Segoe UI,sans-serif}
main{max-width:40rem;margin:0 auto;padding:1.25rem}
h1{font-size:1.25rem;margin:0 0 .25rem}
.sub{color:#c5cbd3;margin:0 0 1.25rem}
.card{background:#00205b;border:1px solid #1c3f86;border-radius:.75rem;padding:1rem;margin:0 0 1rem}
dl{margin:0;display:grid;grid-template-columns:max-content 1fr;gap:.25rem .75rem}
dt{color:#c5cbd3}dd{margin:0;overflow-wrap:anywhere}
label{display:block;font-weight:600;margin:0 0 .35rem}
textarea{width:100%;min-height:18rem;background:#00143a;color:inherit;border:1px solid #a2aaad;border-radius:.5rem;padding:.75rem;font:inherit}
.row{display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1rem}
button{font:inherit;font-weight:700;border:0;border-radius:.6rem;padding:.8rem 1.25rem;min-height:3rem;cursor:pointer}
.send{background:#c8102e;color:#ffffff}.hold{background:#003087;color:#f2efe8}
.note{border-left:4px solid #c8102e;padding:.5rem .75rem;margin:0 0 1rem;background:#00205b}
.muted{color:#c5cbd3}
`;

function shell(title, inner) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)}</title><style>${CSS}</style></head><body><main>${inner}</main></body></html>`;
}

function leadCard(lead, topicLabel) {
  const rows = [
    ["Topic", topicLabel],
    ["Name", lead.name],
    ["Business", lead.business],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["City", lead.city],
    ["Product", lead.product],
    ["Page", lead.page],
    ["Message", lead.message]
  ].filter(([, v]) => v);
  return `<section class="card"><dl>${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl></section>`;
}

/** Review page for one draft. `draft.status` decides which controls show. */
export function reviewPage({ lead, draft, topicLabel, action, notice = "", body }) {
  const text = body ?? draft.final_body ?? draft.body;
  const canSend = Boolean(draft.to_email) && ["pending", "held", "send_failed"].includes(draft.status);
  const open = ["pending", "held", "send_failed"].includes(draft.status);
  let controls = "";
  if (!open) {
    controls = `<p class="note">${draft.status === "sent" ? `Sent ${esc(draft.sent_at || "")}.` : draft.status === "handled" ? "Marked handled." : "This one is already taken care of."} This link is finished.</p>`;
  } else if (canSend) {
    controls = `<div class="row"><button class="send" type="submit" name="action" value="send">Send reply</button><button class="hold" type="submit" name="action" value="hold">Hold for later</button></div>`;
  } else {
    controls = `<p class="note">No email address on this one. Call ${esc(lead.phone)} and mark it handled when done.</p><div class="row"><button class="hold" type="submit" name="action" value="handled">Mark handled</button></div>`;
  }
  const form = canSend || open
    ? `<form method="post" action="${esc(action)}">
<section class="card"><dl><dt>To</dt><dd>${esc(draft.to_email || "(no email)")}</dd><dt>From</dt><dd>${esc(draft.from_email)}</dd><dt>Subject</dt><dd>${esc(draft.subject)}</dd></dl></section>
<label for="body">Reply (edit freely before sending)</label>
<textarea id="body" name="body" ${canSend ? "" : "readonly"}>${esc(text)}</textarea>
${controls}</form>`
    : `<section class="card"><dl><dt>To</dt><dd>${esc(draft.to_email)}</dd><dt>Subject</dt><dd>${esc(draft.subject)}</dd></dl><pre class="muted" style="white-space:pre-wrap">${esc(text)}</pre></section>${controls}`;
  return shell(`Reply · ${lead.name}`, `<h1>Review reply</h1><p class="sub">${esc(topicLabel)} · ${esc(lead.business || lead.name)}</p>${notice ? `<p class="note">${esc(notice)}</p>` : ""}${leadCard(lead, topicLabel)}${form}`);
}

export function donePage(title, message) {
  return shell(title, `<h1>${esc(title)}</h1><p class="sub">${esc(message)}</p>`);
}
