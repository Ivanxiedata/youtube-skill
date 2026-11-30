# gemini-tasks-free progress

## Status
not ready: 2 must-fix (re-judge, support-file text); both fixed in the text after the last allowed judge round, not re-judged; video.mp4, thumbnail.png, captions.srt, upload.json done

## Next
1. Owner: a fresh re-judge (`docs/roles/evaluator.md`, "Re-judge") of the two rows fixed after the last round: research.md "Our example" and brief.json one_line now carry "the Google Pay checkout is U.S. only for now"; package.md's rejected-title rows 1, 6, 7 and the Top-3 row now carry the claims.md notes. Nothing in video.mp4, the thumbnail, captions or upload.json changed for them.
2. Owner decides the two open should-fixes: hook score 54 (Decisions) and the turn at 11.2 s (needs a re-voice of line 2 and a rebuild). The bare "WAITS" badge in shot 3 is noted in claims.md.
3. Owner watches and listens (pronunciation of "Gemini", "pre-approval"; the end of voice line 2 "countries." ends on a sibilant, last-50-ms RMS -32.8 dB), then `yt upload`.

## Blockers
none

## Decisions
- 2026-11-30: story = a repair manual (Chat: it answers, you do the steps) vs a California garage that does the work but must contact you before extra costs (Task: it does the steps, built to stop for your yes before paying), because the mechanism matches and Google's own example of a task is booking a car service (research.md S1-S4).
- 2026-11-30: counted example = our example charger, 3 steps (compare, check out, pay) -> 1 (your yes), meter "YOUR STEPS", because Google's own charger example has those steps (row 5) and steps are Google's unit ("critical steps").
- 2026-11-30: kept "Tasks in Gemini" as the first spoken words over the gate critic's "Google built Tasks, ...", because L14 / evaluator row 7 make the topic first a must-fix; credited the maker as "Google's AI app".
- 2026-11-30: hook scores 54 (below the 72 check), because the gate's must-fix kind word + maker, the claim check (claims.md rows 2-3) and the 7.5 s line-1 cap took the scorer's words; a judge should-fix at most.
- 2026-11-30: isolated cloud computer, texting/forwarding (U.S. only), calls, Always allow left to the description, because one idea per 60 s and their conditions don't fit.

## Log
- 2026-11-30 daily run: research.md, brief.json (33 claims), package.md, lesson.md, beats.md, script.md, viewer.md; content gate fail, fail, pass (gate_round1.md, gate_round2.md, gate.md); claim check 9 narrower -> fixed, re-check 0 narrower (claims.md); draft voice line 1 8.17 s -> cut to 17 words, 6.52 s; final draft voice ends 51.6 s, 125 words (wc). Grep of the ruled-out stems (listed in mistakes.md, steps gate and claims) in script.md, viewer.md, beats.md, lesson.md, package.md: no hits outside the noted history files.
- 2026-11-30 make (Sonnet maker): voice 54.5 s after beat gaps set to 1.4 s (gaps.py, 4 gaps), line 1 6.52 s, 125 words; 25 shots cut on measured silences; builds: full (audit 168 reach issues), --shots 13 15 16 (ISSUES 0), --shots 6 8 12 16 (ISSUES 0); earshot -17.0 LUFS, true peak -4.4 dBTP, 100% of cuts with a sound within 100 ms (75% within a frame), music gap 16.0 dB (MUSIC_DB -17.4); thumbnail checked at 160 px; description 4583 bytes, 15 tags.
- 2026-11-30 daily run: judge round 1 "not ready: 4 must-fix" (all leftover ruled-out wording and a dropped "you already trust"); fixed in upload.json, brief.json, package.md, research.md, beats.md, lesson.md; stem sweep `grep -rliE "errand|garage'?s? call|must call|fills the checkout|routine steps"` -> only claims.md, mistakes.md, evaluation.md and the noted gate*.md files. Re-judge "not ready: 2 must-fix" (a U.S.-only checkout condition in research.md / brief.json; unnoted rejected-title rows in package.md); fix rounds used up (max 1), so evaluation.md stays "not ready: 2 must-fix"; both fixed in the text afterwards and logged in mistakes.md.
