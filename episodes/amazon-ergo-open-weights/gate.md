gate: fail (2 must-fix, 1 should-fix)

## Student (gate_student3.md, verbatim; a fresh student who saw only the current viewer.md)

## 1 Main idea
Amazon Ergo is a coding AI you can download and run on your own servers, so your prompts stay with you instead of going to a company, but then you are the one who has to test it and set its limits.

## 2 What I learned
- Closed AI works like ordering at a restaurant. You hand over an order and their kitchen cooks it. In the video, our ten prompts (example: our code) fly to the AI company's servers, and a meter ticks up to 10 of 10.
- Ergo is something you download free and run yourself. The video compared it to a restaurant sharing its recipe so you can cook at home. With Ergo, the ten prompts go into your own servers and the meter stays at 0, with a "they stay" label.
- Amazon tested Ergo before release, but that doesn't cover what you do with it. The video said code can look right and still fail when you run it, so you need your own tests. It showed a clipboard with "looks right" ticked and "run it: fails" crossed. You also need guardrails, which were shown as a fence around your servers.

## 3 Gaps
- "Ergo": I don't know what it is beyond "a coding AI from Amazon". I don't know how good it is or how big it is.
- "Open weights" is in the file name but wasn't explained, if it appeared at all.
- "Guardrails, Ergo's limits": the line is too compressed. Does it mean what Ergo is allowed to do, or what it refuses? I don't know what a guardrail looks like in practice.
- "Run yourself" and "your servers": I don't know whether that means a big company's data center or a laptop, or what it costs.
- "Free": I'm taking it on faith. Is there a licence, and are there strings attached?
- "Ten prompts": which ten? Why ten? I took it that this was an example set, labelled "our example: our code".
- "Amazon did test it, pre-release": I had to take on faith what that testing covered and why it isn't enough. The video only said that code can look right and fail.
- "Recipe, but ready to run" and "unlike a recipe": I didn't get the difference. I guess a recipe is instructions and Ergo is the finished, working thing.
- The meter "our 10 prompts sent to its servers" was confusing at first.
- The claim that prompts "stay" private: I didn't get why that matters, such as privacy or secret code.
- Scroll-away moments: "A recipe answers that." (an odd, abrupt start, and I didn't know the question). "Ergo's that recipe, but ready to run: on your servers, our ten prompts stay." The sentence was dense, and I'd have drifted. "there, testing and guardrails, Ergo's limits, are yours." The wording was clipped. The recap line "So, what we learned: our ten prompts go to closed A I, as before; Ergo keeps them..." was a long run-on.

## 4 The 3 questions
1. With a closed AI, our ten prompts go to the company's servers, where their system processes them and sends back answers. It's like a restaurant: you hand over your order, and their kitchen cooks it. You never see how it's made, and your order leaves your hands.
2. When Ergo runs on your servers, the ten prompts stay on your own machines and are never sent out. It's like a restaurant sharing its recipe so you can cook at home. But Ergo is unlike a recipe because it's ready to run. It's a finished, working thing you can start straight away, not just instructions you'd have to turn into a meal.
3. You do the testing and the guardrails. Amazon tested it before release, but that isn't enough, because code can look right and still fail when you run it, and your own code and setup are different from Amazon's tests. It's like food safety at home: once you cook in your own kitchen, safety is your job, however good the restaurant's recipe was.

## Critic (round 3, re-gate, the last allowed round)

G0: pass. `viewer.md` holds only the spoken script and the on-screen words and pictures (the corner tag "Amazon Ergo · 60s" is a brand element). Its "Spoken" section is identical to `film/script.txt`: a `diff` of the non-empty lines prints nothing. `wc -w film/script.txt` -> `125 film/script.txt` (style A, 120-125). Line 1 is 18 spoken words ("A I" counts as 2) and starts with "Amazon Ergo".

Re-gate scope: every round-2 fail (M1-M3, S1-S2), every changed line (4, 7, 8 and the labels "AMAZON TESTS IT?", "OUR EXAMPLE: OUR CODE", "YOUR GUARDRAILS: ERGO'S LIMITS", "BEFORE · CLOSED AI"), and G1, G2, G3 and G10 in full.

All fixes below together keep the script at **125 words** (`wc -w` on the fixed text -> `125`): M1 is +1 on line 7, paid by -1 on line 6. M2 and S1 cost 0 words. Line 1, "So, what we learned:", the before word "before" (evaluator L32) and the close are unchanged.

Fixed script, for reference (all fixes applied):
```
Amazon Ergo, a coding A I you download free and run yourself, but who tests it before use?
A recipe answers that.

At a restaurant, the kitchen cooks your order.
Closed A I's like that: our ten prompts go to its servers.

Now the restaurant shares its recipe: cook at home, food safety's yours.
Ergo's that recipe, but ready to run: on your servers, our prompts stay.

You'd think Amazon tests it. It did, pre-release, but our code can look right and fail; there, testing and guardrails, Ergo's limits, are yours.

So, what we learned: as before, our ten prompts go to closed A I; Ergo keeps them on your servers, testing and guardrails yours.

Want more? Subscribe, and comment what we should explain next.
```

### Round-2 fails, re-checked
- M1 (the takeaway's bare "before"): **fixed**. "our ten prompts go to closed A I, as before" names whose before it is (row 13), in the present tense (L100), and keeps a before word in the same sentence as the now (evaluator L32). The card panel reads "BEFORE · CLOSED AI" (items 16-17). The student called the line "a long run-on": see S1.
- M2 ("STILL AMAZON'S JOB?"): **fixed**. Item 12 now reads "AMAZON TESTS IT?", the spoken words. But this round's own payment repeated the same mistake on another card: "before release" -> "pre-release" in line 7 left item 13's "TESTED BEFORE RELEASE". See M2 below.
- M3 (the sweep): **mostly fixed**. The grep now runs over the whole folder with no `--include` or `--exclude`, and its command and output are pasted. But its pattern holds "did, before release" while its own header lists "before release" as a cut word. That narrower pattern is why it missed the card in item 13: see M2.
- S1 ("its limits"): **fixed**. The line now says "Ergo's limits", and the fence label is "YOUR GUARDRAILS: ERGO'S LIMITS". The student still found the clause "clipped" (a scroll-away moment), but no longer asks whose limits.
- S2 ("YOUR CODE"): **fixed**. The cards read "OUR EXAMPLE: OUR CODE" in items 7, 11 and 16. The student repeated it as "(example: our code)".

| # | Check | Result | Notes |
|---|---|---|---|
| G1 | Main idea is an insight | pass | "Ergo, an AI you download and run on your own servers, keeps your prompts there, and its testing and guardrails then become your job." The idea is what the viewer will think differently (where the prompts stay, who tests), not a headline or a mechanism. It is 24 words (pasted `wc -w` -> `24`), and it has no absolute or superlative word. |
| G2 | Deepest true idea | pass | The "done, but not yet" gap is already the idea: row 7 (Amazon tested it before release) against rows 6, 6b and 6d (your testing, "for your use case", "with your own users and tasks"). Row 6c ("because the weights are open") is the same idea, not a deeper one. Row 6d's "your own tasks" is not a deeper idea, but it is the missing reason in M1. |
| G3 | The student got it | **must-fix** (M1, with G8) | Main idea: the student's version matches lesson.md's (download, run on your servers, prompts stay, then you test it and set its limits). Q1: "our ten prompts go to the company's servers" plus the restaurant kitchen: all key parts ("Closed A I's like that: our ten prompts go to its servers." / "At a restaurant, the kitchen cooks your order.", lines 4 and 3 verbatim). Q2: "stay on your own machines", "a restaurant sharing its recipe so you can cook at home", "unlike a recipe because it's ready to run": all 3 key parts (lines 6 and 5 verbatim). Its gap note ("I didn't get the difference. I guess a recipe is instructions") comes before a full, correct answer, so it is not a fail. Q3: "You do the testing and the guardrails", "code can look right and still fail", food safety at home: every key part is there (lines 7 and 5 verbatim). But the student marks the key's "why" part as taken on faith: "I had to take on faith what that testing covered and why it isn't enough. The video only said that code can look right and fail." Its answer then adds a reason that no line speaks ("your own code and setup are different from Amazon's tests"). By the overlap rule, a correct answer whose reason was missing is G8's: see M1. Why it matters, the Misconception and every key are pasted from the current lines (checked word by word). |
| G4 | Questions worth asking | pass | All 3 questions ask how, why or what changes, plus their story part and every key part. The keys are pasted from `film/script.txt`. After M1 and its payment, Q2's key and Q3's key must be re-pasted ("our prompts stay", "but our code can look right and fail"). Q3 already asks "why isn't Amazon's own testing enough", so no question needs rewording (L60, repeated 2026-12-07). |
| G5 | Shown, not asserted | pass | The meter reads 10 of 10 (item 7) against 0 with "THEY STAY" (item 11). The test list catches one bad case: "LOOKS RIGHT" ticked, then "RUN IT: FAILS" crossed (item 14, L61), on our example's code (L97). |
| G6 | Why it matters | pass | lesson.md pastes lines 4, 6 and 7 word for word, and they say what changes. After M1 and its payment, re-paste lines 6 and 7 (L72). The student's "I didn't get why that matters, such as privacy or secret code" is a wish for detail beyond the length; the cards "OUR EXAMPLE: OUR CODE" say what stays. |
| G7 | Misconception | pass | "You'd think Amazon tests it." is corrected in the next words ("It did, pre-release, but ... there, ... are yours"). It is worded as the step (who tests), not as an end state, and is no wider than its correction (L89). The card "AMAZON TESTS IT?" now matches the line. |
| G8 | No faith steps | **must-fix** (M1) | Line 7's core step, that Amazon's own testing doesn't cover your use, gets only a general reason: "code can look right and fail". That is why anyone tests, Amazon included. It is not why Amazon's pre-release tests leave the job to you. The sources give that reason: row 6, "for your use case", and row 6d, "Test it with your own users and tasks". The student marked exactly this as taken on faith (L64, repeated 2026-11-27: restating the thing is not a reason). |
| G9 | Every line serves | **must-fix** (M2); should-fix (S1) | Every body line serves a question. Three cards still say words the voice never says (L76, repeated 2026-12-06): "TESTED BEFORE RELEASE" (item 13), after this round's payment changed the spoken words to "pre-release"; "SENT" on the meter (items 7, 11, 16), where the voice says "go to"; and "SITE" on the tile "DOWNLOAD SITE" (item 2). The student: "The meter 'our 10 prompts sent to its servers' was confusing at first". Its "ITS SERVERS" is also heard beside your own rack in item 11. See M2. Scroll-away moments in the body: 3 (line 6 "dense", line 7's end "clipped", the takeaway "a long run-on"). That is more than the 2 the rule allows, so it is a should-fix: S1. Line 2 is the hook's announcement and is exempt. |
| G10 | True main idea | pass | Main idea: it speaks of Ergo only, and "there" (your own servers) limits "keeps your prompts" (narrowing 3). "then" ties the job to running it yourself (narrowings 4 and 5). Takeaway: "our ten prompts go to closed A I, as before; Ergo keeps them on your servers, testing and guardrails yours." The before side names whose before it is (closed A I, row 13), in the present tense. The condition "on your servers" comes after the claim it limits (L98), and "testing and guardrails yours" hangs on it, both items (narrowing 4). lesson.md's condition list holds only "on your servers", which is ticked in the takeaway itself. Unit: prompts on both sides, the same as the meter and the card "ERGO KEEPS OUR 10 PROMPTS ON YOUR SERVERS". The fixes below change none of this. S1 moves "as before" to the front, and the takeaway keeps "our ten prompts". |
| G11 | Carry-over limits | pass | All three "where the analogy stops" rows are said and drawn: "but ready to run" / "UNLIKE A RECIPE: READY TO RUN" (item 10, worded as a difference, L101); "It did, pre-release" / Amazon's ticked clipboard (item 13; its label is M2); "but code can look right and fail" / the test list (item 14). There is no speed or cost win (L93 n/a is right). |
| G12 | Lessons | **must-fix** (M2) | The Lesson check is re-quoted from the current script: L59, L60, L63, L64, L65, L66, L95 and L100 match `film/script.txt` word for word. But round 2's own rule repeats: a payment cut a word from a line ("before release" -> "pre-release") and the card kept it (L76, L74). The sweep's pattern ("did, before release") is narrower than the cut word its header lists ("before release"), so the whole-folder grep could not find the card. research.md's "Our example" still names the meter "OUR 10 PROMPTS: SENT TO THE MAKER", and its "Where the analogy stops" row draws "TESTED BEFORE RELEASE" (L74, repeated 2026-12-06: research.md's analogy-stop rows are in the sweep). |
| G13 | A story everyone knows | pass | The restaurant, the shared recipe and home cooking carry the before (line 3, in story words) and the now (line 5). The tech is told through them ("Closed A I's like that", "Ergo's that recipe"), and the story runs on to line 7's "there ... are yours", which matches "food safety's yours". Facts: S1-S5. |

### Must-fix

**M1. Line 7 never says why Amazon's own testing doesn't cover you** (G8, G3; L64; the student: "I had to take on faith what that testing covered and why it isn't enough")
- **What** (must-fix): "It did, pre-release, but code can look right and fail; there, testing and guardrails, Ergo's limits, are yours." "code can look right and fail" is a reason to test at all, and Amazon did test. The line never says what Amazon's tests did not see: our own code and tasks (row 6, "for your use case"; row 6d, "Test it with your own users and tasks"; row 6e, "code that looks right and fails"). Q3 asks "why isn't Amazon's own testing enough", and the student filled the gap with a reason no line speaks ("your own code and setup are different from Amazon's tests").
- **Fix**: in line 7, "but code can look right and fail" -> "but our code can look right and fail" (**+1**): "You'd think Amazon tests it. It did, pre-release, but our code can look right and fail; there, testing and guardrails, Ergo's limits, are yours." (23 -> 24 words). "our code" is the example's own word (the cards "OUR EXAMPLE: OUR CODE", the clipboard "YOUR TESTS · OUR EXAMPLE"), so the line now says that Amazon tested Ergo but not our code. Pay in line 6: "on your servers, our ten prompts stay." -> "on your servers, our prompts stay." (**-1**, 14 -> 13). The counted noun "prompts" stays (L95), the meter still shows 10, and "ten" is still said in lines 4 and 8. Net **0**: 125. In the same edit: viewer.md items 11 and 14 take the new spans. In lesson.md, re-paste Q2's key, Q3's key, Why it matters, the Misconception and the L59, L60, L63, L64, L65, L95 and L108 entries. Add both cut phrases ("but code can", "our ten prompts stay") to the sweep, and update `beats.md`'s word table (line 6: 13; line 7: 24) and `script.md`.
- **Rule**: When a line says an earlier owner's check isn't enough, name what that check never saw ("our code"), not only why checking matters at all.

**M2. Three cards say words the voice never says, one of them left by this round's own payment** (G9, G12; L76 repeated 2026-12-06, L74 repeated 2026-12-06)
- **What** (must-fix): (a) item 13's "TESTED BEFORE RELEASE": line 7 now says "pre-release". This repeats round 2's M2 (a payment changed the line, and the card did not follow), and the sweep's pattern "did, before release" was narrower than its listed cut word. (b) The meter "OUR 10 PROMPTS SENT TO ITS SERVERS" (items 7, 11, 16): the voice says "go to", never "sent". In item 11 its "ITS SERVERS" sits beside your rack, which is why the student found the meter "confusing at first". research.md still calls it "SENT TO THE MAKER". (c) The tile "DOWNLOAD SITE" (item 2): "site" is never said.
- **Fix** (0 spoken words): (a) relabel item 13 "TESTED PRE-RELEASE". (b) Rename the meter "OUR PROMPTS THAT GO TO CLOSED AI", reading "10 OF 10" in item 7 and "0 OF 10" with "THEY STAY" in items 11 and 16. That is the voice's verb and the takeaway's words ("our ten prompts go to closed A I"), and it no longer says "ITS" beside your rack. (c) Drop the tile's text and keep the cloud icon, with the arrow "FREE DOWNLOAD" under it. Apply all three in the same edit to `viewer.md`, `beats.md` shots 2, 7, 11, 13 and 16, `research.md` ("Our example" and "Where the analogy stops") and lesson.md (Q1 to Q3 Pictures, the counted example, the story line, L61, L101). Then run `grep -rinE "before release|\bsent\b|download site|but code can|our ten prompts stay" episodes/amazon-ergo-open-weights/` over the whole folder, with each listed cut word as its own pattern and never a longer phrase. Paste the command and its output, and exempt each hit by its one phrase (history files; research.md row 7's fact title and quote, "evaluated Ergo before release", which is Amazon's sentence; brief.json).
- **Rule**: Grep each cut word on its own, never inside a longer phrase, and re-read every card against the voice's words after every payment, the critic's own included.

### Should-fix

**S1. The takeaway puts its before word last, so it reads as a run-on** (G9; L98; the student: "The recap line ... was a long run-on")
- **What** (should-fix): line 8, "So, what we learned: our ten prompts go to closed A I, as before; Ergo keeps them on your servers, testing and guardrails yours." "as before" comes after the before claim it marks, so the ear does not hear that the sentence has two sides until the middle. It can also be heard as "they still go, as they always did". This is the third body scroll-away moment, with lines 6 and 7.
- **Fix** (0 words, 24 -> 24): "So, what we learned: as before, our ten prompts go to closed A I; Ergo keeps them on your servers, testing and guardrails yours." The before word now opens its side, as "Now" opens line 5, and the sentence keeps the before word, the counted example and the now in one sentence (evaluator L32). It keeps the present tense (L100), and the condition still follows its claim (L98). In the same edit, change viewer.md item 17's span to "as before, our ten prompts go to closed A I;", and update `beats.md` shot 17 and lesson.md's L66, L95 and L100 entries.
- **Rule**: In the takeaway, put the before word at the head of the before side ("as before, ..."), never after it.

### Not fails (student wishes and noted gaps)
- "how good it is or how big it is", "a big company's data center or a laptop, or what it costs", "Is there a licence?", "what a guardrail looks like in practice": detail beyond the length (the wish rule). The description holds the size, the license and Bedrock. Line 1 says "download free", never free to run (narrowing 1).
- "Open weights": the student took it from the file name, not the video.
- "A recipe answers that." (abrupt): hook craft, which belongs to the judge. It is the hook's announcement, exempt from the scroll-away count.
- "Recipe, but ready to run ... I didn't get the difference": the student's guess (instructions vs the working thing) is the research row's stop, and Q2 was answered in full. It is noted for the judge, not failed.
- "why that matters, such as privacy or secret code": a side wish. The cards "OUR EXAMPLE: OUR CODE" show what stays, and there is no word budget left to say it.
