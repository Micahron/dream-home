# Memory

_Last updated: 2026-04-10_

## Memory

- **CRITICAL — Deployment rule:** All apps for this project (and in general) must be deployed to Cloudflare Workers, NOT built as local HTML files. Wrangler.toml already exists in this folder. Before building anything, check where it will live. Local HTML can't do OAuth, proper auth, or realtime features. (added 2026-04-10)

- **Hard lesson:** The Dream Home app was initially built as a local HTML file (DreamHome.html). This was wrong — it should have been a Cloudflare Worker from the start. Google OAuth and certain Supabase auth flows do NOT work from file:// URLs. The fix required a full redeploy to Cloudflare. Don't repeat this. (added 2026-04-10)

- **Before building any app or feature:** Ask or check — (1) where does it deploy? (2) is there a wrangler.toml, package.json, or framework config already present? (3) will the feature require auth, redirects, or server-side logic? Match the build to the deploy target. (added 2026-04-10)

- **CRITICAL — Never hand Micah a terminal command to run.** He does not run commands from project folders. If I cannot deploy autonomously, I must say so BEFORE doing the work — not after. The Cloudflare MCP has no deploy endpoint and the sandbox has no wrangler auth. This gap must be flagged upfront on any Cloudflare build. (added 2026-04-10)
