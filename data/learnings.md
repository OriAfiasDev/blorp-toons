# Learnings (newest first)

## 2026-12-30: Daily run (runner thread)
- **lf08 (snow maze puzzle) kept growing on day 2: 193 → 288.** Like lf06, YouTube widened the test. Both have a clear, visible problem in the first seconds (a maze, an eruption). Puzzle episodes stay at three a week.
- lf10 (paper airplane, problem title, designed thumbnail) 64 at ~20 h; lf11 (giant snowman, series title) 28 at ~16 h; lf09 71 on day 2. Too early to call the H14 title test.
- The Mom character is a stern silhouette by design (red eyes, crossed arms): use her for "uh-oh" moments only, never in a happy finale.
- Gum bubbles and balloons above a character must be placed so the top stays inside the frame: top = y − 300·s − 2r; zoom the scene out (as in lf11) when a character has to float high above the ground.

## 2026-12-29: Daily run (runner thread)
- **Custom thumbnails work** (Ori re-verified his phone on Dec 29): lf01–lf09, c01, c02 back-filled in one go, all 11 jobs succeeded, no rate limit. Compare each video's views 2–3 days before and after to see what the designed thumbnails add.
- **lf08 (first Pip's Puzzle, the snow maze) had 193 views in ~20 h**, the best first day of any original; lf06's 216 came from a Saturday evening. The puzzle format (H18) looks strong: three puzzle episodes a week stays the plan.
- lf06 stopped at ~362 on day 3; lf09 (New Year's countdown) 28 at ~17 h and ep33 1, both weak so far.
- A shell game (three gifts, four swaps of one second each, finished before the countdown) is easy to build with `slotsAt(k)` in lf12; worth reusing.
- Scrolling scenes: move the world with an offset (`world(ctx, t, off)`) and keep the hero at a fixed x, so faces never leave the frame.

## 2026-12-28: Daily run (runner thread)
- **lf06 kept growing on day 2:** 216 (~17 h) → 363 (~41 h). It is the first original that did not stop after the first day, so YouTube widened its test. Its thumbnail was still the auto frame (custom thumbnails 403), so the story and the big visible moment carried it. Keep making originals around one big visible event (an eruption, a crash, a runaway thing) and put that event in the thumbnail frame.
- lf07 "Hot Cocoa Stand" had only 11 views at ~17 h, the weakest original so far. A calm business story with no big event; avoid that shape.
- Custom thumbnails still 403 on Dec 28 (lf06). Per RUNBOOK 2c.5, Ori was asked once to check the Studio app.
- m01 (first marathon, lf09 lf06 lf08 lf04 lf03 lf07 lf02 lf01 lf05): 20:36, 184 MB, built locally in 3.5 min; Zernio's presigned PUT took the whole file in one go.
- Tall scenes in landscape (a snowman with a ladder) need a zoom-out wrapper around the scene (scale about the floor line); pills drawn inside it must undo the zoom so they stay at the top.
- Seatbelts and other diagonal props in front of a seated character cross the face; leave them out.
- "monster" is a lint risky word, even in "Snack Monster"; use "Snack Eater".

## 2026-12-27: Daily run (runner thread)
- **lf06 "Science Fair Volcano" broke the ceiling:** 216 views in ~17 h, while every earlier original stopped at 130–145. It had a big visible event (the eruption) in the thumbnail frame, a school topic, and went out on a Saturday evening. Its designed thumbnail never reached YouTube (still 403), so the gain came from the story and the auto frame. Watch whether it keeps growing after day 2.
- c02 (last Shorts compilation) 41 views, same as c01: compilations stay flat, as the plan already assumed.
- Custom thumbnails: still 403 on Dec 27 (about 24 h after phone verification and the Zernio reconnect).
- **Local frame previews work without a browser:** `npm i @napi-rs/canvas @fontsource/lilita-one @fontsource/fredoka` in a temp folder, then a small script like `tools/thumb_local.js` that calls `renderFrame(ctx, t)` for a list of times and tiles them. Checking 12–16 frames per episode before pushing caught most face and overlap problems that used to cost a second CI render.
- Puzzle episodes: a shadow-matching puzzle must not use the side where Mochi's tail is, because the tail reads as a raised paw in silhouette; use the other paw or both.
- Two characters asleep side by side on a couch must lean away from each other (Pip tilt −0.35 on the left, Bo +0.35 on the right), or the taller one covers the other's face.

## 2026-12-26: Daily run (runner thread)
- Originals settle around 130–140 views: lf04 141 (~41 h), lf03 133 (flat since yesterday at 132). lf05 (Christmas Day 20:00) has only 21 in ~17 h, well below the 55–60 the others had at that age; a holiday evening may be a weak slot, so watch it before reading more into it.
- **"Types of kids" are the only Shorts with any reach:** ep26 21 and ep24 14, while every "When you..." Short since Dec 21 is at 0–9. When the cadence drops to one Short a day (Mon Dec 28), keep that Short a "Types of kids".
- Voice moods: audio.py knows talk, happy, angry, question, sad, whisper, laugh, shock, scream, cry, shush, gasp (and purr/meow/evil for Mochi). Any other mood (e.g. "snore") falls back to babble; for a sleeping character use no line, only SFX.
- A rotated prop held on a tilted character drifts off the head; keep the extra rotation under ~0.2.
- Landscape originals with a big sign above a stand: put story pills at y 74 so they don't sit on the sign.

## 2026-12-25: Daily run (runner thread)
- **lf03 is the first breakout:** 132 views in ~41 h, double any other video. lf01 76, lf02 59, lf04 57 in ~17 h, c01 43. Shorts: ep24 ("Types of kids WAITING for Santa") reached 12, the first Short since Dec 17 above 3; the rest of Dec 21 on stay at 0–2. Second daily original starts Mon Dec 28 as approved.
- Vertical Shorts: a teddy hugged "at the chest" (hands at local y −160, prop at −150) still covers a round character's mouth; hug it low (hands −70, prop −40).
- "Types" segments with cam z 1.28: a character at world x 900 is cut at the right edge; keep everyone at x 120–860 even when the scene has a table on the right.
- Landscape cleaning scenes: a mop drawn from the left hand to the right hand crosses the face; draw it from the outer hand down to the floor only.

## 2026-12-24: Daily run (runner thread)
- **Three for three:** lf03 got 63 views in ~17 h; lf01 is at 69 and lf02 at 56. Every original lands 55–70 views within its first day, while all 8 Shorts since Dec 21 have 0–1. Signal is consistent now; the open question is only whether to replace a Short slot with a second original (suggested to Ori on Dec 23, no answer yet; plan unchanged until then).
- Vertical couch scenes: a seated round character behind a couch front needs the front's top at least ~170 px below his feet line minus his face (front top 1360 with Pip at y 1340), or the mouth disappears.
- A character standing beside the TV in a "types" segment must keep both arms off the other character's face: an arm reaching toward someone ends up across their head at s ~0.9.
- Speech bubbles near the TV can hide the screen joke ("PAUSED"); put them below the screen.

## 2026-12-23: Daily run (runner thread)
- **Originals are the channel now:** lf01 64 views in ~29 h, lf02 24 in ~17 h, while the 5 Shorts published since Dec 21 all sit at 0 and every Short since Dec 17 has 0–3. The compilation c01 is flat at 42. The daily 16:9 original is the best thing the channel makes; Shorts on a made-for-kids channel get almost no reach. Leaning: if lf03/lf04 hold this at 72 h, swap the 16:00 Short for a second daily original (or a 2nd compilation) from next week; keep one Short at 23:00 as a cheap test.
- Night bedroom Shorts: with cam y 1060 (instead of 1140) a bed at floor 1250 sits in the middle of the frame and the top of the wall stays clear for the caption; a wall clock at world x ≤ 870 stays inside the 540 ± 420 visible width.
- Landscape originals: a character running a circle of radius 560 around x 960 needs anyone standing nearby at x ≥ 1800 (or ≤ 120).

## 2026-12-22: Daily run (runner thread)
- **First original data point:** lf01 "Pip and the Missing Controller" got 12 views in its first ~5 h, already more than any Short from Dec 17 on (0–3 each). Together with c01 (42 views), 16:9 long-form is clearly where views come from for this made-for-kids channel. Next: compare lf01 and lf02 at 72 h; if they keep leading, consider shifting effort from the second Short to the original.
- Zernio-hosted media worked: the ep20 repost (12:00) published on the first attempt, no 429.
- A gift held "beside the head" still covered Pip's eye in the vertical Shorts; for a prop he shakes or shows off, hold it above the head (hands at local y −420, prop at −470).
- In "Types of kids" scenes a prop that the character walks up to (a box trap) disappears behind a round kid; keep the kid ≥ 250 px left of the prop's centre and let the gag fall onto him at his own x.
- Landscape originals: hands at local y −180 on a seated Pip (s 0.85) cover his face; −80 keeps a controller on the lap.

## 2026-12-21: Daily run (runner thread)
- The compilation c01 keeps climbing (41 views in ~2 days) while new Shorts stall at 0–3 views. Long-form is where the channel's views come from right now; the daily original (from Dec 21) is the test of whether new long material does even better than compilations.
- Behind a table (top at y 1310), seated characters need y ≈ 1390–1400 so the face clears the table; at 1470 only the top of the head shows.
- Mom's shadow is wide (≈340 px at s 0.85): keep everyone she stands next to 200+ px away from her center.
- Landscape originals: a hat on Pip sits at local y −330, on Bo at about −450 (his head is taller); a scarf on Pip covers his face, so skip it.
- An original of 2:16 renders on Actions in about 5 minutes and lands at 16.7–17.2 MB at 1280×720.

## 2026-12-20: Daily run (runner thread)
- **First long-form signal:** the weekly show c01 (220 s, 16:9, 10 Shorts + host intro) got 31 views in its first ~22 h, more than any Short has in a week (ep01 20 after 10 days). One data point, but it fits the made-for-kids pattern (long videos surface in YouTube Kids and suggested). Next: compare c01 at 72 h with the Shorts median; if it holds, add a mid-week show.
- ep13 and ep14 sit at 0 views after ~40 h while every earlier Short had 1+ by then. Not explained yet (both F1, Friday slots). Recheck before reading anything into it.
- Tree scenes: a full tree is ~800 px tall; with z 1.28 / y 1140 its top (and anything popping out of it) runs into the segment label. Scale the tree to 0.8 when the joke happens at the top.
- A one-foot hop reads better with both hands low (holding the foot) than one hand across the body; arms across a round character always cover the face.

## 2026-12-19: Daily run (runner thread)
- Numbers unchanged in shape: ep01 20, ep02 17 lead; ep13/ep14 at 0 views after 14–21 h. Median at 72 h fell to 4. Still noise; keep one "Types of kids" plus one "When X" a day.
- Weekend slots: 17:00 and 23:00 on both days (config's second slot 16:00 is too close to 17:00).
- Sleeping bags: a bag taller than ~150 px hides a seated Pip completely; keep the bag to the waist (top at y − 150).
- A night room reads well with bgRoom night window + fairy lights; with z 1.28 / y 1140 and floor at 1250 (feet 1450) characters sit above the Shorts title area. Keep fairy lights and clocks below world y ~840 so the pill at 720 stays clear.
- Held props near the face (books, flashlights) at y −200 cover a round character's face; hold them at about −100 to −140.
- The QA sheet's 6th frame of a 21.6 s video falls at 14.85 s; a flash there makes the frame look washed out, not the video.
- Mom (shadow) is 400 px wide; at x 960 she covers anyone right of ~760. Put her at x ≥ 1020.

## 2026-12-18: Daily run (runner thread)
- Early read (median at 72 h only 5 views, so weak): "Types of kids..." (ep02 17, ep09 8 at 45 h) and "When X..." (ep01 20, ep06 8) lead; Expectation vs Reality, 2AM sneak and the cat micro loop trail. Leaning: one F2 types + one "When X" gaming skit per day until ep07–ep12 reach 72 h.
- Lint: "fight" is a risky word (title and tags, "boss fight" too). Snowball episodes go under "snow day".
- Outdoor snow yard has no engine background yet; ep15 has a `yard()` helper (sky, hills, fence, pine, snow ground) worth moving into the engine if snow scenes repeat.
- With cam z 1.2 the visible world top is about y 320; anything drawn inside cam above world y ~650 collides with the segment label at screen y 230.
- Saturday with a show at 15:00: Shorts at 17:00 and 23:00.

## 2026-12-17: Daily run (runner thread)
- First weekly show c01 built with tools/compile.py (10 Shorts + hb01 intro, 220 s). Keep the spec title short: it is drawn on in-video frames; the long YouTube title goes in the log.
- Framing lessons: characters behind a table need feet at y ≈ 1530 with the table drawn on top, or faces vanish. Scenes on the default floor (1480) put the action in the bottom third under the Shorts title; raise the floor (≈1350) and/or zoom z ≈ 1.1–1.25.
- Data still too thin to pick winners (ep01 20 views, ep02 17). Keep exploring formats; first fair comparison when ep07–ep12 pass 72 h.

## 2026-12-16: Daily run (runner thread)
**Numbers, first per-video data:** Metricool still returns empty per-video rows, but Zernio's `get_post_metrics` (accountId = YouTube account, fromDate/toDate) returns views and likes for every video on the channel, Metricool uploads included. Mapped into the `videosAll` columns of data/metrics/2026-12-16.json (views, likes only) so `analytics.py` ingests them. Use this source from now on until Metricool fills in.
- ep01 20 views (≈7 days), ep02 17 (≈6 d), ep06 7 (2.5 d), ep03 3, ep04 3, ep05 2, ep07 3 (21 h), ep08 0 (14 h). Channel 4 subscribers.
- Too few views to judge anything (rule 1); ep03 reads as a flop on the 72 h index but on 3 views that is noise. Likes per view are high everywhere (15 to 100 per 100), typical of a tiny audience.
- Early read only: the two Wed/Thu 23:00 posts (ep01, ep02) have most views; weekend 17:00 posts and later ones are far behind. Not acting on it yet.
**Made for Dec 17:** ep11 "The LAST 10 seconds before WINTER BREAK" (F4 micro loop, new sub-niche last-bell-winter-break, school + seasonal, hook: countdown caption; odd, no suffix; holidays playlist) and ep12 "Me vs my BIG brother at video games" (F1, new sub-niche gaming-sibling, combines H1 gaming and H8 siblings; value: Bo cheers Pip's first win; even, suffix; siblings playlist). Both cover untried sub-niches (rule 3).
**QA catches:** a desk drawn at y 1600 hid a seated Pip down to his eyes (moved to 1760); a cat lying "on a lap" at y 1530 covered a seated tall character's face (lap is about y 1690, and draw the cat after the couch front).

## 2026-12-15: Daily run (runner thread)
**Numbers:** still no per-video numbers in Metricool (views and retention null for every video); channel evolution unchanged (4 subscribers). ep05 went live Dec 14 23:00 via Metricool as `jtdNuqhmyvA`; ep07 and ep08 wait in Zernio for Dec 15 16:00 and 23:00. Nothing to judge yet (rule 1). Raw pull: `data/metrics/2026-12-15.json`.
**Playlists, solved:** `createAccountDestination` takes `{kind: "playlist", name, description, privacy: "public"}` (not `title`). Found by sending `kind` alone: the error then named `name` as required. All 7 playlists now exist (ids in `data/config.json`, written with indent 2), and `listAccountDestinations` shows their item counts, which is how to check a sync. Adding a video: `createYouTubeVideoEdit` with `platformOptions: {madeForKids: true, playlistId}`; answers a job, ~20 s. Synced ep01-ep06 (12 edits) and refreshed ep05's description and tags (13 edits total today, under the cap of 20). ep07/ep08 get synced once live (playlists-todo will list them).
**Made for Dec 16:** ep09 "Types of kids opening a PRESENT" (F2, seasonal gift-opening, value: Pip gives Mochi a present; odd, no suffix) and ep10 "Cleaning my room in 10 seconds" (F1, home chores, value: Bo helps him clean for real; even, suffix). Formats this week so far: F4, F1, F5, F6, F2, F1. Seasonal angle: the winter holidays and break start next week, so gift and snow topics go first.

## 2026-12-14: Daily run (runner thread)
**Numbers:** Metricool still has no per-video numbers (views, retention all null) for any video; channel evolution shows 25 views on Dec 11 and 4 subscribers. Nothing can be judged yet (rule 1). Raw pull: `data/metrics/2026-12-14.json`. ep03 (`FJos9y1vGFg`) and ep04 (`vIdkd8h40Yw`) are live; ep05 goes out tonight 23:00 through Metricool.
**Made for Dec 15:** ep07 "Ranking homework EXCUSES" (F5, first ranking, sub-niche homework-excuses, value: Bo helps; odd, no title suffix) and ep08 "Having a BIG brother be like" (F6, first chain, sub-niche sibling-war, value: Bo shares the last cookie; even, with the H10 suffix). Both formats and both sub-niches were untried, as the explore rule asks.
**Zernio shapes, checked live today (the Dec 14 notes had guessed them):**
- Editing a live video: operation `createYouTubeVideoEdit`, path `accountId` + `videoId`, body `{content: <description>, platformOptions: {tags, categoryId, madeForKids, title, ...}}`. Answers a job; `get_job` shows `updatedFields`. Works on the Metricool uploads. `createPostEdit` with `postId "_"` refuses these fields. `tools/publish_zernio.py meta` now prints the working shape.
- Creating a playlist: `createAccountDestination` refused every body tried (`title`/`description`/`privacy`, with `platform`, `type`, `name`, a nested `playlist`): "not valid under any of the given schemas". The connector does not expose the schema and the docs only show the v1 route. Playlists stay without ids; next run: try `support_ask` or `docs_search "Create YouTube playlist v2"` once, otherwise leave it. Does not block publishing.
- `S_creak` takes no `dur`: the first CI render of ep08 failed on it. Before pushing, run audio locally on the episode's meta (`node` extracts `EPISODE` → `audio.main`), which catches this in seconds.
**Description and tag refresh** done for ep01–ep04 and ep06 (5 edits). ep05 waits until it is live.

## 2026-12-14: Discovery strategy for a made-for-kids channel (thread session, Ori's request)
**Why:** all six videos had 2–19 views, nearly all from Ori's circle. Ori wants to stay made for kids and get YouTube to push the channel. Full reasoning and sources: `data/STRATEGY.md`.
**What changed in the system**
- Weekly long-form **Blorp Toons Show** (16:9, Pip host intro `episodes/hbNN.js`, "Up next" cards, themed, chapters): `tools/compile.py`, RUNBOOK 5c, BIBLE format S1 and rule 4 exception. Tested on ep01–ep06: 2:09, 16.2 MB, built in about 2 minutes in the container. `compile` workflow is a fallback only; `ci_render.sh` now renders `hb` clips too.
- **Playlists** (7, `zernio.playlists` in config), created and filled through Zernio; works for the Metricool uploads too (direct mode `_` + video id). RUNBOOK 2c.
- **Metadata:** Zernio can edit title, description, tags, thumbnail and playlist of any of our videos, so PLAYBOOK section 6 now allows one title change for a 7-day flop. One-time description/tag refresh of ep01–ep06. `publish_zernio.py lint` (risky words, story description, tags 300–480 chars), H10 title suffix on even episodes, Film & Animation category for shows.
- **Kids quality:** BIBLE rule 7 (value beat, followable story), logged as `value`; quality gate item 6.
- **Measurement:** scoreboard shows the share of views by traffic source vs 4 weeks earlier and the share outside the Shorts feed; new dimensions `titleSuffix`, `kind`, `playlist`. Hypotheses H10–H13. Judge over 90 days (mid-March 2027).
- ep06's Zernio post went live Dec 13 21:50 UTC as YouTube `lX3XEeYlS_4` (recorded with the new `record-yt`).
**Needs Ori:** phone-verify the channel (youtube.com/verify) so custom thumbnails are accepted. Nothing else.

## 2026-12-13 (live check, Zernio + GitHub rendering)
- The run's container cannot download a browser (network policy), so rendering moved to GitHub Actions (`.github/workflows/render.yml`), approved by Ori. ep06 was the first CI render: about 3 minutes, QA sheets look clean, audio peak 0.82.
- Zernio connector `create_post`: platform fields go in `platformOptions`, not `platformSpecificData`; `profileId` must be left out when `platforms` is given. `tools/publish_zernio.py` now prints that shape.
- ep06 "When your phone hits 1%" (F1, new sub-niche phone-battery) is the first Zernio post, Sun Dec 13 23:50, a second Short that day (ep04 went out at 17:00).

## 2026-12-12: Growth system set up (manual session, Saturday)
**What happened (numbers):** ep01 went live Dec 9 21:05 UTC (`ILtM0pnSXrY`) and ep02 Dec 10 21:04 UTC (`BU52mUm68KA`). Metricool already lists both with their YouTube ids, but per-video views, watch time and likes are still null (YouTube Analytics lag). Channel: 4 subscribers on Dec 12, 6 views logged Dec 9. ep01's live title gained a `#gaming` tag after upload (Metricool or YouTube added it; we did not). ep03–ep05 are pending for Dec 12, 13 and 14. Raw pull: `data/metrics/2026-12-12.json`.

**What changed in the system**
- `tools/analytics.py` keeps every snapshot in `data/history.json` / `data/channel_history.json` (Metricool forgets after 30 days) and writes `data/SCOREBOARD.md` with views at 24 h / 72 h / 7 d, retention, likes and shares per 100 views, an age-matched index and a verdict per video, plus averages by format, sub-niche, hook type, title pattern, length and slot.
- `data/PLAYBOOK.md` holds the decision rules (72 h minimum, WINNER → series, kill rule, 60 / 40 after 8 judged videos), what Made for Kids removes, the title and thumbnail rules, and the hypothesis register (H1–H9). Every log entry now carries `subNiche`, `hookType`, `titlePattern`, `publisher` so the scoreboard can group them.
- `tools/publish_zernio.py` + `data/config.json` prepare a second publisher with no monthly cap. Disabled until Ori connects it (Zernio account, YouTube channel, API key stored as an environment secret, zernio.com allowed). Direct YouTube API upload was rejected for now: uploads from an unaudited Google Cloud project are locked private.
- RUNBOOK now expects two runs a week (Sunday and Wednesday 12:40) so the calendar never has gaps and analysis happens twice as often.

**Risk noted:** Google's Made for Kids quality guide lists "disrespecting parents" and hurtful pranks as low quality. Keep Mom as an obstacle with a fair comeuppance for Pip, never as the butt of the joke.

**Plan for the next run:** ingest, check whether ep01/ep02 have numbers yet (they will be ~4 and ~3 days old), keep exploring: F5 ranking, F6 "when you…" chain, a sibling-war (Pip vs Bo) episode, and the last-day-of-school / snow-day seasonal moment.

## 2026-12-09: Week 2 run (first scheduled run, Wednesday 12:40)
**What happened (numbers):** nothing has been published yet. All 5 posts from the setup run are PENDING in Metricool, and the first (ep01) goes live tonight at 23:00 Asia/Jerusalem. Evolution shows 1 subscriber, logged on Dec 8 before any upload; Dec 9 had 0 gained, 0 lost and 0 views. Videos and traffic source are empty. Raw pull: `data/metrics/2026-12-09.json`. There are no snapshots to add to `log.json` yet.

**Decisions this run**
- N = 5 − 5 = 0, because all 5 scheduled posts (Dec 9, 10, 12, 13, 14) fall inside the next 7 days. December stands at 5 of 19. No rendered-but-unscheduled videos exist, so per the runbook no episodes were written this run.
- Why not write ahead anyway: episodes written now would have zero data behind them, and the runbook would force them into next week's N. Next Wednesday's run will have ep01–ep05 at roughly 1.5–6.5 days old, so its episodes can be data-informed. Waiting a week costs nothing, since the calendar is full until Mon Dec 14.
- Hypotheses 1–6 stay open; nothing to confirm or reject yet.

**Cadence note (for every future run):** the scheduled run fires **Wednesdays 12:40 Asia/Jerusalem**, not Tuesdays as the week 1 notes assumed. The runbook's 7-day window therefore runs Wed→Tue. The setup run's slots end Mon Dec 14, so **Tue Dec 15 will be the one empty day**. That's acceptable and not worth breaking the runbook rule for. From now on, plan each week's 5 slots inside Wed 23:00 → the following Tue, so the next run never inherits a gap. Suggested pattern: Wed, Thu, Sat, Sun, Tue, leaving Fri and Mon free. That spreads evenly and leaves room to shift.

**Cap outlook for December:** 5 used. The Dec 16 run (Dec 16–22) brings it to 10, and the Dec 23 run (Dec 23–29) to 15. The Dec 30 run's window crosses into January, so it can add at most 2 in December (Dec 30 and 31, one per day), giving at most 17 of 19. That run must count both months.

**Plan for the Dec 16 run**
- Analyze ep01 (about 6.5 days old), ep02 (5.5), ep03 (3.8), ep04 (2.8) and ep05 (1.5). Only about 4 videos will be 3+ days old, under the 8 that the exploit rule needs, so **keep exploring**.
- Cover the two untried formats, **F5 ranking** and **F6 "When you…" chain**, plus whichever earlier format looks strongest by early retention.
- Seasonal: most US/EU winter breaks start around Dec 18–21, so "last day of school before break" (Dec 16–18) and "first morning of break" / snow day (Dec 19–22) are timely. Keep holiday content generic (gifts, snow, break), not tied to one religion, since the audience is worldwide. A New Year countdown gag belongs in the Dec 23 run (to post Dec 29–31) or the Dec 30 run.

## 2026-12-08: Week 1 (first live week)
**What happened (numbers):** the YouTube channel was connected to Metricool today. 0 videos published, 0 subscribers, 0 views, no traffic-source data (raw pull: `data/metrics/2026-12-08.json`). Nothing was scheduled yet, so December stood at 0 of 19.

**Decisions this run**
- N = 5 (5 minus 0 already scheduled in the next 7 days; the December total becomes 5 of 19). Pilots ep01–ep03 go first and count toward N, plus 2 new episodes.
- Slots spread across the week rather than 5 days in a row, so the gap before next Tuesday's run is never more than one day: Wed 9 and Thu 10 at 23:00, Sat 12 and Sun 13 at 17:00, Mon 14 at 23:00 (Asia/Jerusalem). Order: ep01 F1, ep02 F2, ep03 F1, ep04 F3, ep05 F4 (no format twice in a row, 4 formats this week).
- Still exploring (0 videos are 3+ days old), so both new episodes use formats nobody has tried yet:
  - **ep04, F3 Expectation vs Reality, seasonal (winter break).** About 10 days before most US/EU breaks start: anticipation content, "plans vs reality". 20 s. Tests whether seasonal topics and a recognizable meme format pull more views.
  - **ep05, F4 micro POV gag, Mochi chaos.** "Never tell a cat NO", 12 s, ends in a VHS rewind back to frame 1 so it loops seamlessly. Tests hypotheses 3 (Mochi) and 4 (short beats long), plus a new one about loops.
- Engine additions (ep01 re-rendered pixel-identical afterwards): `snowfall`, `calendar`, `cup`, `bgKitchen`, and a `bgRoom({snow, snowPile})` option. audio.py gained a `rewind` SFX. The rewind trick (set `T = tr` and replay the scene backwards) can be reused for any loop ending.

**Hypotheses (added to the week 0 list)**
5. Seamless loops (ep05 rewind, ep04 ending on the dream room) push average view duration past 100 % of length, the strongest Shorts signal. Compare ep05 retention against the 20–25 s videos.
6. Seasonal and calendar-relevant topics (winter break, snow day, New Year) beat evergreen ones in December.

**Craft notes**
- The YouTube Shorts player covers roughly the bottom 350 px (title and channel) and a column about 130 px wide on the right (like/share buttons). Keep faces and key props between y ≈ 380 and 1550. ep05 was re-framed (wide shots at z 1.2) for this reason.
- In ep04 the "melt into a puddle" ending sat in that bottom dead zone and read badly. A character sitting on the floor crying reads much better.
- The sneaky music style is sparse (quarter-second gaps between plucks). That's fine under tension beats, but put SFX on top so it never feels dead.

**Next week:** analyze the first 5 videos at 1–6 days old (views by day 3, retention, shares per view). Still exploring, so cover F5 (ranking) and F6 ("When you…" chain), and lean into winter break, snow day and New Year (Dec 31/Jan 1 falls in the week after next).

## 2026-12-08: Week 0 (pilot, before any data)
- Pilot: ep01 (F1 gaming skit), ep02 (F2 types-of, school), ep03 (F1 night sneak with Mochi).
- Starting hypotheses to test: (1) gaming topics beat school/home for this age range; (2) "types of" lists get higher retention because viewers wait for "their" type; (3) Mochi-chaos endings get more shares; (4) 15–20 s beats 25 s.
- Plan for the first weeks: explore. Cover F3–F6 at least once each before doubling down.

## 2026-12-26: reach push (thread, coordinator relay of Ori's "not close to successful, purely virality")
- **Shape of our views:** every original gets 60–140 views in its first 24–30 h, then flat (lf03 131 → 133 over two days, lf04 132 → 141, c01 41 → 43). YouTube tests each video on a small audience and does not widen it. Shorts 0–20; only "Types of kids" still gets views.
- **No video has ever had a custom thumbnail.** Posts carried one, YouTube refused it (channel not allowed custom thumbnails). Ori phone-verified on Dec 26; a test edit right after (createYouTubeVideoEdit, `platformOptions.thumbnailUrl`, not `thumbnail`) still got 403 "doesn't have permissions to upload and set custom video thumbnails"; YouTube can take up to 24 h. RUNBOOK 2c.5 retries each run. `publish_zernio.py meta --thumb` was sending the wrong field; fixed (`--thumb-url`).
- **Built:** designed thumbnails in the engine (`EPISODE.thumb`, `render.py --thumb`, `tools/thumb_local.js` previews), new thumbs for lf01–lf07; `tools/marathon.py` (tested: lf01–lf03 → 6:20, 57 MB in 90 s); `make.sh` cap 17 MB → ~45 MB.
- **Changed in the run:** weekly Shorts compilation → full-episode marathon (first m01 Wed Dec 30 15:00), originals 3–4 min with a cold open (no title card), H14 title test, seasonal calendar, the 23:00 Short always "Types of kids". Reasoning and sources: STRATEGY section 0. Hypotheses H14–H17.
- **Blind spot:** Zernio returns only views and likes (no impressions, click rate, retention, traffic sources). Asked Ori for Studio screenshots of lf04 and lf05.
- **Studio data, lf04 (Ori, Dec 26):** 2.9K impressions in ~20 h then none, click rate 3.8 % (auto frame), 97.9 % Suggested next to maze and "which exit" puzzle videos, average view duration 0:42 of 2:16, only ~33 % still watching at 0:30, then flat; 52 % of watch time on TV. Conclusion: the test stops on the first 30 seconds, not the click. Opening rules moved to the top of the plan (RUNBOOK 5d) and a puzzle format L2 added three times a week (H18). Thumbnail retry at 11:45 still 403; Ori is reconnecting YouTube in Zernio.

## 2026-12-30: what the stronger originals share (thread, at Ori's request; full write-up `data/WINNERS.md`)
- Winners: lf06 science-fair volcano 375, lf08 snow-maze puzzle 288 (still growing), lf04 tangled lights 150, lf03 robot vacuum 135. Losers: lf07 cocoa stand 15, lf11 snowman 28 (early), lf05 pillow fort 46.
- Winners hook into a big existing kids' genre with a visible spectacle (science experiment, maze, gadget gone wild, holiday the day before); losers are cozy, low-stakes scenes. Snow alone is not a hook. Thumbnails did not make the winners (both took off before custom thumbnails worked; back-filled thumbnails did not revive old videos). Title style: no signal. Second waves arrive in US daytime/evening.
- Changes: RUNBOOK 5d 1c (genre + spectacle rule, `genre` field), L2 four a week (daily if lf12 wins too), Pip's Science twice a week (1e), follow-up rule for winners (1f); H19, H20.

## 2026-12-31: daily run (Fri Jan 1)
- **m01, the first marathon (20:36, nine episodes), got 154 views in ~22 h**, more than double any Shorts compilation (c01 43, c02 61) and the third-best first day of any long video. Weekly marathons look worth keeping; next one Sat Jan 2 15:00.
- **The second puzzle, lf12 (party puzzle, posted New Year's Eve eve 16:00), got only 56 in ~21 h**, against lf08's 193 in 18 h. One win and one middling result: the puzzle shape alone does not carry a video. Differences: lf08 was a maze in the title and thumbnail ("Escape the Snow Maze"); lf12 led with a party and a shell game. lf16 goes back to a challenge with a number ("Pip vs 100 Doors!") and a designed flat-background thumbnail (RUNBOOK 1g), which is the test of the Dec 30 packaging rule.
- Snow story lf13 (runaway sled) 32 in ~17 h, in line with the "snow is a setting, not a hook" finding. lf10 paper airplane 87 at ~45 h, lf11 snowman 41.
- First thumbnail built on `thumbBg` (lf16, lf17): Pip large, front-facing, the challenge or the gadget beside him, one bold phrase. Compare their click-through to zoomed-frame thumbnails once Ori sends Studio numbers.
- New genre tag in the log (`genre`): lf16 puzzle, lf17 gadget.

## 2027-01-01: daily run (Sat Jan 2)
- **lf14 bubble gum (problem title, "giant thing out of control") got 148 views in ~19 h**, the third-best first day of any original after lf06 (216 at 17 h) and lf08 (193 at 18 h). It fits the genre + spectacle rule (a giant bubble that carries Pip away), and it carried the first designed thumbnail that was set before publishing. lf15 confetti cannon, posted on New Year's Eve at 20:00, got 24 (families away from screens that night, and it is a holiday story after the holiday).
- m01 marathon 188 at ~46 h (still growing slowly), lf12 party puzzle 79 at ~45 h.
- m02 (second marathon) built from lf10–lf17, led by the doors puzzle; title leads with the puzzle hook ("Can You Solve Pip's Puzzles?").
- First Pip's Science test, lf19 balloon rocket race (safe: balloon, string, straw, tape). Judge it against the median L1 at 48 h (RUNBOOK 1e).
- lf18 is the third puzzle shape (escape rooms with a "Room N of 6" counter); lf16 (doors) publishes today 16:00, so the Jan 2 run has the first 24 h signal on the new packaging rule.
- The first CI render of lf19 failed on `bloop_down` with `dur` (only some sounds take a length). `tools/sfxcheck.js <ep>` now dumps an episode's sfx list without a browser; check each name against `audio.SFX` and its `dur` parameter before pushing.

## 2027-01-02: daily run (Sun Jan 3)
- **lf16 "Pip vs 100 Doors!" got 125 views in ~19 h** (first `thumbBg` thumbnail, a number in the title). lf17 super magnet (story, gadget genre) got 35 in ~15 h the same day. First-day views so far: puzzles lf08 193, lf16 125, lf12 56 (median ~125); stories lf14 148, lf10 64, lf17 35, lf13 32, lf11 28, lf15 24 (median ~34). Puzzles beat stories about 3.5 to 1 on the first day; the one story that competes (lf14) is a "giant thing out of control" premise. Daily puzzle stays.
- **lf14 bubble gum reached 261 at ~43 h, over twice the median original, so the follow-up rule (1f) fires**: lf21 "Pip's Slime Keeps Growing! 🟢" (genre giant, `followUpOf: lf14`), same title shape (problem, one emoji) and the same thumbnail text "Too big!". This breaks the H14 odd/even title rule (lf21 would get a series title); the follow-up rule wins, because matching a winner's shape is the point.
- lf21's thumbnail uses `thumbBg` with Pip large in front of the slime (rule 1g), where lf14 used a zoomed frame; compare their click-through once Studio numbers come.
- lf20 "The Floor Is Lava! Can Pip Cross 6 Rooms? 🌋" is the fourth puzzle shape (paths across lava, "Room N of 6" counter). Answer reveal for row puzzles is now a green ring around the right row (`rowHi`), since the old check mark landed off the board in 16:9.
- A YouTube edit can fail with 409 SERVICE_UNAVAILABLE (lf17 playlist); a retry with a new idempotency key succeeded at once.
