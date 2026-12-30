# What the stronger originals share (analysis 2026-12-30, at Ori's request)

Data: Zernio view samples every ~4 h for every long video (views only), Ori's Studio screenshots for lf04 (Dec 26),
the episode files and log. Numbers on Dec 30 ~13:00 Israel. Everything published Dec 21–30 falls in the US/European
school holidays, so absolute numbers will likely dip after Jan 4.

| id | title | format | published (Israel) | views now | shape |
|---|---|---|---|---|---|
| lf06 | Pip and the Science Fair Volcano | L1 | Sat Dec 26 20:00 | 375 | 50 at 6 h, 216 at 14 h, second wave on day 2 (261 → 361), then flat |
| lf08 | Can Pip Escape the Snow Maze? 🧩 | L2 puzzle | Mon Dec 28 16:00 | 288 | 193 at 18 h, 288 at 42 h, still climbing on day 2 |
| lf04 | Pip and the Tangled Lights | L1 | Thu Dec 24 20:00 | 150 | one 23 h burst, flat |
| lf03 | Pip and the Runaway Robot Vacuum | L1 | Wed Dec 23 20:00 | 135 | burst, small second wave day 2 evening, flat |
| lf01 | Pip and the Missing Controller | L1 | Tue Dec 22 07:10 (retry) | 80 | burst, flat |
| lf09 | Pip and the New Year's Countdown | L1 | Mon Dec 28 20:00 | 71 | 28 → 71 on day 2 |
| lf10 | Pip's Paper Airplane Flies Away! ✈️ | L1 | Tue Dec 29 16:00 | 66 (22 h) | early |
| lf02 | Pip and the Giant Snowball | L1 | Tue Dec 22 20:00 | 65 | burst, flat |
| lf05 | Pip and the Giant Pillow Fort | L1 | Fri Dec 25 20:00 (Christmas) | 46 | slow, flat |
| lf11 | Pip and the Giant Snowman | L1 | Tue Dec 29 20:00 | 28 (16 h) | early |
| lf07 | Pip and the Hot Cocoa Stand | L1 | Sun Dec 27 20:00 | 15 | never took off |

## Findings (with confidence)
1. **Winners borrow an audience that already exists on kids' YouTube; losers are cozy everyday scenes.** (medium)
   lf06 is a "science experiment" video (a huge kids' genre) with one big visual payoff (the eruption); lf08 is a
   maze/puzzle video, and Studio showed YouTube suggesting us next to maze videos; lf03 is "gadget gone wild";
   lf04 was Christmas, posted the day before. The three weakest are calm activities with no spectacle and a soft
   problem: selling cocoa that nobody buys (lf07), building a pillow fort (lf05), building a snowman (lf11). YouTube
   recommends a video next to videos its viewers already watch, so a premise that fits a big existing cluster gets
   tested on more people. Four winners and three losers fit; eleven videos is a small sample.
2. **The puzzle format works on first try.** (medium) lf08 had the best first day of any original (193 in 18 h) and
   kept growing on day 2. One episode so far; lf12 (party puzzle, today 16:00) is the second test.
3. **Snow or winter alone is not a hook.** (medium-low) Snow-set story episodes: lf02 65, lf11 28, lf07 15. The one
   snow video that won (lf08) won as a maze.
4. **Thumbnails did not make the winners.** (high) lf06 and lf08 took off before custom thumbnails worked (Dec 29
   06:50); YouTube showed its own frame. The designed thumbnails back-filled on Dec 29 did not revive old videos
   (lf04 144 → 150, lf03 134 → 135 in a day). They may still lift new videos; too early (lf10, lf11).
5. **Title style shows no signal yet.** (low) Problem-style: lf08 288, lf10 66. Series-style: lf06 375, lf09 71,
   lf11 28. The topic dominates the title.
6. **Second waves come in US daytime/evening.** (medium) Growth jumps land between 14:00 and 04:00 UTC (US morning
   to night), e.g. lf06 +127 between 23:49 and 03:47 UTC, +100 between 14:50 and 18:47 UTC. Posting at 16:00 vs 20:00
   Israel made no clear difference (lf08 at 16:00 won, lf10 at 16:00 middling).
7. **Length and the cold open: unknown.** (low) lf06 is 2:16 with the old title card and is our best; we cannot judge
   retention without Studio data for lf06/lf08.

## What changes in the daily run (RUNBOOK 5d 1c–1e, PLAYBOOK H19–H20)
- Every original must hook into a big kids' genre with a visible spectacle in the payoff (science experiment, maze
  and puzzle, gadget or robot gone wild, giant object out of control, a holiday right before the day). No cozy
  low-stakes premises without a spectacle; snow is a setting, never the hook.
- Pip's Puzzle (L2) from three to four a week (Mon, Wed, Fri, Sun); if lf12 also beats twice the median original at
  24 h, one L2 every day.
- "Pip's Science" becomes a recurring line: two a week, safe kitchen science kids know from YouTube (baking soda
  volcano, slime, magnets, balloon rocket, rainbow milk, lava lamp with oil and water), never anything dangerous to copy.
- Follow-up rule: a video at 2× the median original at 48 h gets a follow-up in the same genre within 3 days, with the
  same title shape and thumbnail shape (e.g. lf06 → another science-fair episode).
- Ask Ori for Studio Reach screenshots of lf06 and lf08 ("Content suggesting this video") to learn which clusters
  feed us.

## Update 2026-12-30 evening: Studio screenshot for m01 (marathon, ~3.5 h old)
YouTube suggested it next to a Spanish anime-style dragon video, a Spanish meme short, a Roblox/Squid Game family
compilation, Digital Circus (Pomni & Jax) Roblox play and a Spanish Bluey clip, about one view each (`data/metrics/studio_2026-12-30_m01.md`).
Confidence low: a few views in the first hours. Two hints to watch, not acted on yet: Spanish- and Portuguese-speaking
viewers (lf04 also had 9 % Brazil; our cartoons have no words, so they travel), and Roblox / Digital Circus fans as a
neighboring audience (gaming Shorts are already our best Shorts). If the next screenshots repeat this, add Spanish and
Portuguese titles and descriptions in Studio (the API we use cannot set translations) and test a gaming-world original.

## Update 2026-12-30 evening: Studio screenshot for lf08 (snow maze)
The biggest single source of suggested views (8 %) is a "Cartoon Maze Escape!" video, the same one that fed lf04;
the rest are "vs 1000 Doors", a broke-vs-rich prison escape, a Portuguese giant-robot cartoon and French Blippi
(`data/metrics/studio_2026-12-30_lf08.md`). Two of our videos now point at the same neighbor, so the maze / escape /
doors / rooms challenge cluster is where YouTube places us (confidence medium-high). Change: Pip's Puzzle every day
from the Dec 31 run, with the challenge shapes that cluster uses (maze, N doors, N rooms) in our own look, a number or
challenge in the title and the challenge itself in the thumbnail (RUNBOOK 5d 1d). Non-English neighbors keep showing
up (Portuguese, French, Spanish), which supports adding Spanish and Portuguese titles later.

## Update 2026-12-30 evening: Studio screenshot for lf06 (volcano)
Its biggest source of suggested views is the same "Cartoon Maze Escape!" video, at 16.4 % (lf08 8 %, lf04 3.6 %);
the rest are a times-tables video, "Good vs Bad Morning Routine", a polar-animals guessing video and another kids'
maze (`data/metrics/studio_2026-12-30_lf06.md`). **Correction to finding 1:** the volcano won mainly because YouTube
placed it next to that maze video, not because it is a science story. Our three best episodes are fed by one neighbor.
Changes: science cut from twice a week to a once-a-week test (RUNBOOK 1e); packaging of puzzles and fitting stories
moves toward that neighbor's family (round big-eyed lead, flat bright background, one big word, a challenge with a
number), never its characters or art (RUNBOOK 1g). The puzzle-every-day decision stands.
