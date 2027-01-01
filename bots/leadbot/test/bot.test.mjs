import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import worker from "../src/index.mjs";

function d1() {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("../migrations/0001_lead_ledger.sql", import.meta.url), "utf8"));
  const prepare = (sql) => {
    let args = [];
    const q = {
      bind: (...a) => ((args = a), q),
      first: async () => db.prepare(sql).get(...args) ?? null,
      run: async () => { const r = db.prepare(sql).run(...args); return { meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } }; }
    };
    return q;
  };
  return { prepare, raw: db };
}
const ORIGIN = "https://www.restaurantrepairusa.com";
const setup = () => {
  const mail = [];
  return { mail, env: { LEDGER: d1(), APPROVAL_SECRET: "s".repeat(32), APPROVER_EMAIL: "a@example.com", REPLY_FROM: "r@example.com", NOTIFY_FROM: "n@example.com", ALLOWED_ORIGINS: ORIGIN, EMAIL: { send: async (m) => (mail.push(m), { messageId: "1" }) } } };
};
const lead = (fields, origin = ORIGIN) => new Request("https://bot.example/lead", { method: "POST", headers: { origin }, body: JSON.stringify({ topic: "service", lang: "en", fields }) });
const fields = { name: "Ana Diaz", phone: "5550100", email: "ana@example.com", equipment: "Ice machine" };

test("lead is logged and only the approver is emailed", async () => {
  const { env, mail } = setup();
  assert.equal((await worker.fetch(lead(fields), env)).status, 200);
  assert.equal(mail.length, 1);
  assert.equal(mail[0].to, "a@example.com");
});

test("customer gets mail only after Send, and only once", async () => {
  const { env, mail } = setup();
  await worker.fetch(lead(fields), env);
  const link = mail[0].text.match(/https:\S+\/bot\/approve\/\S+/)[0];
  assert.equal((await worker.fetch(new Request(link), env)).status, 200);
  assert.equal(mail.length, 1);
  const send = () => worker.fetch(new Request(link, { method: "POST", body: new URLSearchParams({ action: "send", body: "Hi Ana" }) }), env);
  assert.equal((await send()).status, 200);
  assert.equal(mail[1].to, "ana@example.com");
  assert.equal((await send()).status, 409);
  assert.equal(mail.length, 2);
});

test("other origins, duplicates and forged links are refused", async () => {
  const { env, mail } = setup();
  assert.equal((await worker.fetch(lead(fields, "https://evil.example"), env)).status, 403);
  await worker.fetch(lead(fields), env);
  await worker.fetch(lead(fields), env);
  assert.equal(mail.length, 1);
  assert.equal((await worker.fetch(new Request("https://bot.example/bot/approve/1.9999999999." + "A".repeat(43)), env)).status, 404);
});
