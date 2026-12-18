# gemini-team-minis progress

## Status
not ready: 2 must-fix after the re-judge (recap panels apart, shot 7's support-file wording); video.mp4 built

## Next
1. Recap (shots 18-19, film.js): show the before and now recall panels together in one shot; move the takeaway card into the 1.4 s hold after line 8 or shrink the before panel while the now enters (evaluation.md must-fix 1, L25), keeping every label at 44 px.
2. viewer.md item 8 and beats.md shot 7: describe what is drawn (the new hire holds up the teal badge; one reader rings teal and that door opens), or draw the tap; re-tick lesson.md's Picture lines (must-fix 2).
3. Should-fixes: keep the badge on the mascot's lanyard until his hand takes it (shots 5, 9); shot 9 figures 200-240 px apart within arm reach; hook score 37 (reasoned in beats.md).
4. `build.py --shots` for the changed shots only, then a fresh re-judge; then the owner.

## Blockers
none

## Decisions
- 2026-12-18: story = a new hire's badge (a lent badge opens your doors; their own badge opens only theirs), because it carries both whose identity an agent works under and what it can open; sourced in `research.md` S1-S3 (Duke HR, Avigilon).
- 2026-12-18: the before is told in the present tense ("Your Gemini agent ... works as you"), because the Gemini agent launched the same day and still works under your identity (`research.md` premise check).
- 2026-12-18: "opens" is the one verb for doors and folders (L76), though Google writes "sees"; the line carries "Google says" (claims.md row 16 fix).
- 2026-12-18: round 3's should-fix 1 ("Google's assistant") was later resolved by the claim check: the kind word is Google's own "personal agent" (research.md row 17).
- 2026-12-18: preview, the enterprise admin switch, the full account list (email, Drive, Calendar, cloud computer) and tracked Docs edits go in the description, not the 60 s.

## Log
- 2026-12-18 daily run: research (Google's post, eWeek, badge sources), package, lesson, beats, script (125 words); content gate failed rounds 1-2 and passed round 3 (gate.md); claim check: 8 of 32 narrower, all fixed at 125 words, fresh re-check holds all 16 changed lines.
- 2026-12-18 daily run: line 1 re-cut to Google's own sentence after the make's voicing timed it at 7.74 s (fresh re-check holds); make worker: voice 53.95 s with 1.40 s beat holds, MUSIC_DB -14.2 (as-mixed gap 16.0 dB), one full build, audit ISSUES 0, -17.1 LUFS; thumbnail rendered; finish worker: captions.srt (28 cues, word count asserted), upload.json (3540 bytes).
- 2026-12-18 daily run: judge round 1 not ready (7 must-fix: alpha fades, props ahead of hands, button text scaling, blended colours, recall panels, one-sentence conclusion, support-file picture); line 8 rewritten (fresh re-check holds), fix worker re-voiced, rewrote film.js helpers, full rebuild, ISSUES 0, -17.0 LUFS, gap 16.0 dB, captions 125 words; re-judge next.
- 2026-12-18 daily run: re-judge (round 2): not ready: 2 must-fix (L25 recap panels never together; shot 7 support-file wording); the run allows one fix round, so the episode stops here.
