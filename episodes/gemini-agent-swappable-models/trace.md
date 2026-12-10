# Run trace

Written by `scripts/pipeline-trace.py` from this episode's daily run. Times are minutes from the start.

- Total: 27.5 min, 80 turns, $10.15 (list price; the run is on the owner's plan)
- Builds (`build.py` runs): 0 full, 0 --shots; judges (subagents with "judge" in the brief): 0
- Ended: success

## Tokens per model

| model | input | output | cache read | cache write | cost |
|---|---|---|---|---|---|
| claude-opus-5-5 | 246 | 180,381 | 15,249,285 | 513,493 | $9.93 |
| claude-haiku-5-5 | 29,305 | 2,067 | 0 | 0 | $0.02 |
| claude-sonnet-5-5 | 18 | 4,218 | 122,791 | 57,237 | $0.20 |

## Subagents

| start | minutes | brief |
|---|---|---|
| 8.8 | 0.3 | Gate round 1 student |
| 9.2 | 6.4 | Gate round 1 critic |
| 18.2 | 0.2 | Gate round 2 student |
| 18.6 | 3.6 | Gate round 2 critic |
| 23.0 | 0.3 | Gate round 3 student |
| 23.4 | 2.9 | Gate round 3 critic |

## Slowest 10 calls

| start | minutes | tool | what |
|---|---|---|---|
| 26.9 | 0.5 | Bash | cd /home/runner/work/youtube-skill/youtube-skill/episodes/gemini-agent-swappable-models && |
| 1.0 | 0.1 | WebSearch |  |
| 1.0 | 0.1 | WebSearch |  |
| 0.5 | 0.0 | Bash | S=$RUNNER_TEMP/gemini-agent-swappable-models/src; mkdir -p $S; cd $S UA="Mozilla/5.0 (Wind |
| 27.4 | 0.0 | Bash | make check >/dev/null 2>&1; echo exit=$?; ls episodes/gemini-agent-swappable-models |
| 1.9 | 0.0 | Bash | S=$RUNNER_TEMP/gemini-agent-swappable-models/src; cd $S; UA="Mozilla/5.0 (Windows NT 10.0; |
| 1.7 | 0.0 | Bash | S=$RUNNER_TEMP/gemini-agent-swappable-models/src; cd $S; UA="Mozilla/5.0 (Windows NT 10.0; |
| 0.0 | 0.0 | Bash | ls episodes/gemini-agent-swappable-models/ && cat episodes/gemini-agent-swappable-models/* |
| 22.4 | 0.0 | Bash | python3 - <<'EOF' t=open('lesson.md').read() a=t.find("$ F='gate.md"); b=t.find('```',a) t |
| 1.2 | 0.0 | Bash | S=$RUNNER_TEMP/gemini-agent-swappable-models/src; cd $S; UA="Mozilla/5.0 (Windows NT 10.0; |
