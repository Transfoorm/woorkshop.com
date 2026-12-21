# Woorkshop — the board

The moving thread for Woorkshop (woorkshop.com). Started 21 Dec 2026.

Two lists only: things yet to do (`## OPEN ITEMS`) and things finished (`## DONE`).
Only what is decided goes on this board. Ideas still being talked over sit under
`## ASKED, NOT DECIDED` until Ken rules on them.

This folder is the live site: a push to `main` publishes it. No commit or push
without Ken's word (`save` / `push`). Keep surnames, employers and workmates'
names out of this file.

## WHAT IS DECIDED

- **Woorkshop is a new app, the third beside Infoorm and Workfoorce.** Ken, 20 Dec
  2026: "It's a new app for sure." Ken, 21 Dec 2026: "OK its the next project."
- **The name is Woorkshop, at woorkshop.com.** Ken, 21 Dec 2026: "which I like a lot".
- **Same engine, new layout.** It is cloned from the current app: the same brain
  and hands, laid out around routines first. The engine itself lives in
  `/Users/ken/App/ip`; engine faults are fixed there, never here.
- **Example 2 is the layout to build from.** Jay, 21 Dec 2026: "example 2 is how I
  would use it!"
- **How the work is done.** Evenings and weekends over FaceTime from the Christmas
  catch-up: Ken codes live, Jay tests.
- **Running cost.** Ken's estimate, 21 Dec 2026: about $50 a month once login and
  the database are hooked in.

## WHERE IT STANDS (21 Dec 2026)

A mock only. Two pages, `index.html` (Example 1) and `example-2.html` (Example 2),
with the badges beside the logo set in `versions.js`. The Day/Night switch works;
nothing else does. No login, no database, no engine.

## OPEN ITEMS

- **W1. Pick the test drive.** Ken asked Jay (21 Dec 2026, 7:27 am) whether the M
  drive is on a laptop or a PC. The fallback is a mock M drive on Ken's own
  SharePoint. Waiting on Jay's answer.
- **W2. Hook the mock to the engine.** Login, database and the engine behind
  Example 2's layout. Not started. To be designed whole before any build.
- **W3. Settle the side list.** Jay asked whether the side list will be branches of
  routine types and routine sub-tasks. Ken, 21 Dec 2026: "I think we would set up
  a job and see".
- **W4. Bring the folder to the home Mini.** The Mini has no copy of this folder
  yet. Once, in any session there: clone `Transfoorm/woorkshop.com` into
  `~/App/ws`, then say `PICKUP` in a session in that folder.

## ASKED, NOT DECIDED

Jay's asks from the thread, 20 and 21 Dec 2026. None is ruled on yet.

- **Sub-routines.** A routine branches into smaller ones, so one step can be run
  alone. Jay: "you could break routines down to sub-routines, that you may only
  need individual steps rather than the whole task".
- **Chat stays.** Jay called it "critically important". Every routine pressed
  opens a new chat while it works, with the usual back and forth.
- **Edit by chatting.** Right-click a routine to open it and talk about a change.
- **One top folder.** Only the top folder is linked, and each routine knows where
  it reads and writes. Ken, 20 Dec 2026: "Works with One Drive but you can't use
  the PC Root folder."

Gaps the dev named in Example 2, also not ruled on: how a work flow or a routine
is made, and what a second computer shows before its folder is linked.

## DONE

- 21 Dec 2026: the mock site is live at woorkshop.com with Example 1 and Example 2.
- 21 Dec 2026: `PICKUP` and `HANDOFF` are defined for this folder in `CLAUDE.md`
  (Ken: "we better clone a Handoff and a pickup across"), with how the site is
  hosted (GitHub Pages, DNS at GoDaddy, https on) and how to add an example.
  `_config.yml` keeps `CLAUDE.md` and this board off the website itself.
