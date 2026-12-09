# nano-banana-3-layers progress

## Status
not ready: content gate (3 rounds failed; last fail was bookkeeping, fixed after the round; no video)

## Next
1. Owner: decide gate round 3's S1 (line 5 "stays one flat sheet" -> "must stay one sheet", net 0, with item 7's bubble "MUST STAY ONE SHEET" and item 18 "one sheet"; `gate_round3.md`).
2. Owner: run a fresh gate round 4 (fresh Sonnet student on `viewer.md` only, fresh Opus critic in re-gate mode with `gate_round3.md`), or accept round 3 with the post-round bookkeeping fix (M-D: `research.md` "Left out" row, `lesson.md` sweep, `beats.md` word table).
3. After `gate: pass`: claim check (3b) by a fresh Sonnet agent into `claims.md`, on `script.md`, `beats.md` ON SCREEN and `package.md`; fix every narrower row in all files (grep stems).
4. Voice (Sonnet): `tts.py film film/script.txt --voice am_michael --speed 1.0 --no-align`, `scripts/slow-lines.py film`; check line 1 under 7.5 s, the end under 58 s (131 words; the 122-word draft ended at 52.6 s), beat gaps about 1.4 s, every line's last 50 ms under -28 dB; check "live" in line 9 is said as in "a live show".
5. Make and finish (Sonnet) from `beats.md`'s 21 shots (`film/` is scaffolded and vertical: `new_film.py` + `film-9x16.sh` done; `film.js` is still the scaffold), then the judge (Opus).

## Blockers
The gate's 3-round limit: owner decision needed (Next 1-2).

## Decisions
- 2026-12-09: story = old cartoons (Gertie the Dinosaur, background retraced on every drawing) then cels (characters on clear sheets over one background), because its mechanism matches layers: change one sheet, the rest stays (research.md S1-S3).
- 2026-12-09: counted example = our sale poster (beach, bottle, headline with the typo "SUMER"); the meter "CHANGES (OUR EXAMPLE)" has three named chips and no digits, so no invented number and one word ("change") for one thing (L76).
- 2026-12-09: the live-text claim always carries "a live text S V G file, from the developer A P I or Google Flow app" (rows 6, 9, 18); the layer split carries "on request" (row 10).
- 2026-12-09: hook kept at 52 WEAK: the gate's must-fixes (a kind-word payment, then a second meaning in "but never") outrank the 72 check; reason in `beats.md`.
- 2026-12-09: stopped at the gate per `docs/pipeline/episode.md` (3 rounds max), though round 3's only must-fix was bookkeeping; fixed that bookkeeping so the owner's next round starts clean.

## Log
- 2026-12-09 daily run: research (Google's blog, developer guide, docs, limits page; Wikipedia Cel, Earl Hurd, Gertie the Dinosaur; Hurd's patent), premise holds; package (title "Nano Banana 3 Layers: Edit Text in an AI Image"); lesson, beats, script (124 words), draft voicing of the 122-word draft ended at 52.6 s; content gate rounds 1-3 failed (7, 4, 1 must-fix); round-3 bookkeeping fixed after the round; `evaluation.md` = not ready: content gate. Mistakes in `mistakes.md`.
