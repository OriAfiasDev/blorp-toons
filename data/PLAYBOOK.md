# Growth playbook

How this channel decides what to make next. `BIBLE.md` says what the channel is; this file says how to grow it.
Every run reads it, follows the decision rules, and updates the hypothesis register at the bottom.
Written 2026-12-12 (growth-system setup). Change rules only with a dated reason in `data/learnings.md`.

## 1. Where we stand (2026-12-12)
- Live: ep01 (Dec 9) and ep02 (Dec 10). Scheduled: ep03 Dec 12, ep04 Dec 13, ep05 Dec 14.
- Channel: 4 subscribers, 6 views logged on Dec 9. Per-video numbers are still empty: YouTube Analytics reaches Metricool 2–3 days late, so a video is only judged from 72 h on.
- Honest read: there is no signal yet. The first useful comparison is around Dec 17 (ep01–ep05 all past 72 h).

## 2. What the platform rewards (sources at the end)
- **The first 1–3 seconds decide everything.** Shorts analytics split "viewed" from "swiped away"; a weak opening loses the viewer before any joke lands.
- **Retention and loops.** Every replay counts as a view. Average view duration ÷ length ("retention" here) above 100 % means people rewatch. This is our best quality signal.
- **Volume over time.** vidIQ's study of Shorts channels found steady growth tended to start after about 200 Shorts. One video a day gets there in ~7 months; 5 a week takes ~10. That is the real case for publishing past the Metricool cap.
- **Titles and thumbnails still matter** where Shorts show up outside the swipe feed (search, channel page, Shorts shelf). The feed shows the video, not the thumbnail.
- **Made for Kids quality principles** (Google's own guide): standalone stories, relatable everyday moments, readable without sound, clear audio, not too many cuts per second for young viewers. It names as low quality: hurtful pranks, *disrespecting parents*, dangerous stunts, sensational or misleading content. Keep Mom as an obstacle, never as someone mocked; keep sneaking-around jokes harmless and ending with a fair comeuppance.

## 3. What Made for Kids takes away (and what that means)
Disabled on MFK videos: comments, notifications (the bell does nothing), save to playlist / Watch Later, miniplayer, cards and end screens, personalized ads, posts.
- Subscribers are not notified, so **every view comes from recommendation**: the Shorts feed, YouTube Kids, search, the channel page, suggested videos, the TV app. Search and recommendations stay on for made for kids. Since 2026-12-14 the channel works all of these surfaces, not only the feed: weekly long-form shows, playlists, search-ready descriptions (`data/STRATEGY.md`).
- No comments means no comment-bait and no feedback text. Our signals are views, retention, likes, shares and subscribers gained.
- Recognition has to come from the video itself: the same cast, a recurring title pattern, a visual signature in frame 1 (Pip's red headset, the Blorpish bubbles).
- Keep `madeForKids: true`. The cartoon cast and kid situations make this child-directed under COPPA; the owner carries the legal risk. Do not try to escape the limits by switching it off.

## 4. What we can and cannot measure
- **Can (Metricool, free, 30-day window):** per video views, watch minutes, average view duration, likes, shares; channel subscribers, gained/lost, daily views, traffic sources.
- **Cannot:** swipe-away rate, impressions, per-video subscribers gained, the retention curve. Proxies: retention, views at 24 h / 72 h / 7 d, shares per 100 views.
- Metricool forgets after 30 days, so `tools/analytics.py ingest` keeps every snapshot in `data/history.json` and `data/channel_history.json`. `tools/analytics.py report` writes `data/SCOREBOARD.md`.
- Phase 2 (only if Ori sets up a Google Cloud project): the YouTube Analytics API adds per-video subscribers gained and audience retention. Not needed to start.

## 5. Decision rules (every run)
1. **Judge only at 72 h or later.** Earlier numbers are noise.
2. **Index** = a video's views at 72 h ÷ the channel median at 72 h (`SCOREBOARD.md`). WINNER: index ≥ 2 and retention at or above median. promising: ≥ 1.3. flop: ≤ 0.5.
3. **Explore until 8 videos have 72 h of data**: every run covers at least one untried format or sub-niche.
4. **Then 60 / 40**: about 60 % of new episodes double down on the best sub-niche + format + hook type; about 40 % test something new.
5. **A WINNER triggers a series.** Within the next run make: (a) a direct follow-up in the same sub-niche, format and hook type with a new joke and setting ("Part 2" in the title only if the first one is recognisable); (b) a variant that changes exactly one variable (setting, focus character, or title pattern). Give the series a fixed title pattern and log it in the register.
6. **Kill rule.** A sub-niche with 3 flops in a row is parked for 4 weeks.
7. **One variable at a time** when testing titles, length or hooks, so the result means something.
8. **Length.** Start 12–22 s. If loop-ending videos beat the rest on retention, shift toward 12–15 s micro loops.
9. **Slots.** Keep weekday 23:00 / weekend 17:00 (Israel time, US after-school) until 3+ weeks of data; then compare by `slot` in the scoreboard and check `getBestTimeToPostByNetwork`.

## 6. Re-optimizing videos that are already live
- Since 2026-12-14 Zernio can change the title, description, tags, thumbnail and playlists of **any** published video, including the ones Metricool uploaded (`tools/publish_zernio.py meta`, RUNBOOK step 2c). Re-uploads stay forbidden.
- **Flop at 7 days** (index ≤ 0.5): change only the title, once, to the best-performing title pattern (and the H10 suffix if it is winning). Log it in `titleHistory` (the script does) and compare the next 7 days. Never change a video twice in two weeks.
- **Every video** keeps the description and tags rules of `data/STRATEGY.md` section 4 and sits in its playlists.
- Remaking a premise as a new episode is still the main lever: same situation, new joke and setting, stronger hook. Log it with `remakeOf: "epNN"`.

## 7. Titles and thumbnails
- Titles: 25–45 characters before `#shorts`, a situation kids recognise in the first 3 words, one CAPS word, 1–2 emoji. Patterns to test: "When X at Y", "Types of kids during X", "X: Expectation vs Reality", "Never X", "POV: X", "Ranking X", "Me vs my brother when X". The title must match frame 1; a mismatch raises swipe-aways.
- Thumbnails only work through Zernio (Metricool cannot set them), and only once the channel is phone-verified (Ori's step, STRATEGY section 5). Render a still at the funniest happy or surprised reaction (big face, ≤ 3 words, no crying or screaming bait), save `thumbs/epNN.jpg`, pass `--thumb`. Record `thumbnailFrame` in the log.
- Descriptions, tags, risky words and the H10 title suffix: `data/STRATEGY.md` section 4; `tools/publish_zernio.py lint epNN` must pass before posting.
- Frame 1 is the real "thumbnail" in the feed: a visible conflict, the hook caption, and a big face, already moving.

## 8. Volume plan
- While Metricool is the only publisher: one Short on about every other day, spread so the calendar month never goes above 19 (RUNBOOK step 4).
- Once Zernio works (`data/config.json` → `zernio.enabled`): **two Shorts a day**, made by the daily run for the next day (Ori's decision, Dec 13, 2026). Every video still passes the quality gate and the Bible's variety rules; YouTube's spam policy punishes near-identical uploads more than it rewards volume. If median retention falls for 7 days in a row, keep the pace and flag it in learnings and STATUS for Ori, since the pace is his call.

- **Long-form (since 2026-12-14):** one Blorp Toons Show a week, Saturday 15:00 Israel time, once 10 stories exist (`cadence.longForm`). Raise to two a week if H12 holds for 4 shows in a row. The 90-day check in STRATEGY section 7 decides whether to move further toward long-form.

## 9. Hypothesis register
| # | hypothesis | test | status |
|---|---|---|---|
| H1 | Gaming topics beat school and home for 8–15 | compare index by topic | open |
| H2 | "Types of kids" lists hold retention (viewers wait for "their" type) | ep02 vs F1 skits | open |
| H3 | Mochi-chaos endings get more shares | shares/100 by focus | open |
| H4 | 12–20 s beats 22 s+ | index by lengthBucket | open |
| H5 | Seamless loops push retention past 100 % | ep05 vs the rest | open |
| H6 | Seasonal topics beat evergreen in December | ep04 vs evergreen | open |
| H7 | A named recurring series lifts views per video over one-offs | once a WINNER exists | open |
| H8 | Sibling rivalry (Pip vs Bo) is a stronger sub-niche than solo Pip | index by subNiche | open |
| H9 | A custom thumbnail raises views from search and the channel page | Zernio uploads with vs without | open (needs Zernio) |
| H10 | " \| Funny Cartoon for Kids" in a Short's title lifts views from search without hurting the feed | even vs odd episodes, `titleSuffix` in the scoreboard | open (from ep07) |
| H11 | Playlists plus a story description lift views of older videos | views per day in the 14 days before vs after `metaRefreshedAt` / `inPlaylists` | open (from 2026-12-15) |
| H12 | A weekly long-form show earns more watch minutes per upload than a Short and raises the non-feed share of views | `kind` in the scoreboard; traffic share in SCOREBOARD | open (first show ~Dec 19) |
| H13 | A value beat (share, help, make up) does not cost retention | retention by `value` present vs absent | open |
| H14 | A problem-first title with one emoji beats the series title "Pip and the …" | views at 72 h by `titleStyle` (odd vs even lf numbers) | open (from lf08) |
| H15 | Designed thumbnails (zoomed key moment + 1–3 words) make originals keep gaining after day 1 | views at 72 h and day-3-to-7 growth, before vs after `thumbnails.customAllowed` | open (waits on YouTube allowing custom thumbnails) |
| H16 | A 20–30 min full-episode marathon earns more views and watch time than a single original | m01 vs median original at 72 h and 7 days | open (m01 on Dec 30) |
| H17 | A cold open with a clear goal by 5 s lifts the share still watching at 0:30 above 50 % (lf04: 33 %) and with it views per original | Studio retention at 0:30 (Ori's screenshots); views at 72 h, lf08+ vs lf01–lf07 | open (from lf08) |
| H18 | "Pip's Puzzle" (L2: maze, doors, rooms, spot the difference) gets more views and watch time than story originals, since YouTube suggests us next to maze/escape videos | views at 48 h and Studio retention, L2 vs L1 | first read strong: lf08 288 at 42 h, 8 % of its views suggested by a cartoon maze-escape video (Studio Dec 30); L2 daily from the Dec 31 run, roll back to 4 a week if the median of 7 L2 falls below L1 |
| H19 | Originals that hook into a big kids' genre with a visible spectacle beat cozy everyday premises | views at 48 h by `genre`; Dec 30 Studio: the three best episodes all get their top suggested source from one maze-escape video, so "genre" is mostly "sits next to maze/escape videos" (`data/WINNERS.md`) | open, medium; science part unproven |
| H20 | A follow-up in the same genre as a winner, with the same title and thumbnail shape, beats the median original | views at 48 h, `followUpOf` vs the rest | open |

Sub-niches tried so far: gaming-rage (ep01), school-types (ep02), night-sneak (ep03), seasonal-winter-break (ep04), cat-chaos (ep05), phone-battery (ep06), homework-excuses (ep07, F5 ranking), sibling-war (ep08, F6 chain). Untried candidates: snow day, New Year countdown, last-day-of-school, level-up power fantasy, tiny-pet-big-trouble, homework excuses.

## Sources
- Google, "Best practices for Made for Kids YouTube Shorts": https://services.google.com/fh/files/helpcenter/best_practices_for_made_for_kids_youtube_shorts.pdf
- YouTube Help, features restricted on made for kids content: https://support.google.com/youtube/answer/9632097
- vidIQ, "How does the YouTube Shorts algorithm work in 2026": https://vidiq.com/blog/post/youtube-shorts-algorithm/
- Discovery strategy for made for kids (long-form, playlists, metadata), with its own sources: `data/STRATEGY.md`
