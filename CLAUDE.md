# Woorkshop.com mock site

Plain HTML pages, no build step and no server. This folder is the git project `Transfoorm/woorkshop.com` on GitHub, and GitHub Pages publishes its `main` branch to https://woorkshop.com.

**This repository is public.** Anyone can read every file in it, including this one and `HANDOVER.md`. Write nothing private here: no surnames, no employers' or workmates' names, no emails, no keys.

**A push is a publish.** Whatever is pushed to `main` is live on woorkshop.com about a minute later. There is no staging copy.

## Moving between the two Macs

Ken works on two Macs (home Mini, work Air) and never runs git; the dev runs everything. `main` is the only branch that travels. Two commands carry the work across, each the whole message, any casing. `HO` alone means `HANDOFF`; `PU` alone means `PICKUP`. (Ken, 21 Dec 2026: "we better clone a Handoff and a pickup across"; the purpose in his words: "so I could read the mini and the Air seamlessly". These are the short versions for this folder; the long ones in the Workfoorce project do not apply here.)

- **`PICKUP`:** name the machine by the global rule in `~/.claude/CLAUDE.md` → `git fetch origin`, then fast-forward `main` only; if the folder has unsaved changes or has diverged, stop and report, never stash, merge or overwrite → read this file and `HANDOVER.md` completely → report the current state and the next action in plain words, then stop and wait for Ken's go. No edits until Ken picks the work.
- **`HANDOFF`:** `git fetch origin` and check local `main` is not behind → update the board, `HANDOVER.md`, in its own layout (your own dated lines and open items; never rewrite another dev's lines) → open each page listed in `versions.js` and check it loads with its badges → tell Ken in one line what will go live → commit the work and the handover together → push `main` → check local `HEAD` equals `origin/main` → stop any preview server this session started → report the pushed commit and stop. Do not wait on the publish.
- **`bye`:** as the global file says. It gives no leave to commit or push.

No commit or push without Ken's word.

## How the site is put together

- `index.html` is Example 1. Every other version is its own page in this folder.
- `versions.js` holds the list behind the Example badges beside the logo. A new version is a new page plus one line in that list.
- The light and dark choice is kept in the browser and shared by all versions.
- `CNAME` tells GitHub Pages the domain; leave it alone. `_config.yml` keeps the notes out of the website.
- The domain's DNS is at GoDaddy and points at GitHub Pages. It needs no further change.
- To look at a page before it is live: `python3 -m http.server 8765 --bind 127.0.0.1` in this folder, then http://127.0.0.1:8765/.
