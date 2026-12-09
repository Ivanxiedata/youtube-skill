not ready: content gate

# Evaluation: nano-banana-3-layers (daily run, stopped at step 3a)

The content gate (`docs/roles/content-gate.md`) failed its third and last allowed round: `gate.md` (= `gate_round3.md`) says `gate: fail (1 must-fix, 1 should-fix)`.
Per `docs/pipeline/episode.md` ("Fix and re-run fresh until `gate: pass`, at most 3 rounds; if it still fails, write `evaluation.md` with the first line `not ready: content gate` and stop"), nothing was voiced, drawn or built: no claim check (3b), no `video.mp4`, no `thumbnail.png`, no judge.

## Where the gate stands
- Round 1: `gate: fail (7 must-fix, 0 should-fix)` (`gate_round1.md`, student `gate_student1.md`).
- Round 2: `gate: fail (4 must-fix, 1 should-fix)` (`gate_round2.md`, student `gate_student2.md`).
- Round 3: `gate: fail (1 must-fix, 1 should-fix)` (`gate_round3.md`, student `gate_student3.md`). The critic: "The script itself now teaches"; G1, G2, G3 and G10 pass in full.
  - M-D (must-fix, G12, L74): bookkeeping only, 0 spoken words: `research.md`'s "Left out" row on the filled-in sand, the cut-word sweep's patterns ("risk", "Flow," alone), `beats.md`'s per-line word counts. **Fixed after round 3** (see `lesson.md`'s pasted sweep and `beats.md`'s word table), but not re-gated.
  - S1 (should-fix, G7): line 5 "You'd think our A I poster stays one flat sheet: one typo fix changes it all." -> "You'd think our A I poster must stay one sheet: one typo fix changes it all." (net 0; item 7's bubble "MUST STAY ONE SHEET"; item 18 "one sheet"). **Not applied**: the critic left it to the owner.

## For the owner
The words are ready for a claim check if you accept the post-round-3 bookkeeping fix: `film/script.txt` (131 words, line 1 17 words; the draft voicing of an earlier 122-word version ended at 52.6 s), `viewer.md`, `lesson.md`, `beats.md` (21 shots), `package.md` (title "Nano Banana 3 Layers: Edit Text in an AI Image"), `research.md`, `brief.json`.
Decide: (1) apply S1 or not; (2) run a fresh gate round 4 or accept round 3 with the bookkeeping fix; then steps 3b-6 (`progress.md`, Next).
Known risk for the judge: the hook scores 52 WEAK (`hookscore.py`) after two gate fixes; the reason is in `beats.md`.
