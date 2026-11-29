# Run trace

Written by `scripts/pipeline-trace.py` from this episode's daily run. Times are minutes from the start.

- Total: 85.9 min, 113 turns, $21.52 (list price; the run is on the owner's plan)
- Builds (`build.py` runs): 5 full, 0 --shots; judges (subagents with "judge" in the brief): 2
- Ended: success

## Tokens per model

| model | input | output | cache read | cache write | cost |
|---|---|---|---|---|---|
| claude-opus-5-5 | 478 | 292,340 | 30,469,663 | 841,181 | $17.11 |
| claude-sonnet-5-5 | 252 | 177,111 | 12,984,470 | 534,021 | $4.41 |

## Subagents

| start | minutes | brief |
|---|---|---|
| 10.6 | 0.3 | Gate round 1 student |
| 10.8 | 0.7 | Draft voice timing |
| 11.9 | 6.2 | Gate round 1 critic |
| 21.9 | 0.3 | Gate round 2 student |
| 22.0 | 0.7 | Draft re-voice timing round 2 |
| 22.9 | 4.1 | Gate round 2 critic |
| 27.8 | 0.3 | Gate round 3 student |
| 28.3 | 2.1 | Gate round 3 critic |
| 32.0 | 1.8 | Claim check step 3b |
| 38.6 | 20.4 | Make and finish the episode |
| 59.5 | 8.5 | Judge step 6 |
| 69.4 | 8.1 | Fix round picture and sound |
| 78.0 | 7.7 | Re-judge after fix round |

## Slowest 10 calls

| start | minutes | tool | what |
|---|---|---|---|
| 72.6 | 3.2 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; F=episodes/google-workspace-mcp-agents/f |
| 52.1 | 3.2 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill/episodes/google-workspace-mcp-agents/film |
| 55.3 | 1.1 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/google-workspace-mcp-agents;  |
| 58.1 | 0.6 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; python3 - <<'EOF' import json p='episode |
| 75.8 | 0.5 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; F=episodes/google-workspace-mcp-agents/f |
| 80.0 | 0.5 | Bash (sub) | cd $RUNNER_TEMP/rejudge-google-workspace-mcp-agents && /home/runner/work/youtube-skill/you |
| 61.0 | 0.5 | Bash (sub) | cd $RUNNER_TEMP/judge-google-workspace-mcp-agents && export EARSHOT_HOME=/home/runner/work |
| 39.1 | 0.5 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/google-workspace-mcp-agents;  |
| 10.8 | 0.5 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill && D="$RUNNER_TEMP/google-workspace-mcp-a |
| 60.5 | 0.4 | Bash (sub) | cd $RUNNER_TEMP/judge-google-workspace-mcp-agents && export EARSHOT_HOME=/home/runner/work |
