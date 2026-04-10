# Dream Home — Handoff & New Chat Briefing

_Last updated: 2026-04-10_

---

## What This Document Is For

This is a briefing doc for the next Cowork session. It covers:
1. What the Dream Home app is and where it lives
2. The one-time GitHub setup needed to unlock auto-deploy
3. What needs to be built in a new dedicated chat (install skill, update skill, command center)

---

## 1. The Dream Home App

**What it is:** A shared task/progress tracker for 5 people (Micah, Ivan, Riley, Renee, Bethany) managing a group move from Virginia to Maryland in June 2026.

**Live URL:** `https://dream-home.[account].workers.dev` (Cloudflare Workers)

**Project folder (Mac):**
`/Users/micahrondinone/Documents/Cowork OS/Dream Home/Dream Home/`

**Key files:**
- `index.html` — the full app (single-page, ~56KB)
- `DreamHome.html` — working copy (always keep in sync with index.html)
- `worker.js` — Cloudflare Worker entry point (imports and serves index.html)
- `wrangler.toml` — Cloudflare Workers config (`name = "dream-home"`)
- `.github/workflows/deploy.yml` — GitHub Actions auto-deploy on push

**Backend:** Supabase (`tumezcfuuijyvgrhrcft.supabase.co`)
- Tables: `people`, `tasks`, `subtasks`, `settings`, `activity_log`
- Realtime subscriptions active

**Current app features:**
- Profile picker on first visit → saved to localStorage per device
- 5 person cards with progress rings, photos, colors
- Active user's card centered in grid with colored border + "You ✓" badge
- Switch User button in header
- Per-person task lists with categories, due dates, subtasks
- Add/delete tasks and subtasks for ANY person (not locked to your own)
- Activity log (Today / Week / Month views)
- Splash screen with hero photo (stored in Supabase settings)
- Confetti on task completion

---

## 2. ONE-TIME GitHub Setup (Unlocks Auto-Deploy)

The git repo is already initialized locally. To connect it to GitHub:

**Step 1 — Create a new GitHub repo:**
Go to github.com/new → name it `dream-home` → Private → Create (no README)

**Step 2 — Open Terminal and run:**
```bash
cd "/Users/micahrondinone/Documents/Cowork OS/Dream Home/Dream Home"
git remote add origin https://github.com/micahron3/dream-home.git
git push -u origin master
```

**Step 3 — Add Cloudflare API token to GitHub:**
- Go to: dash.cloudflare.com → My Profile → API Tokens → Create Token
- Use template: "Edit Cloudflare Workers"
- Copy the token
- Go to: github.com/micahron3/dream-home → Settings → Secrets → Actions
- Add secret: Name = `CLOUDFLARE_API_TOKEN`, Value = [your token]

**After this one-time setup:**
Every time Max makes changes to the app, Max commits and pushes to GitHub.
GitHub Actions runs automatically → deploys to Cloudflare Workers.
Micah never touches Terminal again for Dream Home.

---

## 3. New Chat: What Needs to Be Built

The next dedicated chat should build a proper **Master Command Center** for all of Micah's Cowork projects. The goal is that Max always knows what exists, where it lives, and how to update it — without having to rediscover it every session.

### 3a. The Problem Being Solved
Right now every new chat starts blind:
- Max doesn't know which apps exist or where they're deployed
- Max doesn't know the deployment process for each project
- Max wastes time and credits rediscovering context
- Micah has to re-explain the same things repeatedly

### 3b. What to Build

**A. Master Project Registry**
A single document (probably `PROJECTS.md` or a Supabase table) that lists every project:
- Name
- Type (Cloudflare Worker / Pages / local app / etc.)
- Live URL
- Project folder path
- GitHub repo URL
- Deployment method (GitHub Actions / manual / etc.)
- Last updated

**B. "Install" Skill**
A Cowork skill that:
- Reads the Master Project Registry
- Sets up a new project with the correct structure from day one
- Creates: wrangler.toml, worker.js, .github/workflows/deploy.yml, MEMORY.md
- Initializes git, creates GitHub repo (via GitHub MCP if available)
- Registers the project in the Master Registry

**C. "Update/Deploy" Skill**
A Cowork skill that:
- Reads MEMORY.md to know the project context
- After making file changes: commits, pushes to GitHub, triggers deploy
- Reports the live URL when done
- Micah never touches Terminal

**D. Recreate the Master Command Center**
A central hub app or dashboard that shows:
- All active projects with status
- Recent deployments
- Quick links to all live URLs
- Who's working on what

### 3c. Existing Projects (Known)
| Name | Worker Name | Status |
|------|-------------|--------|
| Dream Home | dream-home | ✅ Live |
| Ivan's Mom Tracker | ivans-mom-tracker | ✅ Live |
| Rank Up ASVAB | rank-up-asvab | ✅ Live |
| Life Force Project | life-force-project-app | ✅ Live |
| Unknown | raspy-paper-6b1b | ❓ Unknown |
| Unknown | empty-recipe-c493 | ❓ Unknown |

### 3d. Key Rules the New Chat Must Know
1. **All apps deploy to Cloudflare Workers** — check wrangler.toml before building anything
2. **Never give Micah a terminal command** — Max deploys autonomously via GitHub Actions push
3. **Always read MEMORY.md at session start** — it has project context
4. **DreamHome.html is the working copy** — always sync to index.html before deploying
5. **Supabase is the backend** — credentials are in the HTML (public anon key, safe for client use)

---

## 4. Notes on the GitHub MCP Gap

To push to GitHub from inside Cowork sessions, a GitHub MCP needs to be connected.
Without it, git push requires the user to run commands — which defeats the purpose.

**Recommended fix:** Add a GitHub MCP (github.com/modelcontextprotocol/servers has one).
Once connected, Max can: create repos, commit, push — fully autonomous end-to-end deployment.

Until then: after the one-time setup above, Max can run git commands through the bash workspace tool since the project folder is mounted.

---

_This document was created 2026-04-10. Start every new Dream Home session by reading this file._
