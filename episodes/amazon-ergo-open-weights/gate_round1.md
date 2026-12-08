gate: fail (7 must-fix, 2 should-fix)

## Student (gate_student1.md, verbatim)

## 1 Main idea
Amazon Ergo is a coding AI you can download and run on your own servers, so your prompts stay with you, but then testing it and putting safety limits around it become your job instead of the vendor's.

## 2 What I learned
- Closed AI sends your prompts away. The video compared it to a restaurant: you hand in an order and their kitchen cooks it. Our ten coding prompts went to the closed AI's servers, and a counter showed 10 of 10 sent.
- Ergo is like a restaurant sharing its recipe. It's a ready-made model you download free (from Hugging Face) and run on your own servers. The ten prompts fly into your own rack and the "sent" counter stays at 0, so they stay with us.
- Cooking at home means food safety is on you. Likewise, Amazon tested Ergo before release, but once it runs on your servers, the testing and the guardrails are your job. The example: code that looks right but fails.

## 3 Gaps
- "Ergo": I don't know what it is beyond "Amazon's coding AI". How big is it, and is it any good?
- "Hugging Face": shown as a cloud tile, never explained. I'm guessing it's a download site.
- "Open weights" (from the folder name, not the video): not explained.
- "Guardrails": what are they, concretely? The fence picture doesn't tell me what they block. Quote: "and guardrails are your job."
- "Ten coding prompts": whose? Why ten? It's labelled "OUR EXAMPLE", so it seems made up.
- "Run on your servers": I don't know whether that's expensive or hard, or what hardware it needs. Taken on faith: "you download free and run yourself". Free to download isn't free to run.
- Taken on faith: "It did, before release" (Amazon tested it). No detail on how, or what it found.
- Taken on faith: "our ten prompts stay". It's not said why that matters (privacy? cost?), or whether the closed AI actually misuses them.
- The "testing" and "guardrails" claim is asserted. Why can't Amazon's earlier testing be enough?
- Scroll-away moments: "So, what we learned: before, our ten prompts left; on your servers, Ergo keeps them..." is a repeat of what I just heard. "Want more? Subscribe, and comment what we should explain next."
- The "recipe" metaphor got confusing: "Ergo is that recipe, a ready model". A recipe and a ready model are different things.

## 4 The 3 questions
1. With a closed AI, our ten coding prompts go to the AI company's servers, and it's like ordering at a restaurant. You hand your order through the hatch and their kitchen cooks it, so your order leaves your hands.
2. When Ergo runs on your servers, the ten prompts stay with us and aren't sent out. It's like the restaurant handing over its recipe: you get the thing itself and cook at home.
3. Once Ergo runs on your servers, we do the testing and the guardrails. Amazon tested it before release, but not after. It's like cooking at home: you're responsible for food safety, not the restaurant.

## Critic (round 1)

G0: pass. `viewer.md` holds only the spoken script and the on-screen words and pictures (the corner tag is a brand element); its "Spoken" section is identical to `film/script.txt` (diff of the non-empty lines: no difference). Script: 119 words by `wc -w film/script.txt`; line 1 is 18 spoken words. Style A budget: about 120-125.

The fixes below together bring the script to **125 words** (`wc -w` on the fixed text): line 8 +1, line 10 +8, line 12 -3; every other fix is 0 spoken words (lesson.md, cards). Line 1 is untouched (18 words, starts "Amazon Ergo").

Fixed script, for reference (all fixes applied):
```
Amazon Ergo, a coding A I you download free and run yourself, but who tests it before use?
A recipe answers that.

At a restaurant, the kitchen cooks your order.
Closed A I is like that: our ten coding prompts go to its servers.

Now the restaurant shares its recipe: cook at home, and food safety's yours.
Ergo is that recipe, but ready to run: on your servers, our ten prompts stay.

You'd think Amazon still tests it. It did, before release, but code can look right and fail; there, testing and guardrails, its limits, are yours.

So, what we learned: Ergo keeps our ten prompts on your servers; testing and guardrails there are yours.

Want more? Subscribe, and comment what we should explain next.
```

| # | Check | Result | Notes |
|---|---|---|---|
| G1 | Main idea is an insight | pass | What the viewer will think differently (who holds the prompts, who tests), not a headline or mechanism; no absolute word. 23 words by `wc -w` (lesson.md says 22: see M7). Its widening is G10's (M4). |
| G2 | Deepest true idea | pass | The "done, but not yet" gap (row 7 tested before release vs rows 6/6d your job for your use) is already the idea. Row 6e (code that looks right and fails) is the reason that gap matters; M1 puts it in the voice. |
| G3 | The student got it | **must-fix** (M6) | Main idea matches; all 3 answers right, with their story parts. But key parts never spoken: Q1 "(the kitchen is theirs, not yours)", Q3 "Not Amazon:" and "(you run it, as you cook it)". The student's "why can't Amazon's testing be enough?" on a correct Q3 answer is G8's (M1). |
| G4 | Questions worth asking | **must-fix** (M6) | All three ask how/why/what changes plus their story part (pass on form). Keys hold words only the plan says (L60, repeated 2026-12-06). M1 adds a part to Q3's key, so Q3 must ask for it in the same edit (L60, repeated 2026-12-07). |
| G5 | Shown, not asserted | pass (should-fix S2 on labels) | Meter 10 of 10 (item 7) vs 0 with "THEY STAY" (item 11); the test list catches "CODE LOOKS RIGHT, FAILS" (item 14). The two ticked rows above it carry no words (S2). |
| G6 | Why it matters | pass (should-fix S1) | Quotes lines 5, 8 and 10 word for word; says what changes. After M1-M3 it must be re-pasted from the new lines (L72). Why the prompts staying matters to the viewer is never shown (S1). |
| G7 | Misconception | pass | "You'd think Amazon still tests it." corrected in the next words; worded as the step (who tests), no wider than its correction (L89). |
| G8 | No faith steps | **must-fix** (M1) | "there, testing and guardrails are your job" has no reason why Amazon's release testing isn't enough; the student asked exactly that. Row 6e gives it. The line names a check ("testing") without what it looks for (L64, repeated 2026-12-07). |
| G9 | Every line serves | **must-fix** (M1, M5) | Every body line serves a question. "guardrails" is never said to be what kind of thing (L67; the student: "what are they, concretely?"), fixed inside M1. The card "HUGGING FACE" is a term the voice never says (L76, repeated 2026-12-06): M5. Scroll-away moments in the body: 1 (the takeaway, shortened by M3); the closing ask is exempt. |
| G10 | True main idea | **must-fix** (M3, M4) | The main idea widens Ergo to "An AI you download" while rows 6, 6b, 6c are Amazon's statements about Ergo only (L68, repeated 2026-12-06): M4. The takeaway puts "on your servers" before the claim it limits, and lesson.md's condition list holds "testing and guardrails", which is the claim's content, not a limit (L66, L98, repeated 2026-12-07): M3. |
| G11 | Carry-over limits | **must-fix** (M2) | No speed or cost win (L93 n/a is right). Stop row 1 (a recipe is instructions; Ergo is the ready model) is said as an apposition, "Ergo is that recipe, a ready model", and drawn as a parallel card "ERGO: A READY MODEL"; the student heard a contradiction (L101, repeated 2026-12-06). Rows 2-3 are said and drawn (items 13, 14). |
| G12 | Lessons | **must-fix** (M7, and the lesson cases in M1-M6) | Lesson check: the main idea's count "22 words by `wc -w`" is wrong (23) and not pasted output (L74, repeated 2026-12-03, 2026-12-06); entries L58, L65, L89, L95, L96 ticked with no quoted spoken line (L74, repeated 2026-12-02); the L98 entry is garbled and admits the condition comes first. No cut-word sweep yet (round 1): the fix round needs one (below). |
| G13 | A story everyone knows | pass | Restaurant / recipe / home cooking carries before (line 4, in story words) and now (line 7); kitchen = its servers, cook at home = your servers, food safety = testing; facts S1-S5. The story runs through line 10's "there" and its parallel "yours" after M1. |

### Must-fix

**M1. Line 10: no reason why Amazon's testing isn't enough, "testing" never says what it looks for, "guardrails" never glossed** (G8, G9, G12: L64 repeated 2026-12-07, L67; the student's notes: "Why can't Amazon's earlier testing be enough?", "Guardrails: what are they, concretely?")
- **What**: "It did, before release; there, testing and guardrails are your job." states the core step with no reason in the same breath, while row 6e gives one ("Ergo can produce confident but incorrect answers, including code that looks right and fails") and the picture (item 14) already shows it. "testing" names a check without what it looks for; "guardrails" (Amazon's word, row 6) has no kind word, and the fence (item 15) does not say what it is.
- **Fix**: replace line 10 with
  "You'd think Amazon still tests it. It did, before release, but code can look right and fail; there, testing and guardrails, its limits, are yours." (17 -> 25 words, **+8**; the second sentence is 19 words.)
  "are yours" (for "are your job") pays 1 word and mirrors the story's "food safety's yours". Gloss source: row 6c "applying appropriate runtime controls". In the same edit: item 14 keeps "CODE LOOKS RIGHT, FAILS" (now spoken); item 15's label "ON YOUR SERVERS: YOUR JOB" becomes "ON YOUR SERVERS: YOURS", and the fence label "YOUR GUARDRAILS" gets a small second line "ITS LIMITS"; `viewer.md` items 13-15 split to the new words; Q3's key, Why it matters and the Misconception entry re-pasted from the new line (L72, L74); `package.md` descriptions keep "guardrails" (no word swap there).
- **Rule**: When a line says a job moves to the viewer, give in the same line why the earlier owner's check isn't enough and what the viewer's check looks for, and gloss the source's term for it ("guardrails, its limits").

**M2. Line 8: the recipe's stop row said and drawn as a match** (G11, G9; L101 repeated 2026-12-06; the student: "A recipe and a ready model are different things")
- **What**: "Ergo is that recipe, a ready model" puts the difference (instructions vs the ready model, `research.md` "Where the analogy stops" row 1) as an apposition, and item 10 turns the recipe card into a parallel label "ERGO: A READY MODEL", so the viewer hears two things called one.
- **Fix**: replace line 8 with "Ergo is that recipe, but ready to run: on your servers, our ten prompts stay." (14 -> 15 words, **+1**). Item 10's box label "ERGO: A READY MODEL" becomes "UNLIKE A RECIPE: READY TO RUN" (heading-as-difference, L101). Update lesson.md's story paragraph and the L101 entry ("said: 'a ready model', item 10") and Q2's key.
- **Rule**: Say an analogy's stop as a difference ("but ready to run", "UNLIKE A RECIPE:"), never as an apposition or a parallel label.

**M3. Takeaway: the condition comes before its claim, and the condition list holds a non-condition** (G10; L66, L98 repeated 2026-12-07)
- **What**: "on your servers, Ergo keeps them" puts "on your servers" before the claim it limits (lesson.md's own L98 entry says so: "the condition 'on your servers' before..."). lesson.md's condition list names "testing and guardrails", which is the claim's content (both items), not a word that limits it. The student also called the takeaway a scroll-away repeat.
- **Fix**: replace line 12 with "So, what we learned: Ergo keeps our ten prompts on your servers; testing and guardrails there are yours." (21 -> 18 words, **-3**; "So, what we learned:" kept, brand). Cards: item 17 (the BEFORE panel line) is cut; item 18 "ERGO KEEPS OUR 10 PROMPTS ON YOUR SERVERS"; item 19 "TESTING AND GUARDRAILS THERE: YOURS". lesson.md's condition list: "on your servers" (after "keeps our ten prompts") and "there" (after "testing and guardrails"), each ticked in the takeaway; "testing and guardrails" moves to a separate "both items kept" note (narrowing 4).
- **Rule**: In the takeaway each condition follows the claim it limits, and the condition list holds only limiting words.

**M4. Main idea widens Ergo to its category** (G10; L68 repeated 2026-12-06)
- **What**: "An AI you download and run on your own servers ... its testing and guardrails then become your job." Rows 6, 6b, 6c (the responsibility) are Amazon's statements about Ergo; no row says it of every downloadable AI.
- **Fix** (lesson.md only, 0 spoken words): "Ergo, an AI you download and run on your own servers, keeps your prompts there, and its testing and guardrails then become your job." (24 words by `wc -w`; paste the command and output.)
- **Rule**: none (L68 already says it).

**M5. Card "HUGGING FACE" is never said** (G9; L76 repeated 2026-12-06)
- **What**: item 2's cloud tile names a site the voice never says or explains; the student guessed it.
- **Fix** (0 spoken words): relabel the tile "DOWNLOAD SITE" (the arrow keeps "FREE DOWNLOAD"); Hugging Face stays in the description (`package.md` line 1 already names it).
- **Rule**: none (L76 covers it).

**M6. Answer keys hold words never spoken; Q3 must ask for its new part** (G3, G4; L60 repeated 2026-12-06, 2026-12-07)
- **What**: Q1's key "(the kitchen is theirs, not yours)", Q3's key "Not Amazon:" and "(you run it, as you cook it)" are the plan's words, not `film/script.txt`'s. M1 adds "code can look right and fail" to Q3's answer.
- **Fix** (lesson.md only): every key is pasted from the fixed lines and nothing else. Q1: "the kitchen cooks your order" / "our ten coding prompts go to its servers". Q2: "the restaurant shares its recipe: cook at home" / "Ergo is that recipe, but ready to run: on your servers, our ten prompts stay". Q3 reworded in the same edit: "Once Ergo runs on your servers, who does its testing and guardrails, why isn't Amazon's testing before release enough, and how is that like food safety when you cook at home?"; key "It did, before release, but code can look right and fail; there, testing and guardrails, its limits, are yours" / "cook at home, and food safety's yours".
- **Rule**: none (L60 covers it).

**M7. Lesson check bookkeeping** (G12; L74 repeated 2026-12-02, 2026-12-03, 2026-12-06)
- **What**: "(22 words by `wc -w`)" is wrong (`echo "<main idea>" | wc -w` gives 23) and is a summary, not pasted output; L58, L65, L89, L95, L96 are ticked with no quoted spoken line; the L98 entry is garbled and contradicts itself.
- **Fix** (lesson.md only): after M1-M6, re-quote every Lesson check entry from the fixed `film/script.txt`; paste the `wc -w` command and output for the main idea; give L65 ("every body line serves") a line-by-line quote with its question, L89/L95/L96 their quoted lines; rewrite L98 to quote the new takeaway. Then run and paste `grep -rinE "a ready model|your job|before, our ten prompts left|Ergo keeps them|HUGGING FACE|theirs, not yours|as you cook it|Not Amazon" episodes/amazon-ergo-open-weights/` (whole folder, `research.md` included), with each hit fixed or exempted by its one phrase.
- **Rule**: none (L74 covers it).

### Should-fix

**S1. Why our ten prompts staying matters is never shown** (G6, G3 partial; the student: "whose?", "It's not said why that matters (privacy? cost?)")
- **What**: "our ten coding prompts" never says what is in them, so "they stay" reads as a count, not as your code staying in.
- **Fix** (0 spoken words; the budget is full at 125): the ten cards in items 7, 11 and 16 read "OUR EXAMPLE: YOUR CODE" instead of "OUR EXAMPLE" ("code" is spoken in the fixed line 10, "coding" in lines 1 and 5). If a later cut frees 2 words, line 5 "our ten coding prompts" -> "our ten prompts, with your code," (+2).
- **Rule**: When the example's counted thing moves or stays, show once what is in it, so the viewer sees what's at stake.

**S2. The test list's two ticked rows are blank** (G5, G9; L97)
- **What**: item 14 ticks two rows with no words, then catches our example; the viewer can't tell what passed.
- **Fix** (0 spoken words): label the two ticked rows "OUR EXAMPLE: CODE RUNS" so all three rows act on our coding prompts' own job.
- **Rule**: none (L97 covers it).

### Not fails (student wishes and noted gaps)
- "Ergo: how big, is it any good?", "Run on your servers: expensive, hard, what hardware?", "how did Amazon test it, what did it find?": detail beyond the length (the wish rule); the description holds size, benchmarks and the license. "Free to download isn't free to run" is what line 1 says (narrowing 1).
- "Open weights" came from the folder name, not the video.
- "Why ten?": the cards say "OUR EXAMPLE"; the student read it correctly as made up.
- The closing ask is exempt.
