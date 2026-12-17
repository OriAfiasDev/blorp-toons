# Status
**2026-12-08 (week 1 run): OK.** 5 YouTube Shorts scheduled in Metricool (brand 8690408, Asia/Jerusalem). All are made for kids, public, and not flagged as AI content.

| id | format | scheduled |
|---|---|---|
| ep01 | F1 gaming skit | Wed Dec 9, 23:00 |
| ep02 | F2 types of kids (test) | Thu Dec 10, 23:00 |
| ep03 | F1 2AM sneak | Sat Dec 12, 17:00 |
| ep04 | F3 winter break expectation vs reality | Sun Dec 13, 17:00 |
| ep05 | F4 "Never tell a cat NO" micro loop | Mon Dec 14, 23:00 |

- December so far: 5 of 19 YouTube posts.
- Media URL: the jsDelivr primary (`https://cdn.jsdelivr.net/gh/OriAfiasDev/blorp-toons@<SHA>/videos/epNN.mp4`) was accepted on the first try every time, and Metricool re-hosts the file on static.metricool.com. Start with it next time; the raw.githubusercontent fallback was never needed.
- No analytics yet: the channel was connected today. Next run will have the first 1–6 days of data.
- Warnings: none.

**2026-12-08 23:02 (manual re-run, same evening): nothing to do.** Metricool already shows the 5 posts above (earliest Dec 9 23:00), so N = 5 − 5 = 0. Analytics still 0 (subscribers, views). No rendered-but-unscheduled videos. Nothing was duplicated.

**2026-12-09 12:45 (first scheduled weekly run, Wed): OK, nothing to schedule.** Metricool is connected (brand 8690408, YouTube present). All 5 posts above are still PENDING; the first goes live tonight at 23:00. N = 5 − 5 = 0 for Dec 9–16, so no episodes were written. December: 5 of 19. Analytics: 1 subscriber, 0 views, no published videos yet. Note: the weekly run fires **Wednesdays 12:40**, so Tue Dec 15 has no post (one-day gap). Next run, Dec 16, should fill Wed Dec 16 → Tue Dec 22. Warnings: none.

**2026-12-12 09:55 (manual growth-system setup): OK.** ep01 and ep02 are PUBLISHED (YouTube ids `ILtM0pnSXrY`, `BU52mUm68KA`); ep03–ep05 still PENDING for Dec 12–14. December: 5 of 19 in Metricool. Added the analytics history + scoreboard, PLAYBOOK, Zernio publisher (disabled, waiting on Ori's one-time setup), and a twice-weekly cadence in the RUNBOOK. Note: the routine still runs once a week until the coordinator changes its schedule; with one run a week, plan a 7-day window as before. Warnings: none.

**2026-12-13 22:55 (manual): cadence change.** Ori asked for two Shorts a day now that Zernio is connected, and a daily run that produces the next day. The routine now runs daily at 12:40. Until the run can reach Zernio (network secret for zernio.com on the routine environment), it stays on Metricool and spreads the 19-a-month cap. Note: the Dec 13 run could not push to the repo (no write access); that must be fixed in the routine settings before the Dec 14 run can publish anything.

**2026-12-13 23:05 (manual): Zernio route.** The test run at 22:56 ran in the channel's built-in environment, so the network secret Ori saved on his Default environment never reached it (zernio.com 403), and the repo was not in its sources (push denied). Switched the Zernio route to the Zernio connector (MCP), which works from any environment; ROUTINE.md has the steps. Waiting on Ori to add the connector and on the repo being added to the channel.
- 2026-12-13 23:40 (thread): Zernio connector verified (account 6b1f03cb…, profile 6b1f03bc…), ids stored in config. Payload trimmed to documented YouTube fields; added profileId and externalId. ROUTINE: create_post directly, idempotency key, skip duplicates, and no Zernio post in a run that cannot push.

**2026-12-13 23:28 (manual live check, daily-runner session): BLOCKED on rendering.** Ori asked for one new episode scheduled for today before midnight. Today already had ep04 (published 17:00 via Metricool, YouTube `vIdkd8h40Yw`); ep05 is pending in Metricool for Dec 14 23:00. Zernio has no posts yet. Push to the repo works (session branch `claude/project-thread-aqk6pf`). Zernio connector works (account 6b1f03cb…, connected). Metricool works (brand 8690408). Blocker: this session's container has no Chromium for Playwright (`/opt/pw-browsers` empty, downloads disabled, and the download was refused by the session's permission check), so `render.py` cannot run and no new episode can be made. Nothing was posted, no Zernio test post. Zernio stays NOT CONFIGURED. Needed: Ori's OK for the session to download Playwright's Chromium (official Playwright download server) once.
- 2026-12-13 23:23: with Ori's OK, tried to get a browser three ways: Playwright's CDN (cdn.playwright.dev), Ubuntu's chromium (only a snap stub, unusable in the container), Google's Chrome download (dl.google.com). The session's network settings refuse both hosts (403). Still no renderer; nothing posted. Needs cdn.playwright.dev allowed in this session's environment network settings, or another rendering place.
- 2026-12-13 23:31 (live check): Zernio account 6b1f03cb… listed as connected; zernio.enabled set to true. ep06 rendered on GitHub Actions (first CI render). First Zernio post follows as the test.
- 2026-12-13 23:32: ep06 scheduled through Zernio for 23:50 (post 6b1f0e9c09608fdfe17c4c4e), media pinned to 22dfd9a. First Zernio post.
- 2026-12-13 23:20 (thread): routine runs can't push; daily work moves to a runner thread that pushes to claude/project-thread-aqk6pf. RUNBOOK step 0 and ROUTINE.md updated: that branch is the working branch, merge main in first.

- 2026-12-14 (thread): discovery strategy in place (data/STRATEGY.md): weekly long-form show via tools/compile.py, 7 playlists and metadata refresh through Zernio (RUNBOOK 2c, 5c). First show expected Sat Dec 19 once 10 Shorts are live. Waiting on Ori: phone-verify the channel for custom thumbnails.

**2026-12-14 13:00 (daily run, runner thread): OK.** Tue Dec 15 had nothing scheduled (N = 2). Wrote ep07 "Ranking homework EXCUSES" (F5 ranking, school) and ep08 "Having a BIG brother be like" (F6 chain, home), rendered on GitHub Actions, passed QA, and scheduled both through Zernio: ep07 Dec 15 16:00 (post 6b1fcbb3b26a1ffbeff934fb), ep08 Dec 15 23:00 (post 6b1fcbb65525dcab27ef2f9e). Media pinned to commit 94c370d. Metricool December: still 5 of 19 (ep05 pending tonight 23:00).
- Refreshed descriptions and tags on ep01–ep04 and ep06 through Zernio's createYouTubeVideoEdit (works on Metricool uploads too). ep05 follows once live.
- Playlists not created: Zernio's createAccountDestination refused every body shape tried. Next run: look the shape up once; not a blocker.
- First CI render failed (creak SFX takes no dur); fixed, and a local audio check now runs before every push.
- Analytics: still no per-video numbers in Metricool. Warnings: none.

**2026-12-15 13:00 (daily run, Tue): OK.** Today's ep07 (16:00) and ep08 (23:00) are pending in Zernio. ep05 went live yesterday (YouTube `jtdNuqhmyvA`, metadata refreshed); ep06 live (`lX3XEeYlS_4`). All 7 playlists are created (ids in config) and ep01–ep06 are in them. New for Wed Dec 16, both via Zernio: ep09 "Types of kids opening a PRESENT" at 16:00 (post 6b211c3e…, playlist holidays) and ep10 "Cleaning my room in 10 seconds" at 23:00 (post 6b211ce3…, playlist siblings). Both pass QA. December in Metricool: 5 of 19. No per-video analytics yet. Next: once ep07–ep09 are live, add them to playlists (`playlists-todo`). Thursday run makes the weekly long show. Warnings: none.

**2026-12-16 13:00 (daily run, Wed): OK.** Yesterday's ep07 (`MPbQFy3FP3s`) and ep08 (`OJ9_aDI4EQU`) are live; today's ep09 (16:00) and ep10 (23:00) are scheduled in Zernio. First per-video numbers came from Zernio's post metrics (Metricool still has no per-video rows): ep01 20 views, ep02 17, ep06 7, the rest 0–3; 4 subscribers. Too early to judge (median 9 at 72 h). New for Thu Dec 17, both via Zernio, media pinned to 9302621: ep11 "The LAST 10 seconds before WINTER BREAK" at 16:00 (post 6b226dc2…, playlist holidays, new sub-niche last-bell countdown) and ep12 "Me vs my BIG brother at video games" at 23:00 (post 6b226dcf…, playlist siblings). Both needed one QA re-render (hidden faces). Not done: playlist sync for ep07/ep08, next run. Next: Thursday run makes the weekly long show. Warnings: none.

**2026-12-17 13:00 (daily run, Thu): OK.** ep09 (`6Fuctatt27M`) and ep10 (`MXj26RprWAc`) are live; today's ep11 (16:00) and ep12 (23:00) are scheduled in Zernio. Zernio views/likes: ep01 20, ep02 17, ep06 7, the rest 2–5; 4 subscribers; median at 72 h = 7. Still noise. New for Fri Dec 18, via Zernio, media pinned to 32c9145: ep13 "5 minutes of GAMING vs 5 minutes of WAITING" at 16:00 (post 6b23c0c5…, playlist pip, new sub-niche screen-time timer) and ep14 "Me trying to WRAP a present" at 23:00 (post 6b23c0c8…, playlist holidays). Both took two QA rounds (characters hidden behind a table; action stuck in the bottom third). **First weekly show:** c01 "Best of the Week" (3:40, host intro hb01 + 10 stories, chapters) scheduled for Sat Dec 19 15:00 (post 6b23c0ca…, playlist shows, Film & Animation). Not done: playlist sync for ep07–ep10, next run. Warnings: none.
