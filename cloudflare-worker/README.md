# cloudflare-worker — smplmark cron-skew sender

A Cloudflare Worker that posts one measurement per hour to the
[smplmark.org](https://smplmark.org) cron-skew benchmark board under
**subject `cloudflare-workers`**. It is the Workers counterpart of the GitHub
Actions sender in [`.github/workflows/cron-skew.yml`](../.github/workflows/cron-skew.yml)
(subject `github-actions`) — same `run-96135dcd`, same endpoint, same JSON:API body.

## How it works

A [Cron Trigger](https://developers.cloudflare.com/workers/configuration/cron-triggers/)
(`0 * * * *`, UTC) fires the Worker's `scheduled()` handler at the top of every
hour. The handler `POST`s to `https://app.smplmark.org/api/v1/measurements`. The
board timestamps arrival and computes skew from the expected tick.

Cron Triggers run on the **free** Workers plan (up to 5 per account; 100k
requests/day), so this costs nothing.

## Deploy

```bash
npm install
npx wrangler secret put SMPLMARK_API_KEY   # paste the scoped smplmark key when prompted
npm run deploy
```

The API key is a Worker **secret** — never committed. For local runs it is read
from `.dev.vars` (gitignored):

```
SMPLMARK_API_KEY=sm_api_...
```

## Validate locally

```bash
npm run dev                                  # wrangler dev --test-scheduled
curl http://localhost:8787/__scheduled       # fires scheduled() once → real POST to the board
```

Watch the dev-server output for `measurement POST ok: HTTP 2xx`.

## Monitor

```bash
npm run tail        # live logs from the deployed Worker
```
