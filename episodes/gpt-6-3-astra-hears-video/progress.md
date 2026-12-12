# gpt-6-3-astra-hears-video progress

## Status
not ready: content gate (3 rounds failed; round 3: 2 bookkeeping-level must-fix, 0 words each); steps 1-3 written, nothing voiced or rendered

## Next
1. Owner decides (the gate's 3 rounds ran out). To continue: apply gate.md round 3 M1 in every file. That is "Like the judge, Astra can hear it in paid ChatGPT Work and Codex." in film/script.txt, viewer.md (line 8 and item 11's card), script.md, beats.md shot 17, package.md and research.md narrowing 2, then grep "catch" across the folder.
2. Apply M2. Delete the typed counts from lesson.md's L92 entry. Rebuild the record's sweep: the run's sweep.sh was in scratch and is gone. It printed `wc -w`, `awk` and per-sentence counts and one `grep -rinE` per cut word into lesson.md between the RECORD markers. Grep each removed word alone ("used", "lost", "catch", "like", "flat").
3. Consider S1 ("until now, OpenAI says, they read tools' transcripts and still frames", +1) and S2 (row 9's "can be incomplete or inaccurate", +3). The script is at the 125 cap, so each needs a cut first.
4. Run a fresh gate round (Sonnet student on viewer.md only, Opus critic), then the claim check (3b, Sonnet: claims.md), then steps 4-6 (make with a Sonnet worker, finish, Opus judge).

## Blockers
The content gate's 3 rounds ran out: the owner decides whether to continue (Next 1-4).

## Decisions
- 2026-12-12: the story is a U.S. federal criminal trial (Rule 53 bans cameras; the public gets the verbatim transcript and sketches; the Supreme Court says only the trial judge is aware of tone of voice), because it matches "transcript + still frames" against "sound and motion" one for one.
- 2026-12-12: the counted example is our example, a customer's flat "fine"; the board THE WORD / THE TONE is the meter, because tone is the maker's first named gain (row 2).
- 2026-12-12: hook kept at 42 (WEAK). The topic's name and kind word take 9 spoken words and line 1 is capped at 18, so there is no room for "you" in the first six words or a curiosity word (reason in beats.md).
- 2026-12-12: stopped at the gate per the daily-run brief (3 rounds, then `not ready: content gate`).

## Log
- 2026-12-12 daily run: premise checked; wrote research.md, brief.json, package.md, lesson.md, beats.md, script.md, film/ scaffold (new_film.py + film-9x16.sh) and film/script.txt (125 words), and viewer.md. Gate rounds 1-3 failed (3, 2, 2 must-fix), so evaluation.md says not ready: content gate. mistakes.md lists every gate row.
