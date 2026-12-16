# chatgpt-skydive-live-screen progress

## Status
not ready: 6 must-fix after judge round 2 (video.mp4 59.6 s built, ISSUES 0); see Next

## Next
1. Words (`film/script.txt` line 6): "So, what we learned: before, computer use agents stopped to look, like the rover; Skydive watches live as you steer the chart." (+2 words; pay with a cut elsewhere so the film stays at or under 60.0 s, e.g. "Here's how, with a Mars rover." -> "Here's how, via a Mars rover." is not enough: cut 2 words from line 4 or 5), then a fresh Sonnet claim check of lines 1, 2, 3, 4, 6 and the title (`evaluation.md` M6); sweep "agents" stems in every file.
2. Picture (Sonnet): shot 18's small BEFORE panel gets the ACT/SCREENSHOT chip row, shot 17's chips match shot 9's (M8); cuts 9, 11, 15 on the loud brush (M9); Subscribe/COMMENT text drawn at scale 1.0, only the button fill scales (M11); the SIMILAR ACCURACY chip's pill by scale at full alpha, only its text fades (N1); split shot 20 at "Subscribe, | and comment" (S3).
3. After the re-voice for item 1, re-render every shot whose cut moved; ISSUES 0; earshot timeline; then a fresh re-judge (`docs/roles/evaluator.md`, "Re-judge").
4. Owner watches and approves (workflow step 7).

## Blockers
none (the daily run allows one judge fix round; it was used)

## Decisions
- 2026-12-16: story = NASA's Mars rover, which can't be "joy-sticked" because Mars is too far (JPL): it drives, then photographs for the next plan, like the old screenshot loop; Skydive is like steering live with a joystick. Because it is the exact loop -> live mechanism, with both sides sourced.
- 2026-12-16: the before is "past computer use agents" (OpenAI's "past iterations of computer use"), and the 11 minutes are "eleven before" (OpenAI's "11 minutes before"), because the claim check ruled one name for the loop and the existing feature narrower.
- 2026-12-16: the plans line was cut from the voice and kept in the description, because Pro's region limit (EEA, UK, Switzerland) did not fit and the voice ran over 60 s.
- 2026-12-16: hook kept at 40 (WEAK): "so you steer" (57) was ruled narrower (steering is tied to low latency, not to the live view); truth over score.
- 2026-12-16: title "ChatGPT Skydive: Steer It on Your Mac Mid-Task (2026)", because judge round 1 found "2 Min vs 11" sold a speed the first seconds don't.

## Log
<!-- append at the bottom, oldest first: - YYYY-MM-DD <branch>: what was done -->
- 2026-12-16 develop: make and finish (steps 4-5): voice (gaps 1.15 s), film.js (20 shots), build 1 ISSUES 0, video.mp4 59.53 s at -17.0 LUFS (music gap 16.0 dB), thumbnail.png, captions.srt, upload.json, music.json; ready for the judge.
- 2026-12-16 develop: fix round (judge must-fix): meter bar names moved inside panel (BASEY 1130, PXM 45), Subscribe/COMMENT buttons ease on scale only (no globalAlpha); rebuilt cuts 13 14 19, ISSUES 0; video.mp4 and film/build.log updated.
- 2026-12-16 develop: fix round 1 after judge round 1 (all 11 must-fix): re-voiced 121 words (beat gaps 1.30 s, voice 58.29 s), film.js rebuilt for the 21-shot table (new shot 3, swapped shots 5/6, bubble from the mascot by scale only, ACT/SCREENSHOT chips on their events, recall panels reuse shots 7, 9, 11, 13 drawing, BEFORE kept above NOW in shot 18, buttons scale from .85), all 21 shots rebuilt ISSUES 0, video.mp4 59.60 s, -17.0 LUFS, music gap 15.9 dB; captions.srt (measured silences) and upload.json rewritten; ready for judge round 2.
- 2026-12-16 develop: daily run: research (OpenAI post, help, developer page, safety appendix; NASA JPL and Curiosity blog), package, lesson, script; content gate passed in round 3 (2 should-fix); claim check 15 of 41 narrower, all fixed; three draft voicings to fit 60 s; make and finish by Sonnet; judge round 1 not ready (11 must-fix), one fix round (re-voice, full rebuild), re-judge not ready: 6 must-fix (evaluation.md); mistakes.md holds every redo.
