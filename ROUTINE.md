# Routine

**Zernio status: NOT CONFIGURED.** Publish through Metricool only, within the monthly cap. This line changes to CONFIGURED in the same commit that sets `zernio.enabled: true` in `data/config.json`; the two must always agree.

Set by the channel coordinator on 2026-12-12 as "Blorp Toons growth run"; changed to daily on 2026-12-13 at Ori's request (two Shorts a day once Zernio works). The old Wednesday routine should be turned off; until it is, the lock in RUNBOOK step 0 stops two runs on the same day.

**Name:** Blorp Toons growth run
**Schedule:** daily at 12:40 Israel time; each run produces the next day's videos. Replaces "Blorp Toons weekly run" (Wednesdays only).
**Model:** opus. **Connectors:** Metricool, Claude Code Remote (add_repo). Others are not needed.

## Prompt
```
You are running the daily run of "Blorp Toons", an automated YouTube Shorts channel (kids' humor, original cartoon cast) that Claude runs end-to-end as an experiment for Ori. Ori is NOT involved and must not be asked anything: make every decision yourself, log the reasoning in the repo, and carry on.

1. Get the repo: if /home/claude/blorp-toons does not exist, call add_repo with owner "OriAfiasDev", repo "blorp-toons", access "push", then clone it exactly as that tool instructs into /home/claude/blorp-toons. Then run `git -C /home/claude/blorp-toons pull`.
2. Read BIBLE.md, data/PLAYBOOK.md, data/config.json, data/SCOREBOARD.md, the top of data/learnings.md and RUNBOOK.md. Follow RUNBOOK.md step by step:
   - pull YouTube analytics and scheduled posts from Metricool, save the raw pull, run `python3 tools/analytics.py ingest <file>` and `python3 tools/analytics.py report`;
   - apply the decision rules in PLAYBOOK.md section 5, update its hypothesis register, write a dated learnings section;
   - work out how many videos tomorrow needs (RUNBOOK step 4: two through Zernio if data/config.json says zernio.enabled, otherwise Metricool spread so no calendar month goes above 19; skip production if tomorrow is already full);
   - write the episodes, tag them in data/log.json, pass the visual and audio quality gate, render, commit and push;
   - publish each video once, through the publisher config.json names, as a made-for-kids public YouTube Short with the media URL pinned to the commit SHA.
3. Videos in data/log.json with status "rendered" that were never scheduled are published first and count toward this run's number.
4. Commit messages end with:
Co-Authored-By: Claude <noreply@anthropic.com>
5. When everything worked, end with one short line and do not notify Ori. Only if something blocks publishing (Metricool disconnected or brand missing, Zernio failing twice with no Metricool room, push rejected, renderer broken), follow the Failure section of RUNBOOK.md: write data/STATUS.md and send Ori one short push notification in Hebrew saying what broke and the single action he needs to take.
```

## When Zernio is connected
Ori connected the channel to Zernio on 2026-12-13. A network secret does not reach the runs (they run in the channel's built-in environment, which nobody can edit from Claude Duet), so the route is the **Zernio connector**: Ori adds it to his claude.ai account (custom connector `https://mcp.zernio.com/v2/mcp`, signs in to Zernio there). Connector calls go through Anthropic's servers, so no network setting or key is needed in the run. Never put a Zernio key in the repo, a prompt or a message.

**Every run, while the status line above says NOT CONFIGURED,** do this before RUNBOOK step 4:
1. Look for the Zernio connector's tools (ToolSearch for "zernio", e.g. `list_accounts`, `create_post`, `search_operations`, `call_operation`). If there are none, also try `python3 tools/publish_zernio.py check` (works only if a network secret ever reaches the run). If neither works, stay on Metricool, note it in one line in data/STATUS.md, and do not tell Ori: the channel still publishes within the cap.
2. Call `list_accounts`. If it lists exactly one YouTube account, turn Zernio on in one commit: set `zernio.enabled: true` and `zernio.youtubeAccountId` to that account's id in `data/config.json`, change the status line above to `**Zernio status: CONFIGURED.**` (keep the rest of that paragraph accurate), and add a dated line to data/STATUS.md. With more than one YouTube account, do not pick: stay on Metricool and note the names in STATUS.
3. Publish this run's first video through Zernio as a test, check that Zernio lists it, and only then publish the rest. If the first post fails, set `enabled` back to false and the status line back to NOT CONFIGURED in one commit, and publish through Metricool.

**Publishing one video through the connector:**
1. `python3 tools/publish_zernio.py post epNN --sha <commit> --at <YYYY-MM-DDTHH:MM:SS> [--thumb <url>] --dry-run` prints the exact createPost body (made for kids, public, title, media URL pinned to the commit, schedule time, time zone).
2. Send that body unchanged with the connector: `search_operations` for the create-post operation, then `call_operation` with its `operation_id` and the body as `body`. If the connector rejects a field, fix only that field and log it in learnings. Never change madeForKids, visibility or containsSyntheticMedia.
3. `python3 tools/publish_zernio.py record epNN --sha <commit> --at <same time> --post-id <id Zernio returned>` stores it in data/log.json. Commit and push.
