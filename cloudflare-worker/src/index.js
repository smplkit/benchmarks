// SPDX-License-Identifier: MIT

// Cloudflare Worker: hourly smplmark.org cron-skew measurement sender.
//
// A Cron Trigger fires scheduled() at the top of every hour (see the
// `triggers.crons` entry in wrangler.jsonc). Each run POSTs one JSON:API
// measurement to the smplmark.org benchmark board under subject
// "cloudflare-workers" — the Workers counterpart of the GitHub Actions sender
// in .github/workflows/cron-skew.yml (subject "github-actions").
//
// The API key is a Worker secret (SMPLMARK_API_KEY), never committed. Set it in
// production with: npx wrangler secret put SMPLMARK_API_KEY
// For local runs it comes from .dev.vars (gitignored).

const MEASUREMENT_URL = "https://app.smplmark.org/api/v1/measurements";

const MEASUREMENT_BODY = {
  data: {
    type: "measurement",
    attributes: {
      run: "run-96135dcd",
      subject: "cloudflare-workers",
      metrics: {},
    },
  },
};

async function postMeasurement(env) {
  const response = await fetch(MEASUREMENT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/vnd.api+json",
      Authorization: `Bearer ${env.SMPLMARK_API_KEY}`,
    },
    body: JSON.stringify(MEASUREMENT_BODY),
  });

  const text = await response.text();
  if (!response.ok) {
    // Throwing marks the cron invocation as errored in Cloudflare's dashboard.
    throw new Error(`measurement POST failed: HTTP ${response.status} — ${text}`);
  }
  console.log(`measurement POST ok: HTTP ${response.status} — ${text}`);
}

export default {
  async scheduled(event, env, ctx) {
    await postMeasurement(env);
  },
};
