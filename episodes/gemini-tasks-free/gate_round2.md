gate: fail (3 must-fix, 1 should-fix)

> Note (writer, after the claim check): quotes in this file are the wording gated in this round, before later rounds and the claim check's fixes (`claims.md`: "free errand mode", "Chat mode", "Task mode", "must call", "fills the checkout", "three steps yours" without "our"). The final words are in `script.md` and `film/script.txt`.


# Content gate: gemini-tasks-free, round 2 (critic, re-gate)

G0: pass. `viewer.md` holds only spoken lines and screen descriptions. Its spoken lines match `$RUNNER_TEMP/gemini-tasks-free/draft/script.txt` word for word; the only difference is one trailing blank line. The draft is 124 words (wc -w), inside style A's 120-125.

## Student (round 2)

### Main idea
Google's Gemini now has a free "Task" mode in six countries that does an errand like shopping for you, but it is built to stop and wait for your yes before it pays, unlike plain Chat mode where you do every step yourself.

### Explain to a friend
**Chat mode is like a repair manual.** A manual only lists steps and you do them yourself. In Chat mode, for the example of buying one phone charger, Gemini answers questions, but you compare the options, check out and pay. That is three steps, all yours.

**Task mode is like a California garage.** A garage does the work for you, but it has to call you before adding extra costs. In Task mode, Gemini compares chargers and fills in the checkout itself, so your step count stays at zero until the end. It used to be only for paid subscribers. Now it is free in six countries (U.S., Japan, Korea, Canada, Australia, India).

**It doesn't pay on its own.** You might expect it to press "buy" by itself. Google says it is built to stop and wait for your yes, or a pre-approval you gave earlier. You tap yes, and that is your one step.

### Can't explain / on faith / scroll away
- "Errand mode": I only get what it means from the shopping example. Does it do things besides shopping?
- "Pre-approval": what is it? How do I set it up? Is it a setting I turn on, or something I say in the request? The video never says.
- "Google says it's built to stop": I have to take this on faith. The video says it twice with "Google says" but gives no reason or proof, and doesn't say what happens if the stop fails.
- "California garage ... must call you before extra costs": I took this on faith too. It is shown as a rule (the screen says "In California"), but I don't know why California, or whether the rule is real. It also isn't clear why this matters to a Gemini user.
- "Task mode was for paid subscribers": which plan, and what does it cost? What changed to make it free?
- "Free in six countries": does free mean fully free, or limited use? Is it free for any account?
- "Three steps yours" vs "one yes": the counts come from "our example" with one charger. A bigger errand might differ, and the video doesn't say.
- "Checks out" and "fills the checkout": does Gemini have my card details? How does it get my address and card? Not explained.
- The charger: which charger, and which stores does Gemini compare? Unexplained.
- Scroll-away moments: "Here's how, with a car repair." The car analogy feels like a detour from phones and chargers. "A repair manual lists steps; you do them." is slow, and the manual and garage comparisons take up the middle. The intro line "built to stop before paying until you say yes" is a long sentence to follow.

### Answers
**Q1.** In Chat mode, buying the example charger means you do three steps yourself: compare options, check out and pay. Gemini only answers in the chat. This is like a repair manual, which lists the steps but leaves you to do them all.

**Q2.** Task mode does the work for you: it compares chargers and fills in the checkout itself. This is like a California garage, which does the repair but has to call you before any extra costs. What changed is who can use it. It was only for paid subscribers, and now it is free in six countries.

**Q3.** What is left for you is the final yes (or a pre-approval you gave earlier) before paying, which is one step. Filling the checkout does not mean Gemini decides to pay, because Google says Task mode is built to stop at the buy button and wait for your approval. I only have Google's word for it.

## Grades

Re-gate mode: every round-1 fail (M1-M3, S1-S2) and every changed line was re-checked, and G1, G2, G3 and G10 were run in full.

| # | Check | Result | Note |
|---|---|---|---|
| G1 | Main idea is an insight | pass | "In Chat mode Gemini answers and the steps are yours; in Task mode it does them, built to stop before paying for your yes." is 24 words (wc -w). It says what the viewer will think differently, with no headline, no count and no absolute word. |
| G2 | Deepest true idea | pass | The "done, but not yet" gap (it fills the checkout but does not decide to pay; row 7, "designed to") is already the main idea's second half. Rows 14 and 14b (mistakes; some sites hand back the last click) are limits, not a deeper idea that fits 60 s. |
| G3 | The student got it | **must-fix (M2)** | The main idea matches. Q1 is complete. Q2 is complete, including the price part, which round 1's M2 fixed: "It was only for paid subscribers, and now it is free in six countries." Q3's key includes "as a California garage must call you before extra costs", but the student's Q3 answer leaves the garage out; the garage call appears only in its Q2. The student's "I only have Google's word for it" repeats the spoken, credited reason ("Google says it's built to stop") and asks for proof the sources do not give beyond Google's word, so the wish rule applies there. Re-tick of every key part against the draft: Q1 "A repair manual lists steps; you do them.", "you compare, check out, pay", "three steps yours"; Q2 "A California garage does the work,", "it compares, fills the checkout itself", "Task mode was for paid subscribers.", "Google's free errand mode in six countries"; Q3 "one yes before paying", "Google says it's built to stop for your yes, or pre-approval", "but must call you before extra costs". All are spoken. |
| G4 | Questions worth asking | **must-fix (M2)** | Q2 now asks for its price part, so round 1's M2 is fixed. Q3 was rewritten this round: "In Task mode, what is left for you to do, and why doesn't Gemini filling the checkout mean it decides to pay?" Its key still has a garage part that the question never asks for (L60, repeated 2026-11-29). |
| G5 | Shown, not asserted | pass | Q1: items 9-10 (three coral "YOU" boxes, counter 1, 2, 3). Q2: item 15 (teal "GEMINI", counter stays at 0) against item 10, and item 11's padlock "TASK MODE WAS: FOR PAID SUBSCRIBERS" against item 2's "FREE IN 6 COUNTRIES". Q3: item 16 (the robot pressing BUY on its own, crossed out), then items 17-18 (PAY waits amber until YES, counter at 1). |
| G6 | Why it matters | pass | Every part is spoken: lines 1, 4, 5, 7 and 8 and the takeaway's "one yes before paying". Re-sync it to the new line 1 after M1 (L72). |
| G7 | Misconception | pass | Round 1's S2 is fixed. "You'd think it decides to pay;" is said out loud and corrected in the same line: "Google says it's built to stop for your yes, or pre-approval." The belief is as narrow as its correction (L89). |
| G8 | No faith steps | pass | Round 1's M1 credit part: line 1 now names the maker ("Google's") in the same sentence as the design claim "built to", which is the same form as round 1's own fix ("Google built Tasks ... to stop"). Line 8 and the takeaway say "Google says". Line 5 "was for paid subscribers" is a before with its time word, not a "couldn't". |
| G9 | Every line serves | **must-fix (M1)**, should-fix (S1) | M1: round 1's M1 asked for two things, the maker and a kind word for Gemini, the app the feature lives in. Only the maker was added. "Gemini" still never gets its kind word in any spoken line; the "Gemini app" in item 2 is in the description, not on screen (L67, repeated 2026-11-27, 2026-11-28 and 2026-11-29: "with no kind word in line 1"). lesson.md's L67 entry marks this as met ("maker and kind word"), which is wrong. S1: "pre-approval" is a new label and is never said to be what it is; the student asks "what is it?" Round 1's S1 is fixed: "Chat mode is that manual: ... you compare, check out, pay" is in the present tense and its verbs match the boxes. Body scroll-away moments: 1 ("A repair manual lists steps; you do them."); the hook and its announcement are exempt. |
| G10 | True main idea | pass | The takeaway "Chat's the manual, three steps yours; Task mode's the garage, one yes before paying, Google says." keeps "before paying" and "Google says". It counts steps, the unit the meter closes on, and has "OUR EXAMPLE" on items 19-21. A pre-approval is your yes given ahead, so "one yes before paying" and the main idea's "for your yes" stay true (row 7). The main idea's "built to" carries Google's "designed to". |
| G11 | Carry-over limits | pass | The garage's rule is stated as law ("must") and Gemini's stop as Google's design ("Google says it's built to"), which matches research.md's "where the analogy stops". Round 1's M3 is fixed: line 8 names the other case, "or pre-approval", and both cases are the viewer's decision. |
| G12 | Lessons | **must-fix (M1, M2, M3)** | L67 (M1); L60 (M2). L74 (M3): lesson.md's Picture lines were not re-ticked against the re-synced viewer.md. Q2's Picture quotes "the padlock 'PAID SUBSCRIBERS ONLY'", but item 11 now reads "TASK MODE WAS: FOR PAID SUBSCRIBERS". Q3's Picture quotes "'PAY' waiting amber 'WAITS FOR YOUR YES'", but item 17 now reads "WAITS FOR YOUR YES OR PRE-APPROVAL". Every Lesson check, Misconception and key quote was grepped against the draft and matches it, apart from the L67 entry's claim (M1). L69 is met: "Google's" in line 1, "Google says" in line 8 and the takeaway. L3, L58, L59, L61-L66, L68, L70-L72, L76, L77, L84, L89 and L95-L98 are met as listed in lesson.md. |
| G13 | A story everyone knows | pass | Before, in the story's own words: "A repair manual lists steps; you do them." Now: "A California garage does the work, but must call you before extra costs." The takeaway carries both. The garage's call maps to the stop before paying. Facts: rows S1-S4. The student's "why California?" is a wish, and the line says that the rule is California's. |

## Fixes

Budget: 124 words now. With these fixes the script is 125, inside 120-125.

### M1: line 1, Gemini has no kind word (must-fix; G9, G12: L67)
- **What:** "Tasks in Gemini, Google's free errand mode in six countries, is built to stop before paying until you say yes." names the maker but never says what Gemini is. Round 1's M1 asked for the kind word "app", and the writer added only "Google's". Open lesson L67 (repeated 2026-11-27 to 2026-11-29) makes the product a feature lives in carry its kind word and maker in line 1. This is a must-fix.
- **Fix:** replace line 1 with "Tasks in Gemini, Google's AI app: a free errand mode in six countries, built to stop before paying for your yes." (21 words, was 20; net +1, so the script is 125.) The topic's name stays the first spoken words (L14, evaluator row 7). The maker stays in the same sentence as "built to" (L69). "for your yes" is line 8's own phrase (L76).
  - Re-score the line with `hookscore.py` (L33).
  - Re-sync viewer.md item 2 to (while "Google's AI app: a free errand mode in six countries,"), item 3 to (while "built to stop before paying") and item 4 to (while "for your yes.").
  - In lesson.md, rewrite these to the new words: Why it matters ("Now Tasks in Gemini, Google's free errand mode in six countries"), Q2's key ("Tasks in Gemini is now Google's free errand mode in six countries"), the L60 Q2 quote, and the L67 entry ("Gemini" = "Google's AI app"; "Tasks in Gemini" = "a free errand mode").
  - Add "Google's free errand mode", "is built to stop" and "until you say yes" to the L74 grep list.
- **Rule:** When a fix names two missing parts (maker and kind word), apply both, and tick each one in the Lesson check by its spoken words.

### M2: Q3's key has a garage part that Q3 doesn't ask for (must-fix; G3, G4, G12: L60)
- **What:** Q3's key ends "as a California garage must call you before extra costs", but the question asks only what is left for you and why filling the checkout isn't deciding to pay. The student's Q3 answer leaves the garage out.
- **Fix:** in lesson.md only (0 spoken words), rewrite Q3 as "In Task mode, what is left for you to do, why doesn't Gemini filling the checkout mean it decides to pay, and how is that like the California garage's call?" Keep the key and the item-13 picture. The script already speaks every part.
- **Rule:** When a fix round rewrites a question, re-check that it asks for every part of its key, the story's part too (L60).

### M3: lesson.md's Picture lines quote labels that viewer.md has replaced (must-fix; G12: L74)
- **What:** Q2's Picture quotes "PAID SUBSCRIBERS ONLY", but item 11 now reads "TASK MODE WAS: FOR PAID SUBSCRIBERS". Q3's Picture quotes "WAITS FOR YOUR YES", but item 17 now reads "WAITS FOR YOUR YES OR PRE-APPROVAL".
- **Fix:** in lesson.md only (0 words), replace the two quotes with item 11's and item 17's exact labels. Then grep lesson.md for every viewer.md label changed this round and after M1, and update the Lesson check's round label to round 3.
- **Rule:** After re-syncing viewer.md, re-tick every Picture line in lesson.md against it, label by label (L74).

### S1: "pre-approval" is never said to be what it is (should-fix; G9)
- **What:** "Google says it's built to stop for your yes, or pre-approval." The student asks "what is it? How do I set it up?" Its guess ("a pre-approval you gave earlier") is right, but the voice never says so, and the budget has no words left.
- **Fix:** on screen only (0 spoken words), add a small line under item 18's "YOUR YES": "PRE-APPROVAL = YOUR YES, GIVEN AHEAD". No spoken line changes. The label adds no condition that the voice doesn't say (L71), and it backs up the takeaway's "one yes".
- **Rule:** A plain word from the maker's text that names the other case of a safeguard gets a few words saying what it is, on screen when the budget is spent (L67).

Net words: M1 +1, M2 0, M3 0, S1 0. The script goes from 124 to 125.
Before the round-3 student runs (the last round), grep lesson.md (keys, Why it matters, Lesson check, Misconception, Picture lines) for "Google's free errand mode", "is built to stop", "until you say yes", "PAID SUBSCRIBERS ONLY" and "WAITS FOR YOUR YES\"" (L74). Recount "(N words)" with `wc -w`.
