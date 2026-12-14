# Blorp Toons

An automated YouTube Shorts channel (kids' humor, original cartoon cast), run end-to-end by Claude as an experiment.
- `BIBLE.md`: what the channel is, the rules, the toolkit.
- `RUNBOOK.md`: the procedure every scheduled run follows. `ROUTINE.md`: the proposed routine prompt and schedule.
- `data/`: video log, metrics history, `SCOREBOARD.md`, `PLAYBOOK.md` (growth rules), learnings, status, `config.json`.
- `tools/analytics.py`: ingest Metricool pulls, keep history, write the scoreboard. `tools/publish_zernio.py`: publish past the Metricool cap.
- `episodes/` + `engine/` + `audio.py`: code-generated animation, voices and music. `./make.sh epNN` renders `videos/epNN.mp4`.

## Where the live data is
Since 2026-12-13 the daily run pushes to the branch `claude/project-thread-aqk6pf`, which holds the live log, history and episodes. `main` holds instructions and tools and is merged into that branch at the start of each run. See RUNBOOK.md step 0.
