# Run trace

Written by `scripts/pipeline-trace.py` from this episode's daily run. Times are minutes from the start.

- Total: 34.4 min, 89 turns, $12.70 (list price; the run is on the owner's plan)
- Builds (`build.py` runs): 0 full, 0 --shots; judges (subagents with "judge" in the brief): 0
- Ended: success

## Tokens per model

| model | input | output | cache read | cache write | cost |
|---|---|---|---|---|---|
| claude-opus-5-5 | 302 | 222,823 | 20,236,219 | 614,990 | $12.41 |
| claude-sonnet-5-5 | 34 | 6,413 | 265,210 | 80,140 | $0.29 |

## Subagents

| start | minutes | brief |
|---|---|---|
| 7.2 | 0.7 | Draft-voice the script for timing |
| 12.7 | 0.2 | Content gate student round 1 |
| 13.1 | 6.4 | Content gate critic round 1 |
| 22.4 | 0.2 | Content gate student round 2 |
| 22.8 | 4.0 | Content gate critic round 2 |
| 28.6 | 0.2 | Content gate student round 3 |
| 29.0 | 3.5 | Content gate critic round 3 |

## Slowest 10 calls

| start | minutes | tool | what |
|---|---|---|---|
| 33.7 | 0.6 | Bash | cd /home/runner/work/youtube-skill/youtube-skill && git status --short | head; timeout 300 |
| 7.2 | 0.5 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill && D=$RUNNER_TEMP/chatgpt-voice-gpt-live/ |
| 29.6 | 0.0 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; D=$RUNNER_TEMP/chatgpt-voice-gpt-live; p |
| 28.1 | 0.0 | Bash | cd /home/runner/work/youtube-skill/youtube-skill && D=$RUNNER_TEMP/chatgpt-voice-gpt-live; |
| 22.0 | 0.0 | Bash | D=$RUNNER_TEMP/chatgpt-voice-gpt-live; python3 - "$D/sweep.py" <<'EOF' import sys p=sys.ar |
| 0.9 | 0.0 | Bash | cd $RUNNER_TEMP/chatgpt-voice-gpt-live/src && UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64 |
| 0.4 | 0.0 | Bash | mkdir -p $RUNNER_TEMP/chatgpt-voice-gpt-live/src && cd $RUNNER_TEMP/chatgpt-voice-gpt-live |
| 30.3 | 0.0 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; python3 - <<'EOF' import json,os,subproc |
| 7.8 | 0.0 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill && D=$RUNNER_TEMP/chatgpt-voice-gpt-live/ |
| 0.1 | 0.0 | Bash | ls episodes/chatgpt-voice-gpt-live/ && cat episodes/chatgpt-voice-gpt-live/* 2>/dev/null | |
