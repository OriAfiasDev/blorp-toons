# Discovery strategy: getting YouTube to recommend a made-for-kids channel

Written 2026-12-14 at Ori's request ("stay in kids' content, but find a way for YouTube to push it actively").
The channel stays **made for kids** on every upload. This file is the reasoning; `RUNBOOK.md` has the steps the
daily run takes, `data/PLAYBOOK.md` the decision rules, `BIBLE.md` what the channel is. Change it only with a dated
note in `data/learnings.md`. No promises about view numbers: the goal is to open more doors, then let data decide.

## 0. Reach push (2026-12-26, Ori: "this is not close to successful", about virality, not quality)
**What our numbers say.** Every original (lfNN) gets one burst of 60–140 views in its first 24–30 hours and then
stops dead (lf03: 131 views at 29 h, 133 at 64 h; lf04: 132 at 23 h, 141 at 41 h; c01 the same at 41). That is the
shape of YouTube testing a new video on a small audience and then not widening it. Shorts get 0–20; only the
"Types of kids" Shorts still get views (ep24 14, ep26 21, ep28 12). The best vs worst original: lf04 "Tangled
Lights" 141 and lf03 "Robot Vacuum" 133 had a visible problem in the frame (a knot, a runaway machine); lf05
"Pillow Fort" 21 had a calm wide shot of a tent, a weaker conflict, and went out on Christmas evening. Five
originals are too few to prove which of those mattered. **Blind spot:** Zernio gives us only views and likes, no
impressions, click rate, retention or traffic sources, so we cannot yet tell whether the test fails on the click
(packaging) or on watching (the first seconds).
**Found on Dec 26:** none of our videos has ever had a custom thumbnail. The pipeline sent one with every post, but
YouTube refused them (channel not allowed custom thumbnails); YouTube picked frames itself. Ori verified the channel
by phone on Dec 26; a test right after still got 403 "doesn't have permissions to upload and set custom video
thumbnails". YouTube can take up to 24 h to switch the feature on after verification ([Ayrshare help][ayr]).

**Studio data for lf04 "Tangled Lights" (Ori's screenshots, Dec 26, at ~41 h; raw notes in `data/metrics/studio_2026-12-26_lf04.md`):**
2.9K thumbnail impressions, almost all in the first ~20 h, then none; click rate 3.8 % (with YouTube's auto frame,
not our thumbnail); 97.9 % of views from Suggested, next to kids' **maze and puzzle videos** ("Cartoon Maze Escape!",
"Which Exit Leads Out? 18 Sloth Mazes", "What's Under Blok's Hat? 12 Rooms") plus Snoopy and Upin & Ipin;
average view duration 0:42 of 2:16 (31 %), **only 33 % still watching at 0:30**, then fairly flat; watch time 52 % TV
(co-viewing 1.36), 27 % tablet, 21 % phone; US 15.6 %, Brazil 9.2 %. So the click is not the main problem: the test
stops because two thirds of viewers leave in the first 30 seconds, where the old 8 s title card sat. Those who stay,
stay. This moves the opening to the top of the plan and adds a puzzle format that fits the videos YouTube already
shows us next to.

**The plan, ranked by expected effect (all reversible, all in the daily run from Dec 27; reordered after the Studio data):**
1. **The first 30 seconds (cold open).** No title card; frame 1 is already the story and the goal is clear by 5 s
   (Pip wants X, Y is in the way); something visibly happens every 4–6 s in the first 30 s (a pop, a chase, a reveal,
   a funny fail), with a small question left open ("will the knot come undone?") that is answered only near the end.
   The title shows as a small pill over the first action for 2 s. The opening shows the thumbnail's moment, so the
   click is paid off at once (YouTube: a mismatch makes viewers leave and hurts discovery ([YouTube Help 12340300][yt-thumb])).
   Target: more than 50 % still watching at 0:30 (lf04: 33 %).
2. **Designed thumbnails on every long video.** Each `lfNN` carries `EPISODE.thumb`: the episode's key moment,
   zoomed in 1.3–1.8× so faces fill the frame, colors boosted, plus 1–3 words of big text (never all caps). Built by
   the engine (`render.py --thumb`, `tools/thumb_local.js` for previews). lf01–lf07 already have them in `thumbs/`.
   Every run retries one thumbnail edit until YouTube accepts, then back-fills all long videos (RUNBOOK 2c.5).
   Big text matters more than usual: half of the watch time is on TVs. Kids networks report their biggest
   recommendation gains from packaging ([AIR 30M case][air30], [AIR 4 tactics][air4]): warm or surprised faces, one
   focal point, no all caps, title and thumbnail that add up.
3. **"Pip's Puzzle" episodes (new format L2), three a week.** YouTube already places us next to maze and "which exit"
   videos. An L2 is a 3–4 minute story built around 4–6 visual puzzles kids solve along with Pip: which path leads out
   of the maze, which door hides Mochi, which box has the controller, spot what changed. Each puzzle: show it, a
   5-second countdown with ticking, then the answer with a funny payoff, then the next, harder one. Puzzles keep
   viewers to the end because the answer comes after the pause. Title like "Can Pip Escape the Snow Maze? 🧩";
   thumbnail: the maze or doors with Pip, text "Which way?". No words needed, so it travels (Brazil is already 9 %).
4. **A weekly full-episode marathon** (`tools/marathon.py`, 20–30 minutes) replaces the Saturday compilation of
   Shorts (c01 had 43 views, below every original). Half of our watch time is on TVs, where one long video holds a
   session, and kids' most-watched YouTube videos in 2026 are 20+ minute videos ([TVREV, May 2026][tvrev]). No new
   writing: it joins the week's originals without their opening and end cards, with chapters. Too big for git: built
   in the run's container and uploaded straight to Zernio.
5. **Originals of 3–4 minutes** (was 2–3), now possible since media goes into Zernio storage; `make.sh` keeps files
   under ~45 MB. The retention curve is flat after 0:30, so viewers who pass the opening watch a longer story too.
   **Seasonal timing:** our best video was the Christmas one, posted the day before. Plan 1–2 weeks ahead: New
   Year's (Dec 28–31), snow days and winter through February, 100th day of school (early Feb), Valentine's (Feb 1–12,
   friendship angle), Easter (Mar 14–27; 2027 Easter is Mar 28), spring break.
6. **Title test (H14).** Alternate originals: the series style "Pip and the Tangled Lights" vs a problem-first title
   with one emoji ("Pip Gets Tangled in the Holiday Lights! 🎄"). Both keep " | Funny Cartoon for Kids".
7. **Shorts: "Types of kids" only.** It is the one Short format still getting views; the 23:00 Short stays that format.

**What only Ori can do:** reconnect YouTube in Zernio (same Google account) so the token picks up the custom-thumbnail
permission; a retry at 11:45 on Dec 26, after his verification, still got 403. Studio screenshots now and then
(retention at 0:30, click rate, suggesting videos) are the only retention data we get; the runner asks for them
at most once a week, for the newest originals.

**How we'll know (check at every run, decide on Jan 9 after two weeks):** views at 72 h per original (now median
~60), whether originals keep gaining after day 2 instead of stopping (the clearest sign YouTube widened the test),
marathon views and watch time vs a single original, subscribers per week (4 so far). If originals with designed
thumbnails still stop after day one, the problem is the first seconds and retention, and the next lever is the
opening (and Ori's Studio screenshots).

[ayr]: https://www.ayrshare.com/docs/help-center/technical-support/youtube-thumbnail-unverified-channel
[air30]: https://air.io/en/creators-spotlight/behind-the-scenes-of-the-30m-subscribers-kids-channel-growth
[tvrev]: https://www.tvrev.com/news/tube-trends-how-youtube-creators-are-using-longer-videos-to-compete-with-tv
[yt-thumb]: https://support.google.com/youtube/answer/12340300

## 1. The problem in one paragraph
By Dec 14 the channel had six ~13–25 s Shorts with 2–19 views each, almost all from the owner's circle.
Made for kids switches off comments, the notification bell, save-to-playlist and Watch Later for viewers, end screens,
cards, the miniplayer and personalized ads ([YouTube Help 9632097][mfk]). It does **not** switch off search or
recommendations. So subscribers will never be notified: every view has to come from a surface YouTube chooses to
show us on. Today we stand on exactly one surface, the Shorts feed, with a library too small to earn trust.

## 2. What YouTube says it rewards for kids
- YouTube's "best practices for kids and family content" ([10774223][quality]): high-quality made-for-kids content
  "gets raised up in recommendations"; low quality is demoted and can lose monetization. High quality = being
  kind and caring, learning and curiosity, creativity and imagination, life skills, showing the world. Low quality =
  heavily commercial, encouraging bad behavior, deceptively educational, **hard to follow (often mass-produced or
  auto-generated)**, **sensational or misleading (including keyword stuffing)**, strange use of kids' characters.
  The same principles decide what goes into YouTube Kids.
- YouTube Kids recommends from watch history and searches, drawn from everything available in the app
  ([YouTube Kids Help 6130531][ytk]). Creators cannot apply; filters plus human checks decide.
- Google's made-for-kids Shorts guide ([PDF][shortsguide]): a welcoming start, an easy pace without too many cuts,
  standalone stories, readable without sound, recurring characters and series for recognition, titles that give
  context or humor, and judge results over **90 days**, not days.
- Reused and inauthentic content ([YouTube Help 1311392][reuse]): "clips … edited together with little or no
  narrative" and "templated storylines" are not allowed for monetization and hurt trust. An automated channel is
  exactly what this policy watches for, so every video needs a clear story, and anything built from old clips needs
  real framing.

## 3. The plan, by surface

### 3a0. Daily original long-form episodes (since 2026-12-20, Ori's decision)
On Dec 20 the first show (c01) got 31 views in its first day, more than any Short in a week, and Ori asked for a
brand-new long episode every day, made from scratch and unrelated to the Shorts, with the weekly compilation kept.
So each daily run now makes one 16:9 original of 2–3 minutes (`episodes/lfNN.js`, RUNBOOK 5d), published at 20:00
Israel time (13:00 US Eastern) into the "Full Episodes" playlist. This also answers the reused-content risk of
compilations: most long-form uploads are now new material. Measure: views at 72 h and subscribers per week for
originals vs Shorts vs compilations; if originals win, lengthen them toward 4–6 minutes.

**Dec 24 update (Ori's decision):** after four days the originals each had 55–70 views within a day, while every Short since Dec 21 had 0–1 views. From Dec 28 the 16:00 Short (weekend 17:00) becomes a second daily original: two originals a day (16:00/17:00 and 20:00), one Short at 23:00, compilation Saturday 15:00. Re-check after a week: if the 16:00 original holds the same views as the 20:00 one, keep it; if it cannibalizes, try moving it to the morning.

### 3a. Long-form "Blorp Toons Show" (weekly compilation)
**Why.** A horizontal video is never a Short, so it competes in suggested videos, the home feed, the TV app and
YouTube Kids, where families leave cartoons playing. AIR's 2026 notes on kids' channels: kids' viewing is moving
to the TV, parents can set the Shorts limit to zero (which pushes viewing to longer episodes and playlists), small
kids' channels that published only long-form had a median of about 63 % more subscribers than mixed ones, and the
best mix they saw was 25–40 % Shorts by upload count. They also say Shorts are still one of the few discovery
surfaces left for kids, which is why we keep them
([AIR, 4 tactics][air4], [AIR, TV][airtv], [AIR, 18,000 channels][air18k]). We cannot animate 5-minute originals
yet, but we can turn the Shorts into a hosted show.

**What it is.** One a week (Saturday 15:00 Israel time = Saturday morning in the US), 16:9 1280×720, built by
`tools/compile.py` from 10–20 Shorts that share a theme:
- a Pip **host intro** (`episodes/hbNN.js`, 5–8 s, Pip presents the theme in Blorpish with a sign), written fresh for
  every show, plus an optional outro;
- an "Up next" card before every story (title + a still), a branded frame with the show title and "Story 3 of 12",
  chapters in the description;
- one theme per show (gaming fails, Mochi chaos, school, brothers, winter break…), so it is a curated episode and not
  a dump of uploads. A Short may appear in at most two shows.
**Limits (until Dec 26; the Saturday slot is now the marathon, section 0).** Size ≤ 18 MB so jsDelivr can serve it to Zernio (the tool sets the bitrate from the length); about 2
minutes of build time in the run's container, no Actions minutes (the compile workflow is only a fallback).
Target 4–8 minutes once the library allows; the first show waits for 10 stories (about Dec 16–17 at two a day).

### 3b. Playlists (new)
Made for kids removes end screens and cards, so playlists are the only way to chain one video to the next, and
they are how the TV app and YouTube Kids keep playing our videos. Zernio can create them and add any of our videos
to them, including the five that Metricool uploaded (`createAccountDestination`, `createPostEdit` with `_` as the
post id and the video id). Seven public playlists, defined in `data/config.json` → `zernio.playlists`:
`all`, `shows`, and one per series (`pip`, `mochi`, `siblings`, `school`, `holidays`). Every video goes into its
series playlist (at upload) and `all` (next run); shows go to `shows` and `all`. Titles hold what parents search
("Funny Cat Cartoons for Kids"). Descriptions link the series playlist.

### 3c. Shorts (keep two a day)
Keep the cadence Ori chose. The research does not say fewer Shorts would help a channel this small; it says
Shorts alone rarely build a returning audience, which is what 3a and 3b are for. Every Short also gets:
- a **value beat** from YouTube's quality list (Pip shares, Bo helps, Mochi is forgiven, a creative fix), logged as
  `value` in `data/log.json`; never mean-spirited endings, never Mom mocked;
- a **story a 6-year-old can follow** without sound: setup, problem, payoff; no cut faster than every ~1 s.

### 3d. Re-optimizing what is already live (new; possible since Zernio can edit metadata)
Titles, descriptions, tags, thumbnails and playlists of published videos can now be changed (Zernio "update post
metadata", which works on videos uploaded outside Zernio too). One-time refresh of ep01–ep06 descriptions and tags,
then PLAYBOOK section 6: a video that flops at 7 days gets one title change, logged in `titleHistory`.

## 4. Titles, descriptions, tags
- **Shorts title:** the story moment kids recognise, 25–45 characters, one CAPS word, 1–2 emoji, then `#shorts`.
  Test H10: on even-numbered episodes add " | Funny Cartoon for Kids" (`metadata.titleSuffix`), odd ones without;
  log `titleSuffix`. The suffix matches what parents type; the plain title may swipe better. Data decides.
- **Long-form title:** theme + who + search phrase, e.g. "Pip's Biggest Gamer Fails | Funny Cartoons for Kids
  (Compilation)". Under 70 characters where possible.
- **Description:** 2–3 plain sentences that tell the story with the characters' names and the situation (search
  reads the start), then chapters (long-form), then "More like this: <series playlist>" with its link, then the
  channel line from `metadata.descriptionFooter`. No keyword lists in the description (keyword stuffing is listed
  as low quality).
- **Tags:** 300–480 characters: broad (cartoons for kids, funny cartoons, kids cartoon, animated shorts, family
  friendly), series (pip cartoon, mochi the cat, brother cartoon), story (wifi, final boss, homework…).
- **Words to avoid** in titles, descriptions and tags (kids filters and parents read them as unsafe):
  `metadata.riskyWords` in `data/config.json` (monster, fight, crazy, shocking, scary, prank, crush, kiss…).
  `tools/publish_zernio.py lint` checks all of this and refuses a risky word.

## 5. Thumbnails
- **Dec 26:** Ori verified; long videos now get designed thumbnails (section 0). Older note: YouTube accepts custom thumbnails only from **phone-verified channels** (youtube.com/verify). Until Ori verifies,
  uploads go out without them and Zernio pauses thumbnails for 7 days after a refusal. That is the one thing only
  Ori can do.
- Shorts: the funniest happy or surprised moment, big face, no text over 3 words. Long-form (`thumbs/cNN.jpg`,
  made by `compile.py`): 2–4 big words plus three story frames, bright and calm. No crying or screaming faces, red
  arrows or fake "shock" bait; AIR found calmer thumbnails rebuilt trust for kids' channels ([AIR, 4 tactics][air4]).

## 6. Cadence and times
- Shorts: two a day as now (weekday 23:00 and 16:00, weekend 17:00 and 16:00 Israel time = US after school / weekend
  late morning).
- Long-form originals: one a day at 20:00 Israel time until Dec 27; from Dec 28 two a day (16:00 weekdays / 17:00 weekends, and 20:00), `cadence.original` (section 3a0). Shorts: one a day at 23:00 from Dec 28.
- Long-form compilation: Saturday 15:00 Israel time (8:00 US Eastern), one a week, `cadence.longForm` in `data/config.json`.
  That puts long-form at about 1 in 15 uploads, far below AIR's range; raise to two a week once shows beat the
  Shorts on watch time (H12).

## 7. How we will know it is working (90-day view, checked every run in `data/SCOREBOARD.md`)
1. **Where views come from:** the share of views from outside the Shorts feed (suggested, browse/home, search,
   playlists, YouTube Kids). Today it is close to zero; the goal is a rising share month over month.
2. **Watch time and average view duration** of the shows vs the Shorts (H12), and returning viewers once
   Metricool reports them.
3. **Views per video for the same Short before and after** it joined playlists and got the new description (H11).
4. **Subscribers gained per week.** Not views alone: subscribers are the sign that YouTube is showing us to people
   who come back.
If after 90 days (mid-March 2027) the non-feed share has not moved, the next lever is original long-form episodes
(engine support for 1920×1080 and 3–5 minute stories), logged as a decision in learnings.

## 8. Hypotheses added to PLAYBOOK section 9
H10 title suffix; H11 playlists and new descriptions lift old videos; H12 shows earn more watch time per upload than
Shorts; H13 a value beat does not cost retention.

[mfk]: https://support.google.com/youtube/answer/9632097
[quality]: https://support.google.com/youtube/answer/10774223
[ytk]: https://support.google.com/youtubekids/answer/6130531
[reuse]: https://support.google.com/youtube/answer/1311392
[shortsguide]: https://services.google.com/fh/files/helpcenter/best_practices_for_made_for_kids_youtube_shorts.pdf
[air4]: https://air.io/en/audience-growth/growing-youtube-kids-channel-4-data-backed-tactics-in-2026
[airtv]: https://air.io/en/youtube-hacks/kids-videos-are-booming-on-big-screens-how-to-adapt-to-the-living-room-experience
[air18k]: https://air.io/en/audience-growth/do-youtube-shorts-help-your-long-form-videos-grow-data-from-18000-channels
Zernio: docs.zernio.com, pages "YouTube" (playlists, platform fields) and "Update post metadata" (read 2026-12-14).
