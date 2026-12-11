# gemini-api-mid-conversation-rules progress

## Status
not ready: content gate (round 3 of 3 failed on one bookkeeping count; content rows passed); owner decides whether to resume at step 3b

## Next
1. Owner: accept round 3's content verdict (its one must-fix, the L58 word count in `lesson.md`, and its should-fix, Q3's wording, are applied), or ask for a fresh gate round 4 (`docs/roles/content-gate.md`, re-gate mode, given `gate_round3.md` and `lesson.md`).
2. Step 3a extra: before any fresh student run, re-run `$RUNNER_TEMP/gemini-api-mid-conversation-rules/sweep3.sh`. The scratch folder is gone after the run, but its commands are pasted in `lesson.md`'s record. Check every count in the Lesson check against the record.
3. Step 3b: a fresh Sonnet claim check of `script.md`, the ON SCREEN lines of `beats.md` (including "IN PREVIEW: STILL A BETA", row 19) and the title/thumbnail in `package.md`, written to `claims.md`. Then fix every narrower row in the words.
4. Steps 4-5 (Sonnet): `film/` is scaffolded and vertical (`new_film.py` + `film-9x16.sh`), and `film/script.txt` is the gate's text (130 words, line 1 at 20). Voice it with `tts.py --voice am_michael --speed 1.0 --no-align` + `slow-lines.py`, set the beat gaps to about 1.4 s, then `film.js` from `beats.md`'s shot table (story costume: tricorn hat), stills (`scripts/stills-9x16.py`), build, thumbnail (`film/thumb.json`: learn "LEARN GEMINI API", topic "Mid-Conversation Instructions"), captions and `upload.json`.
5. Step 6: a fresh Opus judge (`docs/roles/evaluator.md`).

## Blockers
- The content gate's 3 rounds are used (daily-run rule). The owner decides.

## Decisions
- 2026-12-11 (step 1): premise holds in Google's post (Dec 3, 2026, public preview, all Gemini 4 models, Interactions API v1beta). The before is Google's own: "Until now, you couldn't give the model a new system instruction or update tools without invalidating the cache." The story: Congress put the Constitution's amendments at the end, not woven into the text (House debate, Aug 13 and 19, 1789; Sherman: the original "ought to remain entire"). It matches the system_input step appended at the end, which keeps the start identical so earlier turns stay cached. The analogy stops at the reason: in 1789 the gain was a whole original, not a saved reread.
- 2026-12-11 (step 2): title "Gemini API Mid-Conversation Instructions: Rules at Turn 40" (58 characters, 98 alone, 70 pair). Thumbnail: "LEARN GEMINI API" / "Mid-Conversation Instructions". Our example: turn 40, refunds pause (Google's own refunds example; 40 is ours). Meter "TURNS REREAD · OUR EXAMPLE" goes 40 -> 0.
- 2026-12-11 (step 3): the user-message workaround, tool changes (function tools only), newest-wins, one step per turn and the backend check are left out of the voice for the 125-word budget and go in the description. Its contrast is kept as "Google says the rule keeps full weight" (L93).
- 2026-12-11 (gate): the hook scores 59. Round 1's kind word "Google's developer tool" (L67) pushes "you" past the scorer's first six words, and line 1 is at the 20-word cap (L46). The reason is recorded in `beats.md`.

## Log
- 2026-12-11 daily run: step 1 (research.md, brief.json), step 2 (package.md), step 2b/3 (lesson.md, beats.md, script.md, viewer.md, film/script.txt at 125-130 words).
- 2026-12-11 daily run: gate round 1 fail (4 must-fix, 1 should-fix), round 2 fail (3 must-fix), round 3 fail (1 must-fix: the L58 count "25" after the main idea became 24; 1 should-fix: Q3's wording). Both round-3 fixes applied after the gate; evaluation.md `not ready: content gate`. Every gate row is in mistakes.md.
