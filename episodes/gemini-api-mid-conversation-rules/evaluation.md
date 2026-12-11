not ready: content gate

# Evaluation: gemini-api-mid-conversation-rules

The content gate (step 3a, `docs/roles/content-gate.md`) failed its third and last round, so the daily run stops before the claim check, the voice and the film (owner rule: at most 3 rounds, then the owner decides).

- Round 1: `gate: fail (4 must-fix, 1 should-fix)`: no maker/kind word in line 1; the before's tense; line 5 one long sentence with an uncredited claim; "in preview" unglossed; the analogy-stop card (`gate_round1.md`).
- Round 2: `gate: fail (3 must-fix, 0 should-fix)`: the takeaway's "our"; a pronoun after the split; the bookkeeping sweep exempted `lesson.md` (`gate_round2.md`).
- Round 3: `gate: fail (1 must-fix, 1 should-fix)` (`gate_round3.md`): the only must-fix is bookkeeping. `lesson.md`'s L58 entry said the main idea was "25 words" when it was 24. The critic found every spoken line, every answer key and G1, G2, G3 and G10 passing. The student answered all three questions fully.

After the gate both round-3 fixes were applied (they touch no spoken word): the L58 count is re-printed and Q3 is reworded. No fresh gate ran. The script (`film/script.txt`, 130 words) is what passed every content row of round 3.

Not done: the claim check (`claims.md`), the voice, the film, `video.mp4`, `thumbnail.png`, `captions.srt`, `upload.json`.

Owner decision: whether to accept round 3's content verdict with the bookkeeping fixed. If so, resume from step 3b; `progress.md` Next has the steps.
