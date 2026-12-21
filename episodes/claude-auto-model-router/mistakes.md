# Mistakes: claude-auto-model-router

| when (min into the run) | step | what went wrong | cause | minutes lost | lesson it broke (L-id) or new |
|---|---|---|---|---|---|
| 12 | research | `https://en.wikipedia.org/wiki/Call_routing` fetched and returned 404 | the story URL was built from a page name, not copied from a search result | 0.2 | L51 |
| 20 | script | the first spoken drafts ran 154, 137, 130 and 134 words before the per-beat table settled at 130 (over the 115 target) | lines were drafted in scratch before the per-beat table; every idea (story before and now, tech before and now, misconception, why, stop) took a line of its own | 6 | L21 |
| 22 | script | hook scored 37 WEAK as spoken; two scoring rounds could not add a stakes or curiosity word inside 15 words and 2 commas | L67's maker + kind word and L14's topic name fill line 1 | 2 | L33 |
| 35 | gate | round 1 must-fix 1 (G3, G5, G8, G9; L67): "a switch costs more" said neither what it costs nor more than what; one meter with no base | the cost word had no unit and the meter no comparison | 3 | L67 |
| 35 | gate | round 1 must-fix 2 (G9; L67): "in beta" never glossed | a status said without what it means | 1 | L67 |
| 35 | gate | round 1 must-fix 3 (G11; L101): the stop card (item 14) opened with the tech, not with where the story stops ("UNLIKE A TRANSFER:") | the X1 card was worded as the tech's line, not as a difference under the story's heading | 1 | L101 |
| 35 | gate | round 1 must-fix 4 (G4; L118, L60): Q2's and Q3's keys held a premise their question never asks for (the "generally keeps one model" line, the admin line) | keys pasted as every related line instead of only the clauses the question asks for | 1 | L60 |
| 35 | gate | round 1 should-fix 1 (G9, G3): nothing says or shows why Auto lights one model over another | the three models were named without what each takes on | 0 | new |
| 48 | gate | round 2 must-fix 1 (G8, G12; L64, L98): "Like a transfer, ..., a switch costs more money." put an act the transfer doesn't share (money) after "like" | round 1's fix added the unit "money" inside the "like" sentence | 2 | L98 |
| 48 | gate | round 2 must-fix 2 (G12; L74): the sweep record listed an allowed hit ("lesson.md:45") its pasted output didn't hold, and the L117 entry typed its counts | allowed hits typed from an earlier run, counts typed by hand | 1 | L74 |
| 48 | gate | round 2 should-fix 1 (G9, G3): still nothing shows why Auto lights one model over another | carried from round 1; fixed in pictures (rising tile sizes, a long multi-row first bubble) | 0 | new |
| 60 | gate | round 3 must-fix 1 (G8, G9, G12; L98, L76): after round 2's reorder the voice said "Like a transfer, ..., the new model, not you, rereads" under the card "UNLIKE A TRANSFER:" | round 2's fix moved the stop clause after "like" without re-reading it against the card | 2 | L98 |
| 60 | gate | round 3 must-fix 2 (G12; L74): `beats.md` kept the old shot numbers (13) for the meter after the shot 12/13 swap (lines 24, 25, 40) | the round-2 sweep grepped removed phrases, never the swapped shot and item numbers | 1 | L74 |
| 60 | gate | the gate failed after 3 rounds (round 1: 4 must-fix, round 2: 2, round 3: 2); the run stopped `not ready: content gate`, no claim check, voice or picture | each round's fixes were right but the next round found what the fix itself broke (a "like" sentence, stale shot numbers) | 25 | L109 |
