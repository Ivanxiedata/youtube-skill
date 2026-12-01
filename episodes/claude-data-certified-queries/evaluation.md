not ready: content gate

# Evaluation: claude-data-certified-queries

The content gate (step 3a, `docs/roles/content-gate.md`) failed in all 3 allowed rounds, so the daily run stopped before the claim check, the voice and the film (the rule in the daily-run brief: "if it still fails, write evaluation.md with the first line `not ready: content gate` and stop"). No judge ran; no `video.mp4` or `thumbnail.png` was made.

## The rounds
- Round 1 (`gate_round1.md`): fail, 3 must-fix (line 1 never said what Claude Data is; "Claude can reuse it" had no unbadged chart to tell apart, and "click the number to check" added nothing over the before; the marble copies had no reason), 2 should-fix. All fixed.
- Round 2 (`gate_round2.md`): fail, 2 must-fix (`lesson.md`'s main idea said the data team approves a chart, and its word count was wrong; "marble copies" vs "the marble meter"), 1 should-fix. All fixed.
- Round 3 (`gate.md`, copied to `gate_round3.md`): fail, 1 must-fix and 1 should-fix. The must-fix was bookkeeping only: `lesson.md`'s L58 entry said "24 words" (the main idea is 25) and `beats.md` row 17 still quoted "like the marble meter,". The critic wrote: "No spoken line, picture or claim fails." G0, G1, G2, G3 and G10 passed; the round-3 student got the main idea and answered all 3 questions.

## State after the last round
Both round-3 fixes are applied (`lesson.md` L58 entry; `beats.md` rewritten to the gated script; line 6 now "... to help people adopt it.", +2 words, row S4c). `film/script.txt` is 125 spoken words, `viewer.md`'s spoken lines match it, and the premise holds in Anthropic's own docs (`research.md`).

## For the owner
If you accept the round-3 fixes, the next steps are a fresh round-4 gate (or your own read of `viewer.md`), then the claim check (step 3b), then steps 4-6. See `progress.md`'s Next.
