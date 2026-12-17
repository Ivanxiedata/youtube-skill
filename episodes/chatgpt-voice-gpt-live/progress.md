# chatgpt-voice-gpt-live progress

## Status
not ready: content gate (3 rounds used; round 3 failed on 2 zero-word must-fix, both fixed since, not re-gated); no video

## Next
1. Owner: allow a 4th gate round, or drop the episode. The words teach: in all 3 rounds the student got the main idea and every answer.
2. If allowed, run the sweep again before the student, with no number typed by hand. Use a word diff of every file edited since `gate_round3.md` (`viewer.md` items 16 and 19, `beats.md` shots 15 and 18, `lesson.md` L66 and stop 2, `research.md` stop 2). Grep removed spans with `grep -rniF`, one-word spans and words with `grep -rniwF`, and print lines, not file names (gate round 3 M1). Replace `lesson.md`'s "Sweep record" with that output. List allowed hits line by line, never by file.
3. Run a fresh Sonnet student on `viewer.md` (questions are in `lesson.md`), then a fresh Opus critic in re-gate mode, given `gate_round3.md` and the changes above.
4. On `gate: pass`: claim check (Sonnet) of `script.md`, the ON SCREEN lines in `beats.md`, the title and the thumbnail. Then a full voicing (`tts.py` and `slow-lines.py` on a Sonnet worker), aiming for a voice under 58.5 s with 1.4 s beat gaps. The draft of 124 words ran 55.58 s with 0.95 s gaps, and the script is now 125 words. Line 1 is 16 words, about 7.3 s.
5. Make and finish on Sonnet, from `beats.md`'s 22-shot table: the walkie-talkie and phone story, the ranger-hat costume, and the "plan dinner" / "no nuts" chips. Then judge (Opus).

## Blockers
- The daily run allows 3 content-gate rounds, and all 3 are used (`gate_round1.md` to `gate_round3.md`).

## Decisions
- 2026-12-17: premise holds with a narrowing. GPT-Live has been the default for ChatGPT voice conversations since Dec 11, 2026, but live video and screen share still use Advanced Voice (help article). The script never says "every"; the exception goes in the description.
- 2026-12-17: story = walkie-talkie (one person at a time, "over" means "your turn") against a phone call (both heard at once). These are the textbook half-duplex and full-duplex examples, and "full-duplex" is OpenAI's own word. The walkie-talkie's "can't hear while talking" was left out, because OpenAI never says Advanced Voice couldn't hear you.
- 2026-12-17: Advanced Voice is in the present tense ("works in turns"), because it still runs live video and screen share (L100).
- 2026-12-17: no meter and no number. The sources give no number about pauses; the example ("plan dinner" / "no nuts") is labelled "our example".
- 2026-12-17: hook kept at 37 (WEAK), 16 words. The 56-scoring 20-word hook voiced line 1 in 9.13 s, over the 7.5 s cap (L46).
- 2026-12-17: the critic's round-1 word payment ("On walkie-talkies,") would have cut the turn sentence, which evaluator row 8 makes a must-fix. Paid with "talks" and "and" instead.

## Log
<!-- append at the bottom, oldest first: - YYYY-MM-DD <branch>: what was done -->
- 2026-12-17 develop: daily run. Research (OpenAI launch post, the help article on retiring Advanced Voice, Wikipedia on duplex, walkie-talkies and "over"), package, script, viewer.md and lesson.md; one Sonnet draft voicing (55.58 s, line 1 at 9.13 s, cut to 16 words). Content gate: round 1 had 6 must-fix, round 2 had 2, round 3 had 2 (sweep `-i`, card credit), so the episode is not ready: content gate. Round 3's fixes are applied but not re-gated. No claim check, voice, film or judge. mistakes.md has every redo.
