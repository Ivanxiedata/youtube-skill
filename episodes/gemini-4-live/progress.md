# gemini-4-live progress

## Status
not ready: content gate failed 3 rounds (round 3's only must-fix was the main idea's word count in lesson.md, now fixed); owner decides on a round-4 gate

## Next
1. Owner: read `evaluation.md` and `gate_round3.md` (round 3's only must-fix: `lesson.md` said the main idea is 22 words, `wc -w` gives 23; fixed, with both should-fixes). Decide whether to allow a round-4 gate.
2. If allowed: a fresh Sonnet student on `viewer.md` only (questions in `lesson.md`), then a fresh Opus critic in re-gate mode (`docs/roles/content-gate.md`) given `gate_round3.md` and the changed lines: line 6 "Gemini 3.8, over a second" (`script.md`, `viewer.md`); `lesson.md` main-idea count, L58, L64, L71, Q1 key; `beats.md` shot 12 and the story paragraph; `research.md` "Where the analogy stops". The voice text is `$RUNNER_TEMP/gemini-4-live/draft.txt` in the daily run; recreate it from `script.md` with "Gemini four Live", "A I", "three point eight" (125 words by `wc -w`).
3. On `gate: pass`: scaffold `film/` with `new_film.py` and `scripts/film-9x16.sh`, write `film/script.txt` from that voice text, draft-voice it (Sonnet) and check line 1 under 7.5 s and the end under 58 s; the claim check (step 3b) by a fresh Sonnet agent over `script.md`, `beats.md` ON SCREEN and `package.md` title/thumbnail, writing `claims.md`; fix every narrower row in every file (grep the stems).
4. Then steps 4-6 of `docs/workflow.md` (make and finish by a Sonnet subagent, judge by a fresh Opus agent).

## Blockers
- The content gate allows 3 rounds and round 3 failed (on bookkeeping); continuing needs the owner's call.

## Decisions
- 2026-12-03: the story is a chess clock (Wikipedia "Chess clock", "Time trouble"): rushing brings mistakes, dawdling on simple moves wastes time, so players move fast when simple and think long when hard; it matches Google's own trade-off sentence (fast models struggle with complex requests, smarter ones leave callers waiting).
- 2026-12-03: the counted example is one call to move a booking (Google's "coordinate a booking"); the meter is the wait before it starts speaking, Google's "initial latency": over 1 s (Gemini 3.8 Live) vs 0.39 s, said "within half a second" (whole words on screen, L31).
- 2026-12-03: "App builders can turn its thinking up", never "you" or "it decides": Google says developers adjust the thinking level (research.md row 4).
- 2026-12-03: the 79.6% vs 65.1% Tau Voice v2 score goes in the description; line 7 says "Google says that's more reliable" (row 3) for want of words.
- 2026-12-03: kept "to you" in line 1 when gate round 2 proposed cutting it, because the brand puts "you" in the first sentence (docs/brand.md Voice, L11).
- 2026-12-03: hook 50 WEAK as written: the 69-scoring version was 23 spoken words, over line 1's 20-word cap (L46); the condition ("speaks", "can") outranks the score.
- 2026-12-03: stopped at `not ready: content gate` after round 3 although its only must-fix was bookkeeping, because the daily-run brief says to stop after 3 failed rounds (as in claude-data-certified-queries); applied the round-3 fixes so the owner can resume cheaply.

## Log
- 2026-12-03 daily run: research (Google's Gemini 4 Live and 3.8 Live posts, the model card, Wikipedia chess pages), package, beats, script, lesson, viewer; content gate rounds 1-3 failed (6, 3, 1 must-fix); round-3 fixes applied; evaluation.md `not ready: content gate`; mistakes.md written.
