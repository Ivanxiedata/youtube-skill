gate: fail (3 must-fix, 2 should-fix)

## Student (gate_student2.md, verbatim; a fresh student who saw only the current viewer.md)

## 1 Main idea
Amazon's coding AI, Ergo, can be downloaded and run on your own servers, so your prompts stay with you, but then you are the one who has to test it and set its limits.

## 2 What I learned
- Closed AI is like ordering at a restaurant. You hand over your order and their kitchen cooks it. In the video, our ten example prompts were sent off to the AI company's servers.
- Sharing a recipe is like an open model. The restaurant gives you the recipe, so you cook at home. That also means food safety is your job. Ergo is like that, except it comes ready to run, as a box you can start, not just instructions.
- When Ergo runs on your servers, the ten prompts stay there. The video showed a meter of prompts sent out that stayed at 0 for Ergo and reached 10 of 10 for the closed AI.
- Amazon tested Ergo before release. But code can look right and still fail when you run it. So on your servers you do your own tests and set your own guardrails, meaning limits on what it can do.

## 3 Gaps
- "Ergo" is the only name I got. I don't know who it's for, how good it is, or what hardware "your servers" needs.
- "Open weights" is in the file name but not in the video. I can't say what "weights" are.
- "Guardrails": I took it to mean limits on what the AI can do, but it isn't explained. The line "testing and guardrails, its limits, are yours" confused me. Whose limits? "Its limits" could mean the AI's or the guardrails'.
- "our ten prompts": the video never says who "we" are or why it's ten. The cards are marked "OUR EXAMPLE: YOUR CODE", which I didn't follow. Is it our code or your code?
- "Download free": free to download, but running servers costs money. The video doesn't say how much.
- Taken on faith: "It did [test], before release". It doesn't say how, or what the tests showed.
- Taken on faith: "code can look right and fail". It shows a tick then a cross but doesn't say why.
- I'd scroll away at "Now the restaurant shares its recipe: cook at home, food safety's yours." The metaphor stacks two steps and felt slow.
- I'd scroll away at "So, what we learned: before, our ten prompts left;". It's a recap of something I just heard.
- Also at "Want more? Subscribe, and comment what we should explain next."
- "Ergo's that recipe, but ready to run": I only half got why that matters.
- The video says "A recipe answers that" but doesn't say what question it answers. The opening question "who tests it before use?" isn't answered until the end.

## 4 The 3 questions
1. With a closed AI, our ten prompts are sent to the company's servers, and their system handles them there. That is like a restaurant where you hand over an order slip and their kitchen cooks it. You don't see how it's made, and your order goes to their place.
2. When Ergo runs on your servers, the ten prompts stay on your servers and don't leave. It's like a restaurant sharing its recipe, so you cook at home. Ergo isn't just instructions like a recipe, though. It's ready to run, more like a finished box you start up.
3. Once Ergo runs on your servers, you do the testing and set the guardrails. Amazon's testing before release isn't enough, because code can look right and still fail when you run it, and your setup and your code are different. It's like food safety at home: once you cook in your own kitchen, checking that it's safe is on you, not the restaurant.

## Critic (round 2, re-gate)

G0: pass. `viewer.md` holds only the spoken script and the on-screen words and pictures (the corner tag is a brand element). Its "Spoken" section is identical to `film/script.txt`: a diff of the non-empty lines shows no difference. The script is 123 words by `wc -w film/script.txt` (budget about 120-125). Line 1 is 18 spoken words ("A I" counts as 2) and starts with "Amazon Ergo".

Re-gate scope: every round-1 fail (M1-M7, S1-S2), every changed line (4-8 and the labels), and G1, G2, G3 and G10 in full.

All fixes together bring the script to **125 words** (`wc -w` on the fixed text): M1 is +3 on line 8, paid by -1 on line 4. M2, M3, S1 and S2 cost 0 spoken words. Line 1 and the close are unchanged.

Fixed script, for reference (all fixes applied):
```
Amazon Ergo, a coding A I you download free and run yourself, but who tests it before use?
A recipe answers that.

At a restaurant, the kitchen cooks your order.
Closed A I's like that: our ten prompts go to its servers.

Now the restaurant shares its recipe: cook at home, food safety's yours.
Ergo's that recipe, but ready to run: on your servers, our ten prompts stay.

You'd think Amazon tests it. It did, before release, but code can look right and fail; there, testing and guardrails, Ergo's limits, are yours.

So, what we learned: our ten prompts go to closed A I; Ergo keeps them on your servers, with testing and guardrails yours.

Want more? Subscribe, and comment what we should explain next.
```

### Round-1 fails, re-checked
- M1 (line 7: reason, what the testing looks for, the guardrails gloss): **fixed**. "but code can look right and fail" (row 6e) is the reason, spoken in the same breath, and it says what the testing looks for. "guardrails, its limits" is the gloss. The student repeated the reason correctly in Q3 ("code can look right and still fail when you run it"). The ambiguity of "its" is new: see S1.
- M2 (the recipe's stop row): **fixed**. The line says "but ready to run", and the label is "UNLIKE A RECIPE: READY TO RUN". The student: "except it comes ready to run, as a box you can start, not just instructions".
- M3 (the takeaway's condition order): **fixed**. "Ergo keeps them on your servers": the condition now comes after its claim. lesson.md's condition list holds only "on your servers". The writer kept "before, our ten prompts left" (L32), and that clause now breaks G10: see M1 below.
- M4 (the main idea widened Ergo to its category): **fixed**. "Ergo, an AI you download and run on your own servers, ...". `wc -w` gives 24.
- M5 ("HUGGING FACE"): **fixed**. The tile now reads "DOWNLOAD SITE". The student did not flag it.
- M6 (keys and Q3): **fixed**. Every key is pasted from `film/script.txt` (checked below, under G3). Q3 asks "why isn't Amazon's own testing enough". Q2 asks "how is Ergo unlike a recipe".
- M7 (bookkeeping): **partly fixed**. Entries are now quoted and the `wc -w` output is pasted. The cut-word sweep is still not pasted output: see M3 below.
- S1 (what is in the prompts): **applied** as "OUR EXAMPLE: YOUR CODE". The new label confused the student ("Is it our code or your code?"): see S2.
- S2 (the blank ticked rows): **fixed**. The rows now read "LOOKS RIGHT" (tick) and "RUN IT: FAILS" (amber cross).

| # | Check | Result | Notes |
|---|---|---|---|
| G1 | Main idea is an insight | pass | "Ergo, an AI you download and run on your own servers, keeps your prompts there, and its testing and guardrails then become your job." The idea is what the viewer will think differently (where the prompts are, who tests), not a headline or a mechanism. It is 24 words (`echo ... \| wc -w` -> `24`) and has no absolute or superlative word. |
| G2 | Deepest true idea | pass | The "done, but not yet" gap is already the idea: row 7 (tested before release) against rows 6/6b/6d (your testing, for your use case). Row 6e (code that looks right and fails) gives the reason, and it is now spoken. Row 6c ("because the weights are open") is the same idea, not a deeper one. |
| G3 | The student got it | pass | Main idea: the student's version matches lesson.md's. Q1: "our ten prompts are sent to the company's servers" plus the order slip / their kitchen, matching the key "our ten prompts go to its servers" and "the kitchen cooks your order". Q2: the prompts "stay on your servers", the recipe / cook at home, and "isn't just instructions ... ready to run": all 3 key parts. Q3: "you do the testing and set the guardrails", "code can look right and still fail", food safety at home: all parts. Every key part was ticked against the current script. Q1's two quotes are lines 3 and 4 verbatim; Q2's are line 6 and the start of line 5; Q3's are line 7 and the end of line 5. The "taken on faith" notes ("doesn't say how" Amazon tested; "doesn't say why" code fails) come after the student repeated the spoken reason correctly, so they fall under the wish rule, not G3. M1 and its payment change lines 4 and 8: Q1's key must be re-pasted ("Closed A I's like that: ..."). |
| G4 | Questions worth asking | pass | All 3 questions ask how, why or what changes, plus their story part and every key part (Q2 asks "how is Ergo unlike a recipe", Q3 asks "why isn't Amazon's own testing enough"). The keys are pasted from `film/script.txt`. |
| G5 | Shown, not asserted | pass | The meter reads 10 of 10 (item 7) against 0 with "THEY STAY" (item 11). The test list catches one bad case: "LOOKS RIGHT" ticked, then "RUN IT: FAILS" crossed (item 14, L61). Both rows act on our example's code (L97). |
| G6 | Why it matters | pass | lesson.md pastes lines 4, 6 and 7 word for word, and they say what changes. After the M1 payment (line 4) it must be re-pasted (L72). |
| G7 | Misconception | pass | "You'd think Amazon tests it." is corrected in the next words ("It did, before release, ... there, ... are yours"). It is worded as the step (who tests), and the correction covers both halves of the belief: before release (Amazon did) and on your servers (yours). With "still" cut, the line no longer matches the card "STILL AMAZON'S JOB?": see M2. |
| G8 | No faith steps | pass | Line 7's core step carries its reason in the same breath: "but code can look right and fail" (row 6e), which also says what the testing looks for (L64, repeated 2026-12-07). Line 4's "go to its servers" is carried by the story ("like that": their kitchen) and row 13. The student's questions (how Amazon tested, why code fails) are wishes beyond the length. |
| G9 | Every line serves | **must-fix** (M2); should-fix (S1, S2) | Every body line serves a question (lesson.md's L65 entry checked against the lines). The card "STILL AMAZON'S JOB?" now holds 2 words the voice never says (L76, repeated 2026-12-06): M2. "its limits" can be heard two ways (the student: "Whose limits?"): S1. "OUR EXAMPLE: YOUR CODE" names the example's owner two ways ("our" prompts, "your" code; the student: "Is it our code or your code?"): S2. Scroll-away moments in the body: 2 (line 5 and the takeaway), which does not exceed the 2 the rule allows. The closing ask is exempt. "DOWNLOAD SITE" is plain words for the download the voice says. |
| G10 | True main idea | **must-fix** (M1) | The main idea speaks of Ergo only, and "there" (your own servers) limits "keeps your prompts" (narrowing 3). The takeaway's condition "on your servers" comes after "Ergo keeps them", and "with testing and guardrails yours" hangs on it (narrowing 4), so it is ticked in the takeaway itself. But the takeaway's before side, "before, our ten prompts left", never says whose before it is. The before in this video is closed A I (row 13). "before" alone says that, before Ergo, prompts always left, while row 13b says open-weight models that you run yourself already existed. That claims more than the research supports, and it is the case covered by L66 (repeated 2026-12-03): "a before number in the takeaway names whose it is". Unit: prompts on both sides, the same as the picture. |
| G11 | Carry-over limits | pass | All three "where the analogy stops" rows are said and drawn: "but ready to run" / "UNLIKE A RECIPE: READY TO RUN" (item 10), worded as a difference under a heading (L101); "It did, before release" / "TESTED BEFORE RELEASE" (item 13); "but code can look right and fail" / the test list (item 14). There is no speed or cost win, so L93 is correctly n/a. |
| G12 | Lessons | **must-fix** (M3; also the lesson cases in M1, M2) | The Lesson check is re-quoted from the current script: L59, L60, L63, L65 and L66 match `film/script.txt`. But the round-1 cut-word sweep is a summary: "Hits left, each allowed: ..." with no output. The command is also limited by `--exclude=gate*.md --exclude=mistakes.md` (L74, repeated 2026-12-06 and 2026-12-07). The removed "still" and "your job" left a card behind ("STILL AMAZON'S JOB?"). A whole-folder sweep that included labels would have caught it. |
| G13 | A story everyone knows | pass | The restaurant, the shared recipe and home cooking carry the before (line 3, in story words) and the now (line 5). The tech is told through them ("Closed A I is like that", "Ergo's that recipe"), and the story runs on to line 7's "there ... are yours" (to match "food safety's yours"). Facts: S1-S5. |

### Must-fix

**M1. Takeaway: "before, our ten prompts left" never says whose before** (G10; L66 repeated 2026-12-03; L32 kept)
- **What** (must-fix): line 8, "So, what we learned: before, our ten prompts left; Ergo keeps them on your servers, with testing and guardrails yours." The before side drops who had the prompts (closed A I, row 13). A bare "before" says that prompts left with every AI before Ergo, while row 13b says open-weight models you run yourself already existed. "left" is also a third word for the event that line 4 calls "go to its servers" and the meter calls "SENT". The writer was right to keep a before in this sentence (L32 wants the before -> after on the counted example in one sentence), but this before must name whose it is.
- **Fix**: replace line 8 with "So, what we learned: our ten prompts go to closed A I; Ergo keeps them on your servers, with testing and guardrails yours." (20 -> 23 words, **+3**). The before and the after are still in one sentence on the counted example (L32). It reuses line 4's verb ("go to") in the present tense, because closed A I still exists (L100). The condition still follows its claim (L98). Pay with line 4: "Closed A I is like that:" -> "Closed A I's like that:" (**-1**, the same contraction line 6 already uses: "Ergo's"). Net **+2**: 123 -> 125. In the same edit: viewer.md item 17 takes the new span "our ten prompts go to closed A I;", and the BEFORE panel gets the label "CLOSED AI" above its padlocked "ITS SERVERS" (the takeaway's card restates the before too, L66 repeated 2026-11-29). Item 6's span becomes "Closed A I's like that:". In lesson.md, re-paste Q1's key, Why it matters, and the L3, L65, L66, L95, L98 and L100 entries (L100: the takeaway's before is now present tense; no past tense is left).
- **Rule**: When the takeaway restates the before, it names who had it ("closed A I"), never a bare "before", which widens the before to everything that came earlier.

**M2. Card "STILL AMAZON'S JOB?" says 2 words the voice no longer says** (G9, G12; L76 repeated 2026-12-06, L71)
- **What** (must-fix): round 1's payment cut "still" from line 7 ("You'd think Amazon tests it.") and "your job" from the line under it, but item 12's label kept "STILL AMAZON'S JOB?". "STILL" (a time condition) and "JOB" (no spoken line says "job" any more) are card terms the voice never says.
- **Fix** (0 spoken words): relabel item 12 "AMAZON TESTS IT?", the spoken words under it. The dashed line from "AMAZON" to your rack already draws the scope (on your servers). Apply the same label to `beats.md` shot 12. Keep "still" only in lesson.md's wrong belief, which is the plan's words, not a key.
- **Rule**: When a fix's word payment cuts a word from a line, grep every label for that word in the same edit, and re-word or cut the label.

**M3. The cut-word sweep is still a summary, and it is limited by `--exclude`** (G12; L74 repeated 2026-12-06, 2026-12-07)
- **What** (must-fix): lesson.md pastes `grep -rinE "..." . --exclude=gate*.md --exclude=mistakes.md` with no output, then sums up "Hits left, each allowed: ...". It also misses this round's removed words ("still", "your job", "is like", "before, our ten prompts left") and the labels.
- **Fix** (lesson.md only, 0 spoken words): after M1, M2, S1 and S2, run `grep -rinE "before, our ten prompts left|Closed A I is like|STILL AMAZON|AMAZON'S JOB|your job|its limits|ITS LIMITS|YOUR CODE|coding prompts|ready model|HUGGING FACE" episodes/amazon-ergo-open-weights/` over the whole folder, with no `--include` or `--exclude`. Paste the command and its full output. Exempt each remaining hit by its one phrase (history files: gate_round1.md, gate_student*.md, mistakes.md; the source's name "Hugging Face" in research.md, brief.json and package.md; row 6's fact title in research.md and brief.json). Fix the rest, including `beats.md`, `script.md` and research.md's "Our example" and "Where the analogy stops" rows. In the L108 entry, list round 2's payment ("is" -> "'s" in line 4).
- **Rule**: none (L74 covers it).

### Should-fix

**S1. "its limits" can be heard as the guardrails' limits** (G9; L67; the student: "Whose limits? 'Its limits' could mean the AI's or the guardrails'.")
- **What** (should-fix): line 7, "there, testing and guardrails, its limits, are yours." "its" can refer to Ergo or to the guardrails.
- **Fix**: in line 7, "its limits" -> "Ergo's limits" (2 -> 2 words, **0**): "there, testing and guardrails, Ergo's limits, are yours." In the same edit, the fence label in items 15 and 16 becomes "YOUR GUARDRAILS: ERGO'S LIMITS". In lesson.md, re-paste Q3's key, Why it matters, and the L59, L63, L67 and L97 entries.
- **Rule**: A gloss's pronoun names its owner ("Ergo's limits") when two nouns sit before it.

**S2. "OUR EXAMPLE: YOUR CODE" names the example's owner two ways** (G9; L76; the student: "Is it our code or your code?")
- **What** (should-fix): every line says "our ten prompts", but the cards in items 7, 11 and 16 say "YOUR CODE".
- **Fix** (0 spoken words): the cards read "OUR EXAMPLE: OUR CODE" in items 7, 11 and 16. Apply the same label to `beats.md`, `research.md` ("Our example") and lesson.md (the counted example, Q1's picture, L67).
- **Rule**: none (L76 covers it).

### Not fails (student wishes and noted gaps)
- "How good Ergo is, who it's for, what hardware it needs", "how Amazon tested it", "why code fails", "running costs": detail beyond the length (the wish rule). The description holds the size, the benchmarks and Bedrock. Line 1 says "download free", not free to run (narrowing 1).
- "Open weights" came from the file name, not the video.
- "'A recipe answers that' doesn't say what question it answers": hook and turn craft, which belongs to the judge.
- "Ergo's that recipe, but ready to run: I only half got why that matters": Q2 was answered in full, including the difference.
- Scroll-away moments: line 5 and the takeaway (2 in the body, within the limit). M1 changes the takeaway's before so it is no longer a pure repeat. The closing ask is exempt.
