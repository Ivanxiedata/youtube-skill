not ready: content gate

# Evaluation: claude-auto-model-router (2026-12-21, daily run)

The content gate (`docs/roles/content-gate.md`, step 3a) failed all 3 allowed rounds, so per `docs/workflow.md` step 3a and the daily-run brief the episode stopped before the claim check: nothing was voiced (beyond one scratch draft voicing for timing), drawn or rendered. No `video.mp4`, `thumbnail.png`, `claims.md`, `captions.srt` or `upload.json`.

## Gate rounds
| Round | Result | Must-fix (root causes) |
|---|---|---|
| 1 | `gate: fail (4 must-fix, 1 should-fix)` (`gate_round1.md`) | "a switch costs more" without what or than what; "in beta" unglossed; the stop card (X1) not opening with "UNLIKE A TRANSFER:"; Q2/Q3 keys holding premises their questions never ask for |
| 2 | `gate: fail (2 must-fix, 1 should-fix)` (`gate_round2.md`) | round 1's "money" put an act the transfer doesn't share after "Like a transfer"; the sweep record listed an allowed hit its output didn't hold and typed its counts |
| 3 | `gate: fail (2 must-fix, 0 should-fix)` (`gate.md`) | round 2's reorder left the voice saying "Like a transfer" under the card "UNLIKE A TRANSFER"; `beats.md` kept the old shot numbers after the shot 12/13 swap |

The student understood the main idea and answered all 3 questions in every round (G1, G2, G3, G10 passed in rounds 2 and 3); every remaining fail was a 0-word wording or bookkeeping fix.

## State left for the owner
- Premise holds in Anthropic's own article and changelog (`research.md`, "Premise check").
- Round 3's two fixes are applied after the last gate (line 6 now opens "Unlike a transfer, ..."; `beats.md` shot numbers corrected), so `film/script.txt` (131 words) has not been through a fresh gate. Next: re-tick `lesson.md`'s Lesson check (L3, L98, L101 entries still describe "Like a transfer"), run one fresh gate round, then step 3b onward.
