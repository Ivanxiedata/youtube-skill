gate: pass (1 should-fix)

> Note (writer, after the claim check): quotes in this file are the wording gated in this round, before later rounds and the claim check's fixes (`claims.md`: "free errand mode", "Chat mode", "Task mode", "must call", "fills the checkout", "three steps yours" without "our"). The final words are in `script.md` and `film/script.txt`.


# Content gate: gemini-tasks-free, round 3 (critic, re-gate, last round)

G0: pass. `viewer.md` holds only spoken lines and screen descriptions, with no notes, lesson ids, rows or shot numbers. Its spoken lines match `$RUNNER_TEMP/gemini-tasks-free/draft/script.txt` word for word (diff: one trailing blank line only). The draft is 124 words (`wc -w`), inside style A's 120-125. Line 1 is 20 spoken words, so it is not over evaluator row 8 / L46's limit.

## Student (round 3)

### Main idea
Google's Gemini app now lets everyone in six countries use "Task mode", where Gemini does the shopping steps for you, but it is built to stop and wait for your yes before it pays.

### Explain to a friend
**Chat vs Task, the manual.** Chat mode in Gemini is like a repair manual: it tells you the steps and you do them. In the video's example of buying one phone charger, you compare, check out and pay yourself, so that is 3 steps that are yours.

**Task mode, the garage.** Task mode is like a garage doing the repair while you wait. Gemini compares options and fills in the checkout itself, so your step count stays at 0 until the payment. It used to be only for paid subscribers, and now it is free in six countries (U.S., Japan, Korea, Canada, Australia, India).

**The stop before paying.** You might expect the robot to just press BUY. Google says it is built to stop and wait for your yes, or a pre-approval (a yes you give ahead of time). The video compares this to a California garage, which must call you before it does extra work that costs more. So in Task mode you have 1 yes left, at the payment.

### Can't explain / on faith / scroll away
- "Free errand mode in six countries": the six countries are listed on screen, but I could not say what "errand" covers beyond shopping. Only one example is shown, a charger.
- "Built to stop before paying for your yes" (opening line): confusing wording, I had to reread it in my head. "Paying for your yes" sounds like money is involved.
- "Pre-approval": the screen says "your yes, given ahead". I can't tell how or when I give it, or whether it is a setting. It also seems to mean Gemini might pay without asking again.
- "Google says": the claim that it stops is taken on faith. Nothing shows it, and the video does not say what happens if it fails.
- "A California garage ... must call you before extra costs": I took this on faith. The video does not say why California or what the rule is. It is also not clear how it maps to Gemini, since the garage's call is about extra costs and Gemini's stop is about the payment.
- "Task mode was for paid subscribers": which plan or price is not said. I also can't tell whether "free" now means free for everyone in those countries.
- "Fills the checkout itself": does it enter my card and address? Which shop? Not explained.
- "Your steps 3" and "your steps 1": clear for the charger only. "Our example" is repeated a lot.
- "Compare" is not specific: compare what, prices or sellers?
- Scroll-away moments: the opening line "built to stop before paying for your yes", which is dense. The "What we learned" recap (the left/right cards), because it repeats what I just heard. The "Want more? Subscribe..." ending.

### Answers
**Q1.** In Chat mode, buying the example charger is three steps that you do yourself: compare, check out, then pay. Gemini only answers in the chat. That is like a repair manual, which lists the steps and leaves you to do them under the car. The counter reads 3.

**Q2.** Task mode does the work for you. It compares and fills the checkout itself, so your step count stays at 0 for those parts. That is like a California garage, where a mechanic does the repair while you sit in the waiting room, but must call you before extra costs. What changed is who can use it. Task mode used to be only for paid subscribers, and now it is free in six countries (U.S., Japan, Korea, Canada, Australia, India).

**Q3.** What is left for you is one yes before paying. That yes can also be a pre-approval, which is your yes given ahead of time. Gemini filling the checkout is not the same as deciding to pay, because Google says it is built to stop at the BUY button and wait for you. Filling in a form is just preparing. The garage's call works the same way: the mechanic does the work, but the call asks you before the costly step, and you give the go-ahead. I can't say why filling the form doesn't count as deciding. I only know what Google says.

## Grades

Re-gate mode. I re-checked every round-2 fail (M1-M3, S1) and every changed line (line 1, viewer.md items 2-4 and 18, and lesson.md's Q3, Picture lines, Why it matters, Q2 key and the L60, L67, L69 and L74 entries). G1, G2, G3 and G10 were run in full. Every quoted string in lesson.md was checked against viewer.md by script: apart from the grep lists of cut words, the source quotes ("designed to", "Always allow", "critical steps") and the misconception's belief, all of them are in the current lines.

| # | Check | Result | Note |
|---|---|---|---|
| G1 | Main idea is an insight | pass | "In Chat mode Gemini answers and the steps are yours; in Task mode it does them, built to stop before paying for your yes." This is 24 words (`wc -w`; lesson.md's "(24 words)" is right). It says what the viewer will think differently. It has no who, when or count, and no absolute word or superlative. |
| G2 | Deepest true idea | pass | The "done, but not yet" gap (it fills the checkout but does not decide to pay; row 7, "designed to ... confirmation or pre-approval before clicking Buy") is the main idea's second half. Rows 14 and 14b (mistakes; some sites hand the last click back) are limits, not a deeper idea that fits 60 s. |
| G3 | The student got it | pass | Main idea: the student's sentence carries the core claim, "Gemini does the shopping steps for you, but it is built to stop and wait for your yes before it pays". It leaves the Chat half out of that sentence, but gives it in full in its explanation and in Q1 ("three steps that you do yourself"), so the idea matches. Q1 is complete. Q2 is complete: garage, "compares and fills the checkout itself", "used to be only for paid subscribers, and now it is free in six countries". Q3 is complete: "one yes before paying", pre-approval as "your yes given ahead", "Google says it is built to stop", and the garage's call before the costly step (round 2's M2 is fixed). "I can't say why filling the form doesn't count as deciding. I only know what Google says" comes after the student correctly repeated the spoken, credited reason. The sources give nothing beyond Google's design (row 7), so the wish rule applies, as in round 2. Re-tick of every key part against the draft: Q1 "A repair manual lists steps; you do them.", "Chat mode is that manual: for our example charger, you compare, check out, pay.", "three steps yours"; Q2 "A California garage does the work,", "it compares, fills the checkout itself.", "Task mode was for paid subscribers.", "Tasks in Gemini, Google's AI app: free errand mode in six countries"; Q3 "one yes before paying", "Google says it's built to stop for your yes, or pre-approval.", "but must call you before extra costs." Every part is spoken. Grepping lesson.md for round 2's cut words ("Google's free errand mode", "is built to stop", "until you say yes", "PAID SUBSCRIBERS ONLY") finds them only in the L74 grep list. |
| G4 | Questions worth asking | pass | Round 2's M2 is fixed: Q3 now asks "and how is that like the California garage's call?", so it asks for every part of its key. Q1 asks for the manual and Q2 for the garage and the price change. All three are how/what-changes questions. |
| G5 | Shown, not asserted | pass | Q1: items 9-10, three coral "YOU" boxes with the counter at 1, 2, 3. Q2: item 15, teal "GEMINI" with the counter staying at 0, against item 10; item 11's padlock against item 2's "FREE IN 6 COUNTRIES". Q3: item 13 (the garage's call), item 16 (BUY on its own, crossed out), items 17-18 (PAY waits amber, then YES, counter at 1). |
| G6 | Why it matters | pass | lesson.md's Why it matters is re-synced to the new line 1 ("in Google's AI app, is a free errand mode in six countries"). Every part is spoken in lines 1, 4, 5, 7 and 8 and in the takeaway. |
| G7 | Misconception | pass | "You'd think it decides to pay;" is said out loud and corrected in the same line. It is worded as the step (who decides to pay), not an end state (L89). |
| G8 | No faith steps | pass | Line 1 keeps the maker ("Google's") in the sentence with "built to". Line 8 and the takeaway say "Google says" (L69). The student's "Google says ... taken on faith" is the wish rule: the claim is credited, and the sources give only Google's design. |
| G9 | Every line serves | pass, should-fix (S1) | Round 2's M1 is fixed: line 1 gives Gemini its kind word and maker ("Google's AI app") and Tasks its kind word ("errand mode") (L67). Round 2's S1 is fixed: item 18 carries exactly the label the fix named, "PRE-APPROVAL = YOUR YES, GIVEN AHEAD", with no condition the voice doesn't say (L71), and the student now glosses pre-approval correctly. S1 (new, on the changed line 1): "before paying for your yes" can be heard as paying money for a yes. The student says so ("'Paying for your yes' sounds like money is involved"). Body scroll-away moments: 1 (the recap); the opening line and the closing ask are exempt. |
| G10 | True main idea | pass | Takeaway: "Chat's the manual, three steps yours; Task mode's the garage, one yes before paying, Google says." It keeps "before paying" and "Google says". It counts steps, the unit the meter closes on, and items 19-21 carry "OUR EXAMPLE" (and "GOOGLE SAYS" on item 21). A pre-approval is your yes given ahead, now said on screen, so "one yes" stays true (row 7). The main idea's "built to" carries Google's "designed to". Neither claims more than research.md supports. |
| G11 | Carry-over limits | pass | The garage's rule is law ("must", "in California"); Gemini's stop is Google's design ("Google says it's built to"), which matches research.md's "where the analogy stops". The student's worry that "the garage's call is about extra costs and Gemini's stop is about the payment" was answered in its own Q3 ("the call asks you before the costly step"): both ask before money beyond what you agreed to is spent (S3, row 7). |
| G12 | Lessons | pass | Round 2's M3 is fixed: Q2's Picture quotes "TASK MODE WAS: FOR PAID SUBSCRIBERS" and Q3's quotes "WAITS FOR YOUR YES OR PRE-APPROVAL" and "PRE-APPROVAL = YOUR YES, GIVEN AHEAD", all matching items 11, 17 and 18. The round label says round 3. The L74 grep list holds round 2's cut words. The L60 and L67 entries quote the new line 1 exactly. L3, L58-L72, L74, L76, L77, L84, L89 and L95-L98 are met as listed. L78, L81, L92, L93 and L97 are n/a, correctly. |
| G13 | A story everyone knows | pass | Before, in the story's words: "A repair manual lists steps; you do them." Now: "A California garage does the work, but must call you before extra costs." The takeaway carries both. Facts: rows S1-S4. |

## Fixes

Budget: 124 words now. With the fix below it stays at 124 (net 0).

### S1: line 1, "before paying for your yes" reads as paying money for a yes (should-fix; G9)
- **What:** "Tasks in Gemini, Google's AI app: free errand mode in six countries, built to stop before paying for your yes." Round 2's fix put "for your yes" after "paying", so it can be heard as the thing paid for. The round-3 student had to reread it: "'Paying for your yes' sounds like money is involved." Its main idea still came out right, so this is a should-fix, not a G3 fail.
- **Fix:** replace line 1 with "Tasks in Gemini, Google's AI app: free errand mode in six countries, built to stop for your yes before paying." This is still 20 words (net 0; the script stays at 124). "stop for your yes" is line 8's own phrase (L76).
  - Re-score the line with `hookscore.py` (L33).
  - Re-sync viewer.md item 3 to (while "built to stop") and item 4 to (while "for your yes before paying.").
  - In lesson.md, reorder the main idea the same way, "... in Task mode it does them, built to stop for your yes before paying." (24 words), and the L76 entry's quote of line 1.
  - Add "stop before paying for your yes" to the L74 grep list and grep lesson.md for it (L74).
  - If the writer leaves it, the gate still passes.
- **Rule:** In a "stop before X for your Y" line, put the yes next to the stop ("stop for your yes before paying"), never after a verb it can be read as the object of.
