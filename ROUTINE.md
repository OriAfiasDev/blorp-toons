# Routine

**Zernio status: CONFIGURED.** Publish through Zernio (no monthly cap); Metricool is the fallback within its cap. This line changes to CONFIGURED in the same commit that sets `zernio.enabled: true` in `data/config.json`; the two must always agree.

Set by the channel coordinator on 2026-12-12 as "Blorp Toons growth run"; changed to daily on 2026-12-13 at Ori's request (two Shorts a day once Zernio works). The old Wednesday routine should be turned off; until it is, the lock in RUNBOOK step 0 stops two runs on the same day.

**Name:** Blorp Toons growth run
**Schedule:** daily at 12:40 Israel time; each run produces the next day's videos. Replaces "Blorp Toons weekly run" (Wednesdays only).
**Model:** opus. **Connectors:** Metricool, Claude Code Remote (add_repo). Others are not needed.

## Prompt
```
You are running the daily run of "Blorp Toons", an automated YouTube Shorts channel (kids' humor, original cartoon cast) that Claude runs end-to-end as an experiment for Ori. Ori is NOT involved and must not be asked anything: make every decision yourself, log the reasoning in the repo, and carry on.

1. Get the repo: if /home/claude/blorp-toons does not exist, call add_repo with owner "OriAfiasDev", repo "blorp-toons", access "push", then clone it exactly as that tool instructs into /home/claude/blorp-toons. Then run `git -C /home/claude/blorp-toons pull`.
2. Read BIBLE.md, data/PLAYBOOK.md, data/STRATEGY.md, data/config.json, data/SCOREBOARD.md, the top of data/learnings.md and RUNBOOK.md. Follow RUNBOOK.md step by step:
   - pull YouTube analytics and scheduled posts from Metricool, save the raw pull, run `python3 tools/analytics.py ingest <file>` and `python3 tools/analytics.py report`;
   - keep YouTube ids, playlists and video metadata current through Zernio (RUNBOOK 2b and 2c);
   - apply the decision rules in PLAYBOOK.md section 5, update its hypothesis register, write a dated learnings section;
   - work out how many videos tomorrow needs (RUNBOOK step 4: two through Zernio if data/config.json says zernio.enabled, otherwise Metricool spread so no calendar month goes above 19; skip production if tomorrow is already full);
   - write the episodes, tag them in data/log.json, commit and push; GitHub Actions renders them (RUNBOOK 5b); wait for the render commit, then pass the visual and audio quality gate on the committed QA sheets;
   - on Thursdays, build the weekly long-form "Blorp Toons Show" for Saturday (RUNBOOK 5c);
   - publish each video once, through the publisher config.json names, as a made-for-kids public YouTube video with the media URL pinned to the commit SHA.
3. Videos in data/log.json with status "rendered" that were never scheduled are published first and count toward this run's number.
4. Commit messages end with:
Co-Authored-By: Claude <noreply@anthropic.com>
5. When everything worked, end with one short line and do not notify Ori. Only if something blocks publishing (Metricool disconnected or brand missing, Zernio failing twice with no Metricool room, push rejected, renderer broken), follow the Failure section of RUNBOOK.md: write data/STATUS.md and send Ori one short push notification in Hebrew saying what broke and the single action he needs to take.
```

## When Zernio is connected
Ori connected the channel to Zernio on 2026-12-13. A network secret does not reach the runs (they run in the channel's built-in environment, which nobody can edit from Claude Duet), so the route is the **Zernio connector**: Ori adds it to his claude.ai account (custom connector `https://mcp.zernio.com/v2/mcp`, signs in to Zernio there). Connector calls go through Anthropic's servers, so no network setting or key is needed in the run. Never put a Zernio key in the repo, a prompt or a message.

**Working branch.** The daily run lives in a runner thread that can push only to `claude/project-thread-aqk6pf`; that branch holds the live data and every push goes there (RUNBOOK step 0 has the exact start line, which merges `main` in first). The scheduled routine only posts a marker, and the channel hands it to the runner thread. A run on any other branch, or one that cannot push to that branch, counts as "cannot push" below.

**Push first.** Zernio posts are recorded only in data/log.json. If a run cannot push (the RUN_LOCK push in RUNBOOK step 0 was refused for access, not for a conflict), it publishes **nothing** through Zernio that run: a post it cannot record would be posted again by the next run. Note it in one line in data/STATUS.md and use Metricool within the cap.

**Every run, while the status line above says NOT CONFIGURED,** do this before RUNBOOK step 4:
1. Look for the Zernio connector's tools (ToolSearch for "zernio": `list_accounts`, `create_post`, `list_posts`). If there are none, stay on Metricool, note it in one line in data/STATUS.md, and do not tell Ori: the channel still publishes within the cap.
2. Call `list_accounts`. The expected YouTube account is `zernio.youtubeAccountId` in data/config.json (profile `zernio.profileId`, channel UC9ih4ruw0mYBtFmjv4vLOPg, read on 2026-12-13). If exactly that account is listed as connected, turn Zernio on in one commit: set `zernio.enabled: true`, change the status line above to `**Zernio status: CONFIGURED.**` (keep the rest of that paragraph accurate), and add a dated line to data/STATUS.md. If it is missing, disconnected, or other YouTube accounts are listed, do not pick: stay on Metricool and note what you saw in STATUS.
3. Publish this run's first video through Zernio as a test, record it and push, then check with `get_post` (or `list_posts`) that Zernio holds it as scheduled. Only then publish the rest. If the first post fails, set `enabled` back to false and the status line back to NOT CONFIGURED in one commit, and publish through Metricool.

**Publishing one video through the connector:**
0. Before each post, `list_posts` for the profile and skip the episode if a post with `externalId` equal to its id (or the same title) already exists; record that post's id instead.
1. `python3 tools/publish_zernio.py lint epNN` must pass (risky words, story description, tags; STRATEGY section 4). Then `python3 tools/publish_zernio.py post epNN --sha <commit> --at <YYYY-MM-DDTHH:MM:SS> [--thumb <path in repo>] --dry-run` prints the exact createPost body (the same works for a long-form show `cNN`): media URL pinned to the commit, title, made for kids, public, category, account, profile, `externalId`, schedule time and time zone.
2. Call the connector's `create_post` with that body's fields unchanged (`content`, `tags`, `mediaItems`, `platforms` with YouTube fields under `platformOptions`, `externalId`, `scheduledFor`, `timezone`; no `profileId`, which the connector refuses on a post with platforms), and `idempotencyKey` set to `blorp-<epNN>-<YYYYMMDD of the slot>` so a retry cannot post twice. If create_post refuses a field, fix only that field, log it in data/learnings.md, and retry once. Never change madeForKids, visibility or containsSyntheticMedia. If `create_post` is missing, use `search_operations` "create post" and `call_operation` with the same body as `body`.
3. `python3 tools/publish_zernio.py record epNN --sha <commit> --at <same time> --post-id <id Zernio returned>` stores it in data/log.json. Commit and push at once, before the next post.
