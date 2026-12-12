# Run trace

Written by `scripts/pipeline-trace.py` from this episode's daily run. Times are minutes from the start.

- Total: 35.2 min, 85 turns, $11.37 (list price; the run is on the owner's plan)
- Builds (`build.py` runs): 0 full, 0 --shots; judges (subagents with "judge" in the brief): 0
- Ended: success

## Tokens per model

| model | input | output | cache read | cache write | cost |
|---|---|---|---|---|---|
| claude-opus-5-5 | 236 | 229,071 | 14,935,444 | 560,112 | $11.11 |
| claude-haiku-5-5 | 59,575 | 4,649 | 0 | 0 | $0.05 |
| claude-sonnet-5-5 | 18 | 3,713 | 114,398 | 64,737 | $0.21 |

## Subagents

| start | minutes | brief |
|---|---|---|
| 10.6 | 0.2 | Gate round 1 student |
| 11.0 | 8.1 | Gate round 1 critic |
| 21.2 | 0.2 | Gate round 2 student |
| 21.5 | 5.6 | Gate round 2 critic |
| 28.9 | 0.2 | Gate round 3 student |
| 29.2 | 4.7 | Gate round 3 critic |

## Slowest 10 calls

| start | minutes | tool | what |
|---|---|---|---|
| 34.6 | 0.4 | Bash | cd /home/runner/work/youtube-skill/youtube-skill/episodes/gpt-6-3-astra-hears-video; pytho |
| 1.4 | 0.1 | WebSearch |  |
| 2.0 | 0.1 | WebSearch |  |
| 1.8 | 0.1 | WebSearch |  |
| 1.4 | 0.1 | WebSearch |  |
| 0.1 | 0.0 | Bash | cd $RUNNER_TEMP/gpt-6-3-astra-hears-video; for u in https://openai.com/index/introducing-g |
| 29.4 | 0.0 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; grep -o "Repeated[^|]\{0,40\}2026-12-1[1 |
| 1.6 | 0.0 | Bash | cd $RUNNER_TEMP/gpt-6-3-astra-hears-video; A="Mozilla/5.0 (Windows NT 10.0; Win64; x64) Ap |
| 35.0 | 0.0 | Bash | cd /home/runner/work/youtube-skill/youtube-skill; make check > $RUNNER_TEMP/gpt-6-3-astra- |
| 1.9 | 0.0 | Bash | cd $RUNNER_TEMP/gpt-6-3-astra-hears-video; A="Mozilla/5.0 (Windows NT 10.0; Win64; x64) Ap |
