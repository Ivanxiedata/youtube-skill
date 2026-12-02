# Run trace

Written by `scripts/pipeline-trace.py` from this episode's daily run. Times are minutes from the start.

- Total: 73.7 min, 118 turns, $20.60 (list price; the run is on the owner's plan)
- Builds (`build.py` runs): 5 full, 4 --shots; judges (subagents with "judge" in the brief): 5
- Ended: success

## Tokens per model

| model | input | output | cache read | cache write | cost |
|---|---|---|---|---|---|
| claude-opus-5-5 | 428 | 263,004 | 26,664,889 | 787,777 | $15.44 |
| claude-haiku-5-5 | 14,024 | 909 | 0 | 0 | $0.01 |
| claude-sonnet-5-5 | 334 | 180,032 | 18,216,226 | 611,029 | $5.15 |

## Subagents

| start | minutes | brief |
|---|---|---|
| 10.4 | 0.2 | Gate round 1 student |
| 10.8 | 5.2 | Gate round 1 critic |
| 18.6 | 0.2 | Gate round 2 student |
| 19.0 | 2.7 | Gate round 2 critic (re-gate) |
| 22.4 | 0.2 | Gate round 3 student |
| 22.8 | 2.2 | Gate round 3 critic (re-gate) |
| 25.4 | 1.5 | Claim check claims.md |
| 25.5 | 0.5 | Draft voicing timing |
| 28.6 | 19.3 | Make and finish episode |
| 48.7 | 3.3 | Layout fix round before judge |
| 52.2 | 6.4 | Judge episode (fresh) |
| 59.7 | 0.7 | Judge fix round: revoice line 1 |
| 61.0 | 6.9 | Judge fix round (retry, 18 words) |
| 68.2 | 4.5 | Re-judge after fix round |

## Slowest 10 calls

| start | minutes | tool | what |
|---|---|---|---|
| 63.7 | 2.0 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; EP=episodes/copilot-connectors-write-act |
| 50.2 | 1.3 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/copilot-connectors-write-acti |
| 65.8 | 1.0 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; EP=episodes/copilot-connectors-write-act |
| 44.9 | 0.9 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/copilot-connectors-write-acti |
| 45.9 | 0.9 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/copilot-connectors-write-acti |
| 61.7 | 0.7 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill/.claude/skills/stickman/scripts; EP=/home |
| 46.8 | 0.5 | Bash (sub) | cd $RUNNER_TEMP/copilot-connectors-write-actions && cp /home/runner/work/youtube-skill/you |
| 31.9 | 0.5 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/copilot-connectors-write-acti |
| 67.1 | 0.4 | Bash (sub) | cd /home/runner/work/_temp/copilot-connectors-write-actions/fix2; earshot measure v.mp4 2> |
| 73.1 | 0.3 | Bash | grep -rn "but never before\|changes apps through\|grey cardigan" viewer.md lesson.md beats |
