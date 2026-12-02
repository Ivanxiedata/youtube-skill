gate: pass (1 should-fix)

> Note (writer, after the gate): line 1 quoted below is the pre-claim-check wording. After claims.md row 2 (narrower) and the 8.8 s draft timing, line 1 became "Copilot, Microsoft's A I, changes apps through some connectors as you, but never before your yes, by default." (18 spoken words); the kind word stays right after "Copilot" (round 2 A), and "365" is no longer spoken or shown. Later, judge round 1 (M1, topic first) made it "Copilot connectors let Copilot, Microsoft's A I, change some apps as you, never before your yes, by default." (18 spoken words).

# Content gate, round 3 (re-gate): copilot-connectors-write-actions

Critic: fresh strong agent (did not write the episode, did not see rounds 1-2's conversation). Inputs: `gate_round2.md`, `gate_round1.md`, the changed lines (line 1; `viewer.md` items 1, 2, 17; `lesson.md`'s Why it matters, Q3 Picture, L67, L68, L74 entries and round label; `beats.md`'s word table, hook section, shots 1, 2, 17), `lesson.md`, `viewer.md`, `film/script.txt` (125 words by `wc -w`), `research.md`, `beats.md`, `script.md`, `gate_student3.md`, the open `check: gate` lessons in `docs/lessons.md`.
Re-gate scope: every round-2 fail and every changed line re-checked; G1, G2, G3, G10 run in full; anything new elsewhere is should-fix unless it breaks G1, G2, G10 or an open `check: gate` lesson.

## Student notes and answers (verbatim from gate_student3.md)

## 1 Main idea
Microsoft's Copilot can now make changes in your work apps for you, but only with your own permissions and, by default, only after you approve each change.

## 2 What I learned
- Before, Copilot only read things. In the video's example it read your ticket and suggested "add this comment: customer called back". Then you opened the project tracker and typed the comment yourself. That's like a helper who reads your bills and says "pay the plumber", while you write the cheque.
- Now Copilot fills in the change itself, in the chat, through "connectors" (links to apps like the project tracker). It's like the helper filling in the cheque for you. It uses your access, not some special access of its own. If a ticket is locked for you, Copilot can't change it either.
- Nothing is sent until you click "Allow once". Until then it shows "nothing sent yet". That's like the cheque being unpaid until you sign it. You can pick "always allow" for one kind of change, such as add comment, so it stops asking for that kind.

## 3 Unclear, on faith, scroll-away
Unclear words, labels and numbers:
- "Connectors": I get that they're links to apps, but I couldn't say how they work or who sets them up.
- "Microsoft 365's AI": I'm not sure what Copilot is beyond that.
- "60s" in the corner tag, and the "APPS YOU SWITCH TO" meter. I only half got what the meter was for.
- "Ticket" and "Project tracker": I guessed these from context.

Taken on faith:
- Copilot only has what I'm allowed to do. The video shows a locked ticket but doesn't explain how that's enforced.
- "By default". I don't know who sets the default, or whether my company can change it.
- That "Always allow" only covers that one kind of change. It says so but not why that's safe.
- Whether this works with every app or only some.

Scroll-away moments:
- "Want more? Subscribe, and comment what we should explain next."
- The title card, "Copilot, Microsoft 365's AI, changes apps through connectors, as you," is a lot to take in at once.
- The cheque analogy starts before I've understood the point, in "Here's how: a cheque." and "A helper reads your bills, says who to pay; you write each cheque." I'd have been slightly lost until the ticket example arrived.
- "Copilot fills in the change, not with its own access: only what you may change." is dense.

## 4 The 3 questions
1. Before, Copilot only read my ticket and told me what to change, for example "add this comment: customer called back". I then switched to the project tracker and typed it myself. That's like a helper who reads my bills and says "pay the plumber", while I write the cheque.
2. Now Copilot can fill in the change itself, such as adding a comment to my ticket. It does this with my access only, so it can change only what I could change. That's like the helper filling in the cheque, which can only draw on my account and not a neighbour's.
3. The change goes through only after I click "Allow once", by default. Until then nothing is sent, just like a cheque isn't paid until I sign it. I can set "always allow" for one kind of change so it stops asking.

## Re-check of round 2's fails

| Round 2 | Now | Evidence |
|---|---|---|
| A (line 1: "A I" hung on Microsoft 365, not on Copilot) | **met** | Line 1 "Copilot, Microsoft three sixty five's A I, changes apps through connectors, as you, but never before your yes, by default." The kind word and the maker follow "Copilot" directly, as an apposition (L67, repeated 2026-12-01). "through connectors" says what a connector is (Copilot's route into your apps), drawn as the cables "CONNECTORS" (item 2). Each condition sits after the verb it limits (L98). 20 words, the same as before. The student: "Microsoft's Copilot can now make changes in your work apps" and "through 'connectors' (links to apps like the project tracker)". The student's "I'm not sure what Copilot is beyond that" and "how they work or who sets them up" are wishes for more detail, not missing kind words. `viewer.md` items 1-2 are re-cut to the new words, and `script.md` matches. |
| B (bookkeeping: Why it matters kept "Now Copilot fills"; L74 entry false; beats.md said 122) | **met (one stale quote left elsewhere: should-fix D)** | `lesson.md`'s Why it matters is now "... you switched apps and changed it (rows 2, 2b). Copilot fills in the change (rows 3, 4b), not with its own access: only what you may change (rows 5-7); and nothing's sent before your yes, unless you say don't ask again for that kind of change". Every part is spoken (lines 4, 6, 7). The Lesson check is labelled "round 3", and the grep list holds round 2's "let Microsoft", "change apps as you" and "Copilot connectors let". `beats.md`'s header says "sums to 125", and per-line counts match `wc -w` (20, 4, 13+15, 15+15, 16, 17, 10 = 125). Hook section and shots 1, 2, 17 carry the new words. The grep has hits only in that list and in `beats.md`'s round notes, with one exception: `lesson.md`'s "What we leave out" still quotes line 1 as "let ... change apps", and the L74 entry excludes "What we leave out" from its check (see D). |
| C ("kind of change" never shown) | **met** | Item 17: "DON'T ASK AGAIN:" / "ALWAYS ALLOW: ADD COMMENT" / "FOR THIS KIND OF CHANGE ONLY". "ADD COMMENT" is the change card's own label from item 13, so no new condition is added (L71). The student: "You can pick 'always allow' for one kind of change, such as add comment, so it stops asking for that kind." `lesson.md`'s Q3 Picture and `beats.md` shot 17 match. |

## G0-G13

| # | Result | Evidence |
|---|---|---|
| G0 | pass | `viewer.md` holds only the spoken lines, then the words and pictures on screen in order. Its spoken lines equal `film/script.txt` line for line once "three sixty five's" = "365's" and "A I" = "AI" (a scripted diff is clean). `script.md` matches too. |
| G1 | pass (full) | Main idea, 25 words by `wc -w`: "When Copilot changes your apps, it acts like your cheque: only as you, within what you may change, and only after your yes, by default." It's an insight (whose access and whose yes a change rests on), not a headline or a mechanism. "only ... what you may change" has row 6 behind it, and "only after your yes, by default" has rows 8b and 10. No superlative. I re-read it against the new line 1, and nothing contradicts it. |
| G2 | pass (full) | Row 10 ("nothing is sent to the connected system until the user responds"), the deepest "done, but not yet" row, is already the core, with row 8b's "by default" and rows 13-14b's other case. Rows 14c (a changed tool asks again) and 18 (admins) are narrower and don't fit in 60 s. No deeper row fits the length. |
| G3 | pass (full) | Main idea: the student wrote "can now make changes in your work apps for you, but only with your own permissions and, by default, only after you approve each change". It matches `lesson.md`. All 3 answers are right and include their story parts (helper/bills/"you write the cheque"; the helper fills in the cheque "only draw on my account and not a neighbour's"; "a cheque isn't paid until I sign it"). I re-ticked every key part against the spoken lines. Q1: "Before, Copilot only read your ticket, said what to change; you switched apps, changed it." (line 4) and "A helper reads your bills, says who to pay; you write each cheque." (line 3). Q2: "Copilot fills in the change, not with its own access: only what you may change." (line 6) and "Now the helper fills it in; it pays only from your account" (line 5). Q3: "Nothing's sent before your yes, unless you say don't ask again for that kind of change." (line 7), "once you sign" (line 5), and "only after your yes" (lines 1, 8). The student's on-faith items are wishes: how access is enforced repeats the spoken reason ("not with its own access") and asks how it works inside; who sets the default and which apps (rows 18, 4c) are in the description; and "why always allow is safe" was never claimed. The meter is "only half got", but the student's Q1 answer holds the switch ("I then switched to the project tracker"), so it isn't a missed answer. |
| G4 | pass | Q1 asks how, plus the helper. Q2 asks what changes and why, plus the cheque the helper fills in. Q3 asks when and how, plus signing. Each question asks for its story part (L60). |
| G5 | pass | Q1: the typing in the tracker and the meter with one icon (item 9), against "NO SWITCH: DONE IN CHAT" (items 16, 18). Q2: the padlocked ticket that gets no change (item 15) and the neighbour's jar "NOT YOURS" (item 11). Q3: "NOT PAID YET" (item 12) and "NOTHING SENT YET" until "ALLOW ONCE" (item 16). |
| G6 | pass | Why it matters names what changes (rows 2, 2b, 3, 6, 10), and every part is spoken (round 2's B re-checked above). |
| G7 | pass | The belief "an AI that changes my apps gets its own access" is said and corrected in line 6. `lesson.md` quotes the current line. The student: "It uses your access, not some special access of its own." |
| G8 | pass | Unchanged lines. Line 1 names the maker in the sentence that states the design (L69). |
| G9 | pass | Line 1 now has the kind word right after the name (A above). "kind of change" is shown on the example's label (C above). Body scroll-away moments are line 3 (the analogy before the point) and line 6 ("dense"), at most 2. The hook, the turn and the outro are exempt. "60s" is a brand element. "Ticket" and "project tracker" were guessed right from the drawn tracker window. Second-meaning read of line 1: "changes apps" could in isolation be heard as switching apps, but "through connectors, as you" and the change card fix the sense, and the student read it right. Not a fail. |
| G10 | pass (full) | Takeaway: "like a cheque, Copilot changes only as you, after your yes, by default." It keeps every condition ("only as you", rows 5-7; "after your yes", row 10; "by default", rows 8b, 13-14) and has the same words as the card (items 19-20). Line 1's "changes apps through connectors" doesn't say every app (row 4c, narrowing 1), and "never before your yes, by default" is rows 8b and 10. Line 7's other case matches rows 13-14b. Nothing claims more than `research.md`. |
| G11 | pass | The limits are drawn: money vs permission (items 11, 15), a hand signature vs a button (12 vs 16), "FOR THIS KIND OF CHANGE ONLY" (17), a person vs a robot. "Always allow" isn't claimed to be safe. |
| G12 | pass (should-fix D) | Each Lesson check and Misconception entry was re-quoted from the current script, and each quote matches (L60's quotes of lines 3-7, L67's line 1, L68's "but never before your yes, by default", L62, L63, L66, L98). The Picture lines match `viewer.md`'s current labels (Q3: "ALWAYS ALLOW: ADD COMMENT"). Main idea count 25 = `wc -w`, and `beats.md` counts = `wc -w`. Round label "round 3". The one stale quote is in "What we leave out", which L74's must-fix scope ("keys, Why it matters, Lesson check, Misconception") doesn't list, and its substance still holds (line 1 doesn't say every app): should-fix D. Checked and met: L3, L58, L59, L60, L61, L62, L63, L64, L65, L66, L67, L68, L69, L70, L71, L72, L76, L77, L89, L95, L96, L97, L98, L100, L101. n/a: L78, L81, L84, L92, L93. |
| G13 | pass | The cheque (S1-S4) carries the before in its own words (line 3) and the now (line 5), and comes back in the takeaway. |

## Fails

### D. `lesson.md`'s "What we leave out" quotes the old line 1 ("let ... change apps") (should-fix)
- **What** (should-fix; G12 via L74): `lesson.md` line 23: "line 1 says only "let ... change apps", and the description says ...". Line 1 lost "let" in round 2's fix. The L74 entry's grep claim ("no hits in `lesson.md` outside that list and 'What we leave out'") carves out the very section that holds the stale quote. The section isn't in L74's must-fix list (keys, Why it matters, Lesson check, Misconception), and the point it makes still holds, so this is a should-fix.
- **Fix** (0 spoken words, `lesson.md` only): change it to "line 1 says only "changes apps through connectors" (never every app), and the description says "where a connector provides the tools"." In the L74 entry, change "no hits in `lesson.md` outside that list and 'What we leave out'" to "no hits in `lesson.md` outside that list and the 'Allow for conversation' bullet of 'What we leave out' (by design)". Script and `viewer.md` unchanged.
- **Rule**: none (L74 covers it: a grep exemption names the one phrase it allows, never a whole section).

## Word budget (style A, 120-125)
Start 125. D 0: total **125** by `wc -w`. No spoken line changes.
