# Weekly run: step by step

Each scheduled run follows this exactly. Ori is not watching and must not be asked anything. Decide, log the reason, continue.

## 0. Environment
- Repo at `/home/claude/blorp-toons`. If it is missing: call `add_repo` (owner `OriAfiasDev`, repo `blorp-toons`, access `push`), then clone it the way the tool instructs, then `git pull`.
- `cd /home/claude/blorp-toons && npm ci --silent`
- Check `python3 -c "import numpy, scipy, matplotlib, playwright"`. If anything is missing, install it with `pip install --break-system-packages <pkg>`. `render.py` uses system Chrome when it is present, otherwise Playwright's Chromium.
- Read `BIBLE.md`, `data/learnings.md` and `data/log.json`.

## 1. Find the channel in Metricool
`getBrandSettings`, then pick the brand whose `networksData` contains `youtubeData` (owner blorptoons@gmail.com, brand id 8690408 at setup). Use its `id` as `blogId` and its timezone. If no brand has YouTube, the connection is broken: go to **Failure**.

## 2. Pull the numbers
Use `getAnalyticsDataByMetrics` for network `youtube` (call `getAnalyticsAvailableMetrics` first if unsure about field ids):
- connector **videos published in range**: title, date, url, views, watchMinutes, averageViewDuration, likes, shares. Range: the last 30 days (the Free plan keeps 30 days).
- connector **evolution**: subscribers, gained, lost, videoViews.
- connector **traffic source**.
Save the raw responses to `data/metrics/YYYY-MM-DD.json`. Match videos to `data/log.json` entries by title, then append a snapshot to each entry: `{date, ageDays, views, avgViewDuration, retention = avgViewDuration/duration, likes, shares}` and store the YouTube url.

## 3. Analyze and decide
- Compare videos at similar age (views by day 3 and day 7). Retention and shares per view are the strongest quality signals for Shorts.
- Aggregate by format, topic, focus character, length, hook style and weekday/time slot.
- Write a dated section at the top of `data/learnings.md`: what happened (with numbers), 2–4 hypotheses, and this week's plan.
- Exploit vs explore: while fewer than 8 videos are at least 3 days old, explore (cover untried formats and topics). After that, about 60 % of the week doubles down on the best format/topic and about 40 % tests something new.
- Look at today's date for upcoming seasonal moments (holidays, school breaks, back-to-school) and use them.

## 4. How many videos this week
`getScheduledPosts` for the brand covering the current calendar month, plus next month if this week crosses into it. Count YouTube posts per month (published and scheduled). Plan N = 5 minus the YouTube posts already scheduled in the next 7 days (never negative), and also such that **no calendar month exceeds 19**. At most one per day, and never on a day that already has a post. If N is 0, skip writing episodes this run: just do the analysis and learnings.

## 5. Write the episodes
- Next ids continue from the highest `epNN` in `episodes/`.
- For each: one-line premise, then a hook (frame 1 plus a caption of 7 words or fewer), 4–7 beats with timestamps, a twist at about 70 %, a punchline, and a loop-back ending.
- Follow the BIBLE variety rules: at least 3 formats in the week, never the same format back to back, distinct settings and jokes.
- Implement `episodes/epNN.js`, using ep01–ep03 as the pattern. Keep the main characters large and visible, and keep bubbles and marks away from the caption area (y < 380) and the frame edges.

## 6. Quality gate (every episode, no exceptions)
1. `python3 render.py epNN --stills <6–8 key moments>`, then `python3 tools/sheet.py stills epNN`, then **look at the sheet** (Read the png). Fix hidden or cropped characters, overlaps, unreadable text, empty frames, wrong expressions. Repeat until clean.
2. `./make.sh epNN`
3. `python3 tools/sheet.py video epNN <8 times across the video>` and look at it.
4. `python3 tools/audiocheck.py epNN`: peak below 1.0, no unintended silence of 3 s or more, voice and SFX present where planned.
5. If ep01 was affected by engine changes, re-render one ep01 still to confirm nothing broke.

## 7. Publish files, then schedule
Log entries that are still `rendered` (never scheduled) from earlier runs are scheduled first and count toward N.
1. Add the new entries to `data/log.json` (id, title, format, topic, cast, duration, description, tags, status `rendered`). Then `git add -A && git commit -m "week YYYY-MM-DD: epNN–epMM" && git -c push.negotiate=true push origin main`.
2. Get the commit SHA. Media URL (primary): `https://cdn.jsdelivr.net/gh/OriAfiasDev/blorp-toons@<SHA>/videos/epNN.mp4` (serves video/mp4). Fallback: `https://raw.githubusercontent.com/OriAfiasDev/blorp-toons/<SHA>/videos/epNN.mp4` (serves octet-stream). Record which one Metricool accepted in `data/STATUS.md` so later runs start with it.
3. `createScheduledPost` for each video:
   - `blogId`, `date` (ISO with offset), and `info`:
     `{"autoPublish": true, "draft": false, "providers": [{"network": "youtube"}], "text": "<1–2 line kid-safe description, no links>", "media": ["<url>"], "publicationDate": {"dateTime": "YYYY-MM-DDTHH:mm:ss", "timezone": "<brand timezone>"}, "youtubeData": {"title": "<title> #shorts", "type": "short", "privacy": "public", "tags": [...], "category": "COMEDY", "madeForKids": true, "isAiGeneratedContent": false}, "firstCommentText": "", "descendants": [], "shortener": false, "smartLinkData": {"ids": []}, "hasNotReadNotes": false, "mediaAltText": []}`
   - Time slots until the data says otherwise: weekdays 23:00 Asia/Jerusalem (about 16:00 US Eastern, after school), weekends 17:00 Asia/Jerusalem (about 10:00 US Eastern). After 3 or more weeks, also consult `getBestTimeToPostByNetwork` and learnings. Never in the past; one per day.
   - If the media URL is rejected, retry once with the fallback URL. If that also fails, go to **Failure**.
4. Store the returned post id or `plannerUrl` on each log entry, set status `scheduled` with the time, then commit and push again.

## 8. Finish
Update `data/STATUS.md` (date, what was scheduled, any warnings), then commit and push. End with a single short line. **Do not notify Ori when things worked.**

## Failure
For anything that blocks publishing (Metricool disconnected or brand missing, push rejected, renderer broken beyond repair, cap reached unexpectedly):
- Write the details to `data/STATUS.md` and commit and push if possible.
- Send **one** push notification to Ori, in Hebrew, short: what broke and the single action he needs to take (for example: "the Metricool connection expired; reconnect it in Claude's connector settings").
- Do whatever still makes sense (for example, render and commit the episodes so the next run can schedule them).
