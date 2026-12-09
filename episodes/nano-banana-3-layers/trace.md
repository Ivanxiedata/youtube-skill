# Run trace

Written by `scripts/pipeline-trace.py` from this episode's daily run. Times are minutes from the start.

- Total: 27.4 min, 85 turns, $10.28 (list price; the run is on the owner's plan)
- Builds (`build.py` runs): 0 full, 0 --shots; judges (subagents with "judge" in the brief): 0
- Ended: success

## Tokens per model

| model | input | output | cache read | cache write | cost |
|---|---|---|---|---|---|
| claude-opus-5-5 | 238 | 179,452 | 16,081,097 | 485,056 | $9.98 |
| claude-haiku-5-5 | 13,493 | 1,011 | 0 | 0 | $0.01 |
| claude-sonnet-5-5 | 34 | 7,025 | 276,213 | 74,279 | $0.28 |

## Subagents

| start | minutes | brief |
|---|---|---|
| 6.8 | 0.0 | Draft voicing of script |
| 9.5 | 0.0 | Gate student round 1 |
| 10.3 | 4.7 | Gate critic round 1 |
| 17.6 | 0.2 | Gate student round 2 |
| 18.0 | 3.7 | Gate critic round 2 |
| 22.8 | 0.2 | Gate student round 3 |
| 23.2 | 2.5 | Gate critic round 3 |

## Slowest 10 calls

| start | minutes | tool | what |
|---|---|---|---|
| 26.7 | 0.5 | Bash | cd /home/runner/work/youtube-skill/youtube-skill && timeout 300 make check 2>&1 | tail -8; |
| 7.0 | 0.4 | Bash (sub) | D=/home/runner/work/_temp/nano-banana-3-layers/draft1; until [ -f $D/vo_lines.json ] || gr |
| 1.2 | 0.1 | WebSearch |  |
| 0.5 | 0.1 | Bash | cd /home/runner/work/youtube-skill/youtube-skill && S=$RUNNER_TEMP/nano-banana-3-layers/sr |
| 1.4 | 0.0 | Bash | cd $RUNNER_TEMP/nano-banana-3-layers/src && UA="Mozilla/5.0 (X11; Linux x86_64) AppleWebKi |
| 27.2 | 0.0 | Bash | timeout 300 make check >/tmp/mc.log 2>&1; echo exit=$?; grep -iE "fail|error|FAIL" /tmp/mc |
| 0.1 | 0.0 | Bash | ls episodes/nano-banana-3-layers/ && cat episodes/nano-banana-3-layers/* 2>/dev/null | hea |
| 7.0 | 0.0 | Bash | python3 - <<'EOF' import json B="https://blog.google/innovation-and-ai/models-and-research |
| 10.3 | 0.0 | Read (sub) | /home/runner/work/youtube-skill/youtube-skill/docs/roles/content-gate.md |
| 0.2 | 0.0 | Bash | cat docs/roles/content-gate.md docs/roles/evaluator.md; for d in episodes/*/; do echo "$d: |
