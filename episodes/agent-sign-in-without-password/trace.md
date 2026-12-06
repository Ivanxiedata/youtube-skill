# Run trace

Written by `scripts/pipeline-trace.py` from this episode's daily run. Times are minutes from the start.

- Total: 86.0 min, 122 turns, $21.97 (list price; the run is on the owner's plan)
- Builds (`build.py` runs): 7 full, 0 --shots; judges (subagents with "judge" in the brief): 2
- Ended: success

## Tokens per model

| model | input | output | cache read | cache write | cost |
|---|---|---|---|---|---|
| claude-opus-5-5 | 504 | 283,986 | 30,561,032 | 812,884 | $16.75 |
| claude-haiku-5-5 | 13,297 | 1,052 | 0 | 0 | $0.01 |
| claude-sonnet-5-5 | 250 | 230,050 | 14,864,467 | 569,303 | $5.21 |

## Subagents

| start | minutes | brief |
|---|---|---|
| 9.6 | 0.3 | Gate round 1 student |
| 10.1 | 4.7 | Gate round 1 critic |
| 16.8 | 0.3 | Gate round 2 student |
| 17.2 | 2.5 | Gate round 2 critic |
| 20.4 | 0.3 | Gate round 3 student |
| 20.8 | 2.1 | Gate round 3 critic |
| 23.2 | 1.3 | Claim check step 3b |
| 26.0 | 21.9 | Make and finish episode |
| 48.6 | 7.5 | Judge episode step 6 |
| 59.5 | 0.8 | Claim re-check changed lines |
| 61.3 | 15.5 | Fix round picture and sound |
| 77.4 | 8.1 | Re-judge after fix round |

## Slowest 10 calls

| start | minutes | tool | what |
|---|---|---|---|
| 40.6 | 2.2 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/agent-sign-in-without-passwor |
| 71.5 | 2.2 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/agent-sign-in-without-passwor |
| 74.5 | 1.4 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/agent-sign-in-without-passwor |
| 45.1 | 1.2 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/agent-sign-in-without-passwor |
| 44.0 | 1.0 | Bash (sub) | cd $RUNNER_TEMP/agent-sign-in-without-password/make/ear; export PATH=/home/runner/work/you |
| 39.0 | 0.9 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/agent-sign-in-without-passwor |
| 43.1 | 0.9 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/agent-sign-in-without-passwor |
| 81.1 | 0.9 | Bash (sub) | cd $RUNNER_TEMP/judge2-agent-sign-in-without-password; mkdir -p st; C=(0 86 175 227 287 39 |
| 78.1 | 0.5 | Bash (sub) | R=/home/runner/work/youtube-skill/youtube-skill; J=$RUNNER_TEMP/judge2-agent-sign-in-witho |
| 40.0 | 0.5 | Bash (sub) | cd /home/runner/work/youtube-skill/youtube-skill; E=episodes/agent-sign-in-without-passwor |
