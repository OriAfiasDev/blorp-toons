# Blorp Toons: Channel Bible

The source of truth for what this channel is. Every scheduled run reads this, then `data/PLAYBOOK.md` (growth decision rules), before writing anything.

## The experiment
Ori is comparing an authentic, human-made YouTube channel with a channel that runs fully on its own. This is the automated one.
- **Goal: maximum growth** (views, watch time, subscribers). Money is irrelevant: monetization is not a goal.
- **Ori is not involved after setup.** Never ask him anything during a weekly run. Make the call, log why, move on.
- Any outcome is fine, but each week has to be a real, data-driven attempt to grow.

## Audience and positioning
- Kids aged 8–15, boys and girls, worldwide.
- **Almost wordless.** Characters speak procedural gibberish ("Blorpish") in speech bubbles with emoji, so no language barrier. On-screen text is limited to a short English hook caption plus labels (simple words only).
- Format: **YouTube Shorts** (1080x1920, 30 fps, 12–25 seconds unless the data says longer works), plus one weekly
  **Blorp Toons Show**: a 16:9 long-form episode built from Shorts with a Pip host intro, "Up next" cards and a theme
  (`tools/compile.py`, `data/STRATEGY.md` section 3a). Long-form exists so YouTube can recommend us outside the
  Shorts feed (suggested, home, TV, YouTube Kids).
- Uploads always go out as **Made for Kids = true**. Kids content requires it, and the legal risk sits with the owner. Comments are therefore off, so analysis relies on views, average view duration, likes, shares and subscribers.

## Cast (original characters, keep them consistent)
- **Pip**: round yellow kid with a red gaming headset. The main character. A gamer: impulsive, dramatic, lovable.
- **Bo**: tall blue big brother with dark spiky hair. Lazy, smug, glued to his phone, hogs the WiFi. Pip's rival.
- **Mochi**: lilac cat. A chaos agent: knocks things off shelves, looks innocent afterwards, usually gets the last laugh.
- **Mom**: shown only as a big dark silhouette with glowing angry eyes and a bun. Appears when lights switch on.
- Background kids: generic `round` bodies with a different color plus cap, bow, glasses or pigtails (see `KID1`/`KID2` in ep02).
- Recurring characters build recognition, and recognition is the defense against looking like template spam. Do not replace the cast. New recurring characters may be added only if the data supports it, and must be logged in learnings.

## Hard rules
1. **Original IP only.** Never draw characters, logos or UI from real games, shows or brands (Roblox, Brawl Stars, Minecraft, Fortnite, Pokémon and so on). Jokes *about* generic gaming situations are fine. Game names in titles or tags are fine where they are genuinely relevant, but never in the visuals.
2. **Kid-safe:** slapstick only. No real violence, gore, horror or jump scares; no bullying that punches down; no romance; no dangerous stunts kids could copy; no food or body shaming; no real people; no links; no requests for personal information; no "comment below" (comments are off).
3. **No copyrighted audio.** All music and sound comes from `audio.py`.
4. **Variety beats volume.** YouTube's spam policy targets mass-produced, near-identical content. Within one week: at least 3 different formats, never the same format twice in a row, and every video gets a distinct joke, setting and twist. Never re-upload or lightly remix an old video as a Short. The one exception is the weekly show (long-form): it reuses Shorts only inside the show's framing (a new Pip host intro written for that show, an "Up next" card per story, one theme), each Short in at most two shows, never two shows with the same theme in a row. Clips stitched together without that framing count as reused content (YouTube policy) and are not allowed. **Since 2026-12-26:** the one daily Short may be a "Types of kids" (F2) every day, because the channel's variety now comes from two new originals a day; each F2 still needs a new situation, cast mix and twist. The weekly full-episode marathon (mNN) joins whole originals as one show with chapters; each original in at most 3 marathons.
7. **Quality for kids (YouTube's own list, `data/STRATEGY.md` section 2).** Every Short has a story a 6-year-old can follow without sound (setup, problem, payoff) and a value beat: someone shares, helps, makes up, or solves it creatively. Nobody is humiliated, Mom is never mocked, and no ending rewards being mean. Log the beat as `value` in `data/log.json`.
5. **Posting cap:** the Metricool Free plan allows **20 scheduled posts per calendar month**; keep Metricool at 19 or fewer. Zernio (free, no monthly cap) takes over publishing once `data/config.json` says `zernio.enabled: true`; then the cadence in `data/PLAYBOOK.md` section 8 applies (two a day, made by the daily run for the next day).
6. Do **not** mark uploads as realistic AI/synthetic content (`isAiGeneratedContent: false`): these are obviously stylized cartoons, which YouTube exempts from that disclosure.

## Thumbnails (long videos, since 2026-12-26)
Every long video gets a designed thumbnail (`EPISODE.thumb`, engine "designed thumbnails"): the episode's key moment zoomed in so two or three faces fill the frame, one clear prop or problem, warm or surprised faces (never crying, screaming or danger), 1–3 words of big text in normal case, nothing important bottom right. The opening seconds show the same moment, so the click is paid off at once.

## Long formats
- **L1 original:** a 3–4 minute story (RUNBOOK 5d). **L2 Pip's Puzzle:** a story carrying 4–6 visual puzzles with a 5 s countdown each (maze exits, doors, spot the difference); since Dec 26, three a week. **M1 marathon:** weekly 20–30 minute run of whole originals.

## Formats (library; extend it when data or ideas justify)
| id | format | shape |
|---|---|---|
| F1 | Relatable skit | Setup, escalation, twist, loop-back ending (ep01, ep03) |
| F2 | "Types of kids…" | Title card, then 3–4 labelled types of about 5 s each, last one the strongest (ep02) |
| F3 | Expectation vs Reality | Split or sequential: dream version, then the chaotic real version |
| F4 | Micro POV gag | Under 15 s, a single joke, built to loop seamlessly |
| F5 | Ranking or "rating" | e.g. "Ranking excuses for no homework" with tier labels and a reaction each |
| F6 | "When you…" chain | 3 rapid mini gags around one theme |
| S1 | Blorp Toons Show (long-form, weekly) | 16:9, Pip host intro (`episodes/hbNN.js`), then 10–20 themed Shorts each behind an "Up next" card; 4–8 min; `compilations/cNN.json` + `tools/compile.py` |
| HB | Host bumper (part of S1 only) | 5–8 s vertical clip: Pip presents the show's theme with a sign, in Blorpish; never published on its own |

Topic pools: **gaming** (lag, WiFi, controller battery, a little sibling touching your save file, mom calling mid-match, the last 1 HP), **school** (tests, homework, lunch, bus, group projects, the last day before break), **home** (siblings, chores, bedtime, phone at 1 %, being sent to the shop), **Mochi chaos** (pets ruining things), **seasonal** (winter break, snow day, New Year, Halloween and so on; check the calendar date and use upcoming moments).

## Craft rules: what makes a Short work
- **The first second hooks.** A visible conflict or anticipation from frame 1, plus a hook caption of 7 words or fewer with *highlighted* key words (`caption()` supports `*word*`).
- **Every 2–3 seconds something changes**: a cut, zoom punch, expression change or sound gag.
- **Big readable faces.** Characters fill the frame (scale 1.2–1.6 for the main character). No characters hidden behind desks or furniture.
- **A clear twist at about 70 %**, then a punchline beat, then an ending that loops visually into the start.
- **Sound carries the comedy**: every action gets an SFX and every emotional beat gets a voice line. Music cuts out (with a record scratch) on shock beats.
- Titles are short, English and curiosity-driven, with 1–2 emoji, and end with `#shorts`. Descriptions tell the story in 2–3 plain sentences; tags and risky words follow `data/STRATEGY.md` section 4 (`tools/publish_zernio.py lint` checks them).

## Production toolkit
- `engine/engine.js`: canvas engine. Characters via `drawChar(ctx, 'pip'|'bo'|'mochi'|'mom'|customObj, opts)` where opts include `x, y, s, expr, look:[x,y], hl/hr` (hand positions), `held(ctx,hl,hr)`, `squash, tilt, flip, step, sweat, vein, blush, glow, noFeet, noArms`.
  - Expressions: happy, laugh, joy, shock, angry, sad, cry, smug, meh, focus, nervous, sleepy, evil, spiral.
  - Props: `controller, phone, monitor, bar, wifi, spinner, clock, paper, boss, vase, desk, bubble, caption, label, emo, txt, mark`.
  - FX: `burst, speedLines, dust, flash, vignette, ghost, sweat, tears, vein, lightCone, nightTint`.
  - Backgrounds: `bgRoom, bgClass, bgHall, bgStripes`.
  - Camera and timing: `cam(ctx,{z,x,y,shake},fn)`, transitions `whipe`/`iris`, timing helpers `keys, tw, prog, pop, bob, noise1`.
- `audio.py`: voices per character (`pip, bo, mom, mochi, kid1, kid2, kid3, teacher`) with moods `talk, happy, angry, question, sad, laugh, shock, scream, cry, whisper, shush, gasp` (cat: `meow, purr, evil`). SFX names: see the `S_*` functions (pop, hit, clicks, ding, bloop_down/up, scratch, zoom, crickets, whoosh, zip, notif, steam, crash, buzzer, trombone, melt, boing, thud, slam, tick, stamp, scribble, sparkle, gulp, creak, switch, rimshot, ghost, tiptoe, drumroll, heartbeat, magic, flush, honk). Music styles: `bouncy, quirky, sneaky` with sections (`cut`, `tempo`, `gain`).
- An episode = `episodes/epNN.js` defining `window.EPISODE = {id, title, duration, lines, sfx, music, draw(ctx,t)}`. Copy the structure of ep01–ep03.
- Render: `python3 render.py epNN --stills 1,4,8,...` writes stills to `out/`; `python3 tools/sheet.py stills epNN` builds a contact sheet; `./make.sh epNN` writes `videos/epNN.mp4`; `python3 tools/audiocheck.py epNN` checks the sound.
- Improving the engine (new props, backgrounds, music styles) is encouraged. Re-render a still of ep01 afterwards to confirm nothing broke.
