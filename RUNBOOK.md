# Scheduled run: step by step

The routine runs every day at 12:40 Israel time and produces the videos for the next day (Ori, Dec 13). Each run follows this exactly. Ori is not watching and must not be asked anything. Decide, log the reason, continue.

## 0. Environment
- **Working branch: `claude/project-thread-aqk6pf`** (Ori's channel, Dec 13). The daily run happens in a runner thread that can push only to that branch, so the branch, not `main`, holds the live state (log, history, scoreboard, episodes, videos). Start every run with:
  `cd /home/claude/blorp-toons && git fetch origin && git checkout claude/project-thread-aqk6pf && git pull origin claude/project-thread-aqk6pf && git merge --no-edit origin/main && git push origin HEAD`
  If the branch does not exist on the remote yet, create it from `origin/main` (`git checkout -b claude/project-thread-aqk6pf origin/main`). `main` only carries changes to the instructions and tools; merging it first picks them up. If the merge conflicts, keep the branch's version of `data/` files and `main`'s version of everything else. Every commit in a run is pushed with `git push origin HEAD`, never to `main`. jsDelivr media URLs pinned to a commit SHA work on any branch, as long as the commit is pushed before the post.
- Repo at `/home/claude/blorp-toons`. If it is missing, clone it (or call `add_repo` with owner `OriAfiasDev`, repo `blorp-toons`, access `push` if that tool exists), then run the line above.
- **One run per day.** Two routines may fire at the same minute while the old weekly one is still on. Right after `git pull`, if `data/RUN_LOCK` already holds today's date (Asia/Jerusalem), another run owns today: stop with one line and change nothing. Otherwise write today's date and the time to `data/RUN_LOCK`, commit and push it at once. If that push is rejected, `git pull`, read the lock again, and stop if it now holds today's date.
- `cd /home/claude/blorp-toons && npm ci --silent`
- Check `python3 -c "import numpy, scipy, matplotlib, playwright"`. If anything is missing, install it with `pip install --break-system-packages <pkg>`. `render.py` uses system Chrome when it is present, otherwise Playwright's Chromium.
- Read `BIBLE.md`, `data/PLAYBOOK.md` (decision rules), `data/config.json`, `data/SCOREBOARD.md`, the top of `data/learnings.md`, and `data/log.json`.

## 1. Find the channel in Metricool
`getBrandSettings`, then pick the brand whose `networksData` contains `youtubeData` (owner blorptoons@gmail.com, brand id 8690408 at setup). Use its `id` as `blogId` and its timezone. If no brand has YouTube, the connection is broken: go to **Failure**.

## 2. Pull the numbers
Use `getAnalyticsDataByMetrics` for network `youtube` (call `getAnalyticsAvailableMetrics` first if unsure about field ids):
- connector **videos published in range**: title, date, url, views, watchMinutes, averageViewDuration, likes, shares. Range: the last 30 days (the Free plan keeps 30 days).
- connector **evolution**: subscribers, gained, lost, videoViews.
- connector **traffic source**.
- connector **all videos** (YTVV02, 04, 17, 06, 07, 08, 09, 12): same fields for every video, not only those published in range. Ask for it too; keep whichever returns rows.
- `getScheduledPosts` for the current and next calendar month (it carries each published post's YouTube id).
Save the verbatim responses to `data/metrics/YYYY-MM-DD.json` in the format at the top of `tools/analytics.py` (keys `videosAll`, `videosPublishedInRange`, `evolution`, `trafficSource`, `scheduledPosts`, plus `zernioPosts` from `python3 tools/publish_zernio.py posts` when Zernio is on). Then:
```
python3 tools/analytics.py ingest data/metrics/YYYY-MM-DD.json
python3 tools/analytics.py report
```
This fills YouTube ids, publish times and live titles in `data/log.json`, appends snapshots to `data/history.json` and `data/channel_history.json` (Metricool forgets after 30 days; the repo does not), and rewrites `data/SCOREBOARD.md`. Rows of nulls mean YouTube has not reported yet (2–3 day lag), not zero views.

## 3. Analyze and decide
- Read `data/SCOREBOARD.md` and apply the decision rules in `data/PLAYBOOK.md` section 5 (72 h minimum, index, WINNER → series, kill rule, explore until 8 videos have 72 h of data, then 60 / 40).
- Update the hypothesis register in `PLAYBOOK.md` (status: open / supported / rejected, with the numbers). Add new hypotheses when the data suggests one.
- Write a dated section at the top of `data/learnings.md`: what happened (with numbers from the scoreboard), what it means, and this run's plan: which sub-niches double down, which are new tests, and which earlier premise gets remade (PLAYBOOK section 6).
- Look at today's date for upcoming seasonal moments (holidays, school breaks, back-to-school) and use them.

## 4. How many videos this run
Each run fills **tomorrow** (Asia/Jerusalem) only. Count what is already scheduled or published for tomorrow from `getScheduledPosts` and, when Zernio is on, `python3 tools/publish_zernio.py posts`.
- **Zernio on** (`data/config.json` → `zernio.enabled: true`): tomorrow gets `cadence.postsPerDayUncapped` (2) Shorts, at the day's slot and `cadence.slots.secondSlotWhenTwoPerDay`. N = 2 minus what tomorrow already has. If tomorrow already has two, skip writing episodes.
- **Zernio off:** Metricool only. Count YouTube posts in tomorrow's calendar month (published and scheduled). Room = 19 minus that count. Days left = days from tomorrow to the end of that month. Schedule one for tomorrow only if room > 0 and room ≥ days left ÷ 2 rounded up, or if the previous day had no post; otherwise N is 0. This spreads the cap over the month instead of spending it in ten days. Never above 19 in a calendar month.
- Never more than `cadence.maxPostsPerDay`, never in the past, never on a day that already has its slots used. If N is 0, skip writing episodes: do the analysis and learnings only.

## 5. Write the episodes
- Next ids continue from the highest `epNN` in `episodes/`.
- For each: one-line premise, then a hook (frame 1 plus a caption of 7 words or fewer), 4–7 beats with timestamps, a twist at about 70 %, a punchline, and a loop-back ending.
- Follow the BIBLE variety rules: at least 3 formats in the week, never the same format back to back, distinct settings and jokes.
- Tag every episode in `data/log.json` with `format`, `topic`, `subNiche`, `focus`, `hookType`, `titlePattern`, and `remakeOf` / `series` where they apply. The scoreboard groups by these fields; an untagged video teaches nothing.
- Implement `episodes/epNN.js`, using ep01–ep03 as the pattern. Keep the main characters large and visible, and keep bubbles and marks away from the caption area (y < 380) and the frame edges.

## 5b. Rendering happens on GitHub Actions (since 2026-12-13)
The run's container has no browser and cannot download one (network policy). Ori approved moving rendering to GitHub (Dec 13).
- Write `episodes/epNN.js` and its `data/log.json` entry (status `written`), then smoke-test without a browser: `node --check episodes/epNN.js && node tools/smoke.js epNN` (runs every frame against a stub canvas; catches runtime errors).
- Commit and push to the working branch. `.github/workflows/render.yml` renders every episode that has no `videos/epNN.mp4` (`tools/ci_render.sh`) and commits back `videos/epNN.mp4`, `thumbs/epNN.jpg` (frame `thumbT` from the episode, else 60 %), and `qa/epNN_sheet.png`, `qa/epNN_vsheet.png`, `qa/epNN_audio.txt`. A render takes about 3–6 minutes.
- Wait for it: poll `git fetch origin <branch>` every 30 s until `videos/epNN.mp4` exists on the remote branch, up to 15 minutes. Check the run with `gh api "repos/oriafiasdev/blorp-toons/actions/runs?per_page=3"`; on failure read the job log (`gh api repos/oriafiasdev/blorp-toons/actions/jobs/<id>/logs`), fix, push again.
- If the render does not land in time, leave the episode `written`; the next run schedules it first. Report to Ori only if rendering fails on two runs in a row.
- To force a re-render after fixing an episode, delete its `videos/epNN.mp4` in the same commit as the fix.
- Then do the quality gate below by **reading the committed QA images** (`qa/epNN_sheet.png`, `qa/epNN_vsheet.png`, `qa/epNN_audio.txt`) instead of rendering locally. Do not try to install a browser in the run's container.
- **Branch:** the run pushes to its working branch `claude/project-thread-aqk6pf` (this session may not push to `main`). The workflow runs on that branch and on `main`. Media URLs are pinned to a commit SHA, which works from any branch.

## 6. Quality gate (every episode, no exceptions)
1. `python3 render.py epNN --stills <6–8 key moments>`, then `python3 tools/sheet.py stills epNN`, then **look at the sheet** (Read the png). Fix hidden or cropped characters, overlaps, unreadable text, empty frames, wrong expressions. Repeat until clean.
2. `./make.sh epNN`
3. `python3 tools/sheet.py video epNN <8 times across the video>` and look at it.
4. `python3 tools/audiocheck.py epNN`: peak below 1.0, no unintended silence of 3 s or more, voice and SFX present where planned.
5. If ep01 was affected by engine changes, re-render one ep01 still to confirm nothing broke.

## 7. Publish files, then schedule
Choose the publisher from `data/config.json`. **Zernio on:** every video goes through Zernio (steps 1, 2, then 3b). **Zernio off:** Metricool (steps 1, 2, 3). Never schedule the same video in both.
Log entries that are still `rendered` (never scheduled) from earlier runs are scheduled first and count toward N.
1. Add the new entries to `data/log.json` (id, title, format, topic, cast, duration, description, tags, status `rendered`). Then `git add -A && git commit -m "week YYYY-MM-DD: epNN–epMM" && git -c push.negotiate=true push origin HEAD`.
2. Get the commit SHA. Media URL (primary): `https://cdn.jsdelivr.net/gh/OriAfiasDev/blorp-toons@<SHA>/videos/epNN.mp4` (serves video/mp4). Fallback: `https://raw.githubusercontent.com/OriAfiasDev/blorp-toons/<SHA>/videos/epNN.mp4` (serves octet-stream). Record which one Metricool accepted in `data/STATUS.md` so later runs start with it.
3. `createScheduledPost` for each video:
   - `blogId`, `date` (ISO with offset), and `info`:
     `{"autoPublish": true, "draft": false, "providers": [{"network": "youtube"}], "text": "<1–2 line kid-safe description, no links>", "media": ["<url>"], "publicationDate": {"dateTime": "YYYY-MM-DDTHH:mm:ss", "timezone": "<brand timezone>"}, "youtubeData": {"title": "<title> #shorts", "type": "short", "privacy": "public", "tags": [...], "category": "COMEDY", "madeForKids": true, "isAiGeneratedContent": false}, "firstCommentText": "", "descendants": [], "shortener": false, "smartLinkData": {"ids": []}, "hasNotReadNotes": false, "mediaAltText": []}`
   - Time slots until the data says otherwise: weekdays 23:00 Asia/Jerusalem (about 16:00 US Eastern, after school), weekends 17:00 Asia/Jerusalem (about 10:00 US Eastern). After 3 or more weeks, also consult `getBestTimeToPostByNetwork` and learnings. Never in the past; one per day.
   - If the media URL is rejected, retry once with the fallback URL. If that also fails, go to **Failure**.
3b. **Zernio:** render a thumbnail first (`python3 render.py epNN --stills <t>` at the funniest reaction, then `ffmpeg -y -loglevel error -i out/epNN_still_<t>.png -q:v 3 thumbs/epNN.jpg`), commit and push it with the video, then
   `python3 tools/publish_zernio.py post epNN --sha <SHA> --at YYYY-MM-DDTHH:MM:SS --thumb thumbs/epNN.jpg`
   (local time in `config.timezone`; the script sets made for kids, public, not synthetic, category Comedy, and writes the post id into the log). If Zernio answers with an error, retry once; if it still fails and the month has Metricool room, schedule that video in Metricool instead and log the reason; otherwise go to **Failure**.
4. Store the returned post id or `plannerUrl` on each log entry, set status `scheduled` with the time, then commit and push again.

## 8. Finish
Update `data/STATUS.md` (date, what was scheduled, any warnings), then commit and push. End with a single short line. **Do not notify Ori when things worked.**

## Failure
For anything that blocks publishing (Metricool disconnected or brand missing, push rejected, renderer broken beyond repair, cap reached unexpectedly):
- Write the details to `data/STATUS.md` and commit and push if possible.
- If Zernio fails twice in a row across runs, set `zernio.enabled` to false in `data/config.json`, fall back to Metricool within the cap, and say so in the notification.
- Send **one** push notification to Ori, in Hebrew, short: what broke and the single action he needs to take (for example: "the Metricool connection expired; reconnect it in Claude's connector settings").
- Do whatever still makes sense (for example, render and commit the episodes so the next run can schedule them).
