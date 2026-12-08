# Lesson: amazon-ergo-open-weights

Main idea (one sentence, at most about 25 words: what the viewer will think differently; not the headline, not the mechanism):
Ergo, an AI you download and run on your own servers, keeps your prompts there, and its testing and guardrails then become your job.
`echo "<main idea>" | wc -w` -> `24` (gate round 1 M4: starts with "Ergo", never "An AI", L68)

Why it matters (to the viewer or the field, with the research.md row; every part copied from a spoken line, L72):
"Closed A I's like that: our ten prompts go to its servers." (row 13). "Ergo's that recipe, but ready to run: on your servers, our prompts stay." (rows 2, 3, 5). "It did, pre-release, but code can look right and fail; there, testing and guardrails, Ergo's limits, are yours." (rows 6, 6b, 6e, 7).

Misconception it corrects:
"Once I run it myself, Amazon still tests it for me." Said: "You'd think Amazon tests it." Corrected in the next words: "It did, pre-release, but code can look right and fail; there, testing and guardrails, Ergo's limits, are yours." Worded as the step the main idea changes (who tests it), not as an end state (safe, trusted) (L89), and no wider than its correction (testing, L89).

The 3 questions a viewer can answer afterwards (how / why / what changes, never "what happened"), each with its full answer and the picture that shows it working:
1. Q: With a closed AI, where do our ten prompts go, and how is that like ordering at a restaurant? / A: "Closed A I's like that: our ten prompts go to its servers."; like "At a restaurant, the kitchen cooks your order." / Picture: viewer.md item 5, the order slip through the hatch, "THEIR KITCHEN"; items 6-7, the padlocked "ITS SERVERS", the ten "OUR EXAMPLE: OUR CODE" cards flying in, the meter "OUR PROMPTS THAT GO TO CLOSED AI" at 10 of 10. [row 13, S2]
2. Q: What changes for our ten prompts when Ergo runs on your servers, and how is that like a restaurant sharing its recipe, and how is Ergo unlike a recipe? / A: "Ergo's that recipe, but ready to run: on your servers, our prompts stay."; like "Now the restaurant shares its recipe: cook at home". / Picture: items 8-11, the recipe handed over the counter, the stove at home, the recipe turning into the box "ERGO" with "UNLIKE A RECIPE: READY TO RUN", the ten cards landing in "YOUR SERVERS", the meter staying at 0, "THEY STAY". [rows 2, 3, 5, S1]
3. Q: Once Ergo runs on your servers, who does its testing and guardrails, why isn't Amazon's own testing enough, and why is that like food safety when you cook at home? / A: "You'd think Amazon tests it. It did, pre-release, but code can look right and fail; there, testing and guardrails, Ergo's limits, are yours."; like "cook at home, food safety's yours." / Picture: item 9, "AT HOME: FOOD SAFETY'S YOURS", the thermometer; items 12-15, the chip "AMAZON TESTS IT?", the dashed line from "AMAZON" fading after "TESTED PRE-RELEASE", the clipboard "YOUR TESTS · OUR EXAMPLE" with "LOOKS RIGHT" ticked and "RUN IT: FAILS" caught, the fence "YOUR GUARDRAILS: ERGO'S LIMITS", "ON YOUR SERVERS: YOURS". [rows 6, 6b, 6e, 7, S4]

The counted example: our example, ten prompts holding our code ("OUR EXAMPLE: OUR CODE"), from item 7 to the takeaway; the meter "OUR PROMPTS THAT GO TO CLOSED AI": 10 of 10 before (item 7), 0 now with "THEY STAY" (item 11), both recalled in item 16.

The story (rows S1-S5): a restaurant. The kitchen cooks your order (S2, S3: inspectors check restaurant kitchens) = a closed AI runs on its servers, and our prompts go there (row 13); the restaurant shares its recipe (S1) and you cook at home = Ergo, which you download and run on your servers (rows 2-5); food safety at home is yours (S4, S5) = testing and guardrails are yours (rows 6, 6b). Where it stops (`research.md`): a recipe is instructions, Ergo is ready to run ("but ready to run", "UNLIKE A RECIPE: READY TO RUN", item 10); Amazon tested Ergo before release ("It did, pre-release", item 13); your tests act on your own work ("but our code can look right and fail", item 14).

What we leave out on purpose (and why):
- Amazon Bedrock (Amazon runs Ergo for you, $1/$3 per million input/output tokens): the restaurant still serving the dish; it widens the idea past the word budget. Line 1 says "you download free and run yourself", one way to use it; the description's line 2 names Bedrock and its price.
- Hugging Face: drawn as a download icon with no words; the name goes in the description (gate round 1 M5, round 3 M2: the voice never says it).
- Benchmarks and speed: not the lesson; in the description.
- Architecture (parameters, mixture of experts, context window): jargon (L16).
- The license's terms (Acceptable Use Policy, the $20 million model-as-a-service clause): the description.
- Fine-tuning: in the description.

Lesson check (before student round 3; every quote pasted from the current `film/script.txt` and `viewer.md`): each open `check: gate` lesson, then the line that meets it, or "n/a" and why.
- L3 / G13 (a story everyone knows, carrying before -> now): before: "At a restaurant, the kitchen cooks your order."; now: "Now the restaurant shares its recipe: cook at home, food safety's yours."; the tech told through it: "Closed A I's like that", "Ergo's that recipe, but ready to run". Facts: S1-S5. The before line is in the story's words.
- L58 (belief, at most 25 words, no who/when/how many): "Ergo, an AI you download and run on your own servers, keeps your prompts there, and its testing and guardrails then become your job." `wc -w` -> `24`; no date or count; "Ergo" is the topic, not a who.
- L59 (test a "done but not yet" gap): "It did, pre-release, but code can look right and fail; there, testing and guardrails, Ergo's limits, are yours." (row 7 vs rows 6, 6e).
- L60 (how/why/what-changes questions; each asks for its story part and every key part; keys pasted from `film/script.txt`): Q1 key "Closed A I's like that: our ten prompts go to its servers." / "At a restaurant, the kitchen cooks your order."; Q2 key "Ergo's that recipe, but ready to run: on your servers, our prompts stay." / "Now the restaurant shares its recipe: cook at home"; Q2 now asks "how is Ergo unlike a recipe" for "but ready to run"; Q3 key "You'd think Amazon tests it. It did, pre-release, but code can look right and fail; there, testing and guardrails, Ergo's limits, are yours." / "cook at home, food safety's yours."; Q3 now asks "why isn't Amazon's own testing enough" for "but our code can look right and fail" (gate round 1 M6, same edit).
- L61 (contrast or caught mistake): the meter at 10 (item 7) vs 0 (item 11); the test list: "LOOKS RIGHT" ticked, then "RUN IT: FAILS" caught (item 14), said "but our code can look right and fail".
- L62 (why it matters names what changes): "our ten prompts go to its servers" -> "on your servers, our prompts stay"; "testing and guardrails, Ergo's limits, are yours".
- L63 (misconception said, then corrected): "You'd think Amazon tests it. It did, pre-release, but code can look right and fail; there, testing and guardrails, Ergo's limits, are yours."
- L64 (reason in the same breath): why Amazon's testing isn't enough: "but our code can look right and fail" (row 6e); why the prompts go to its servers: "Closed A I's like that" (like the restaurant's kitchen, "the kitchen cooks your order").
- L65 (cut lines that answer no question): line 3 "At a restaurant, the kitchen cooks your order." -> Q1; line 4 "Closed A I's like that: our ten prompts go to its servers." -> Q1; line 5 "Now the restaurant shares its recipe: cook at home, food safety's yours." -> Q2, Q3; line 6 "Ergo's that recipe, but ready to run: on your servers, our prompts stay." -> Q2; line 7 -> Q3; line 8 (takeaway) -> Q1-Q3.
- L66 (takeaway keeps every condition, and says whose before: closed AI, gate round 2 M1): the condition "on your servers" in "So, what we learned: as before, our ten prompts go to closed A I; Ergo keeps them on your servers, testing and guardrails yours."; on the card "ERGO KEEPS OUR 10 PROMPTS ON YOUR SERVERS" (item 18), the recalled panel "BEFORE · CLOSED AI" (items 16-17).
- L67 (say what a label is): line 1 "Amazon Ergo, a coding A I" (kind word right after the name); "Closed A I's like that" (like the restaurant's kitchen); "guardrails, Ergo's limits"; the fence "YOUR GUARDRAILS: ERGO'S LIMITS"; the cards say what the prompts hold: "OUR EXAMPLE: OUR CODE".
- L68 (absolute words need a row): none in the main idea; it speaks of Ergo only (rows 6, 6b, 6c).
- L69 (say whose claim): "You'd think Amazon tests it. It did, pre-release" names Amazon's own testing; the job is stated right after, as Amazon states it (row 6).
- L70 (show what slips through without the check): "RUN IT: FAILS" after "LOOKS RIGHT" (item 14): "but our code can look right and fail".
- L71 (every number on screen is said): "10" on the meter and takeaway card: said "our ten prompts"; "0": the meter's empty end, said "our ten prompts stay"; "60s" and "IN 60 SECONDS" are the brand's.
- L72 (every part of "why it matters" spoken): each part above is a pasted line (lines 4, 6 and 7).
- L74 (re-quote before each student run; grep cut words): every quote above pasted from the round-3 `film/script.txt`; round-1 and round-2 cut words grepped over the whole folder, no `--exclude`, output pasted (below).
- L76 (one word for one thing): "servers" always where the model runs ("its servers", "your servers"); "prompts" always our ten; "tests"/"testing" always the checks; "recipe" only the restaurant's; "guardrails" one word, never "safeguards"; "yours" for the job in lines 5, 7 and 8 ("food safety's yours", "are yours", "guardrails yours").
- L77 (say what the before withheld): "our ten prompts go to its servers"; the now: "on your servers, our prompts stay".
- L78, L81, L84, L92, L93: n/a (L78 no safeguard rate; L81 no line with 3 or more numbers; L84 the example's unit "prompts" is Amazon's own word, "Amazon doesn't store customers' prompts", row 10; L92 no maker's test result carried over; L93 no speed or cost win claimed).
- L89 (misconception as the step): "You'd think Amazon tests it." (who tests it, not "safe").
- L95 (the counted thing keeps its noun): "our ten prompts go to its servers", "our ten prompts stay", "as before, our ten prompts go to closed A I".
- L96 (the story's before carries the tech's own risk, no thief): "but our code can look right and fail" (the tech's own risk); the story's: "food safety's yours". No stranger is drawn.
- L97 (a check acts on the example's own steps; every rule glossed): the test list "YOUR TESTS · OUR EXAMPLE" acts on our example's code: "LOOKS RIGHT", "RUN IT: FAILS"; "guardrails, Ergo's limits".
- L98 (story words first, condition right after its claim): story words lead each pair (line 3 before line 4, line 5 before line 6); takeaway "Ergo keeps them on your servers" (the condition after the claim it limits, gate round 1 M3).
- L100 (present tense for what still exists): "the kitchen cooks your order", "our ten prompts go to its servers", and in the takeaway "as before, our ten prompts go to closed A I" (closed AI still exists, so present tense; "as before" is the before word, gate round 2 M1).
- L101 (every "where it stops" row in the picture or words): "but ready to run" / "UNLIKE A RECIPE: READY TO RUN" (item 10); "It did, pre-release" / "TESTED PRE-RELEASE" (item 13); "but our code can look right and fail" / the test list (item 14).
- L102 (option list shows only named options): no option list.
- L103 (a plain word for a source unit shown on the example's label): "testing" shown on our example's own rows "LOOKS RIGHT", "RUN IT: FAILS".
- L108 (fix payments never cut brand words): round 1 paid with "still", "coding" (line 4), "and" (line 5), "are your job" -> "are yours", "and ... are" -> "with"; round 2 paid with "Closed A I's" (line 4), "pre-release" (line 7), "with" (line 8); line 1, the topic's name and the close unchanged.

For the takeaway, the condition the main idea's claim rests on: "on your servers" (rows 3, 5, 6: "when you deploy the weights"), after the claim it limits: "Ergo keeps them on your servers"; on the card "ERGO KEEPS OUR 10 PROMPTS ON YOUR SERVERS" (item 18). (Gate round 1 M3: "testing and guardrails" is the claim's content, not a condition; both items stay in the takeaway as content: "testing and guardrails yours".)

Rounds 1-2 cut-word sweep (round 1: "coding" in line 4, "and" in line 5, "is that recipe, a ready model", "still tests", "are your job", "on your servers, Ergo keeps them", "and testing and guardrails are yours"; labels "HUGGING FACE", "ERGO: A READY MODEL", "CODE LOOKS RIGHT, FAILS". Round 2: "before, our ten prompts left", "its limits", "before release" (spoken), "with testing", "Closed A I is"; labels "STILL AMAZON'S JOB?", "YOUR CODE", "ITS LIMITS"):
```
$ grep -rinE "coding prompts|ready model|still tests|still amazon|are your job|hugging face|code looks right, fails|on your servers, ergo keeps|prompts left|its limits|did, before release|with testing|closed a i is|your code" .   (each line cut at 200 characters; lesson.md's own hits are this list, the Misconception's wrong belief "Amazon still tests it for me", the "DOWNLOAD SITE" note and the L108 line)
./gate_round2.md:6:Amazon's coding AI, Ergo, can be downloaded and run on your own servers, so your prompts stay with you, but then you are the one who has to test it and set its limits.
./gate_round2.md:17:- "Guardrails": I took it to mean limits on what the AI can do, but it isn't explained. The line "testing and guardrails, its limits, are yours" confused me. Whose limits? "Its lim
./gate_round2.md:18:- "our ten prompts": the video never says who "we" are or why it's ten. The cards are marked "OUR EXAMPLE: YOUR CODE", which I didn't follow. Is it our code or your code?
./gate_round2.md:23:- I'd scroll away at "So, what we learned: before, our ten prompts left;". It's a recap of something I just heard.
./gate_round2.md:31:3. Once Ergo runs on your servers, you do the testing and set the guardrails. Amazon's testing before release isn't enough, because code can look right and still fail when you run 
./gate_round2.md:52:You'd think Amazon tests it. It did, before release, but code can look right and fail; there, testing and guardrails, Ergo's limits, are yours.
./gate_round2.md:54:So, what we learned: our ten prompts go to closed A I; Ergo keeps them on your servers, with testing and guardrails yours.
./gate_round2.md:60:- M1 (line 7: reason, what the testing looks for, the guardrails gloss): **fixed**. "but our code can look right and fail" (row 6e) is the reason, spoken in the same breath, and it say
./gate_round2.md:62:- M3 (the takeaway's condition order): **fixed**. "Ergo keeps them on your servers": the condition now comes after its claim. lesson.md's condition list holds only "on your servers
./gate_round2.md:64:- M5 ("HUGGING FACE"): **fixed**. The tile now reads "DOWNLOAD SITE". The student did not flag it.
./gate_round2.md:67:- S1 (what is in the prompts): **applied** as "OUR EXAMPLE: YOUR CODE". The new label confused the student ("Is it our code or your code?"): see S2.
./gate_round2.md:78:| G7 | Misconception | pass | "You'd think Amazon tests it." is corrected in the next words ("It did, before release, ... there, ... are yours"). It is worded as the step (who test
./gate_round2.md:80:| G9 | Every line serves | **must-fix** (M2); should-fix (S1, S2) | Every body line serves a question (lesson.md's L65 entry checked against the lines). The card "STILL AMAZON'S JO
./gate_round2.md:81:| G10 | True main idea | **must-fix** (M1) | The main idea speaks of Ergo only, and "there" (your own servers) limits "keeps your prompts" (narrowing 3). The takeaway's condition "
./gate_round2.md:82:| G11 | Carry-over limits | pass | All three "where the analogy stops" rows are said and drawn: "but ready to run" / "UNLIKE A RECIPE: READY TO RUN" (item 10), worded as a differen
./gate_round2.md:83:| G12 | Lessons | **must-fix** (M3; also the lesson cases in M1, M2) | The Lesson check is re-quoted from the current script: L59, L60, L63, L65 and L66 match `film/script.txt`. Bu
./gate_round2.md:84:| G13 | A story everyone knows | pass | The restaurant, the shared recipe and home cooking carry the before (line 3, in story words) and the now (line 5). The tech is told through 
./gate_round2.md:88:**M1. Takeaway: "before, our ten prompts left" never says whose before** (G10; L66 repeated 2026-12-03; L32 kept)
./gate_round2.md:89:- **What** (must-fix): line 8, "So, what we learned: before, our ten prompts left; Ergo keeps them on your servers, with testing and guardrails yours." The before side drops who ha
./gate_round2.md:90:- **Fix**: replace line 8 with "So, what we learned: our ten prompts go to closed A I; Ergo keeps them on your servers, with testing and guardrails yours." (20 -> 23 words, **+3**)
./gate_round2.md:93:**M2. Card "STILL AMAZON'S JOB?" says 2 words the voice no longer says** (G9, G12; L76 repeated 2026-12-06, L71)
./gate_round2.md:94:- **What** (must-fix): round 1's payment cut "still" from line 7 ("You'd think Amazon tests it.") and "your job" from the line under it, but item 12's label kept "STILL AMAZON'S JO
./gate_round2.md:99:- **What** (must-fix): lesson.md pastes `grep -rinE "..." . --exclude=gate*.md --exclude=mistakes.md` with no output, then sums up "Hits left, each allowed: ...". It also misses th
./gate_round2.md:100:- **Fix** (lesson.md only, 0 spoken words): after M1, M2, S1 and S2, run `grep -rinE "before, our ten prompts left|Closed A I is like|STILL AMAZON|AMAZON'S JOB|your job|its limits
./gate_round2.md:105:**S1. "its limits" can be heard as the guardrails' limits** (G9; L67; the student: "Whose limits? 'Its limits' could mean the AI's or the guardrails'.")
./gate_round2.md:106:- **What** (should-fix): line 7, "there, testing and guardrails, its limits, are yours." "its" can refer to Ergo or to the guardrails.
./gate_round2.md:107:- **Fix**: in line 7, "its limits" -> "Ergo's limits" (2 -> 2 words, **0**): "there, testing and guardrails, Ergo's limits, are yours." In the same edit, the fence label in items 
./gate_round2.md:110:**S2. "OUR EXAMPLE: YOUR CODE" names the example's owner two ways** (G9; L76; the student: "Is it our code or your code?")
./gate_round2.md:111:- **What** (should-fix): every line says "our ten prompts", but the cards in items 7, 11 and 16 say "YOUR CODE".
./gate_student2.md:2:Amazon's coding AI, Ergo, can be downloaded and run on your own servers, so your prompts stay with you, but then you are the one who has to test it and set its limits.
./gate_student2.md:13:- "Guardrails": I took it to mean limits on what the AI can do, but it isn't explained. The line "testing and guardrails, its limits, are yours" confused me. Whose limits? "Its l
./gate_student2.md:14:- "our ten prompts": the video never says who "we" are or why it's ten. The cards are marked "OUR EXAMPLE: YOUR CODE", which I didn't follow. Is it our code or your code?
./gate_student2.md:19:- I'd scroll away at "So, what we learned: before, our ten prompts left;". It's a recap of something I just heard.
./gate_student2.md:27:3. Once Ergo runs on your servers, you do the testing and set the guardrails. Amazon's testing before release isn't enough, because code can look right and still fail when you ru
./mistakes.md:9:| 20 | gate | Round 1 M1 (G8, G9): "there, testing and guardrails are your job" had no reason why Amazon's own testing isn't enough and no gloss for "guardrails" | the reason (row 6e) 
./mistakes.md:10:| 20 | gate | Round 1 M2 (G11): "Ergo is that recipe, a ready model" said the analogy's stop as an apposition, not a difference | stop row worded as a parallel | 1 | L101 |
./mistakes.md:13:| 20 | gate | Round 1 M5 (G9): "HUGGING FACE" card never said | a label carried from research, not the voice | 1 | L76 |
./mistakes.md:16:| 20 | gate | Round 1 S1: example cards never showed what the prompts hold ("YOUR CODE") | counted thing without its content | 0 | new |
./mistakes.md:19:| 40 | gate | Round 2 M1 (G10): takeaway's bare "before, our ten prompts left" did not say whose before (closed AI) | the before word kept for L32 without its scope | 2 | L66 |
./mistakes.md:20:| 40 | gate | Round 2 M2 (G9): card "STILL AMAZON'S JOB?" kept words the voice cut in round 1 | a round-1 word cut not applied to the cards | 1 | L76, L74 |
./mistakes.md:21:| 40 | gate | Round 2 S1: "its limits" left whose limits unclear | a pronoun in a gloss | 0 | L67 |
./mistakes.md:22:| 40 | gate | Round 2 S2: cards "OUR EXAMPLE: YOUR CODE" clashed with spoken "our ten prompts" | two owners for one example | 0 | L76 |
./package.md:44:| amazon ergo hugging face download | "Amazon Ergo" | line 1: "Hugging Face", "download" |
./package.md:48:1. "Amazon Ergo (December 1, 2026) is an open weights model for coding and agent work: a free download from Hugging Face, under its license, to run on your own servers or another cloud
./gate.md:6:Amazon's coding AI, Ergo, can be downloaded and run on your own servers, so your prompts stay with you, but then you are the one who has to test it and set its limits.
./gate.md:17:- "Guardrails": I took it to mean limits on what the AI can do, but it isn't explained. The line "testing and guardrails, its limits, are yours" confused me. Whose limits? "Its limits" co
./gate.md:18:- "our ten prompts": the video never says who "we" are or why it's ten. The cards are marked "OUR EXAMPLE: YOUR CODE", which I didn't follow. Is it our code or your code?
./gate.md:23:- I'd scroll away at "So, what we learned: before, our ten prompts left;". It's a recap of something I just heard.
./gate.md:31:3. Once Ergo runs on your servers, you do the testing and set the guardrails. Amazon's testing before release isn't enough, because code can look right and still fail when you run it, and
./gate.md:52:You'd think Amazon tests it. It did, before release, but code can look right and fail; there, testing and guardrails, Ergo's limits, are yours.
./gate.md:54:So, what we learned: our ten prompts go to closed A I; Ergo keeps them on your servers, with testing and guardrails yours.
./gate.md:60:- M1 (line 7: reason, what the testing looks for, the guardrails gloss): **fixed**. "but our code can look right and fail" (row 6e) is the reason, spoken in the same breath, and it says what 
./gate.md:62:- M3 (the takeaway's condition order): **fixed**. "Ergo keeps them on your servers": the condition now comes after its claim. lesson.md's condition list holds only "on your servers". The 
./gate.md:64:- M5 ("HUGGING FACE"): **fixed**. The tile now reads "DOWNLOAD SITE". The student did not flag it.
./gate.md:67:- S1 (what is in the prompts): **applied** as "OUR EXAMPLE: YOUR CODE". The new label confused the student ("Is it our code or your code?"): see S2.
./gate.md:78:| G7 | Misconception | pass | "You'd think Amazon tests it." is corrected in the next words ("It did, before release, ... there, ... are yours"). It is worded as the step (who tests), and
./gate.md:80:| G9 | Every line serves | **must-fix** (M2); should-fix (S1, S2) | Every body line serves a question (lesson.md's L65 entry checked against the lines). The card "STILL AMAZON'S JOB?" now
./gate.md:81:| G10 | True main idea | **must-fix** (M1) | The main idea speaks of Ergo only, and "there" (your own servers) limits "keeps your prompts" (narrowing 3). The takeaway's condition "on your
./gate.md:82:| G11 | Carry-over limits | pass | All three "where the analogy stops" rows are said and drawn: "but ready to run" / "UNLIKE A RECIPE: READY TO RUN" (item 10), worded as a difference unde
./gate.md:83:| G12 | Lessons | **must-fix** (M3; also the lesson cases in M1, M2) | The Lesson check is re-quoted from the current script: L59, L60, L63, L65 and L66 match `film/script.txt`. But the r
./gate.md:84:| G13 | A story everyone knows | pass | The restaurant, the shared recipe and home cooking carry the before (line 3, in story words) and the now (line 5). The tech is told through them ("
./gate.md:88:**M1. Takeaway: "before, our ten prompts left" never says whose before** (G10; L66 repeated 2026-12-03; L32 kept)
./gate.md:89:- **What** (must-fix): line 8, "So, what we learned: before, our ten prompts left; Ergo keeps them on your servers, with testing and guardrails yours." The before side drops who had the p
./gate.md:90:- **Fix**: replace line 8 with "So, what we learned: our ten prompts go to closed A I; Ergo keeps them on your servers, with testing and guardrails yours." (20 -> 23 words, **+3**). The b
./gate.md:93:**M2. Card "STILL AMAZON'S JOB?" says 2 words the voice no longer says** (G9, G12; L76 repeated 2026-12-06, L71)
./gate.md:94:- **What** (must-fix): round 1's payment cut "still" from line 7 ("You'd think Amazon tests it.") and "your job" from the line under it, but item 12's label kept "STILL AMAZON'S JOB?". "S
./gate.md:99:- **What** (must-fix): lesson.md pastes `grep -rinE "..." . --exclude=gate*.md --exclude=mistakes.md` with no output, then sums up "Hits left, each allowed: ...". It also misses this roun
./gate.md:100:- **Fix** (lesson.md only, 0 spoken words): after M1, M2, S1 and S2, run `grep -rinE "before, our ten prompts left|Closed A I is like|STILL AMAZON|AMAZON'S JOB|your job|its limits|ITS LI
./gate.md:105:**S1. "its limits" can be heard as the guardrails' limits** (G9; L67; the student: "Whose limits? 'Its limits' could mean the AI's or the guardrails'.")
./gate.md:106:- **What** (should-fix): line 7, "there, testing and guardrails, its limits, are yours." "its" can refer to Ergo or to the guardrails.
./gate.md:107:- **Fix**: in line 7, "its limits" -> "Ergo's limits" (2 -> 2 words, **0**): "there, testing and guardrails, Ergo's limits, are yours." In the same edit, the fence label in items 15 and 
./gate.md:110:**S2. "OUR EXAMPLE: YOUR CODE" names the example's owner two ways** (G9; L76; the student: "Is it our code or your code?")
./gate.md:111:- **What** (should-fix): every line says "our ten prompts", but the cards in items 7, 11 and 16 say "YOUR CODE".
./research.md:3:Made 2026-12-08 from Amazon's own pages (the Hugging Face model card, the AWS product page, the launch post), one explainer for the "closed" side, and three Wikipedia pages for the sto
./research.md:9:- **[H]** Hugging Face, "Amazon-FMR/Ergo" model card (by Amazon Frontier Model Research): https://huggingface.co/Amazon-FMR/Ergo
./research.md:17:The premise holds in Amazon's own words: Ergo's weights are a free download from Hugging Face that you can run on your own infrastructure or another cloud (rows 3-5), or Amazon runs i
./research.md:25:| 3 | Two ways to use it | "Amazon Ergo is an open weight model that you can run on Amazon Bedrock or deploy yourself using weights downloaded from Hugging Face." | [A] |
./research.md:27:| 5 | Your own infrastructure or another cloud | "You can download the weights from Hugging Face free of charge and run, quantize, or fine-tune Amazon Ergo with another cloud provider
./gate_round1.md:9:- Closed AI sends your prompts away. The video compared it to a restaurant: you hand in an order and their kitchen cooks it. Our ten coding prompts went to the closed AI's servers, 
./gate_round1.md:10:- Ergo is like a restaurant sharing its recipe. It's a ready-made model you download free (from Hugging Face) and run on your own servers. The ten prompts fly into your own rack an
./gate_round1.md:11:- Cooking at home means food safety is on you. Likewise, Amazon tested Ergo before release, but once it runs on your servers, the testing and the guardrails are your job. The examp
./gate_round1.md:15:- "Hugging Face": shown as a cloud tile, never explained. I'm guessing it's a download site.
./gate_round1.md:17:- "Guardrails": what are they, concretely? The fence picture doesn't tell me what they block. Quote: "and guardrails are your job."
./gate_round1.md:18:- "Ten coding prompts": whose? Why ten? It's labelled "OUR EXAMPLE", so it seems made up.
./gate_round1.md:20:- Taken on faith: "It did, before release" (Amazon tested it). No detail on how, or what it found.
./gate_round1.md:23:- Scroll-away moments: "So, what we learned: before, our ten prompts left; on your servers, Ergo keeps them..." is a repeat of what I just heard. "Want more? Subscribe, and comment
./gate_round1.md:24:- The "recipe" metaphor got confusing: "Ergo is that recipe, a ready model". A recipe and a ready model are different things.
./gate_round1.md:27:1. With a closed AI, our ten coding prompts go to the AI company's servers, and it's like ordering at a restaurant. You hand your order through the hatch and their kitchen cooks it
./gate_round1.md:43:Closed A I is like that: our ten coding prompts go to its servers.
./gate_round1.md:48:You'd think Amazon still tests it. It did, before release, but code can look right and fail; there, testing and guardrails, its limits, are yours.
./gate_round1.md:61:| G5 | Shown, not asserted | pass (should-fix S2 on labels) | Meter 10 of 10 (item 7) vs 0 with "THEY STAY" (item 11); the test list catches "CODE LOOKS RIGHT, FAILS" (item 14). Th
./gate_round1.md:63:| G7 | Misconception | pass | "You'd think Amazon still tests it." corrected in the next words; worded as the step (who tests), no wider than its correction (L89). |
./gate_round1.md:64:| G8 | No faith steps | **must-fix** (M1) | "there, testing and guardrails are your job" has no reason why Amazon's release testing isn't enough; the student asked exactly that. Ro
./gate_round1.md:65:| G9 | Every line serves | **must-fix** (M1, M5) | Every body line serves a question. "guardrails" is never said to be what kind of thing (L67; the student: "what are they, concret
./gate_round1.md:67:| G11 | Carry-over limits | **must-fix** (M2) | No speed or cost win (L93 n/a is right). Stop row 1 (a recipe is instructions; Ergo is the ready model) is said as an apposition, "E
./gate_round1.md:74:- **What**: "It did, before release; there, testing and guardrails are your job." states the core step with no reason in the same breath, while row 6e gives one ("Ergo can produce 
./gate_round1.md:76:  "You'd think Amazon still tests it. It did, before release, but code can look right and fail; there, testing and guardrails, its limits, are yours." (17 -> 25 words, **+8**; the 
./gate_round1.md:77:  "are yours" (for "are your job") pays 1 word and mirrors the story's "food safety's yours". Gloss source: row 6c "applying appropriate runtime controls". In the same edit: item 1
./gate_round1.md:78:- **Rule**: When a line says a job moves to the viewer, give in the same line why the earlier owner's check isn't enough and what the viewer's check looks for, and gloss the source
./gate_round1.md:80:**M2. Line 8: the recipe's stop row said and drawn as a match** (G11, G9; L101 repeated 2026-12-06; the student: "A recipe and a ready model are different things")
./gate_round1.md:81:- **What**: "Ergo is that recipe, a ready model" puts the difference (instructions vs the ready model, `research.md` "Where the analogy stops" row 1) as an apposition, and item 10 
./gate_round1.md:82:- **Fix**: replace line 8 with "Ergo is that recipe, but ready to run: on your servers, our prompts stay." (14 -> 15 words, **+1**). Item 10's box label "ERGO: A READY MODEL" b
./gate_round1.md:86:- **What**: "on your servers, Ergo keeps them" puts "on your servers" before the claim it limits (lesson.md's own L98 entry says so: "the condition 'on your servers' before..."). l
./gate_round1.md:95:**M5. Card "HUGGING FACE" is never said** (G9; L76 repeated 2026-12-06)
./gate_round1.md:97:- **Fix** (0 spoken words): relabel the tile "DOWNLOAD SITE" (the arrow keeps "FREE DOWNLOAD"); Hugging Face stays in the description (`package.md` line 1 already names it).
./gate_round1.md:102:- **Fix** (lesson.md only): every key is pasted from the fixed lines and nothing else. Q1: "the kitchen cooks your order" / "our ten coding prompts go to its servers". Q2: "the re
./gate_round1.md:107:- **Fix** (lesson.md only): after M1-M6, re-quote every Lesson check entry from the fixed `film/script.txt`; paste the `wc -w` command and output for the main idea; give L65 ("eve
./gate_round1.md:113:- **What**: "our ten coding prompts" never says what is in them, so "they stay" reads as a count, not as your code staying in.
./gate_round1.md:114:- **Fix** (0 spoken words; the budget is full at 125): the ten cards in items 7, 11 and 16 read "OUR EXAMPLE: YOUR CODE" instead of "OUR EXAMPLE" ("code" is spoken in the fixed li
./gate_round1.md:119:- **Fix** (0 spoken words): label the two ticked rows "OUR EXAMPLE: CODE RUNS" so all three rows act on our coding prompts' own job.
./brief.json:7:  "status": "Released: weights on Hugging Face under the Amazon Ergo Open-Weights License (free of charge); also on Amazon Bedrock at $1 per million input tokens and $3 per million outp
./brief.json:39:   "text": "Two ways to use it: \"Amazon Ergo is an open weight model that you can run on Amazon Bedrock or deploy yourself using weights downloaded from Hugging Face.\"",
./brief.json:53:   "text": "Your own infrastructure or another cloud: \"You can download the weights from Hugging Face free of charge and run, quantize, or fine-tune Amazon Ergo with another cloud pro
./gate_student1.md:5:- Closed AI sends your prompts away. The video compared it to a restaurant: you hand in an order and their kitchen cooks it. Our ten coding prompts went to the closed AI's servers
./gate_student1.md:6:- Ergo is like a restaurant sharing its recipe. It's a ready-made model you download free (from Hugging Face) and run on your own servers. The ten prompts fly into your own rack a
./gate_student1.md:7:- Cooking at home means food safety is on you. Likewise, Amazon tested Ergo before release, but once it runs on your servers, the testing and the guardrails are your job. The exam
./gate_student1.md:11:- "Hugging Face": shown as a cloud tile, never explained. I'm guessing it's a download site.
./gate_student1.md:13:- "Guardrails": what are they, concretely? The fence picture doesn't tell me what they block. Quote: "and guardrails are your job."
./gate_student1.md:14:- "Ten coding prompts": whose? Why ten? It's labelled "OUR EXAMPLE", so it seems made up.
./gate_student1.md:16:- Taken on faith: "It did, before release" (Amazon tested it). No detail on how, or what it found.
./gate_student1.md:19:- Scroll-away moments: "So, what we learned: before, our ten prompts left; on your servers, Ergo keeps them..." is a repeat of what I just heard. "Want more? Subscribe, and comme
./gate_student1.md:20:- The "recipe" metaphor got confusing: "Ergo is that recipe, a ready model". A recipe and a ready model are different things.
./gate_student1.md:23:1. With a closed AI, our ten coding prompts go to the AI company's servers, and it's like ordering at a restaurant. You hand your order through the hatch and their kitchen cooks 
```
Every hit outside `gate*.md`, `gate_student*.md` and `mistakes.md` (history, kept as written) is allowed: "Hugging Face" is the source's name in `research.md`, `brief.json` and `package.md` (search and description line 1), never a drawn label; no hit is left in `beats.md`, `viewer.md`, `script.md` or `film/script.txt`.
