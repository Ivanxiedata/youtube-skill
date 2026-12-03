# Mistakes: gemini-4-live

One row per mistake, as it happened (daily run 2026-12-03). Minutes are from the start of step 1 (13:00 UTC).

| when (min into the run) | step | what went wrong | cause | minutes lost | lesson it broke (L-id) or new |
|---|---|---|---|---|---|
| 5 | research | The first quote search printed nothing: `t.find('Gemini 4 Live')` sliced from -1 | searched a string without checking the hit index | 1 | L29 |
| 8 | research | The model card's "Evals & Methodology" page is a PDF; a hand-written regex text extractor ran past 2 min and was stopped; the evals page was left out (noted in research.md) | no PDF tool here; tried a regex parser with catastrophic backtracking | 3 | new: a PDF source with no extractor is noted in research.md at once, not parsed by hand |
| 10 | research | The Gemini Live API docs page returned 58 characters (JavaScript-only) | docs render with JavaScript | 0 (noted in research.md) | L40 |
| 20 | gate | Round 1 must-fix M1 (G8, G3, L64): "fast voice AI struggles on hard requests" had no reason; the sources give one (multi-step) | wrote Google's claim without its cause | 1 | L64 (repeated) |
| 20 | gate | Round 1 must-fix M2 (G9, L67): a bare "3.8" in line 6, never said to be the older Gemini | cut "Gemini" for the word budget | 1 | L67 (repeated) |
| 20 | gate | Round 1 must-fix M3 (G9, L76): "easy moves" and "simple" named one kind of move | two words for one thing | 1 | L76 (repeated) |
| 20 | gate | Round 1 must-fix M4 (G10, L66): the takeaway dropped "starts speaking" and "Google says" | takeaway sized for the word budget | 1 | L66 (repeated) |
| 20 | gate | Round 1 must-fix M5 (L101): two "where the analogy stops" rows (the player sets his own time, the app sets the thinking; no game clock) not in the story's picture | only one stop row was drawn | 1 | L101 (repeated) |
| 20 | gate | Round 1 must-fix M6 (G6, L72): lesson.md's Why it matters ("now ... where 3.8 took over one") was not the spoken wording | paraphrased instead of quoting the lines | 1 | L72 (repeated) |
| 20 | gate | Round 1 should-fix S1 (G3, G9): "within half a second" of what? | the meter never showed when the wait starts | 1 | L67 |
| 20 | gate | Round 1 should-fix S2 (G11): does more thinking undo the speed? | the hard turn's first reply not drawn | 1 | L101 |
| 30 | gate | Round 2 must-fix M1 (G10, L66, L84): the takeaway's "not over one" never said whose wait it was (Gemini 3.8's); the card and the BEFORE recall panel had the same gap; round 1 missed it | the takeaway named the before by its number only | 1 | L66 (repeated) |
| 30 | gate | Round 2 must-fix M2 (L93, G8): no line said what turning the thinking up gets you; lesson.md marked L93 n/a | treated L93 as only for cost wins | 1 | L93 (repeated) |
| 30 | gate | Round 2 must-fix M3 (L74): lesson.md's L77 entry quoted "struggles on hard requests" after line 4 changed; the cut-word note missed beats.md's "In chess," and lesson.md's own "easy" | re-quoted the keys but not every Lesson check entry | 1 | L74 (repeated) |
| 30 | gate | Round 2 should-fix S1 (G11): "A PLAYER SETS HIS OWN TIME" beside "SET BY THE APP" read as a match, not where the analogy stops | a "stops here" label worded as a parallel | 1 | L101 |
| 30 | gate | Round 2 M2's suggested payment (cut "to you" from line 1) rejected: the brand puts "you" in the first sentence (docs/brand.md Voice, L11); paid with "So" (line 5), "slow play" -> "dawdling" (line 3), "like chess," and "like moving a booking" instead | the critic's word payment broke a brand rule | 0 | new: a gate fix's word payment never cuts a brand-fixed word ("you" in line 1, the close) |
| 37 | gate | Round 3 must-fix M1 (G12, L74 repeated): lesson.md stated the main idea as "22 words by `wc -w`" (main idea and L58 entry); `wc -w` gives 23; round 2's critic repeated the wrong count. The gate's last round failed on this alone, so the run stopped at `not ready: content gate` | counted the main idea by hand after a reword and never ran `wc -w` on it | 0 (fixed after the round; the stop costs the whole make) | L74 (repeated): run `wc -w` on every stated count before each student run |
| 37 | gate | Round 3 should-fix S1 (G3, G9): "over one" in line 6 had no unit; the student inferred seconds from the screen | "took over one" cut the unit to save a word | 0 (fixed: "Gemini 3.8, over a second", 0 net words) | L67 |
| 37 | gate | Round 3 should-fix S2 (L74): the cut-word grep was case-sensitive and missed beats.md "so players" and lesson.md "in chess, rushing"; the L64 entry said line 3 sits right before line 5; research.md kept the round-1 label "A PLAYER SETS HIS OWN TIME" | grepped case-sensitively; reworded labels without sweeping research.md | 1 (fixed) | L74, L17 (repeated): grep cut words with `-i` across every file, research.md too |
| 37 | gate | The script sat at the 125-word cap from round 1 on, so every gate fix had to be paid with a cut, and round 2's critic proposed cutting "you" from line 1 | the first draft was 123 words, too close to the cap for a 3-round gate | 2 | L21 (repeated): draft at about 115 so gate fixes fit |
