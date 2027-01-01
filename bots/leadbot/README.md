# Restaurant Repair USA lead bot

Logs each website lead, drafts a reply, emails an approval link. Nothing reaches a customer until Send is pressed.

## Turn on
1. `npx wrangler d1 create rr-leads`, then put the id in `wrangler.jsonc`.
2. `npx wrangler d1 migrations apply rr-leads --remote`
3. Set up sending for the domain (Cloudflare Email Sending, or a `RESEND_API_KEY` secret). Check existing mail DNS records first.
4. `npx wrangler secret put APPROVAL_SECRET` (long random string).
5. `npx wrangler deploy`
6. Set `leadBotUrl` in `src/data/business.ts` to `https://<worker address>/lead`.

Off switch: set `leadBotUrl` back to `''`.

The site's email delivery does not depend on this bot.
