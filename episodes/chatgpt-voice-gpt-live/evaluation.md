not ready: content gate

# Evaluation: chatgpt-voice-gpt-live

The content gate (workflow step 3a, `docs/roles/content-gate.md`) ran its 3 allowed rounds and failed the last one: `gate.md` (round 3) says `gate: fail (2 must-fix, 2 should-fix)`.
Per the daily run's rule, nothing was claim-checked, voiced, drawn or judged after that: no `claims.md`, `video.mp4`, `thumbnail.png`, `captions.srt` or `upload.json`.

## Where the gate stood
- Round 1 (`gate_round1.md`): 6 must-fix (the misconception named no step; the now's reason did not explain the wait; the takeaway's before side had no before word; a grey chip drew a loss no row says; Why it matters paraphrased; a story row never drawn; the sweep record).
- Round 2 (`gate_round2.md`): 2 must-fix ("like a phone, deciding to wait" read as the phone deciding; the sweep's span greps stripped punctuation).
- Round 3 (`gate_round3.md` = `gate.md`): 2 must-fix, both 0 spoken words: the sweep grepped spans without `-i` and listed one-word spans by file (no stale text was found by the critic's own sweep); the takeaway card dropped "OpenAI says". 2 should-fix: the "UNLIKE A PHONE" stop card pointed at no drawn difference; a stale shot number in `beats.md`.
- In every round the student got the main idea and every part of the 3 answers; G1, G2, G3 and G13 passed in rounds 2 and 3.

## Fixed after round 3 (not yet re-gated)
Both round-3 must-fix and both should-fix are applied in the files (`viewer.md` items 16 and 19, `beats.md` shots 15 and 18, `lesson.md` L66 and stop 2, `research.md` stop 2) and `sweep2.py` now greps spans with `-i` and one-word spans with `-w`, printing lines. The sweep record in `lesson.md` is still round 3's: re-run it before the next student run. See `progress.md` Next.
