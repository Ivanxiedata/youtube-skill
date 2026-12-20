# Run trace

Written by `scripts/pipeline-trace.py` from this episode's daily run. Times are minutes from the start.

- Total: 50.6 min, 103 turns, $15.51 (list price; the run is on the owner's plan)
- Builds (`build.py` runs): 0 full, 0 --shots; judges (subagents with "judge" in the brief): 0
- Ended: success

## Tokens per model

| model | input | output | cache read | cache write | cost |
|---|---|---|---|---|---|
| claude-opus-5-5 | 316 | 306,833 | 23,046,955 | 714,018 | $15.18 |
| claude-haiku-5-5 | 26,652 | 1,750 | 0 | 0 | $0.02 |
| claude-sonnet-5-5 | 24 | 8,905 | 160,730 | 77,782 | $0.30 |

## Subagents

| start | minutes | brief |
|---|---|---|
| 6.8 | 0.5 | Draft voicing for timing |
| 12.0 | 0.3 | Gate round 1 student |
| 12.5 | 5.6 | Gate round 1 critic |
| 22.9 | 0.3 | Gate round 2 student |
| 23.4 | 10.2 | Gate round 2 critic |
| 37.4 | 0.3 | Gate round 3 student |
| 37.9 | 11.4 | Gate round 3 critic |

## Slowest 10 calls

| start | minutes | tool | what |
|---|---|---|---|
| 6.8 | 0.4 | Bash (sub) | mkdir -p $RUNNER_TEMP/gemini-live-hang-up-tasks/vdraft && cp episodes/gemini-live-hang-up- |
| 50.0 | 0.3 | Bash | Set blocker, check git status and run make check |
| 1.8 | 0.1 | WebSearch |  |
| 1.8 | 0.1 | WebSearch |  |
| 2.0 | 0.1 | Bash | Fetch story source pages |
| 0.7 | 0.0 | Bash | Fetch and strip the three source pages |
| 22.4 | 0.0 | Bash | Move old gate records out and show remaining hits |
| 50.4 | 0.0 | Bash | Confirm make check exit status |
| 22.2 | 0.0 | Bash | Rerun sweep with fixed cut list |
| 22.5 | 0.0 | Bash | Fix flow line, set allowed hits, rerun sweep |
