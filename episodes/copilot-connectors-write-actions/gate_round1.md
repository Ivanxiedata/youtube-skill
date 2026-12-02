gate: fail (3 must-fix, 1 should-fix)

# Content gate, round 1: copilot-connectors-write-actions

Critic: fresh strong agent (did not write the episode). Inputs: `lesson.md`, `viewer.md`, `film/script.txt` (122 words by `wc -w`), `research.md`, `gate_student1.md`, open `check: gate` lessons in `docs/lessons.md`.

## Student notes and answers (verbatim from gate_student1.md)

## 1 Main idea
Microsoft 365 Copilot can now make changes in your work apps, but only with your own permissions and only after you approve each change (by default).

## 2 What I learned
- Before: Copilot only read things. In the example, it read my ticket and told me to add the comment "customer called back". Then I went to the project tracker and typed it myself. It's like a helper who reads my bills and says "pay the plumber", while I write the cheque.
- Now: Copilot fills in the change itself, such as an "add comment" card for my ticket. It's like the helper filling in the cheque. It uses my access, not its own, so it can only change what I'm allowed to change. A locked ticket stays untouched.
- Approval: nothing is sent until I click "Allow once", like signing the cheque. Until then it shows "not sent yet". I can choose "don't ask again" (for the conversation, or always), but by default it asks.

## 3 Unclear, on faith, scroll-away
Can't explain or unclear:
- "AI connectors": the video never defines them. I guess they link Copilot to other apps.
- "Allow for conversation" vs "Always allow": the difference is only implied.
- "For this action only": I don't know what it applies to.
- "Apps you switch to": the meter was shown but not really explained.
- "Project tracker", "CRM": I assume they are ordinary work apps.

Taken on faith:
- That Copilot really can't go beyond my permissions. It says so but not how.
- That "by default" asking is how it's set up for everyone. I don't know who can change that default.
- That "Don't ask again" is safe.
- The video doesn't say whether I can undo a change.
- It's unclear whether this is available to me yet, or in which Copilot plans.

Scroll-away moments:
- "Here's how, with a cheque." The cheque comparison, repeated twice, feels slow and a bit confusing for people who rarely write cheques.
- "Now the helper fills it in; it pays only from your account, once you sign." This line is dense and hard to follow.
- "Want more? Subscribe, and comment what we should explain next."

## 4 The 3 questions
1. Before, Copilot only read my ticket and told me what to change, for example "add this comment: customer called back". I then typed it into the tracker myself. That's like a helper who reads my bills and says "pay the plumber" while I write the cheque.
2. Copilot can now fill in a change itself, such as an add-comment card for my ticket, using my access and only on things I'm allowed to change. That's like the helper filling in the cheque. It's drawn on my account, so it can't pay from anyone else's.
3. The change goes through only when I click "Allow once", unless I've chosen "don't ask again". Until then nothing is sent. That's like signing the cheque, because it isn't paid until I sign.

## G0-G13

| # | Result | Evidence |
|---|---|---|
| G0 | pass | `viewer.md` holds only the spoken lines and the on-screen words/pictures in order (no notes, lesson ids, rows). Its spoken lines equal `film/script.txt` line for line once "three sixty five" = "365" and "A I" = "AI" (diff clean). |
| G1 | pass | Main idea (25 words by `wc -w`): "When Copilot changes your apps, it acts like your cheque: only as you, within what you may change, and only after your yes, by default." An insight (whose access and whose yes a change rests on), not a headline. "only ... what you may change" is row 6 ("can change only what the user is already permitted to change"); "only after your yes, by default" is rows 8b, 10. |
| G2 | pass | The "done, but not yet" gap (row 10, "nothing is sent ... until the user responds") is already the core of the idea; no deeper row fits 60 s. |
| G3 | **fail (must-fix, A and B)** | The student's main idea matches `lesson.md`'s and all three answers are right. But two answer-key parts have no spoken line: Q1's key "you changed it yourself, in the tracker" (the voice says only "you changed it"; the tracker and the switch are picture-only), and Q3's key "unless you say don't ask again **for that action**" (the voice stops at "don't ask again"; "FOR THIS ACTION ONLY" is on screen only, and the student wrote "I don't know what it applies to"). The student's "can't go beyond my permissions ... says so but not how" repeats the spoken reason ("uses my access, not its own") and asks how it works inside: the wish rule wins, not a fail. |
| G4 | pass | Q1 how (+ the helper), Q2 what changes + why (+ the cheque the helper fills in), Q3 when it goes through + how (+ signing). Each asks for its story part (L60). |
| G5 | pass | Q1: you typing in the tracker, meter one icon filled (items 6, 9). Q2: the padlocked "YOU CAN'T: LOCKED" ticket that gets no change beside "YOUR TICKET" (item 15), the neighbour's jar "NOT YOURS" (item 11). Q3: "NOT PAID YET" until signed (item 12), "NOTHING SENT YET" until "ALLOW ONCE" (item 16). |
| G6 | **fail (must-fix under G12/L72, folded into A)** | `lesson.md`'s Why it matters says "you changed it yourself"; "yourself" and the cost it names (switching to the tracker, row 2b, the meter's unit) are never spoken. Otherwise it names what changes (rows 2, 3, 6, 10), not proxies. |
| G7 | pass | Belief "an AI that changes my apps gets its own access", worded as the step (whose access), said and corrected in line 6: "not with its own access: only what you may change." Student: "It uses my access, not its own." |
| G8 | pass | "only what you may change" has its reason in the same breath ("not with its own access", with "as you" in line 1); "pays only from your account" rests on what a cheque is (S1, S2, printed on it). The before's "only read" has no deeper reason in the sources (row 2). No maker's result is claimed. |
| G9 | **fail (must-fix C; must-fix part of A and B; should-fix D)** | C: line 1 "Microsoft three sixty five Copilot's A I connectors" gives Copilot no kind word and never says what a connector is; the student: "'AI connectors': the video never defines them" (L67, repeated). A: the meter "APPS YOU SWITCH TO" is never said and its empty end (items 16, 18) has no words for the good end (G9 meter rule; student: "the meter was shown but not really explained"). B: the card condition "FOR THIS ACTION ONLY" is never said in the line under it (L71, repeated). D: "ALLOW FOR CONVERSATION" vs "ALWAYS ALLOW" and the tile "CRM" are on screen, never explained (student). Body scroll-away moments: one ("Now the helper fills it in ...") – under the limit. |
| G10 | pass | Takeaway "like a cheque, Copilot changes only as you, after your yes, by default" keeps the three conditions of the main idea, same unit as the closing card (items 19-20, "COPILOT CHANGES ONLY AS YOU", "AFTER YOUR YES", "BY DEFAULT"). No claim beyond rows 5-8b, 10. |
| G11 | pass | Where the analogy stops (`research.md`): limit = permission not money (item 15 padlock beside item 11 jars); hand signature vs button (items 12 vs 16); one tool's Always allow (item 17); person vs robot (drawn). The student carried nothing false over. (After fix B, item 17's label must keep showing the per-kind scope.) |
| G12 | **fail (must-fix, via A, B, C)** | L60 broken (two key parts never spoken: A, B). L67 broken (line 1 kind words: C). L71 broken (card condition unsaid: B). L72 broken ("yourself" in Why it matters unspoken: A). `lesson.md`'s Lesson check ticks L60, L67, L71 and L72 as met: wrong entries. Other open gate lessons checked and met: L3, L58, L59, L61, L62, L63, L64, L65, L66, L68, L69, L70, L74, L76, L77, L89, L96, L97, L98, L100, L101; L78, L81, L84, L92, L93, L95 n/a. |
| G13 | pass | A cheque (S1-S4) carries the before in its own words ("A helper reads your bills, says who to pay; you write each cheque.") and the now ("Now the helper fills it in; it pays only from your account, once you sign."), and returns in the takeaway. The helper is a scene, not a claimed fact. |

## Fails

### A. The before's cost (switching apps) is drawn, never said
- **What** (must-fix; G3, G6, G9, G12 via L60/L72): line 4 "Until now, Copilot only read your ticket, said what to change; you changed it." Q1's key part "yourself, in the tracker" and Why it matters' "yourself" have no spoken line; the meter "APPS YOU SWITCH TO" is never said, and its empty end in items 16 and 18 has no words, so the student could not explain it.
- **Fix**: line 4 → "Until now, Copilot only read your ticket, said what to change; you switched apps, changed it." (14 → 16 words, **+2**). On screen: under the empty meter in items 16 and 18, add "NO SWITCH: DONE IN CHAT". Rewrite Q1's key and Why it matters to the spoken words ("you switched apps, changed it"; drop "yourself", "in the tracker").
- **Rule**: When the before's cost is a meter or a picture (apps you switch to), say that cost in the before line, and give the meter's empty end words.

### B. "Don't ask again" never says what it covers
- **What** (must-fix; G3, G9, G12 via L60/L71): line 7 "Nothing is sent before your yes, unless you say don't ask again." Q3's key part "for that action" is never spoken; the card "FOR THIS ACTION ONLY" (item 17) states a condition no line says; the student: "'For this action only': I don't know what it applies to." Rows 13-14b: the choice covers one tool (one kind of change), not the connector.
- **Fix**: line 7 → "Nothing's sent before your yes, unless you say don't ask again for that kind of change." (12 → 16 words, **+4**). Item 17's label → "FOR THIS KIND OF CHANGE ONLY" ("change", not "action": L76). Q3's key → "unless you say don't ask again for that kind of change".
- **Rule**: A hedge's other case says what it covers in the voice (for that kind of change), not only on a card.

### C. Line 1: Copilot has no kind word, "connectors" is never said to be anything
- **What** (must-fix; G9, G12 via L67, repeated): line 1 "Microsoft three sixty five Copilot's A I connectors can change apps as you, but never before your yes, by default." "A I" qualifies the connectors; nothing says Copilot is an AI assistant or what a connector does. The student: "'AI connectors': the video never defines them."
- **Fix**: line 1 → "Microsoft three sixty five Copilot, the A I assistant, changes apps through connectors, as you, after your yes, by default." (20 → 20 words, **0**): the kind word follows the name directly, "through connectors" says what they are (its route into your apps), and the conditions follow the claim in the takeaway's order (L98). Re-segment `viewer.md` items 1-3 to the new words; update `lesson.md`'s L67 and L68 entries (L68 quoted "never before your yes", now gone).
- **Rule**: In line 1, the product gets a kind word right after its name and the feature's name gets a few words saying what it does, even when the title card shows it.

### D. Labels on the "don't ask again" menu and the app tiles never explained
- **What** (should-fix; G9): "ALLOW FOR CONVERSATION" vs "ALWAYS ALLOW" (item 17) and the tile "CRM" (item 2) are never said; the student: "the difference is only implied"; "'Project tracker', 'CRM': I assume ...".
- **Fix** (0 words, screen only): item 17 keeps the header "DON'T ASK AGAIN:" and one option, "ALWAYS ALLOW", over "FOR THIS KIND OF CHANGE ONLY"; drop "ALLOW FOR CONVERSATION" (it stays in the description). Item 2's tile "CRM" → "CUSTOMER LIST". Update `lesson.md`'s Q3 Picture line to match.
- **Rule**: An option list on screen shows only the options the voice names; an app tile uses plain words, not an acronym.

## Word budget (style A, 120-125)
Start 122. A +2, B +4, C 0 = 128. Paid by: line 2 "Here's how, with a cheque." → "Picture a cheque." (**-2**), and line 6 "Now Copilot fills in the change, ..." → "Copilot fills in the change, ..." (**-1**; line 5's "Now" already opens the now, and the "NOW" tab stays). Total **125** by `wc -w` on the fixed script. D costs 0.

Fixed script for checking (not the writer's final; the writer re-ticks every key, Lesson check entry and Picture line against it, L74):
```
Microsoft three sixty five Copilot, the A I assistant, changes apps through connectors, as you, after your yes, by default.
Picture a cheque.
A helper reads your bills, says who to pay; you write each cheque.
Until now, Copilot only read your ticket, said what to change; you switched apps, changed it.
Now the helper fills it in; it pays only from your account, once you sign.
Copilot fills in the change, not with its own access: only what you may change.
Nothing's sent before your yes, unless you say don't ask again for that kind of change.
So, what we learned: like a cheque, Copilot changes only as you, after your yes, by default.
Want more? Subscribe, and comment what we should explain next.
```
