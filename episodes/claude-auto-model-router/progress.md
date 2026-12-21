# claude-auto-model-router progress

## Status
not ready: content gate (3 rounds failed, the last on two 0-word fixes, now applied but not re-gated); no voice or picture yet

## Next
1. Re-tick `lesson.md`'s Lesson check against the current `film/script.txt`: the L3, L98 and L101 entries still describe line 6 as "Like a transfer, ..." (now "Unlike a transfer, ..."); rebuild the sweep record for round 3's fixes (cut list: "Like a transfer," with `grep -rinwF`, plus a grep of shot/item numbers 12-14) and paste it.
2. Move `gate.md` and `gate_*.md` out of the folder before the sweep, then run one fresh content gate (Sonnet student on `viewer.md` only, Opus critic, `docs/roles/content-gate.md`).
3. On `gate: pass`: claim check (step 3b, Sonnet) writing `claims.md`; then make and finish (steps 4-5, Sonnet) from `beats.md`; then a fresh Opus judge (step 6).

## Blockers
none (the owner decides whether this episode gets a fourth gate round, per `docs/workflow.md` step 3a)

## Decisions
- 2026-12-21: story = a phone help line (S1-S3): a menu where you press 1, 2 or 3 is picking the model yourself; a line asking "How can I help you?" and routing the call is Auto; a transfer that makes many callers repeat their story explains why a chat generally stays on one model, because the help line is everyday life and "being transferred and repeating yourself" is the same cost as a switch rereading the whole chat.
- 2026-12-21: line 1 keeps the maker and kind word ("Claude's Auto, Anthropic's model router, ...") at 37 WEAK (hookscore as spoken), because L67, L14 and L46 (2 commas, under 7.5 s) leave no room for a stakes or curiosity word; the stakes are spoken in line 6.
- 2026-12-21: no counted number example; the counted thing is one chat drawn as stacking bubbles, because 131 words was already the gate's ceiling.
- 2026-12-21: stopped at `not ready: content gate` after 3 rounds, as the daily-run brief requires.

## Log
- 2026-12-21 daily run: research (Anthropic article + changelog, Wikipedia IVR / automated attendant, CMSWire, Five9), package, lesson, beats, script, viewer; one Sonnet draft voicing (128 words, 52.63 s); content gate rounds 1-3 failed (4, 2, 2 must-fix); round 3's two fixes applied without a fresh gate; evaluation.md `not ready: content gate`.
