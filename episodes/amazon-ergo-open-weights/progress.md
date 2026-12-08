# amazon-ergo-open-weights progress

## Status
not ready: content gate (failed 3 rounds; stopped before claim check and make, 2026-12-08)

## Next
1. Owner decides: re-run the gate (round 4) on the current words, or drop the topic. Round 3's fixes are applied to the words but no gate has seen them (`evaluation.md`, "State of the words").
2. If re-gated: first re-paste `lesson.md`'s Lesson check from the current `film/script.txt`, then run the cut-word sweep with one pattern per cut word (round 3: "before release", "SENT", "DOWNLOAD SITE", "our ten prompts stay", "code can look") over the whole folder and paste its output; check every card in `viewer.md` uses only spoken words (L76).
3. Then follow `docs/workflow.md` from step 3b (claim check, Sonnet) through step 6. The script is at the 125-word cap: any further fix must pay for itself. `film/` is scaffolded (`new_film.py` + `film-9x16.sh`); `film.js` is still the scaffold's.

## Blockers
- The content gate failed all 3 allowed rounds (`gate_round1-3.md`); per the daily-run brief, the owner decides.

## Decisions
- 2026-12-08: the story is a restaurant (its kitchen cooks your order) vs its shared recipe cooked at home (food safety is yours), because its mechanism matches: closed AI runs only on its maker's (or licensed) servers; open weights run on yours, and then testing and guardrails are your job (Amazon, `research.md` row 6).
- 2026-12-08: Amazon Bedrock ($1/$3 per million tokens) is left to the description, because the 125-word budget went to the open-weight idea; line 1 says "you download free and run yourself", one of the two ways.
- 2026-12-08: hook "Amazon Ergo, a coding A I you download free and run yourself, but who tests it before use?" scores 60 as spoken: no digit can be spoken in 18 words, and "tests" is Amazon's own word (row 6); "risk" (65) is not.
- 2026-12-08: the takeaway keeps a before word ("as before") against the gate's round-2 suggestion, because the judge's L32 rule requires "before" and the counted example in the conclusion sentence.

## Log
- 2026-12-08 daily: research (Amazon model card, AWS product page, launch post; OpenRouter for closed weights; Wikipedia for the story), brief.json, package.md, lesson.md, beats.md, script.md, viewer.md, film/ scaffolded; content gate rounds 1-3 failed (7, 3, 2 must-fix); round 3 fixes applied to the words unreviewed; evaluation.md "not ready: content gate".
