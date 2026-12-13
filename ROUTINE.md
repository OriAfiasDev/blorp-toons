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
Ori connected the channel to Zernio on 2026-12-13. Two things are still his to do, in the cloud environment the routine runs in: allow the host `zernio.com`, and add the API key as a network secret for that host (header `Authorization`, value `Bearer <key>`), so the key never sits in the prompt, the repo or a message.

**Every run, while the status line above says NOT CONFIGURED,** do this before RUNBOOK step 4:
1. Run `python3 tools/publish_zernio.py check`.
2. If it exits 0 and lists exactly one YouTube account, turn Zernio on in one commit: set `zernio.enabled: true` and `zernio.youtubeAccountId` to that account's id in `data/config.json`, change the status line above to `**Zernio status: CONFIGURED.**` (keep the rest of that paragraph accurate), and add a dated line to data/STATUS.md. Then publish this run's first video through Zernio, run `python3 tools/publish_zernio.py posts` to see it listed, and only then publish the rest through Zernio. If the first post fails, set `enabled` back to false and the status line back to NOT CONFIGURED in one commit, and publish through Metricool.
3. If it lists more than one YouTube account, do not pick one: stay on Metricool and note the account names in data/STATUS.md.
4. If it fails (blocked host, 401, no account), stay on Metricool, note the HTTP result in data/STATUS.md in one line, and do not tell Ori about it: the channel still publishes within the cap.
