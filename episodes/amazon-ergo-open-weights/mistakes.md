# Mistakes: amazon-ergo-open-weights

One row per mistake, as it happens (min into the run counted from the first read of the docs).

| when (min into the run) | step | what went wrong | cause | minutes lost | lesson it broke (L-id) or new |
|---|---|---|---|---|---|
| 8 | research | CDC and FoodSafety.gov pages answered 403 to curl; the FDA page 404'd | gov sites block curl; the story's food-safety facts were taken from Wikipedia "Food safety" instead | 2 | L40 |
| 12 | hook | "risks" in a draft hook did not count as a stakes word; 3 scoring rounds before the 18-word cap and the four groups fit together | the scorer matches whole words ("risk", not "risks"), and spoken numbers have no digit | 4 | L33 |
| 20 | gate | Round 1 M1 (G8, G9): "there, testing and guardrails are your job" had no reason why Amazon's own testing isn't enough and no gloss for "guardrails" | the reason (row 6e) was only in the picture | 3 | L64, L67 |
| 20 | gate | Round 1 M2 (G11): "Ergo is that recipe, a ready model" said the analogy's stop as an apposition, not a difference | stop row worded as a parallel | 1 | L101 |
| 20 | gate | Round 1 M3 (G10): takeaway put "on your servers" before the claim it limits; lesson.md listed claim content as a condition | L98 not checked on the takeaway | 1 | L98, L66 |
| 20 | gate | Round 1 M4 (G10): main idea widened Ergo to "An AI you download" | the source speaks of Ergo only | 1 | L68 |
| 20 | gate | Round 1 M5 (G9): "HUGGING FACE" card never said | a label carried from research, not the voice | 1 | L76 |
| 20 | gate | Round 1 M6 (G3, G4): answer keys held unspoken words ("the kitchen is theirs", "Not Amazon:", "you run it, as you cook it") | keys written from the plan, not pasted from film/script.txt | 1 | L60 |
| 20 | gate | Round 1 M7 (G12): lesson.md word count stated 22 (wc -w gives 23) as a summary; five Lesson check entries without a quoted line; L98 entry garbled | bookkeeping by hand | 2 | L74 |
| 20 | gate | Round 1 S1: example cards never showed what the prompts hold ("YOUR CODE") | counted thing without its content | 0 | new |
| 20 | gate | Round 1 S2: two test rows ticked with no words | blank rows on the check board | 0 | L97 |
| 40 | gate | Round 1 M7 only partly fixed; round 2 M3 (G12): the cut-word grep used `--exclude` and pasted a summary, not its output | the sweep was limited and summarised | 2 | L74 |
| 40 | gate | Round 2 M1 (G10): takeaway's bare "before, our ten prompts left" did not say whose before (closed AI) | the before word kept for L32 without its scope | 2 | L66 |
| 40 | gate | Round 2 M2 (G9): card "STILL AMAZON'S JOB?" kept words the voice cut in round 1 | a round-1 word cut not applied to the cards | 1 | L76, L74 |
| 40 | gate | Round 2 S1: "its limits" left whose limits unclear | a pronoun in a gloss | 0 | L67 |
| 40 | gate | Round 2 S2: cards "OUR EXAMPLE: YOUR CODE" clashed with spoken "our ten prompts" | two owners for one example | 0 | L76 |
| 55 | gate | Round 3 M1 (G8, G3): "but code can look right and fail" gave why anyone tests, not why Amazon's release testing leaves the job to you (your own use case and tasks, rows 6, 6d); the student marked it taken on faith | the round-1 reason was the general one, not the source's ownership reason | 3 | L64 |
| 55 | gate | Round 3 M2 (G9, G12): cards kept unspoken words: "TESTED BEFORE RELEASE" after the voice paid with "pre-release"; the meter's "SENT" where the voice says "go to"; "DOWNLOAD SITE" ("site" never said) | the round-2 payment reworded a line without its card, and the sweep pattern ("did, before release") was narrower than the cut word | 3 | L76, L74 |
| 55 | gate | Round 3 S1 (G9, L98): "as before" after the before side read as a run-on; third scroll-away moment | the before word was appended, not placed first | 0 | L98 |
| 55 | gate | Gate failed after 3 rounds: episode stopped as "not ready: content gate" before the claim check, the voice and the make | 12 must-fix over 3 rounds; rounds 2-3 failed mostly on card words not following spoken-word payments (L76) and sweep scope (L74) | 35 | L74, L76 |
