/**
 * One way to send mail, two providers. Cloudflare Email Sending (the `EMAIL`
 * send_email binding) is used when it is bound; otherwise Resend, when a
 * RESEND_API_KEY secret exists. With neither, nothing is sent and the caller
 * is told, so a draft is never marked sent by mistake.
 *
 * `from` is {email, name}; `to` and `replyTo` are plain addresses.
 */
export async function sendMail(env, { from, to, replyTo, subject, text }) {
  try {
    if (env.EMAIL && typeof env.EMAIL.send === "function") {
      const res = await env.EMAIL.send({ to, from, replyTo, subject, text });
      return { ok: true, id: String(res?.messageId ?? ""), via: "cloudflare" };
    }
    const key = String(env.RESEND_API_KEY || "").trim();
    if (key) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify({
          from: from.name ? `${from.name} <${from.email}>` : from.email,
          to: [to],
          reply_to: replyTo || undefined,
          subject,
          text
        })
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) return { ok: false, error: `Resend ${res.status}: ${String(body?.message || "").slice(0, 200)}` };
      return { ok: true, id: String(body?.id ?? ""), via: "resend" };
    }
    return { ok: false, error: "no mail provider configured (bind EMAIL or set RESEND_API_KEY)" };
  } catch (e) {
    return { ok: false, error: String(e?.message || e).slice(0, 300) };
  }
}
