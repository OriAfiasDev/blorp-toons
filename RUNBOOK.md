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
- Read `BIBLE.md`, `data/PLAYBOOK.md` (decision rules), `data/STRATEGY.md` (how we get recommended: long-form shows, playlists, metadata), `data/config.json`, `data/SCOREBOARD.md`, the top of `data/learnings.md`, and `data/log.json`.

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

## 2b. YouTube ids of Zernio posts
For every log entry with `publisher: "zernio"`, a `zernioPostId` and no `youtubeId` whose time has passed: `get_post` → if `platforms[0].status` is `published`, `python3 tools/publish_zernio.py record-yt epNN --video-id <platforms[0].platformPostId>`. If it is `failed`, note it in STATUS and treat the episode as `rendered` again (it gets scheduled first, RUNBOOK step 7).

## 2c. Playlists and metadata (Zernio on; since 2026-12-14, `data/STRATEGY.md` 3b and 3d)
All through the Zernio connector with `call_operation`; the script prints the exact arguments. Each edit spends YouTube quota on Zernio's side, so at most **20 edit calls per run**; leftovers wait for the next run. Commit and push after each group.
1. **Create missing playlists.** For each key in `data/config.json` → `zernio.playlists` whose `id` is null: `call_operation listAccountDestinations {accountId}`; if a playlist with exactly that `title` exists, store its id. Otherwise `call_operation createAccountDestination {accountId, body}` with `title`, `description` and public privacy (the v1 docs name the fields `title`, `description`, `privacy: "public"`; if the v2 schema refuses that body, read the error, use `docs_search "create YouTube playlist"`, fix only the shape, and log the working shape in `data/learnings.md`). Store the returned id at once (commit + push) so no later run creates a duplicate. Never delete or rename a playlist.
2. **One-time description and tag refresh** for every published video without `metaRefreshedAt` (ep01–ep06 first, at most 6 per run): write a 2–3 sentence story `description` and 300–480 characters of `tags` in `data/log.json` (STRATEGY section 4), run `python3 tools/publish_zernio.py lint epNN` until it passes, then `python3 tools/publish_zernio.py meta epNN --refresh` → `call_operation` with the printed `operation_id` and `arguments` → when it answers a job, `get_job` until it is done → `python3 tools/publish_zernio.py record-meta epNN --refresh`. Titles stay as they are here.
3. **Playlist sync:** `python3 tools/publish_zernio.py playlists-todo --max 8`, then for each row `meta <id> --playlist <key>` → `call_operation` → `record-meta <id> --playlist <key>`.
4. **Flop title change** (PLAYBOOK section 6): `meta epNN --title "<new title>"` → `call_operation` → `record-meta epNN --title "<same>"`.
5. **Custom thumbnails (since 2026-12-26, STRATEGY section 0).** Ori verified the channel on Dec 26; YouTube may take up to a day to allow custom thumbnails. Each run, until `data/config.json` → `thumbnails.customAllowed` is true: upload `thumbs/lf04.jpg` into Zernio storage (RUNBOOK 7.3a) and run `meta lf04 --thumb thumbs/lf04.jpg --thumb-url <media.zernio.com url>` → `call_operation` → `get_job`. A 403 "doesn't have permissions" means not yet: note it in STATUS (one line) and stop thumbnails for this run. If it is still 403 on Dec 29, tell Ori once that Studio → Settings → Channel → Feature eligibility must show the phone-verified features on, and that reconnecting YouTube in Zernio may be needed. When the job succeeds: set `thumbnails.customAllowed: true`, `record-meta lf04 --thumb thumbs/lf04.jpg`, then back-fill every long video (`lfNN`, `cNN`, `mNN`) with a `thumbs/` file and no `customThumbAt`, newest first, at most 6 per run (count them in the 20 edit calls). From then on every new post's thumbnail is checked live the next run (`get_post`; if YouTube shows none, set it with `meta --thumb`). A 429 means YouTube's thumbnail rate limit: stop for the run.
If a call fails because the operation or field shape changed, fix only that, log it in learnings, and go on; this step never blocks publishing.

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
- Tag every episode in `data/log.json` with `format`, `topic`, `subNiche`, `focus`, `hookType`, `titlePattern`, `value` (the BIBLE rule 7 beat: share, help, make-up, creative-fix…), and `remakeOf` / `series` where they apply. The scoreboard groups by these fields; an untagged video teaches nothing. `titleSuffix` (H10) and `playlist` are set by the publisher script.
- Write the `description` as 2–3 plain sentences that tell the story with the characters' names, and `tags` as 300–480 characters (broad, series, story), per `data/STRATEGY.md` section 4. `python3 tools/publish_zernio.py lint epNN` must pass.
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

## 5c. Weekly long-form show (since 2026-12-14, `data/STRATEGY.md` 3a)
**Since 2026-12-26 the weekly slot is a full-episode marathon, not a Shorts compilation** (STRATEGY section 0, item 2). c02 (Dec 26) was the last Shorts compilation; the hbNN/compile.py steps below stay for reference only.
**Marathon steps** (Saturday 15:00 Israel, built in Thursday's or Friday's run; the first one, m01, goes out **Wed Dec 30 15:00** with lf01–lf09, then every Saturday 15:00; a second weekly marathon on Wednesdays stays if m01 beats the median original at 72 h):
1. Pick 8–12 published originals (`lfNN`, status published), 20–30 minutes in total: the newest week first, then the best-indexed older ones; one theme when possible (winter, home, school, holidays), else "Full Episodes". An episode may be in at most 3 marathons (`marathons` list on its log entry).
2. `python3 tools/marathon.py mNN lfAA lfBB ...` in the run's container (ffmpeg + Pillow; a few minutes). It cuts each episode's opening card and end card (keeps the first opening and the last end card), writes `out/mNN.mp4` (NOT committed, too big for git), `thumbs/mNN.jpg`, `qa/mNN.txt` (duration, size, chapters) and `qa/mNN_sheet.png`.
3. Look at the sheet and thumbnail (Read them): every episode present, no black or frozen frames, chapters in order.
4. Log entry: `id: "mNN"`, `kind: "long"`, `format: "M1"`, title like "Pip's Funniest Winter Episodes | 25 Minutes of Funny Cartoons for Kids" (no all caps; the minutes as in `qa/mNN.txt`), a 2–3 sentence description naming the stories, `chapters` copied from `qa/mNN.txt`, `tags`, `episodes`, `duration`, `status: "rendered"`; add `mNN` to each episode's `marathons`. `lint mNN` must pass.
5. Upload `out/mNN.mp4` and `thumbs/mNN.jpg` into Zernio storage (7.3a; the presigned PUT takes large files) and `post mNN --media-url ... --thumb-url ...` at the marathon time. Playlist `episodes` (and `shows`). Commit thumbs/qa/log, not the video.
**Old Shorts-compilation steps (no longer scheduled):**
Do this in the run on **Thursday** (it fills Friday's Shorts and prepares Saturday's show), or in any later run that week if Thursday's was missed. Skip when `cadence.longForm` says the week already has a show, or when fewer than `minStories` Shorts are published.
1. Pick a theme with 10–20 published Shorts that fit it (start with the theme of the best index in the scoreboard; then rotate: gaming, Mochi, school, brothers, seasonal, "best of the week"). Each Short may be in at most `storyReuseMax` shows (`shows` list on its log entry). Order: strongest story first, then alternate characters.
2. Write a host intro `episodes/hbNN.js` (5–8 s, same engine and structure as an episode, `id: 'hbNN'`): Pip waves, holds up a sign with 1–3 words of the theme, Mochi or Bo pops in, Blorpish line, bouncy music. Smoke-test it like an episode (`node --check` + `node tools/smoke.js hbNN`). Optional outro `hbNN+1` (Pip waves bye). Push; Actions renders it (`tools/ci_render.sh` renders `hb` files too); pass the quality gate on its QA sheet.
3. Write `compilations/cNN.json`: `{"id", "title", "thumbTitle" (2–4 words), "theme", "intro": "hbNN", "outro"?: "hbMM", "episodes": [...]}`. Build it in the run's container: `python3 tools/compile.py cNN` (about 2 minutes; needs ffmpeg + Pillow, install Pillow with pip if missing). If the container cannot build it, push the spec alone and the `compile` workflow builds it on GitHub; wait for `videos/cNN.mp4` as in step 5b.
4. Look at `qa/cNN_sheet.png` and `thumbs/cNN.jpg` (Read the images): every story framed, cards readable, nothing cropped, thumbnail words readable at a glance. `qa/cNN.txt` holds the duration, size (must be ≤ 18 MB) and chapters.
5. Add a log entry: `id: "cNN"`, `kind: "long"`, `title` (STRATEGY section 4, no `#shorts`), `description` (2–3 sentences about the show), `chapters` (copied from `qa/cNN.txt`), `tags`, `format: "S1"`, `stories`, `duration`, `status: "rendered"`; add `cNN` to the `shows` list of every Short in it. `lint cNN` must pass.
6. Publish in step 7 at `cadence.longForm` day and time, with `--thumb thumbs/cNN.jpg`. It is extra to the day's two Shorts.

## 5d. Daily original long-form episode (since 2026-12-20, Ori's request)
Every daily run also makes **one brand-new 16:9 episode for the next day**, written from scratch and unrelated to the Shorts (the Saturday compilation in 5c stays). `cadence.original` in `data/config.json`.

**From the run that schedules Mon Dec 28 onward (Ori approved on Dec 24): two originals a day and one Short.** Weekdays: original at 16:00, original at 20:00, Short at 23:00 (**the Short is always a "Types of kids" F2 Short since Dec 26**: the only Short format still getting views). Weekends: original at 17:00, original at 20:00, Short at 23:00 (Saturday also has the compilation at 15:00). Write the two originals on different topics and casts so they don't compete; if only one original passes QA in a run, publish it at 20:00 and leave the 16:00/17:00 slot empty rather than shipping a broken one. `cadence.original.timesFrom` and `cadence.shortsFrom`.
1. Write `episodes/lfNN.js` (next free number) with `size: 'landscape'` in `window.EPISODE`; the engine then runs at 1920×1080 (`W`, `H`). Target **3–4 minutes** (`targetSeconds`, since Dec 26; the old 17 MB cap is gone), one story with a clear goal, a problem that grows, a funny low point and a kind or creative fix (BIBLE rule 7), the same cast, no words (Blorpish lines, emoji bubbles, short English sign pills only). Structure it as 6–9 scenes in a `SCENES` list with a whipe between scenes; **cold open (since Dec 26): no title card.** Frame 1 is already the story (the problem visible or about to happen within 2 s); the title appears as a small pill over the first action for about 2 s (`label()`), never as a separate card. End with a 5–6 s "The End / See you tomorrow!" card. The first chapter is `0:00 <first beat>`, not "Blorp Toons!". Use `episodes/lf01.js` as the pattern (floor at y 760, feet at y 900, characters at s 0.85–1.05; wide shots can pan with `ctx.translate(-pan, 0)` over a world up to 3840 wide).
2. Smoke-test (`node --check`, `node tools/smoke.js lfNN`) and a local audio check, then push in the same commit as the day's Shorts. Actions renders it (`ci_render.sh` knows `lf`), makes a 24-frame QA sheet and delivers `videos/lfNN.mp4` at 1280×720 under ~45 MB (since Dec 26; media goes into Zernio storage, 7.3a), and `thumbs/lfNN.jpg` from `EPISODE.thumb`.
3. Quality gate as for a Short, on `qa/lfNN_sheet.png` / `qa/lfNN_vsheet.png`: characters visible and not cut, pills readable, each scene's beat clear from one frame. Re-render by deleting `videos/lfNN.mp4` in the fix commit.
1b. **Designed thumbnail (required since Dec 26):** add `thumb: { t, zoom: { z, x, y }, text, textPos }` to `window.EPISODE`: the moment where the problem is most visible (the same moment the opening teases), zoomed 1.3–1.8× so the main faces fill the frame, faces warm or surprised (no crying, screaming or danger), 1–3 words of text in normal case ("Tangled!", "Come back!"), nothing important in the bottom-right corner. Engine rules in `engine/engine.js` ("designed thumbnails"); examples in lf01–lf07. Preview without a browser: `npm i @napi-rs/canvas @fontsource/lilita-one` in a temp folder, then `NODE_PATH=<it>/node_modules node tools/thumb_local.js lfNN` and Read `out/lfNN_thumb.png`. Actions renders the final one into `thumbs/lfNN.jpg`.
1c. **Topic:** follow the seasonal calendar in STRATEGY section 0 item 5 (publish 1–2 weeks before the day); the other daily original is an evergreen home or school story with a clear, visible problem.
4. Log entry: `id`, `kind: "long"`, `format: "L1"` (original), `title` (STRATEGY section 4; **H14 since Dec 26: odd lf numbers use the series style "Pip and the …", even lf numbers a problem-first title with one emoji, e.g. "Pip Gets Tangled in the Holiday Lights! 🎄"**; set `titleStyle` to `series` or `problem`; no all caps, no `#shorts`; the script adds the suffix), `description` (3–4 sentences), `chapters` (the scene start times, `0:00 …`), `tags`, `topic`, `cast`, `duration`, `value`. The publisher puts `lfNN` in the `episodes` playlist (and `all` next run), category Film & Animation.
5. Schedule at `cadence.original.time` (20:00 Israel) for the next day with `--thumb thumbs/lfNN.jpg`. Zernio's caps (25 posts an hour, 50 a day per YouTube account) leave plenty of room for 2 Shorts + 1 original (+ the Saturday compilation).
6. If the original cannot be finished or does not pass QA in the run, schedule the Shorts anyway and carry the original to the next run; never ship a broken one.

## 6. Quality gate (every episode, no exceptions)
1. `python3 render.py epNN --stills <6–8 key moments>`, then `python3 tools/sheet.py stills epNN`, then **look at the sheet** (Read the png). Fix hidden or cropped characters, overlaps, unreadable text, empty frames, wrong expressions. Repeat until clean.
2. `./make.sh epNN`
3. `python3 tools/sheet.py video epNN <8 times across the video>` and look at it.
4. `python3 tools/audiocheck.py epNN`: peak below 1.0, no unintended silence of 3 s or more, voice and SFX present where planned.
5. If ep01 was affected by engine changes, re-render one ep01 still to confirm nothing broke.
6. Kids quality (BIBLE rule 7): could a 6-year-old tell the story from the sheet alone? Is the value beat visible? Is anyone humiliated or is a mean act rewarded? Fix before publishing.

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
3a. **Media goes into Zernio, not jsDelivr (since 2026-12-22).** On Dec 21 jsDelivr answered Zernio with HTTP 429 and two posts failed ("Failed to fetch video source: 429"), leaving empty "Processing will begin shortly" placeholders on YouTube. For every video and its thumbnail: call `create_media_upload` (filename, contentType video/mp4 or image/jpeg, size), upload the file with `tools/zernio_put.sh <file> '<uploadUrl>'` (r2.cloudflarestorage.com is reachable from the run's container), call `complete_media_upload`, and pass the returned `https://media.zernio.com/...` URLs to `post` as `--media-url` / `--thumb-url`. Zernio moves the file from `temp/` to `media/` when the post is saved. If a scheduled post still points at jsDelivr, change it with `call_operation updatePost {postId, body: {mediaItems: [...]}}`. A failed post: retry with `create_post_retry` (publishes at once) right after updating its media; do not change its time first (a post whose time was changed stops counting as failed and the retry does nothing; then set it to draft with `updatePost {isDraft: true}` and create a new post).
3b. **Zernio:** render a thumbnail first (`python3 render.py epNN --stills <t>` at the funniest reaction, then `ffmpeg -y -loglevel error -i out/epNN_still_<t>.png -q:v 3 thumbs/epNN.jpg`), commit and push it with the video, then
   `python3 tools/publish_zernio.py post epNN --sha <SHA> --at YYYY-MM-DDTHH:MM:SS --thumb thumbs/epNN.jpg`
   (local time in `config.timezone`; the script sets made for kids, public, not synthetic, the category (Comedy for Shorts, Film & Animation for shows), the series playlist when its id exists, the full description with the playlist link and channel line, the H10 title suffix, and writes the post id into the log). It runs `lint` first and refuses a risky word. If Zernio answers with an error, retry once; if it still fails and the month has Metricool room, schedule that video in Metricool instead and log the reason; otherwise go to **Failure**.
4. Store the returned post id or `plannerUrl` on each log entry, set status `scheduled` with the time, then commit and push again.

## 8. Finish
Update `data/STATUS.md` (date, what was scheduled, any warnings), then commit and push. End with a single short line. **Do not notify Ori when things worked.**

## Failure
For anything that blocks publishing (Metricool disconnected or brand missing, push rejected, renderer broken beyond repair, cap reached unexpectedly):
- Write the details to `data/STATUS.md` and commit and push if possible.
- If Zernio fails twice in a row across runs, set `zernio.enabled` to false in `data/config.json`, fall back to Metricool within the cap, and say so in the notification.
- Send **one** push notification to Ori, in Hebrew, short: what broke and the single action he needs to take (for example: "the Metricool connection expired; reconnect it in Claude's connector settings").
- Do whatever still makes sense (for example, render and commit the episodes so the next run can schedule them).
