not ready: content gate

# Evaluation: amazon-ergo-open-weights

The content gate (step 3a, `docs/roles/content-gate.md`) failed all 3 allowed rounds, so the daily run stopped before the claim check, the voice, the film and the judge (brief: "if it still fails, write `evaluation.md` with the first line `not ready: content gate` and stop"). No `video.mp4`, `thumbnail.png`, `claims.md`, `captions.srt` or `upload.json` was made. The owner decides the next step.

## What passed
- Premise (step 1): holds in Amazon's own words. Ergo's weights are a free download from Hugging Face that you can run on your own infrastructure or another cloud, and "When you deploy the weights, you are responsible for testing the model and putting appropriate guardrails in place for your use case" (`research.md` rows 3-6, AWS product page FAQ).
- Promise (step 2): `package.md`, title "Amazon Ergo (Dec 2026): Who Tests an AI You Run Yourself?" (57 characters, `title.py` 98 alone, 70 with the brand card).
- Story (G13): passed every round (a restaurant's kitchen vs its recipe cooked at home; food safety at home is yours).
- G1, G2, G10: passed in round 3. The student got the main idea and every question's main answer in rounds 2 and 3.

## Gate rounds
| Round | First line | Must-fix roots |
|---|---|---|
| 1 | `gate: fail (7 must-fix, 2 should-fix)` | no reason why Amazon's testing isn't enough, "guardrails" unglossed; the recipe's stop said as an apposition; takeaway condition order; main idea widened to "an AI"; unspoken "HUGGING FACE" card; answer keys with unspoken words; lesson.md bookkeeping |
| 2 | `gate: fail (3 must-fix, 2 should-fix)` | takeaway's bare "before" (whose before?); card "STILL AMAZON'S JOB?" kept words cut from the voice; cut-word sweep used `--exclude` and a summary |
| 3 | `gate: fail (2 must-fix, 1 should-fix)` | line 7's reason was why anyone tests, not why Amazon's release testing leaves the job to you (your own use case and tasks); three cards kept unspoken words ("TESTED BEFORE RELEASE" after the voice said "pre-release", the meter's "SENT", "DOWNLOAD SITE") |

Full critiques: `gate_round1.md`, `gate_round2.md`, `gate_round3.md` (= `gate.md`); students: `gate_student1-3.md`. Every fail is a row in `mistakes.md`.

## State of the words after round 3
Round 3's fixes (all zero net words, 125 spoken words by `wc -w film/script.txt`) are applied to `film/script.txt`, `script.md`, `viewer.md`, `beats.md`, `lesson.md` and `research.md`, but **no gate round has seen them**: line 7 "but our code can look right and fail", line 6 "on your servers, our prompts stay", takeaway "as before, our ten prompts go to closed A I; ...", cards "TESTED PRE-RELEASE", meter "OUR PROMPTS THAT GO TO CLOSED AI", the download tile as an icon. The `lesson.md` Lesson check and sweep were not re-pasted after them.

## Not evaluated
Rows 1-20 of `docs/roles/evaluator.md`: nothing was voiced, drawn or rendered.
