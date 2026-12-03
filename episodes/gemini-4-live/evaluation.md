not ready: content gate

# Evaluation: gemini-4-live

The content gate (step 3a, `docs/roles/content-gate.md`) failed all 3 allowed rounds, so the daily run stopped before the claim check, voicing and the make, as its brief requires. No `video.mp4`, `thumbnail.png`, `claims.md`, `captions.srt` or `upload.json` exist.

- Round 1: `gate: fail (6 must-fix, 2 should-fix)` (`gate_round1.md`): no reason for "fast voice AI struggles"; a bare "3.8"; "easy"/"simple" for one thing; the takeaway dropped "starts speaking" and "Google says"; two "where the analogy stops" rows not drawn; lesson.md's Why it matters not the spoken words. All met in round 2.
- Round 2: `gate: fail (3 must-fix, 1 should-fix)` (`gate_round2.md`): the takeaway's before had no owner (Gemini 3.8); no line said what more thinking gets you (L93); stale Lesson check quotes. All met in round 3.
- Round 3: `gate: fail (1 must-fix, 2 should-fix)` (`gate.md`, copied to `gate_round3.md`): the only must-fix was bookkeeping: `lesson.md` said the main idea is 22 words, `wc -w` gives 23. The critic found the spoken script needed no blocking change, the student's main idea and all three answers matched the keys, and G1-G11 and G13 passed.

After round 3 the writer applied its must-fix and both should-fixes (the count is 23; line 6 now says "Gemini 3.8, over a second", 0 net words; the case-insensitive grep leftovers and research.md's old label fixed). They have not been re-gated.

## For the owner
Decide whether to allow a round-4 gate. If yes: a fresh Sonnet student on `viewer.md` only, then a fresh Opus critic in re-gate mode given `gate_round3.md` and the changed lines (line 6 of `script.md`/`viewer.md`; `lesson.md` main-idea count, L58, L64, L71 and Q1 key; `beats.md` shot 12 and the story paragraph; `research.md` "Where the analogy stops"). On `gate: pass`, continue from step 3b (`progress.md` Next).
