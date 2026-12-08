# Learnings (newest first)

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
