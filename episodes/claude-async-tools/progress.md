# claude-async-tools progress

## Status
not ready: content gate (3 rounds failed; round 3: 4 small must-fix, all listed in evaluation.md); no claim check, voice or film yet

## Next
1. Apply gate round 3's four must-fix items (`gate.md` / `gate_round3.md`): line 6 -> "Unlike a pager, a fake result can fool Claude mid-test, Anthropic warns." (+1 word; item 11 caption "CAN FOOL CLAUDE MID-TEST", Q3 asks "and when", research stop 1, L69/L92 entries); sweep greps each removed word alone ("before", "ends", "through Anthropic's twenty-minute test", "TABLE FREE", "NO PAGER", "mid-test" span); `package.md` line 55 "code test", "fake result"; `lesson.md` condition list holds only "if your app allows".
2. Should-fix: cut the "CLAUDE WAITS" meter (no base; the chip and the 20 MIN bar carry the contrast), move research stop 2 into the mapping paragraph.
3. Owner decides whether a 4th gate round runs (the daily run allows 3). If so: fresh student + critic, then step 3b claim check (Sonnet), then steps 4-6 per `docs/workflow.md`. Draft voice of the 124-word draft ended at 51.5 s; at 131 words expect about 54 s before beat gaps.
4. Hook scores 46 (WEAK): line 1's 20-word cap holds the topic name, maker, kind word ("developer") and "code test"; consider "before a twenty-minute code test ends" if the owner allows 21 words.

## Blockers
The content gate allows 3 rounds; the 4th needs the owner.

## Decisions
- 2026-12-13: story = restaurant pager vs waiting by the host's stand for your name (Wikipedia "Pager", LRS case study), because the mechanism matches: the host (your app) hands a pager ("still running"), the guest (Claude) waits anywhere until the buzz (the result).
- 2026-12-13: counted example = Anthropic's own 20-minute test (row 4), not an invented one, so no "our example" number is needed.
- 2026-12-13: title "Claude Async Tools 2026: Like a Restaurant Pager for Agents": no feature claim without its condition.
- 2026-12-13: round 2's should-fix ("while a tool runs", +4) left open for the word budget (130 words); round 3 made it a must-fix under L92.

## Log
- 2026-12-13 daily run: research (8 sources, 33 quotes all found by str.find), package, lesson, beats, script (124 words, draft voice 51.5 s), gate rounds 1-3 failed (5, 4, 4 must-fix); evaluation.md `not ready: content gate`.
