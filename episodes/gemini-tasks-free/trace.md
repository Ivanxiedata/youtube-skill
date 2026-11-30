# Run trace

Written by `scripts/pipeline-trace.py` from this episode's daily run. Times are minutes from the start.

- Total: 72.3 min, 120 turns, $20.32 (list price; the run is on the owner's plan)
- Builds (`build.py` runs): 1 full, 2 --shots; judges (subagents with "judge" in the brief): 2
- Ended: success

## Tokens per model

| model | input | output | cache read | cache write | cost |
|---|---|---|---|---|---|
| claude-opus-5-5 | 436 | 262,459 | 28,506,145 | 765,163 | $15.75 |
| claude-haiku-5-5 | 15,224 | 1,418 | 0 | 0 | $0.01 |
| claude-sonnet-5-5 | 228 | 183,102 | 14,619,459 | 508,629 | $4.56 |

## Subagents

| start | minutes | brief |
|---|---|---|
| 8.5 | 0.3 | Gate student round 1 |
| 9.0 | 3.7 | Gate critic round 1 |
| 14.1 | 0.3 | Gate student round 2 |
| 14.6 | 2.6 | Gate critic round 2 (re-gate) |
| 18.0 | 0.3 | Gate student round 3 |
| 18.5 | 1.6 | Gate critic round 3 (re-gate) |
| 21.1 | 2.7 | Claim check step 3b |
| 21.3 | 0.7 | Draft voicing to time script |
| 28.2 | 0.7 | Re-time claim-fixed draft voice |
| 28.4 | 1.1 | Claim re-check after fixes |
| 31.1 | 26.3 | Make and finish the episode |
| 58.4 | 8.0 | Judge the episode (step 6) |
| 68.1 | 3.5 | Re-judge after word fixes |

## Slowest 10 calls

| start | minutes | tool | what |
|---|---|---|---|
| 46.9 | 3.1 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill && sed -i 's/^MUSIC_DB = -15 .*/MUSIC_DB  |
| 54.7 | 1.6 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill/episodes/gemini-tasks-free/film && python |
| 50.6 | 1.5 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill && export STICKMAN_SCRIPTS=.claude/skills |
| 50.6 | 1.5 | Read (sub) | /home/runner/work/_temp/gemini-tasks-free/stills/c_1.jpg |
| 52.2 | 1.0 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill && cp episodes/gemini-tasks-free/film/vid |
| 59.4 | 0.6 | Bash (sub) | cd /home/runner/work/_temp/judge-gemini-tasks-free; mkdir -p f; python3 - <<'E' import jso |
| 56.6 | 0.5 | Bash (sub) | python3 - <<'E' s=open('progress.md').read() s=s.replace("words done (research, package, l |
| 40.1 | 0.5 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill && python3 scripts/music.py get efa007f6- |
| 21.3 | 0.5 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill && D=/home/runner/work/_temp/gemini-tasks |
| 28.3 | 0.4 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; D=/home/runner/work/_temp/gemini-tasks-f |
