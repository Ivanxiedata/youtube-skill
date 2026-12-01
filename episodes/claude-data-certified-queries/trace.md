# Run trace

Written by `scripts/pipeline-trace.py` from this episode's daily run. Times are minutes from the start.

- Total: 23.6 min, 74 turns, $8.21 (list price; the run is on the owner's plan)
- Builds (`build.py` runs): 0 full, 0 --shots; judges (subagents with "judge" in the brief): 0
- Ended: success

## Tokens per model

| model | input | output | cache read | cache write | cost |
|---|---|---|---|---|---|
| claude-opus-5-5 | 190 | 147,924 | 11,307,711 | 419,045 | $7.96 |
| claude-sonnet-5-5 | 20 | 8,726 | 144,383 | 59,025 | $0.25 |

## Subagents

| start | minutes | brief |
|---|---|---|
| 8.7 | 0.4 | Gate round 1 student |
| 9.2 | 4.4 | Gate round 1 critic |
| 15.2 | 0.4 | Gate round 2 student |
| 15.7 | 2.8 | Gate round 2 critic (re-gate) |
| 18.9 | 0.3 | Gate round 3 student |
| 19.3 | 2.2 | Gate round 3 critic (re-gate) |

## Slowest 10 calls

| start | minutes | tool | what |
|---|---|---|---|
| 23.0 | 0.4 | Bash | cd /home/runner/work/youtube-skill/youtube-skill; grep -rln "marble meter\|help adoption\| |
| 0.8 | 0.0 | Bash | cd $RUNNER_TEMP/claude-data-certified-queries/src; UA="Mozilla/5.0 (X11; Linux x86_64) App |
| 0.4 | 0.0 | Bash | cd /home/runner/work/youtube-skill/youtube-skill; S=$RUNNER_TEMP/claude-data-certified-que |
| 1.3 | 0.0 | Bash | cd $RUNNER_TEMP/claude-data-certified-queries/src; UA="Mozilla/5.0 (X11; Linux x86_64) Chr |
| 1.2 | 0.0 | Bash | cd $RUNNER_TEMP/claude-data-certified-queries/src; UA="Mozilla/5.0 (X11; Linux x86_64) Chr |
| 1.4 | 0.0 | Bash | cd $RUNNER_TEMP/claude-data-certified-queries/src; grep -o 'href="https://www.bbc.com[^"]* |
| 1.4 | 0.0 | Bash | cd $RUNNER_TEMP/claude-data-certified-queries/src; UA="Mozilla/5.0 (X11; Linux x86_64) Chr |
| 23.5 | 0.0 | Bash | cd /home/runner/work/youtube-skill/youtube-skill; make check > $RUNNER_TEMP/claude-data-ce |
| 1.1 | 0.0 | Bash | cd $RUNNER_TEMP/claude-data-certified-queries/src; UA="Mozilla/5.0 (X11; Linux x86_64) App |
| 0.5 | 0.0 | Bash | cd $RUNNER_TEMP/claude-data-certified-queries/src; UA="Mozilla/5.0 (X11; Linux x86_64) App |
