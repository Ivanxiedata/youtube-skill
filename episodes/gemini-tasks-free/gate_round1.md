gate: fail (3 must-fix, 2 should-fix)

> Note (writer, after the claim check): quotes in this file are the wording gated in this round, before later rounds and the claim check's fixes (`claims.md`: "free errand mode", "Chat mode", "Task mode", "must call", "fills the checkout", "three steps yours" without "our"). The final words are in `script.md` and `film/script.txt`.


# Content gate: gemini-tasks-free, round 1 (critic)

G0: pass. `viewer.md` holds only spoken lines and screen descriptions, and its spoken lines match `$RUNNER_TEMP/gemini-tasks-free/draft/script.txt` word for word (123 words; style A budget about 120-125).

## Student (round 1)

### Main idea
Google's Gemini has a "Task" mode that does errands like comparing products and filling in checkout for you, but it is built to stop and wait for your yes before it pays.

### Explain to a friend
**Chat vs Task, with the repair manual.** Gemini's Chat mode is like a repair manual: it tells you the steps, but you do them. In the video's example of buying one phone charger, I compared, checked out and paid myself, so that was 3 steps that were mine.

**Task mode, with the garage.** Task mode is like a garage, where the mechanic does the work. The video says a California garage has to call you before charging extra. In Task mode Gemini compares options and fills in the checkout itself, so my step counter stayed at 0 until the payment.

**The yes before paying.** You might expect that a tool that does the steps also makes the decisions. Google says Task mode is built to stop at the buy button and wait for me to approve. In the example I gave one yes and my step count went to 1.

**Availability.** It is free in six countries (U.S., Japan, Korea, Canada, Australia, India). The narration also says "Task mode cost a subscription", while the screen says "paid subscribers only". The title and the opening say "free".

### Can't explain / on faith / scroll away
- "Tasks in Gemini, your free errand mode in six countries" (opening): "free" and "Task mode cost a subscription" (the line while the padlock shows) contradict each other. I can't tell whether it is free or paid, or whether the subscription is a past or a present fact.
- "Task mode cost a subscription." The tense is unclear. It might mean it used to cost a subscription, or that Task mode costs more than Chat. I would scroll away here, confused.
- "Chat mode was that manual": "was" suggests Chat has changed. Does Chat mode no longer work this way?
- "Our example charger": which charger, from which shop? It is only a stand-in, but I would not know that without the label.
- "A California garage does the work, but must call you before extra costs." Why California? I have to take on faith that this is a real rule, and the video does not say which law. It is also a loose analogy, since Gemini is not a garage with a legal duty.
- "Google says it's built to stop before paying". I have to take Google's word for it. There is no evidence, no setting I can see, and no explanation of how it stops. Does it always stop? What if it makes a mistake?
- "You'd think doing means deciding": the line is abstract and I had to reread it in my head. The video never says what else Gemini decides, such as which product it picks in the compare step.
- "Three steps yours" and "one yes": the numbers are tied to this single example. I can't say if every errand has the same number of steps.
- "Errand mode": it is unclear what kinds of errands Task mode can do beyond buying. Booking? Emailing? Not covered.
- "Compares" (compares what, on what criteria, in which shops?) and "fills the checkout itself" (does it use my saved card and address? is that safe?) are both unexplained.
- The "6 countries" list is on screen only briefly, and the spoken line gives just the count. Is my country on the list? Does the "free" apply to all six?
- Closing "what we learned": a recap that just repeats the two analogies, so it is a point where I would drift away.

### Answers
**Q1. How did buying our example charger work in Chat mode, and how is that like a repair manual?**
In Chat mode I did every step myself: compared, checked out and paid, which is 3 steps that are mine. A repair manual lists the steps and you carry them out, and Chat likewise only tells you what to do.

**Q2. What does Task mode do for you, and how is that like a California garage?**
Task mode compares and fills in the checkout itself, so the work is done for you. A garage does the repair, but in California it has to call you before adding extra costs. In the same way, Task mode does the work and checks with you before the costly part, which is paying.

**Q3. In Task mode, what is left for you to do, and why doesn't Gemini doing the steps mean it decides?**
What is left is one yes before payment. Gemini doing the steps does not mean it decides, because Google says it is built to stop before paying and wait for my approval. It does the work and I make the decision on the money, like the garage calling before extra costs.

## Grades

| # | Check | Result | Note |
|---|---|---|---|
| G1 | Main idea is an insight | pass | 24 words (wc -w). It says what the viewer will think differently: in Task mode Gemini does the steps, but paying waits for your yes. No who, when or count, no absolute word. |
| G2 | Deepest true idea | pass | The "done, but not yet" gap (Gemini does the steps but not the decision to pay, row 7 "designed to") is already the main idea's second half. Rows 14/14b (mistakes; some sites hand the last click back) are limits, not a deeper idea that fits 60 s. |
| G3 | The student got it | **must-fix (M2)** | The main idea matches. Q1 and Q3 are answered in full. Q2's key part "it was a subscription before, now free in six countries" is missing from the student's Q2 answer, and the notes flag that same line ("Task mode cost a subscription") as contradicting "free" and as a scroll-away moment. Every other key part is spoken: "A repair manual lists steps; you do them.", "you compared, checked out, paid", "three steps yours", "A California garage does the work,", "it compares and fills the checkout itself", "but must call you before extra costs.", "Google says it's built to stop before paying, for your yes.", "one yes before paying", "You'd think doing means deciding". |
| G4 | Questions worth asking | **must-fix (M2)** | Q2 ("What does Task mode do for you, and how is that like a California garage?") does not ask for its key's price part (subscription before, free now) (L60, repeated 2026-11-29). Q1 and Q3 are how/why questions and ask for every part of their keys. |
| G5 | Shown, not asserted | pass | Q1: three boxes turn coral "YOU" while the counter goes 1, 2, 3 (items 9-10). Q2: the same strip turns teal "GEMINI" while the counter stays at 0 (item 15), set against item 10; padlock (item 11) vs "FREE IN 6 COUNTRIES" (item 2). Q3: the without-picture, the robot pressing BUY on its own, crossed out (item 16), then PAY waiting amber until YES (items 17-18). |
| G6 | Why it matters | pass | It says what changes: Gemini compares and fills the checkout itself, and the one step left to you is the yes (rows 3-5, 7). Every part is spoken. After fix M2, rewrite the "Task mode cost a subscription" wording to the new line 5 (L72). |
| G7 | Misconception | pass (should-fix S2) | The wrong belief is said out loud and corrected in the same line. Its wording is broader than the correction (see S2). |
| G8 | No faith steps | **must-fix (M1)** | The hook states Google's design claim as fact: "is built to stop before paying until you say yes", with no "Google says". Line 8 and the takeaway credit it, the hook doesn't (L69, repeated 2026-11-27: "every line stating a maker's surprising result says aloud whose claim it is", "in the hook too"). The other core steps have their reasons: the manual "lists steps; you do them", and the garage "must call you". |
| G9 | Every line serves | **must-fix (M1, M3)**, should-fix (S1) | M1: line 1 names "Gemini", the product the feature lives in, with no kind word and no maker (L67, repeated 2026-11-27/28). M3: the hedge "built to stop before paying" never states its other case (pre-approval, row 7), and the student asks "Does it always stop?" (L67: "every hedge says its other case or is cut"; the 2026-11-29 repeat requires a hedge to name who decides). S1: "Chat mode was that manual" reads as if Chat mode has changed (student). Scroll-away moments in the body: 1 (line 5). Each body line serves Q1, Q2 or Q3. |
| G10 | True main idea | pass | The takeaway keeps "before paying" and "Google says", in that order (L98), and stays in steps, the meter's unit. "Three steps yours" and "one yes" are labelled "OUR EXAMPLE" on every card. After M3, "one yes before paying" is still true, because a pre-approval is your yes given ahead. Re-read the takeaway after the fix anyway (L66). |
| G11 | Carry-over limits | pass | The garage rule is stated as law ("must"), the Gemini stop as Google's design ("Google says it's built to"), which matches research.md's "where the analogy stops". The pre-approval case is M3 (open lesson L67). The student's "what if it makes a mistake?" (row 14) asks for more than the length can hold (wish rule). |
| G12 | Lessons | **must-fix (M1, M2, M3)** | L69 (hook uncredited), L67 (Gemini with no kind word or maker; hedge with no other case), L60 (Q2 does not ask for every key part). The other open `check: gate` lessons are met: L3 (story before and now), L58, L59, L61-L66, L68, L70-L72, L74 (all Lesson check quotes grep against the current draft), L76, L77, L84, L89, L95-L98. L71 is met because "1 CHARGER" is said as "our example charger" and the counters count the spoken steps. |
| G13 | A story everyone knows | pass | The before is in the story's own words: "A repair manual lists steps; you do them." The now is too: "A California garage does the work, but must call you before extra costs." The takeaway carries both. The garage's call before extra costs maps to the stop before paying. Facts: rows S1-S4. "Why California?" asks for more than the length can hold (wish rule): the line says the rule is California's. |

## Fixes

Budget: 123 words now. The fixes below total 125, inside 120-125.

### M1: line 1, the hook (must-fix; G8, G9, G12: L69, L67)
- **What:** "Tasks in Gemini, your free errand mode in six countries, is built to stop before paying until you say yes." states Google's design ("designed to", row 7) as fact, with no maker named. "Gemini" also never gets a kind word or its maker, the first time or later.
- **Fix:** replace line 1 with "Google built Tasks, the Gemini app's free errand mode in six countries, to stop before paying for your yes." (19 words, was 20; net -1). This credits the design to its maker, gives Gemini its kind word ("app") and its maker, and uses line 8's own words ("for your yes", L76). Re-score it with `hookscore.py` (L33), re-sync viewer.md items 1-4 to the new words, and update lesson.md's L69 and L76 entries ("the hook carries 'built to'"; "until you say yes" is gone).
- **Rule:** The product's maker is credited in the hook for any design claim, and the app a feature lives in gets its kind word and maker in line 1.

### M2: line 5 and Q2, the before and now of who could use Task mode (must-fix; G3, G4, G9, G12: L60)
- **What:** "Task mode cost a subscription." has an unclear tense next to the hook's "free". The student couldn't tell whether Task mode is paid or free now, marked the line as a scroll-away moment, and dropped the price part from its Q2 answer. Q2 never asks for that part either.
- **Fix:** (a) replace line 5 with "Task mode was for paid subscribers." (6 words, was 5; net +1), matching item 11's "PAID SUBSCRIBERS ONLY". (b) Rewrite Q2 as "What does Task mode do for you, how is that like a California garage, and what changed in who can use it?" Its key keeps "only for paid subscribers before, now free in six countries", tied to line 5 and the hook. (c) Rewrite lesson.md's Why it matters, the L60 and L77 entries and Q2's key with the new line 5's words.
- **Rule:** A before line about price or access says its time ("was ... before") in the same line, and a key part the question doesn't ask for is either asked or cut from the key.

### M3: line 8, "built to stop" with no other case (must-fix; G9, G11, G12: L67)
- **What:** "Google says it's built to stop before paying, for your yes." is a hedge with no other case. Row 7 says "confirmation or pre-approval", and the student asks "Does it always stop?"
- **Fix:** in line 8, replace "built to stop before paying, for your yes." with "built to stop before paying for your yes or pre-approval." (net +2). It names who decides in both cases: you. Item 17's card becomes "WAITS FOR YOUR YES OR PRE-APPROVAL" (exactly this label, L71). Update lesson.md's Q3 key and its Misconception, L63 and L64 quotes. The takeaway's "one yes before paying" stays true, because a pre-approval is your yes given ahead.
- **Rule:** When a maker's safeguard has a documented other case (pre-approval, always allow), the line that states the safeguard names it and who decides.

### S1: line 4, "Chat mode was that manual" (should-fix; G9)
- **What:** The past tense suggests Chat mode no longer works this way (student). Chat mode still only answers. What changed is that Task mode is free.
- **Fix:** replace line 4 with "Chat mode is that manual: for our example charger, you compare, check out, pay." (net 0). The verbs then match the boxes' labels in items 9-10. Re-quote lesson.md's Q1 key, the counted-example paragraph and the L3 and L60 entries.
- **Rule:** Use past tense only for what has stopped being true; a mode that still exists is described in the present.

### S2: line 8, the misconception "doing means deciding" (should-fix; G7, G9)
- **What:** "You'd think doing means deciding" is broader than its correction, which covers only paying. Gemini does decide other things (what to compare, follow-up questions, row 5). The student found the line abstract and asked what else Gemini decides.
- **Fix:** in line 8, replace "You'd think doing means deciding;" with "You'd think it decides to pay;" (net +1). Pay for it in line 7: "it compares and fills the checkout itself." becomes "it compares, fills the checkout itself." (net -1). Rewrite Q3 as "... why doesn't Gemini doing the steps mean it decides to pay?", and update its key and lesson.md's Misconception and L63 entries. Line 8 with M3 and S2: "You'd think it decides to pay; Google says it's built to stop before paying for your yes or pre-approval." (18 words.)
- **Rule:** Word the misconception as narrowly as the line that corrects it (L89).

Net words: M1 -1, M2 +1, M3 +2, S1 0, S2 +1 -1 = +2, so 125 words.
Before the round-2 student runs: grep lesson.md (keys, Why it matters, Lesson check, Misconception) for every removed word ("Tasks in Gemini, your", "is built to", "until you say yes", "cost a subscription", "was that manual", "compared, checked out, paid", "doing means deciding", "compares and fills") (L74). Recount "(N words)" with `wc -w`, and update the round label to round 2.
