# claude-data-certified-queries progress

## Status
not ready: content gate failed 3 rounds (last must-fix was lesson.md/beats.md bookkeeping, now fixed); owner decides on a round-4 gate

## Next
1. Owner: read `evaluation.md` and `gate_round3.md` (round 3's only must-fix was stale bookkeeping in `lesson.md` and `beats.md`; both fixed, plus the should-fix "to help people adopt it"). Decide whether to allow a round-4 gate.
2. If allowed: a fresh Sonnet student on `viewer.md` only, then a fresh Opus critic in re-gate mode (`docs/roles/content-gate.md`) given `gate_round3.md` and the changed lines (line 6 "+ people adopt it"; `lesson.md` L58 entry; `beats.md`).
3. On `gate: pass`: claim check (step 3b) by a fresh Sonnet agent over `script.md`, `beats.md` ON SCREEN, `package.md` title/thumbnail, writing `claims.md`; fix every narrower row in all files (grep the stems).
4. Draft voicing of `film/script.txt` (Sonnet, `tts.py ... --no-align` into `$RUNNER_TEMP`), check line 1 (20 spoken words) under 7.5 s and the end near 55 s; the script is at the 125-word cap, so any fix must cut words.
5. Steps 4-6 per `docs/workflow.md` and the daily-run brief (Sonnet maker: film.js from `beats.md`, stills-9x16, one build, `--shots` only; thumbnail via `scripts/thumbnail/render.py` with `film/thumb.json` {"learn": "LEARN CLAUDE DATA", "topic": "CERTIFIED QUERIES"}; then a fresh Opus judge).

## Blockers
- The content gate allows 3 rounds and round 3 failed (on bookkeeping); continuing needs the owner's call.

## Decisions
- 2026-12-01: story = the metre (units differing town to town, traders' own measuring devices -> one official metre with marble copies around Paris), because its mechanism matches: each chart's own query vs the data team's one official query, and the public marble copies vs the badge (research.md S1-S5). Where it stops: the metre became law, Claude only "can reuse"; people kept the old measures (S5), drawn as one trader still holding his own stick.
- 2026-12-01: counted example = our example, revenue on two charts, counter "REVENUE NUMBERS" 2 -> MATCH, plus an unbadged "QUERY C" chart, because Anthropic's own pain is "dashboards with conflicting data" (row 6) and only charts built on certified queries carry the badge (row 5).
- 2026-12-01: "click the number to check" moved to the description (gate round 1 M2), because seeing a number's query existed before (row 11), so it isn't the change.
- 2026-12-01: hook scores 70 with the digit (60 as spoken), below the 72 check, because the gate's round-1 M1 (kind word said as what Claude Data is) took the words; the 77 variant put the risk in the past.
- 2026-12-01: stopped at `not ready: content gate` after round 3 although its only must-fix was bookkeeping, because the daily-run brief says to stop after 3 failed rounds; applied the round-3 fixes anyway so the owner can resume cheaply.

## Log
- 2026-12-01 daily run: research.md (premise holds: certified queries in beta, Claude can reuse them, badge on charts built on them; before = Claude Dashboards beta, Oct 8, 2026), brief.json (25 claims), package.md (title "Claude Data Certified Queries: Why 2 AI Charts Can Disagree", 59 chars), lesson.md, beats.md, script.md, viewer.md, film/ scaffolded (new_film.py, film-9x16.sh), film/script.txt 124 -> 123 -> 125 words. Content gate: round 1 fail (3 must, 2 should), round 2 fail (2 must, 1 should), round 3 fail (1 must: bookkeeping, 1 should); all fixes applied; every fail copied to mistakes.md. Stem sweep after the fixes: `grep -rn "marble meter\|help adoption\|SAME QUERY\|click the number" episodes/claude-data-certified-queries --include=*.md --include=*.txt` -> hits only in gate_round*.md, gate.md, gate_student*.md, mistakes.md, evaluation.md (history), plus `lesson.md`'s round-3 grep note and the description fact in package.md line 2 ("click it or open the data sidebar"). No claim check, voice, film or judge (stopped by the gate rule). evaluation.md: "not ready: content gate".
