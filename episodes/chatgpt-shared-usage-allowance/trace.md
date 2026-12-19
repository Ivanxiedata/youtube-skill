# Run trace

Written by `scripts/pipeline-trace.py` from this episode's daily run. Times are minutes from the start.

- Total: 45.3 min, 123 turns, $16.10 (list price; the run is on the owner's plan)
- Builds (`build.py` runs): 0 full, 0 --shots; judges (subagents with "judge" in the brief): 0
- Ended: success

## Tokens per model

| model | input | output | cache read | cache write | cost |
|---|---|---|---|---|---|
| claude-opus-5-5 | 338 | 257,794 | 30,134,649 | 683,955 | $15.62 |
| claude-haiku-5-5 | 28,985 | 1,969 | 0 | 0 | $0.02 |
| claude-sonnet-5-5 | 42 | 14,171 | 295,768 | 113,762 | $0.46 |

## Subagents

| start | minutes | brief |
|---|---|---|
| 8.7 | 0.6 | Draft voicing to time script |
| 10.2 | 0.5 | Second draft voicing timing |
| 14.9 | 0.3 | Gate round 1 student |
| 15.4 | 6.4 | Gate round 1 critic |
| 23.0 | 0.5 | Third draft voicing timing |
| 27.1 | 0.3 | Gate round 2 student |
| 27.6 | 4.8 | Gate round 2 critic (re-gate) |
| 35.2 | 0.5 | Fourth draft voicing timing |
| 37.5 | 0.3 | Gate round 3 student |
| 37.9 | 5.4 | Gate round 3 critic (re-gate) |

## Slowest 10 calls

| start | minutes | tool | what |
|---|---|---|---|
| 44.7 | 0.4 | Bash | cd /home/runner/work/youtube-skill/youtube-skill && git status --short && timeout 580 make |
| 8.8 | 0.4 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill && D=$RUNNER_TEMP/chatgpt-shared-usage-al |
| 23.0 | 0.3 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill && timeout 590 .skills/venv/bin/python .c |
| 35.2 | 0.3 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill && timeout 590 .skills/venv/bin/python .c |
| 10.3 | 0.3 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill && timeout 590 .skills/venv/bin/python .c |
| 1.8 | 0.1 | WebSearch |  |
| 1.8 | 0.1 | WebSearch |  |
| 2.0 | 0.0 | Bash | S=$RUNNER_TEMP/chatgpt-shared-usage-allowance; cd $S/src; UA="Mozilla/5.0 (X11; Linux x86_ |
| 0.7 | 0.0 | Bash | date +%s > $RUNNER_TEMP/start.txt; S=$RUNNER_TEMP/chatgpt-shared-usage-allowance; mkdir -p |
| 2.1 | 0.0 | Bash | S=$RUNNER_TEMP/chatgpt-shared-usage-allowance; cd $S/src; head -c 1500 v2.txt; echo; echo  |
