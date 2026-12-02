gate: fail (2 must-fix, 1 should-fix)

# Content gate, round 2 (re-gate): copilot-connectors-write-actions

Critic: fresh strong agent (did not write the episode, did not see round 1's conversation). Inputs: `gate_round1.md`, the changed lines, `lesson.md`, `viewer.md`, `film/script.txt` (125 words by `wc -w`), `research.md`, `beats.md`, `script.md`, `gate_student2.md`, the open `check: gate` lessons in `docs/lessons.md`.
Re-gate scope: every round-1 fail and every changed line re-checked; G1, G2, G3, G10 run in full; anything new elsewhere is should-fix unless it breaks G1, G2, G10 or an open `check: gate` lesson.

## Student notes and answers (verbatim from gate_student2.md)

## 1 Main idea
Microsoft's Copilot can now make changes inside your work apps for you, but only with your own permissions and only after you approve each change (unless you turn that off for a kind of change).

## 2 What I learned
- Connectors: Copilot Chat is linked to apps like a project tracker, customer records and notes. It acts signed in as you, not with some special access of its own.
- Before: Copilot only read my ticket and told me what to change, for example "add this comment: customer called back". I then switched to the project tracker and typed it in myself. It's like a helper who reads my bills and says "pay the plumber", while I write the cheque.
- Now: Copilot fills in the change itself, right in the chat. It's like the helper filling in the cheque, which still draws only on my account.
- Limits: it can only change things I'm allowed to change. A locked ticket I can't edit, Copilot can't edit either.
- Approval: by default nothing is sent until I tap "Allow once". That's like the cheque not being paid until I sign it. I can pick "Always allow" for one kind of change so it stops asking.

## 3 Unclear, on faith, scroll-away
Unclear words and labels:
- "Connectors": I get that they link Copilot to apps, but I don't know how they're set up or who sets them up.
- "Write actions" (from the folder name, not the video).
- "Always allow ... for this kind of change only": what counts as one "kind" of change? The video doesn't say.
- "Microsoft 365": I assume it's Word, Outlook and the rest, but the video doesn't define it.

On faith:
- It says Copilot only does what I'm allowed to do, but not how that's enforced.
- It says "by default", but not who can change the default, or whether my admin can turn this off.
- It never says which apps are supported. I only saw three example tiles.
- It never says whether I can see exactly what will change before I approve.

Scroll-away moments:
- "Here's how: a cheque." The cheque analogy takes a while to land, and "pays only from your account" is a bit odd for a comment change.
- "Copilot fills in the change, not with its own access: only what you may change." This sentence is dense.
- "So, what we learned:" The recap repeats what I already heard.
- "Want more? Subscribe, and comment what we should explain next." Standard outro.

## 4 The 3 questions
1. Before, Copilot only read my ticket and told me what to change, such as adding the comment "customer called back". I had to switch to the project tracker and type it in myself. That's like a helper who reads my bills and says "pay the plumber" while I write out the cheque.
2. Now Copilot can fill in the change itself in the chat, such as adding that comment to my ticket. It can only change what I'm allowed to change, using my access and not its own. That's like the helper filling in the cheque, which can only draw on my own account and not a neighbour's.
3. The change goes through only after I approve it, by tapping "Allow once". Until then nothing is sent. It's like the cheque staying unpaid until I sign it. The exception is if I've chosen "always allow" for that kind of change.

## Re-check of round 1's fails

| Round 1 | Now | Evidence |
|---|---|---|
| A (before's cost never said; meter's empty end without words) | **met** | Line 4 "Before, Copilot only read your ticket, said what to change; you switched apps, changed it." Items 16 and 18: "NO SWITCH: DONE IN CHAT" under the empty meter. Q1's key and Why it matters now say "you switched apps and changed it" ("yourself" is gone from lesson.md, beats.md, script.md). The student: "I then switched to the project tracker and typed it in myself"; the meter isn't on the unclear list any more. "Before," is the line's time word, and only what changed (read-only) is in the past (L100). |
| B ("don't ask again" never says what it covers) | **met (a should-fix is left, C)** | Line 7 "Nothing's sent before your yes, unless you say don't ask again for that kind of change." Item 17 "FOR THIS KIND OF CHANGE ONLY" is said in the line under it (L71). Q3's key matches word for word. The student answered "always allow for that kind of change", but asks "what counts as one 'kind' of change?": see C. |
| C (line 1: Copilot has no kind word, connectors not said to be anything) | **half met: must-fix A below** | The connector part is met: "Copilot connectors let ... change apps as you", and the cables are labelled "CONNECTORS" (item 2). The student: "they link Copilot to apps" (how they're set up is a wish). But the kind word doesn't follow the product's name: "Copilot" is followed by "connectors", and "A I" is attached to "Microsoft three sixty five's", a separate noun the viewer has to equate with Copilot. Round 1's fix and Rule asked for "a kind word right after its name"; the G9 rule (L67, repeated 2026-12-01) says "the kind word follows the product's name directly". `beats.md` says line 1 "gives both". The critic re-reads the line, not that tick (L67, repeated 2026-11-30). |
| D (menu options and the "CRM" tile never explained) | **met** | Item 17 shows only "DON'T ASK AGAIN:" / "ALWAYS ALLOW" / "FOR THIS KIND OF CHANGE ONLY"; "Allow for conversation" is in lesson.md's "What we leave out" and the description. Item 2's tile is "CUSTOMER RECORDS" (Microsoft's own word, row 4b "update a record in a customer relationship management (CRM) system"). The student no longer lists either. |

## G0-G13

| # | Result | Evidence |
|---|---|---|
| G0 | pass | `viewer.md` holds only the spoken lines, then the words and pictures on screen in order (no notes, ids, rows or shot numbers). Its spoken lines equal `film/script.txt` line for line once "365" = "three sixty five" and "AI" = "A I" (scripted diff is clean). `script.md` matches too. |
| G1 | pass (full) | Main idea, 25 words by `wc -w`: "When Copilot changes your apps, it acts like your cheque: only as you, within what you may change, and only after your yes, by default." It's an insight (whose access and whose yes a change rests on), not a headline or a mechanism. The absolute "only ... what you may change" is backed by row 6 ("can change only what the user is already permitted to change"), and "only after your yes, by default" by rows 8b and 10. No superlative. "When Copilot changes your apps" is conditional; it doesn't claim every app can be changed (row 4c). |
| G2 | pass (full) | The deepest "done, but not yet" row, row 10 ("nothing is sent to the connected system until the user responds"), is already the idea's core, with row 8b's "by default" and rows 13-14b's other case. Row 14c (a changed tool asks again) and row 18 (admins) are narrower and don't fit in 60 s. No deeper row fits the length. |
| G3 | pass (full; should-fix part goes to C) | Main idea: the student wrote "can now make changes inside your work apps for you, but only with your own permissions and only after you approve each change (unless you turn that off for a kind of change)", which matches lesson.md. All 3 answers are right and include their story parts. Every key part re-ticked against the spoken lines: Q1 "only read your ticket, said what to change; you switched apps, changed it" (line 4) and "A helper reads your bills, says who to pay; you write each cheque" (line 3). Q2 "Copilot fills in the change, not with its own access: only what you may change" (line 6) and "Now the helper fills it in; it pays only from your account" (line 5). Q3 "Nothing's sent before your yes, unless you say don't ask again for that kind of change" (line 7) and "once you sign" (line 5). On faith: "only does what I'm allowed ... not how that's enforced" repeats the spoken reason ("not with its own access") and asks how it works inside, so the wish rule wins. "Who can change the default", "which apps are supported" and "see exactly what will change" are also wishes (rows 18 and 4c are in the description; item 13's card shows the details). "What counts as one 'kind' of change?" is a label without what it means: should-fix (C). |
| G4 | pass | Q1 how, plus the helper. Q2 what changes and why, plus the cheque the helper fills in. Q3 when and how, plus signing. Each question asks for its story part (L60). |
| G5 | pass | Q1: the stick figure typing in the tracker, meter one icon filled (item 9), against "NO SWITCH: DONE IN CHAT" (items 16, 18). Q2: the padlocked ticket that gets no change beside "YOUR TICKET" (item 15), and the neighbour's jar "NOT YOURS" (item 11). Q3: "NOT PAID YET" until the signature (item 12), "NOTHING SENT YET" until "ALLOW ONCE" (item 16). |
| G6 | **fail (must-fix, B)** | The reason names what changes (rows 2, 2b, 3, 6, 10), not proxies. But `lesson.md`'s Why it matters still says "Now Copilot fills in the change (rows 3, 4b)", and line 6 dropped "Now" this round. It must be rewritten to the spoken lines after every fix round (L72, repeated 2026-11-28). |
| G7 | pass | The belief "an AI that changes my apps gets its own access" is worded as the step (whose access, L89), said and corrected in line 6 ("not with its own access: only what you may change"). The student: "using my access and not its own". |
| G8 | pass | "only what you may change" has its reason in the same breath ("not with its own access"). "pays only from your account" rests on the account printed on the cheque (item 4, S2). The before's "only read" has no deeper reason in the sources (row 2). No maker's result is claimed. |
| G9 | **fail (must-fix A; should-fix C)** | A: line 1 has no kind word directly after the product's name (round 1 C, re-checked above). C: "kind of change" (the script's word for the source's "tool", row 14b) is said and shown but never shown to mean anything. The student: "what counts as one 'kind' of change? The video doesn't say." Body scroll-away moments: line 6 ("dense"). Line 2 is the turn, and the recap and outro are exempt, so it's under the limit. "Microsoft 365" ("I assume it's Word, Outlook...") is a widely known suite name and the student's guess is right: not a fail. |
| G10 | pass (full) | Takeaway: "like a cheque, Copilot changes only as you, after your yes, by default." It keeps the main idea's conditions ("only as you" carries "within what you may change", rows 5-7; "after your yes", row 10; "by default", rows 8b, 13-14) and is longer than line 6. It has the same unit as the closing card (items 19-20). Line 1's "never before your yes, by default" is supported by rows 8b and 10, and "change apps" doesn't say every app (row 4c, the narrowing list). Line 7's other case matches rows 13-14b (per tool). Nothing claims more than `research.md`. |
| G11 | pass | The analogy's limits are drawn: money vs permission (item 15 beside item 11), hand signature vs button (item 12 vs 16), "don't ask again" per kind of change (item 17), person vs robot. The student's "pays only from your account is a bit odd for a comment change" is the drawn limit, not a false carry-over. |
| G12 | **fail (must-fix, via A and B)** | L67 (repeated 2026-12-01: the kind word follows the product's name directly) is broken in line 1 (A), and lesson.md's L67 entry and beats.md's hook note tick it as met: wrong entries. L72 and L74 are broken (B): line 6 dropped "Now", yet lesson.md's Why it matters keeps "Now Copilot fills in the change". Its own L74 entry lists "Now Copilot fills" as grepped with "no hits outside 'What we leave out'", which is false (hit at lesson.md line 7). `beats.md`'s word-table header still says "sums to 122 spoken words" (now 125; L74, repeated 2026-11-27 and 2026-12-01: every word count re-counted, beats.md grepped). Checked and met: L3, L58, L59, L60, L61, L62, L63, L64, L65, L66, L68, L69, L70, L71, L76, L77, L89, L95, L96, L97, L98, L100, L101. n/a: L78, L81, L84, L92, L93. |
| G13 | pass | The cheque (S1-S4) carries the before in its own words (line 3) and the now (line 5), and comes back in the takeaway. The helper is a scene, not a claimed fact. |

## Fails

### A. Line 1: "A I" is Microsoft 365's, not said right after "Copilot"
- **What** (must-fix; G9, G12 via L67, repeated; round 1's C half met): line 1 "Copilot connectors let Microsoft three sixty five's A I change apps as you, but never before your yes, by default." The maker and "A I" are in line 1, but the kind word hangs on "Microsoft three sixty five's", not on "Copilot". The viewer has to guess that the AI is Copilot. Round 1's Rule and the L67 rule (2026-12-01) ask for the kind word directly after the product's name.
- **Fix**: line 1 → "Copilot, Microsoft three sixty five's A I, changes apps through connectors, as you, but never before your yes, by default." (20 → 20 words, **0**). The kind word and maker follow "Copilot" directly, "through connectors" says what a connector is (its route into your apps), and every condition sits right after "changes apps" (L98). In `viewer.md`, re-segment item 1 to "Copilot, Microsoft 365's AI," (title card unchanged) and item 2 to "changes apps through connectors, as you," (cables "CONNECTORS" unchanged). Update `lesson.md`'s L67 and L68 entries and `beats.md`'s hook section to the new words. Alternative if the writer wants "Copilot connectors" as the first two words: "Copilot connectors let Copilot, Microsoft three sixty five's A I, change apps as you, but never before your yes, by default." (**+1**), paid by line 2 "Here's how: a cheque." → "Picture a cheque." (**-1**).
- **Rule**: A possessive kind word ("Microsoft's AI") isn't the product's kind word. Put the kind word right after the product's own name, as an apposition ("Copilot, Microsoft's AI, ...").

### B. Bookkeeping: lesson.md's Why it matters and L74 entry, and beats.md's word count, are stale
- **What** (must-fix; G6, G12 via L72, L74, repeated): line 6 dropped "Now" this round, but `lesson.md` line 7 (Why it matters) still says "Now Copilot fills in the change (rows 3, 4b)". The Lesson check's L74 entry says the grep for "Now Copilot fills" had no hits outside "What we leave out", which is false. `beats.md`'s word-table header says "sums to 122 spoken words" (now 125).
- **Fix** (0 spoken words): in `lesson.md`'s Why it matters, write "... you switched apps and changed it (rows 2, 2b). Copilot fills in the change (rows 3, 4b), not with its own access: ...". Correct the L74 entry and add this round's removed words to its grep list. After fix A, also add "let Microsoft", "change apps as you" and "Copilot connectors let", re-grep `lesson.md`, `beats.md` and `script.md`, and label the round "round 3". In `beats.md`, change the header to "sums to 125 spoken words", and change the hook row to the new line 1 with its count.
- **Rule**: none (L72 and L74 already cover it; mark them `Repeated:`).

### C. "Kind of change" never shown to mean anything (should-fix)
- **What** (should-fix; G3 partial, G9): line 7's "for that kind of change" (the source's "tool", row 14b: "apply to the individual tool, not to the whole connector") and item 17's "FOR THIS KIND OF CHANGE ONLY" never show which kind. The student: "what counts as one 'kind' of change? The video doesn't say." The student still answered Q3 with the condition, so it isn't a must-fix.
- **Fix** (0 spoken words, screen only): in item 17, change the row "ALWAYS ALLOW" to "ALWAYS ALLOW: ADD COMMENT", over "FOR THIS KIND OF CHANGE ONLY". "ADD COMMENT" is the change card's own label from item 13, so no new condition is added (L71). Update `lesson.md`'s Q3 Picture line and `beats.md` shot 17 to match.
- **Rule**: When a plain word stands in for a source's unit ("kind of change" for "tool"), show it once on the example's own label ("ALWAYS ALLOW: ADD COMMENT").

## Word budget (style A, 120-125)
Start 125. A 0 (or +1 with line 2's -1), B 0, C 0: total **125** by `wc -w`.

Fixed script for checking (not the writer's final; the writer re-ticks every key, Lesson check entry and Picture line against it, L74):
```
Copilot, Microsoft three sixty five's A I, changes apps through connectors, as you, but never before your yes, by default.
Here's how: a cheque.
A helper reads your bills, says who to pay; you write each cheque.
Before, Copilot only read your ticket, said what to change; you switched apps, changed it.
Now the helper fills it in; it pays only from your account, once you sign.
Copilot fills in the change, not with its own access: only what you may change.
Nothing's sent before your yes, unless you say don't ask again for that kind of change.
So, what we learned: like a cheque, Copilot changes only as you, after your yes, by default.
Want more? Subscribe, and comment what we should explain next.
```
