# Run trace

Written by `scripts/pipeline-trace.py` from this episode's daily run. Times are minutes from the start.

- Total: 33.2 min, 67 turns, $10.56 (list price; the run is on the owner's plan)
- Builds (`build.py` runs): 0 full, 0 --shots; judges (subagents with "judge" in the brief): 0
- Ended: success

## Tokens per model

| model | input | output | cache read | cache write | cost |
|---|---|---|---|---|---|
| claude-opus-5-5 | 210 | 195,006 | 14,441,109 | 528,655 | $10.23 |
| claude-haiku-5-5 | 13,273 | 1,231 | 0 | 0 | $0.01 |
| claude-sonnet-5-5 | 24 | 9,306 | 159,759 | 80,563 | $0.31 |

## Subagents

| start | minutes | brief |
|---|---|---|
| 10.9 | 0.6 | Draft voicing of script |
| 15.8 | 0.3 | Gate round 1 student |
| 16.3 | 4.5 | Gate round 1 critic |
| 22.7 | 0.3 | Gate round 2 student |
| 23.2 | 3.9 | Gate round 2 critic |
| 28.5 | 0.3 | Gate round 3 student |
| 28.9 | 3.0 | Gate round 3 critic |

## Slowest 10 calls

| start | minutes | tool | what |
|---|---|---|---|
| 10.9 | 0.5 | Bash (sub) | timeout 590 .skills/venv/bin/python .claude/skills/stickman/scripts/tts.py $RUNNER_TEMP/cl |
| 32.5 | 0.4 | Bash | Write evaluation and progress, run make check |
| 8.9 | 0.1 | WebSearch |  |
| 9.1 | 0.0 | Bash | Fetch transfer and auto-attendant sources |
| 0.5 | 0.0 | Bash | List episodes with judge verdicts |
| 33.0 | 0.0 | Bash | Confirm make check exit and folder contents |
| 0.7 | 0.0 | Bash | Fetch and strip the two maker pages |
| 8.7 | 0.0 | Bash | Fetch Wikipedia IVR pages and find quotes |
| 0.1 | 0.0 | Bash | Inspect episode folder and docs sizes |
| 22.1 | 0.0 | Bash | Update research and run cut-word sweep |
