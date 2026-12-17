gate: fail (6 must-fix, 0 should-fix)

Critic, round 1 (full gate). G0 passes: `viewer.md`'s spoken lines equal `film/script.txt` (`diff` of the Spoken section against the script's non-blank lines printed nothing), and `viewer.md` holds no notes, lesson ids or rows.
Counts: `wc -w film/script.txt` = 124; `awk 'NF{print NF}'` = 16 15 15 13 27 28 10; per sentence (split on . ? !) = 16 11 4 15 13 8 19 15 13 2 8; main idea = 20. After all fixes below: `wc -w` = 125 (awk 16 12 15 13 30 29 10; sentences 16 8 4 15 13 10 20 16 13 2 8), inside style A's 120-125.

## Student notes and answers (verbatim, `gate_student1.md`)

# Student notes, round 1

## 1. Main idea
OpenAI says its new ChatGPT voice model, GPT Live, listens while it talks like a phone call, so it can wait for you to finish your thought, while the older Advanced Voice treated any silence as "your turn" like a walkie-talkie.

## 2. Ideas learned
**Walkie-talkie turns.** With walkie-talkies only one person talks at a time, and you say "over" to hand the turn to the other person.

**Advanced Voice (the older model).** OpenAI says it works in turns, and your silence counts as its "over". The example: you say "plan dinner" and pause to think. It takes the pause as your turn ending and starts answering. Your "no nuts" arrives after its answer has started, so it gets ignored (the chip turned grey).

**GPT Live (the new model).** OpenAI says it listens while it talks, like a phone call where both sides can be heard at once. In the same example, it hears "plan dinner", stays quiet through the pause, waits for "no nuts", then answers with both in mind.

## 3. Things I couldn't explain, took on faith, or would scroll away from
- "GPT Live needs silence?" card: confusing. The spoken line "You'd think GPT Live needs silence" is odd, since the video had just said it listens while it talks. I wasn't sure what the "you'd think" was setting up.
- "It listens while it talks, so you can pause": I took on faith how it tells a pause for thinking from being done. The video never says how it decides to wait. It just says it does.
- "Waits for no nuts": how does it know "no nuts" is coming? It can't. I took on faith that it waits somehow, and I'm not sure for how long.
- Every claim is "OpenAI says". I can't tell if it's tested or just a company claim.
- Is it the same app, ChatGPT voice mode, just a newer model? Is it available to me now? Not said.
- Unclear whether GPT Live can also be interrupted, or whether I can talk over it.
- "Advanced Voice" and "GPT Live" are names I had to take as given. I'm not sure when each is the one I'd get.
- The "over" stamp and the phone line are neat, but the line "Advanced Voice takes silence as 'over'" is repeated a lot. I'd scroll at the "What we learned" recap, which repeats the same walkie-talkie and phone points a third time.
- The spoken "G P T Live" spelled out is slightly clunky.
- The ending "Subscribe, and comment" is a skip moment.
- No numbers in the video except "60 seconds".

## Answers to the 3 questions
1. On a walkie-talkie, saying "over" tells the other person it's their turn. For Advanced Voice, your silence does that job: when you stop talking it counts as "over". It takes turns, with you talking, then it, then you, never both at once.
2. Pausing after "plan dinner" can cost you your follow-up: Advanced Voice may start answering during the pause, so your "no nuts" comes too late and gets ignored. With GPT Live, it stays quiet through the pause and waits for "no nuts" before answering.
3. Because, per OpenAI, GPT Live listens while it talks, so a pause doesn't mean you're finished. It is like a phone call, where both sides can be heard at the same time.

## G1-G13

| # | Check | Result | Fix |
|---|---|---|---|
| G1 | Main idea is an insight | pass: 20 words (`wc -w`), says what the viewer can now do (pause and be waited for), no absolute word, names GPT-Live, not its category. Rewritten anyway by M1. | M1 |
| G2 | Deepest true idea | **must-fix**: row 9 ("continuously processes input while generating output. The model can **therefore** make interaction decisions many times per second: whether to speak, continue listening, pause") against row 8 ("turn detection is based on silence") gives the deeper idea: the end of your turn is no longer a silence rule, GPT-Live decides it, so a pause isn't its "over". It fits the length (M1, net +2). | M1 |
| G3 | The student got it | pass: main idea matches; Q1, Q2, Q3 answered with every key part; every key part is spoken (ticked: line 2 "one person talks at a time. "Over" means "your turn."", line 3 "works in turns: silence is its "over."", line 4 "you pause, and it can answer before "no nuts."", line 5 "waits for "no nuts."", "OpenAI says G P T Live listens while it talks", "like a phone"). The student's "how it tells a pause from done" is graded under G8 (the spoken reason does not reach the pause), its "gets ignored" under G5/G12 (M3). | M1, M3 |
| G4 | Questions worth asking | pass: Q1 asks how Advanced Voice takes turns and for the walkie-talkie part, Q2 what changes, Q3 why and the device; no key holds a takeaway line or another question's answer. After M1, Q3's key takes "and decides to wait" (Q3 already asks why it waits). | M1 (re-paste) |
| G5 | Shown, not asserted | **must-fix** (with G12, L123): item 12's "NO NUTS" chip "turns grey" (and item 18 repeats "the grey "NO NUTS" chip"), drawing "your no nuts is lost", which no row says; the student answered Q2 "so your "no nuts" comes too late and gets ignored (the chip turned grey)". Otherwise Q1 (items 9-10), Q2 (12 vs 16) and Q3 (14-15) each have a working picture. | M3 |
| G6 | Why it matters | **must-fix** (L72 repeated 2026-12-03): Why it matters ends "What changes: you can pause to think in the middle of a request, and the rest of it ("no nuts") is still heard.", a paraphrase: "to think", "in the middle of a request", "the rest of it", "is still heard" are never spoken; the L62 entry ticks the same paraphrase "from lines 4-5" and the L72 entry says "every part ... is a quoted line". | M4 |
| G7 | Misconception | **must-fix** (L89): "You'd think G P T Live needs silence." names no step (needs silence for what?); the student: "I wasn't sure what the "you'd think" was setting up", a scroll-away moment. The step the main idea changes is taking silence as "over". | M1 |
| G8 | No faith steps | **must-fix** (L64): "listens while it talks, like a phone, so it waits for "no nuts."" gives a reason that does not reach the result: during your pause GPT-Live is not talking, so "listens while it talks" alone doesn't say why the pause isn't its "over". The sources give the link (row 9's "therefore ... decisions ... whether to speak, continue listening, pause"). The student: "I took on faith how it tells a pause for thinking from being done." | M1 |
| G9 | Every line serves | **must-fix** (L124 repeated 2026-12-15): `research.md`'s story table row S2 ("talking turns off your receiver") is neither drawn nor said, and the narrowing list keeps it out of the voice on purpose; it must leave the table. Kind words, one verb per act, sentence lengths (max 19) and on-screen tags pass; scroll-away moments in the body: 2 (line 5's belief, the recap), not over 2. | M5 |
| G10 | True main idea | **must-fix** (L66, L100): the takeaway's before side "like a walkie-talkie, Advanced Voice takes silence as "over," OpenAI says." carries no before word, so it is heard as a voice you may still get today (the student: "I'm not sure when each is the one I'd get"); `lesson.md`'s L66 entry lists "Advanced Voice" as the before among "the main idea's conditions", a before-side word. Credits sit after each claim (L98 met). | M2 |
| G11 | Carry-over limits | **must-fix** (L101): stop 2 ("on GPT-Live, the model on the other end decides when to speak") is drawn only as a screen-headed figure at the end of the phone line, a mapping, never as a difference and never said. Stop 1 passes (item 10, "UNLIKE A WALKIE-TALKIE: ..."). | M1 |
| G12 | Lessons | **must-fix**: L64, L89, L101 (M1); L66, L100 (M2); L123 (M3); L62, L72 (M4); L124 (M5); L74 (M6: the sweep record's cut list was not built from a diff, and the removed words "listening" (from "keeps listening"), "before" and "you" (from "pause before you finish") and "and" (line 2, per `beats.md` line 19) were never grepped alone). Every other Lesson check entry ticked against the script: true (L3, L58 = 20, L60, L61, L63, L65, L67, L68, L69, L70, L71, L76, L77, L84, L95, L98, L114, L115, L116, L117, L120; n/a entries valid). | M1-M6 |
| G13 | A story everyone knows | pass: walkie-talkie before in story words (line 2), phone in the now line (line 5), both in the takeaway; rows S1, S3, S4. | - |

## Must-fix

### M1. Line 5: a vague belief, and a reason that doesn't explain the wait (G2, G7, G8, G11, G12: L64, L89, L101)
- **What** (must-fix): line 5, "You'd think G P T Live needs silence. OpenAI says G P T Live listens while it talks, like a phone, so it waits for "no nuts."" The belief has no object, and "listens while it talks" never says why a pause isn't its "over"; analogy stop 2 (the model decides when to speak) is never said or drawn as a difference. Main idea and Q3's key rest on the same gap.
- **Fix**: replace line 5 (27 words) with: "You'd think G P T Live takes silence as "over." OpenAI says G P T Live listens while it talks, like a phone, and decides to wait for "no nuts."" (30 words; sentences 10 and 20 by `wc -w`; the belief keeps the subject G P T Live, L120; "decides" from row 9, "wait" from row 10). Net +3. Pay in line 2: "Here's how, with a walkie-talkie: one person talks at a time." (11) -> "On walkie-talkies, one person talks at a time." (8), net -3. In the same edit: item 5's card "HERE'S HOW, WITH A WALKIE-TALKIE" -> "ON WALKIE-TALKIES"; item 13's card -> "GPT-LIVE TAKES SILENCE AS "OVER"?"; item 16's label -> "UNLIKE A PHONE: GPT-LIVE DECIDES TO WAIT FOR "NO NUTS"" (stop 2 as a difference); main idea -> "GPT-Live listens while it talks and decides to wait through your pause, OpenAI says, where Advanced Voice takes silence as "over"." (21 words by `wc -w`; add "older" before "Advanced Voice" if M2 takes it, 22); Q3's key -> "OpenAI says G P T Live listens while it talks, like a phone, and decides to wait" (line 5); Q2's key -> "decides to wait for "no nuts."" (line 5); Misconception, L3, L63, L64, L89, L120 entries, `beats.md` rows 4, 12-15 and `package.md`/`script.md` re-quoted; research.md stop 2 quotes item 16.
- **Rule**: A "so" that gives the now's reason names the step that causes the result (it decides to wait), not only what the tech does at another moment (listens while it talks); the wrong belief names that same step ("takes silence as "over"").

### M2. The takeaway's before side has no before word (G10, G12: L66, L100)
- **What** (must-fix): line 6, "like a walkie-talkie, Advanced Voice takes silence as "over," OpenAI says." Nothing marks Advanced Voice as the older voice, so the recap reads as two current options; `lesson.md`'s L66 entry names "Advanced Voice" (a before-side word) among the main idea's conditions.
- **Fix**: line 6's first sentence -> "So, what we learned: like a walkie-talkie, older Advanced Voice takes silence as "over," OpenAI says." (16 words, net +1; "older" is line 3's own word, L76). Item 19's card line 1 -> "OLDER ADVANCED VOICE TAKES SILENCE AS "OVER"". In `lesson.md`'s L66 entry, drop "and "Advanced Voice" as the before" so the conditions are only "OpenAI says"; re-tick L98 and L100 against both takeaway sentences. Budget with M1: 124 + 3 - 3 + 1 = 125 (`wc -w` on the fixed script).
- **Rule**: The takeaway's before side carries a before word ("older", "as before") even when the before has its own product name.

### M3. The grey "NO NUTS" chip draws a loss no row says (G5, G12: L123)
- **What** (must-fix): viewer.md item 12 "... comes after the answer has already started, and turns grey" and item 18 "the grey "NO NUTS" chip"; `beats.md` shot 11 the same. Row 8 says only that a pause "could be mistaken for the end of turn" (an answer too early); the narrowing list says OpenAI never says Advanced Voice couldn't hear you. The student learned "gets ignored".
- **Fix**: item 12 -> "The person's second chip, "NO NUTS", arrives after the amber answer has already started; the plate in the answer bubble has no "NO NUTS" tick." Item 18 -> "the "NO NUTS" chip arriving after the amber answer bubble started". Same in `beats.md` shots 11 and 17 and the L70/L116/L123 entries. 0 spoken words.
- **Rule**: A before picture draws only the cost its row says (an early answer), never a further loss (an ignored request) a viewer will read into a colour.

### M4. Why it matters paraphrases (G6, G12: L62, L72)
- **What** (must-fix): `lesson.md`'s Why it matters ends with the unspoken "What changes: you can pause to think in the middle of a request, and the rest of it ("no nuts") is still heard."; the L62 entry quotes it as from lines 4-5; the L72 entry says every part is quoted.
- **Fix**: replace that sentence with quoted lines: "What changes: "so you can pause" (line 1), and G P T Live "decides to wait for "no nuts."" (line 5)." Re-quote the line-5 sentence there after M1; the L62 entry quotes the same two spoken parts; L72 entry stays true after that. 0 spoken words.
- **Rule**: none (L72 covers it).

### M5. Story table row S2 is never drawn (G9, G12: L124)
- **What** (must-fix): `research.md` story table row S2 ("talking turns off your receiver"), which the narrowing list keeps out of the voice, so `viewer.md` never draws it.
- **Fix**: move S2 out of the story table into "Left out" ("S2, the walkie-talkie's receiver off while talking: OpenAI never says Advanced Voice couldn't hear you, row 8 only"), and update the narrowing line that cites it. 0 spoken words.
- **Rule**: A story fact kept out of the voice on purpose leaves the story table in the same edit and goes in "Left out" with its reason.

### M6. Sweep record misses removed words (G12: L74)
- **What** (must-fix): `lesson.md`'s sweep record greps "keeps listening", "before you finish", "keeps", "finish", "too", "silence too", but not the removed words "listening", "before", "you" and line 2's "and" alone, and shows no `diff` its cut list came from (L74 repeated 2026-12-14, 2026-12-15).
- **Fix**: for round 2, build the cut list with `diff` of every file the round edits (script, `viewer.md`, `lesson.md`, `beats.md`, `research.md`, `package.md`, `script.md`); grep every removed span whole and every removed word alone, `grep -rinw` over the whole folder, printed from the same string it runs; this round's spans include "Here's how", "needs silence", "so it waits", "turns grey", "grey", "is still heard", "in the middle of a request" and S2's row text. 0 spoken words.
- **Rule**: none (L74 covers it).

## Should-fix
None. Wishes not graded (beyond the length or in the description): how GPT-Live tells a pause from done in detail, whether claims are tested (preference test, row 13), availability and plans (rows 1, 3, 14), cutting in (row 11); "G P T" spelled out and the close are voice and brand.
