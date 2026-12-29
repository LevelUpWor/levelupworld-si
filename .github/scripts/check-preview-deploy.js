#!/usr/bin/env node
// check-preview-deploy.js <deploy-output-file>
// Accepts either a plain deployment URL or the CLI JSON output, looks the
// deployment up through the Vercel API, and passes only if it is READY and
// its target is not production. Never prints the token.
const fs = require("fs");

function extractRef(raw) {
  const text = String(raw || "").trim();
  if (!text) return null;
  // JSON shape: {"deployment":{"id":"dpl_...","url":"https://..."}} or {"id":...,"url":...}
  const start = text.indexOf("{");
  if (start !== -1) {
    try {
      const j = JSON.parse(text.slice(start));
      const d = j.deployment || j;
      if (d.id) return d.id;
      if (d.url) return String(d.url).replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    } catch (_) { /* fall through to plain URL */ }
  }
  const m = text.match(/https:\/\/([a-z0-9-]+\.vercel\.app)/i) || text.match(/\b(dpl_[A-Za-z0-9]+)\b/);
  return m ? m[1] : null;
}

async function main() {
  const file = process.argv[2];
  const ref = extractRef(fs.readFileSync(file, "utf8"));
  if (!ref) { console.error("::error::could not find a deployment URL or id in CLI output"); process.exit(1); }
  const token = process.env.VERCEL_TOKEN;
  const team = process.env.VERCEL_ORG_ID;
  if (!token || !team) { console.error("::error::missing VERCEL_TOKEN or VERCEL_ORG_ID"); process.exit(1); }
  const res = await fetch("https://api.vercel.com/v13/deployments/" + encodeURIComponent(ref) + "?teamId=" + encodeURIComponent(team), {
    headers: { Authorization: "Bearer " + token },
  });
  if (!res.ok) { console.error("::error::deployment lookup failed: HTTP " + res.status); process.exit(1); }
  const d = await res.json();
  const state = d.readyState || d.state;
  const target = d.target == null ? "preview" : d.target;
  console.log("deployment_id=" + d.id);
  console.log("deployment_url=https://" + d.url);
  console.log("readyState=" + state + " target=" + target);
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, "Deployment " + d.id + ": https://" + d.url + " (" + state + ", " + target + ")\n");
  }
  if (state !== "READY") { console.error("::error::deployment is " + state + ", not READY"); process.exit(1); }
  if (d.target === "production") { console.error("::error::deployment target is production"); process.exit(1); }
  console.log("preview_check=PASS");
}

if (require.main === module) main().catch((e) => { console.error("::error::" + e.message); process.exit(1); });
module.exports = { extractRef };
