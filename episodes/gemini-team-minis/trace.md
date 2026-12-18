# Run trace

Written by `scripts/pipeline-trace.py` from this episode's daily run. Times are minutes from the start.

- Total: 90.9 min, 153 turns, $28.35 (list price; the run is on the owner's plan)
- Builds (`build.py` runs): 5 full, 2 --shots; judges (subagents with "judge" in the brief): 3
- Ended: success

## Tokens per model

| model | input | output | cache read | cache write | cost |
|---|---|---|---|---|---|
| claude-opus-5-5 | 566 | 349,460 | 46,727,331 | 1,079,330 | $22.98 |
| claude-haiku-5-5 | 13,360 | 841 | 0 | 0 | $0.01 |
| claude-sonnet-5-5 | 318 | 220,838 | 13,361,418 | 725,330 | $5.36 |

## Subagents

| start | minutes | brief |
|---|---|---|
| 9.8 | 0.5 | Draft voicing for timing |
| 11.1 | 0.3 | Gate round 1 student |
| 11.6 | 7.0 | Gate round 1 critic |
| 21.6 | 0.2 | Gate round 2 student |
| 22.0 | 4.2 | Gate round 2 critic (re-gate) |
| 28.5 | 0.3 | Gate round 3 student |
| 28.9 | 4.4 | Gate round 3 critic (re-gate) |
| 33.8 | 1.4 | Claim check (step 3b) |
| 38.0 | 0.5 | Claim re-check of fixed lines |
| 40.4 | 1.1 | Make step: voice, film, build |
| 41.8 | 0.5 | Time line-1 candidates |
| 43.1 | 0.2 | Claim re-check line 1 |
| 43.5 | 17.6 | Make step: voice, film, build |
| 61.4 | 0.8 | Finish: captions and upload.json |
| 62.5 | 7.8 | Judge the episode (step 6) |
| 71.0 | 0.3 | Claim re-check takeaway |
| 71.8 | 13.7 | Judge fix round: picture and sound |
| 86.0 | 4.2 | Re-judge after fix round |

## Slowest 10 calls

| start | minutes | tool | what |
|---|---|---|---|
| 57.4 | 2.1 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/gemini-team-minis; M=$RUNNER_ |
| 80.2 | 1.9 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; F=$RUNNER_TEMP/gemini-team-minis/fix; ex |
| 83.4 | 1.0 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; F=$RUNNER_TEMP/gemini-team-minis/fix; ex |
| 82.4 | 0.9 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; F=$RUNNER_TEMP/gemini-team-minis/fix; ex |
| 65.7 | 0.8 | Bash (sub) | S=$RUNNER_TEMP/judge-gemini-team-minis; cd $S; mkdir -p f; for fr in 311 314 317 320 323 3 |
| 59.6 | 0.6 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/gemini-team-minis; M=$RUNNER_ |
| 48.0 | 0.5 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/gemini-team-minis; cp episode |
| 90.4 | 0.3 | Bash | head -1 evaluation.md && cat >> mistakes.md <<'EOF' | 140 | re-judge | Re-judge must-fix 1 |
| 9.9 | 0.3 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill && timeout 590 .skills/venv/bin/python .c |
| 40.8 | 0.3 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; M=$RUNNER_TEMP/gemini-team-minis/make; m |
