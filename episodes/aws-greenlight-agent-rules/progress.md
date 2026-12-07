# aws-greenlight-agent-rules progress

## Status
not ready: 1 must-fix (re-judge M1: the tree shot shows the caught row and a tick before the sweep reaches them); everything else made and checked

## Next
1. Fix re-judge M1 in `film/film.js` (`treeRows`, cut index 12, the shot "Before enforcing, math checks every order of actions"): draw row 3 cream until the highlight sweep reaches it, then turn it amber and bring in "A SKIP: CAUGHT" on that same frame; each ticked row's tick enters on the frame the sweep leaves it. Check stills at each row's sweep frame (`scripts/stills-9x16.py`), then `build.py film --out video.mp4 --shots 12 13` (cut indexes; 13 carries the same rows), copy to `video.mp4`, `film/build.log` must end `ISSUES 0`, `earshot timeline` again.
2. While there, the re-judge should-fixes: S2, the WHAT WE LEARNED panels (cut index 14) reach x 55 at the end of their 1.03 push: start them at x 80, width 818, or drop the push; S3, either draw a small till beside "UNLIKE THE TILL: CHECKED BY MATH FIRST" (cut index 13) or change `lesson.md` Q3, `viewer.md` item 15 and `beats.md` row 15 to "the card".
3. Then a fresh judge in re-judge mode (`docs/roles/evaluator.md`), given `film/film.js`, `video.mp4` and any words changed; then the owner watches.

## Blockers
none

## Decisions
- 2026-12-07: story = a shop till's refund limit (a note a rushed cashier can skip vs a till that locks a big refund until a manager's PIN), sourced from Microsoft Dynamics and Toast POS docs and Bank of America's merchant POS help, because AWS's own example is a refund over $500 that needs a manager's approval: the same rule in both scenes.
- 2026-12-07: "enforce", not "switch on", for when the rule blocks (claims.md rows 8, 20): on an AgentCore gateway in log only mode nothing is blocked.
- 2026-12-07: "confirm" for the viewer's yes to the rules, "approve" only for the manager (gate round 2 H).
- 2026-12-07: line 1 cut to 17 spoken words ("stop your AI agent breaking them") after the claim-fixed 20-word line voiced at 7.90 s (L46); hookscore 44 accepted, reason in `beats.md`.
- 2026-12-07: the lock claim credited in the takeaway ("Amazon says"), the claim check's row 10.
- 2026-12-07: the re-judge's must-fix left unfixed: the run allows one judge fix round, and it was used.

## Log
- 2026-12-07 daily run: research (AWS docs What is / Limitations, product page, What's New Dec 1 2026, About Amazon, TechRepublic; POS sources for the story; premise holds), brief.json (40 claims), package (title "AWS Greenlight 2026: AI Agent Rules as a Lock, Not a Note"), lesson, beats (word table first), script 120 words. Content gate: round 1 fail (5 must, 1 should), round 2 fail (4 must), round 3 pass (2 should, applied). Claim check: 28 claims, 9 narrower, 0 wrong, all fixed (enforce, Amazon says, agent breaking them, meter captions). Line-1 draft voicing 7.90 s -> cut to 17 words (6.82 s). Make and finish by a Sonnet maker (20 shots, one build, ISSUES 0, -17.0 LUFS, gap 16.1 dB at MUSIC_DB -14.3); writer's stills review -> Sonnet layout round (5 faults, `--shots` rebuild). Judge round 1: not ready, 4 must + 4 should; words fixed by the writer, picture by a Sonnet fix round (`--shots` rebuild, ISSUES 0). Re-judge: not ready, 1 must-fix (the tree's states before the sweep), 3 should-fix. Sweep after the fixes: `grep -rinE "arm stop|box wall|switch it on|once switched|rules you approve|MANAGER OVERRIDE" episodes/aws-greenlight-agent-rules` -> hits only in history files (gate*, evaluation*, mistakes, claims rows with FIXED notes) and noted lines in lesson.md/beats.md. Every mistake is in mistakes.md.
