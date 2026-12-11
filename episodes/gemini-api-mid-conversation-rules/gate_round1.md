gate: fail (4 must-fix, 1 should-fix)

Round 1. Critic: a fresh agent that did not write the episode. Script graded: `film/script.txt` at 130 words (`wc -w`). Budget: style A, about 120-125, cap 131 (125 + 5%). All fixes below together bring the script to 131 (checked by writing the fixed script to a scratch file and running `wc -w`), inside the cap.
G0: pass. `viewer.md`'s spoken lines match `film/script.txt` line for line (checked with `diff`), and `viewer.md` has no notes, ids, rows or shot numbers.

## Student notes and answers (verbatim, from `gate_student1.md`)

# Student notes

## Main idea
When you give an AI agent a new rule partway through a long chat, Gemini now lets you add it at the end as its own step, so the model doesn't have to reread the whole earlier conversation. It works like adding an amendment to the Constitution instead of rewriting it.

## What I learned
1. The old way: Say the chat is at turn 40 and you want the agent to pause refunds. You put that rule into the opening rules at the top. That changes the start of the conversation, so all 40 turns get reread. That costs more money and makes you wait longer.
2. The Constitution comparison: In 1789 the House added amendments at the end instead of editing the original text. The original stays whole, and the changes sit below it.
3. The new way (in preview): A "system input step" adds the refund rule after turn 40, at the end. The opening rules don't change, so the earlier turns aren't reread. The video says the rule still keeps full weight, meaning the model treats it as seriously as an opening rule.

## Can't explain / faith / scroll away
- "Gemini A P I mid-conversation instructions: you give your agent a rule at turn forty, but why no reread cost?" The opener is a garbled question. I didn't know what "reread cost" meant until later.
- "Reread": I had to take on faith that the model rereads earlier turns whenever the start changes. The video doesn't say why a change to the start forces that. (I'm guessing it's something like caching.)
- "Turns": I'm only guessing that a turn is one message in the chat.
- "System input step": the video never says what this is or how you'd use it, such as a setting, an API field, or a message type.
- "In preview": I'm guessing this means it's not final yet. The video doesn't say what that means for me.
- "Full weight": the video gives no reason or evidence. The line "it keeps full weight" is just stated, and it was the vaguest claim. The screen shows the same teal border and wax seal, but I don't know what that stands for.
- "More cost, more waiting": there are no numbers. How much more?
- "Opening rules" is probably the system prompt, but the video never says so.
- The Constitution tangent: "the House" is not explained, and 1789 is a stretch for a software topic. I'd nearly scroll away at "Here's why, with the Constitution," and again during the history lines before the example.
- "UNLIKE 1789: the start stays whole, so earlier turns aren't reread" is on screen, but I don't see how it differs from the analogy. It's confusing.
- The closing "Want more? Subscribe" is a scroll-away moment.

## Answers
Q1. Putting a new rule into the agent's opening rules changed the start of the conversation. So the model had to reread everything after it, all 40 turns in the example. That meant more cost and more waiting. In 1789 the House put amendments at the end instead of weaving them in, so the original stayed whole.

Q2. The system input step adds the rule at the end of the chat, after turn 40, instead of into the opening rules. The opening rules stay unchanged, so the earlier turns aren't reread (the meter stays at 0). That is like an amendment: it is added below and the original stays whole.

Q3. Nothing changes. The rule keeps full weight when it is added at the end. The video says it counts as much as an opening rule, though it doesn't explain why.

## G1-G13

| # | Result | Notes |
|---|---|---|
| G1 | pass | "In the Gemini API, in preview, a new rule added at the end, like an amendment, leaves the start whole, so earlier turns aren't reread." It is 25 words (`sed -n 4p lesson.md \| wc -w` gives 25). It states what the viewer will think differently: a rule given mid-chat no longer forces a reread. It is not a headline. It has no absolute word or superlative. |
| G2 | pass | Row 6 (a rule sent as a user message lacks weight) plus row 8 would support a deeper idea: "you no longer trade cost for authority". That needs a second before, and the 131 cap can't hold it. The done-but-not-yet gap ("in preview", rows 1, 16) is spoken. |
| G3 | pass | The student's main idea matches `lesson.md`'s: added at the end, no reread of the whole chat, like an amendment. I ticked every key part against `film/script.txt`. Q1: line 4 "weaving that into the opening rules changed the start, so forty turns got reread: more cost, more waiting" and line 3 "the House put amendments at the end, not woven in: the original stays whole" are both spoken, and the student's answer has both. Q2: line 5 "your system input step adds the rule at the end, like an amendment: the start stays whole: earlier turns aren't reread" is spoken, and so is the story part from line 3; the student's answer has both. Q3: line 5 "it keeps full weight" is spoken, and the student's answer is right ("counts as much as an opening rule"). The student added "doesn't explain why". Under the overlap rule, a correct answer with a missing reason belongs to G8, so it goes to M3. The student also took the reread on faith ("why a change to the start forces that"), but it repeated the spoken reason correctly ("changes the start ... so all 40 turns get reread") and then asked how it works inside, so the wish rule wins. |
| G4 | pass | Q1 asks why plus the story part. Q2 asks how and how-like. Q3 asks what changes. Each key is pasted from the spoken lines. Q2's key leaves out Q3's clause ("and it keeps full weight"). After M2 and M3, Q1 and Q3 must be reworded to ask for the parts their keys gain (G4, L60 repeated 2026-12-07): see those fixes. |
| G5 | pass | Q1 and Q2: the meter goes 0 -> 40 (item 10) and stays at 0 (item 14). The sheet woven in and crossed out sits beside the sheet at the end (item 6). The amber changed start (item 9) is set against the start that stays whole (item 14). Q3: the step card and the OPENING RULES block carry the same seal (item 15). That compares the step with the place the rule used to go, which is the "as good" side (L93). The stronger contrast is a chat message without the seal (row 6), but `lesson.md` leaves it out on purpose and no line speaks it, so drawing it would be an unspoken claim. Not failed. |
| G6 | pass | Both parts of Why it matters are lines 4 and 5, word for word. After M2 and M3, re-paste both from the new lines (L72). |
| G7 | **fail: M2** | The before is "Until now, weaving that into the opening rules changed the start, so forty turns got reread". Rewriting the opening rules still changes the start and still causes a reread today (row 10: "Keep your top-level system_instruction unchanged ... so the prompt prefix stays valid"). What changed is that you had to (row 4: "you couldn't ... without invalidating the cache"). So the line puts a still-true consequence in the past tense and never says "had to". `lesson.md`'s misconception has "must", but the voice doesn't (L89 repeated 2026-12-09; L100). |
| G8 | **fail: M3** | Line 5 states "it keeps full weight" without saying whose claim it is. It is Google's claim about how the model treats the step (row 8: "It carries the same authority as your top-level system instruction"), and no source gives a reason for it. The student flagged it as "the vaguest claim ... no reason or evidence". The fix is the credit (L69). |
| G9 | **fail: M1, M3, M4** | M1: line 1 names "Gemini A P I mid-conversation instructions" with no maker and no kind word (L67 repeated 2026-11-27, 2026-11-30, 2026-12-09). M3: line 5 is one sentence of 29 words (L81 repeated 2026-11-27: a line over 25 words is two sentences). M4: "in preview" is a status label that is never said with what it means (L67 repeated 2026-11-28); the student wrote "the video doesn't say what that means for me". Body scroll-aways are fine: the line 3 history stretch makes 1; line 2 (the announcement) and the close are exempt. |
| G10 | **fail: M2** | The main idea is no wider than rows 1, 2, 7, 8 and 9, and its subject sits inside "In the Gemini API". The takeaway "a turn-forty rule used to mean a forty-turn reread; now it's an amendment at the end, in preview" keeps "in preview" right after its claim. But its before side does not open with the before word (L66, L98 repeated 2026-12-08). The fix belongs with line 4's before wording in M2. |
| G11 | **should-fix: S1** | The stop is drawn (item 16, "UNLIKE 1789:"). But the line under it, "THE START STAYS WHOLE, SO EARLIER TURNS AREN'T REREAD", opens with the part that is the same as the analogy. The student read it as "how it differs from the analogy? It's confusing." There is no speed or cost win without its "as good" side: "it keeps full weight" covers L93. |
| G12 | **fail: in M1, M2** | Wrong Lesson check entries count as their lessons broken. L69: "the topic name in line 1 names Google's Gemini A P I", but "Google" is never spoken (fixed by M1). L89: "with 'must'", but the voice has no must (M2). L100: says the before's tense is right, but line 4 puts a still-true consequence in the past tense (M2). I ticked the other entries (L3, L58, L59, L60, L61, L62, L63, L64, L65, L66, L67, L68, L71, L72, L74, L76, L77, L93, L95, L96, L98, L101, L103, L108, L109, L114, L115, L116, and the n/a set) against the script and `viewer.md`, and they hold for round 1. The `wc -w` and `awk` counts are pasted, and there is no cut word yet. |
| G13 | pass | The Constitution's amendments at the end (S2, S4) carry the before ("not woven in") and the now ("at the end ... the original stays whole"). Line 4 says the before in the story's word ("weaving"), and the takeaway brings back "amendment". This still holds after M2's change to line 3. |

## Must-fix

**M1. Line 1 names the topic with no maker and no kind word (G9: L67 repeated 2026-11-27, 2026-11-30, 2026-12-09; G12: the L69 entry is wrong). Must-fix, +2 words.**
- What: line 1, "Gemini A P I mid-conversation instructions: you give your agent a rule at turn forty, but why no reread cost?" "Google" is never spoken, and nothing says what kind of thing the Gemini API is. `lesson.md`'s L69 entry ("names Google's Gemini A P I") claims a word the voice doesn't say.
- Fix: replace line 1 with "Gemini A P I mid-conversation instructions, Google's developer tool: you give your agent a rule at turn forty: why no reread cost?" That adds "Google's developer tool" (+3) and drops "but" (-1): net +2, 20 -> 22 words. The topic's full name stays as the first spoken words, the kind word sits as an apposition right after it, and "you" stays (L108). Set `viewer.md`'s spoken line to match, and correct the L67 and L69 entries in `lesson.md` by quoting the new line.
- Rule: none (L67 already says it: the product named in line 1 carries its kind word and maker there).

**M2. The before is worded as a past consequence, not as the step that had to happen (G7: L89 repeated 2026-12-09; G12: L100; G10: L66, L98 repeated 2026-12-08). Must-fix, -2 words, which pays for M1 and M3.**
- What: line 4, "Until now, weaving that into the opening rules changed the start, so forty turns got reread". Weaving a rule into the opening rules still changes the start and still causes a reread (row 10). Only the "had to" is past (row 4). The takeaway's before side, "a turn-forty rule used to mean a forty-turn reread", doesn't open with its before word.
- Fix, three edits to one root:
  1. Line 4, the second sentence becomes "Until now, you had to weave that into the opening rules: the start changes, so forty turns get reread: more cost, more waiting." (20 -> 23 words, +3; line 4 = 6 + 23 words, two sentences). It carries "had to", the present tense for what still holds, and the story word "weave".
  2. Line 3 pays: "In seventeen eighty nine, the House put amendments at the end, not woven in: the original stays whole." becomes "Congress put amendments at the end, not woven in: the original stays whole." (18 -> 13, -5). This also answers the student's "the House is not explained". Add a `research.md` row quoting Congress (the CSAC title "Congress Debates the Placement of Amendments to the Constitution"; S5 "Congress proposed"). Item 5's header "1789: THE HOUSE" becomes "CONGRESS". Item 16's "UNLIKE 1789:" becomes "UNLIKE THE CONSTITUTION:", because a number on screen is said or cut (L71). Update `research.md`'s analogy-stop row and `lesson.md`'s story and "Where it stops" lines to match.
  3. Takeaway: "a turn-forty rule used to mean a forty-turn reread" becomes "until now, a turn-forty rule meant a forty-turn reread" (0 words). The before word opens the before side and is line 4's word. Item 18's card becomes "UNTIL NOW, A TURN-40 RULE MEANT A 40-TURN REREAD".
  Then re-paste Q1's key and reword Q1: "Until now, why did a new rule mid-chat mean a reread, what did that cost, and what did Congress do with amendments instead of weaving them in?" Also update the Misconception's "Said" quote, Why it matters, and the L3, L60, L63, L64, L71, L89, L100 and L101 entries.
- Rule: A before that still happens today when you choose it is said with "had to" in the past tense, and its consequence in the present ("you had to weave it in: the start changes"), never with the consequence in the past tense.

**M3. Line 5 is one 29-word sentence, and its last claim is Google's with no credit (G9: L81 repeated 2026-11-27; G8: L69; the student's faith mark on Q3). Must-fix, +1 word.**
- What: line 5, "Now, in preview, your system input step adds the rule at the end, like an amendment: the start stays whole: earlier turns aren't reread, and it keeps full weight." It is one sentence of 29 words. "It keeps full weight" is Google's claim (row 8), and no source gives a reason for it.
- Fix: replace line 5 with "Now, in preview, your system input step adds the rule at the end, like an amendment. The start stays whole: earlier turns aren't reread. Google says it keeps full weight." (29 -> 30, +1; three sentences of 16, 8 and 6 words). Item 15's card can stay "IT KEEPS FULL WEIGHT". Re-paste Q2's and Q3's keys. Reword Q3 so it asks for the credit: "What changes in how much the rule counts when it is added at the end, and who says so?"
- Rule: none (L69 and L81 already say it).

**M4. "In preview" is never said with what it means (G9: L67 repeated 2026-11-28). Must-fix, 0 spoken words.**
- What: lines 5 and 7 say "in preview", and item 12's tag says "NOW · IN PREVIEW". Nothing says what preview means, and the student wrote "the video doesn't say what that means for me".
- Fix: no spoken words fit (the script is at 131 after M1-M3), so per L67 the gloss goes on screen. Under item 12's tag "NOW · IN PREVIEW", add the line "IN PREVIEW: STILL A BETA". It is sourced from row 16 ("through v1beta endpoint"); quote it as the gloss in `research.md`. Add it to `lesson.md`'s L67 entry, quoting item 12.
- Rule: none (L67 already says it).

## Should-fix

**S1. The stop card reads like the analogy, not a difference (G11). Should-fix, 0 spoken words.**
- What: item 16, "UNLIKE 1789:" over "THE START STAYS WHOLE, SO EARLIER TURNS AREN'T REREAD". The line opens with what is the same as 1789 (the original stays whole), so the student couldn't see what differs.
- Fix: item 16 becomes the heading "UNLIKE THE CONSTITUTION:" (see M2) over "IN THE CHAT, A WHOLE START MEANS EARLIER TURNS AREN'T REREAD". The parchment beside it gets no meter, and the chat gets the meter at 0. Update the L101 entry, quoting item 16.
- Rule: A stop card under "UNLIKE <story>:" opens with the part the story lacks, never with the part it shares.

## Not failed (student's notes)
- "Reread: why does a change to the start force it?" The student repeated the spoken reason correctly, so this is the wish rule (how a cache works inside).
- "System input step: a setting, an API field, a message type?" Line 5 says what it does ("adds the rule at the end"), item 13 draws it as a card attaching after turn 40, and "your" names its owner. How to send it is beyond 60 seconds (row 11, in the description).
- "Turns": the student guessed right, and turns are drawn as bubbles with "TURN 40".
- "Opening rules" as the system prompt: the student guessed right, and it is drawn as the block at the chat's top.
- "More cost, more waiting: how much?" Google gives no number (row 5), and the example's count is the 40 turns.
- Scroll-away moments: line 2 (the announcement) and the close are exempt. The history stretch is 1 in the body, which is not more than 2. Hook craft and the history's pacing belong to the judge.

## Word budget
The fixed script, checked by `wc -w` on a scratch copy:
```
$ wc -w s.txt
131 s.txt
$ awk 'NF{print NF}' s.txt
22
5
13
29
30
22
10
```
M1 is +2, M2 is +3 - 5 + 0 = -2, M3 is +1, M4 and S1 are 0. 130 + 2 - 2 + 1 = 131, at the cap of 131 (125 + 5%). No brand-fixed word is cut (L108): "you" in line 1, the topic name, "So, what we learned:" and the close are all kept.
Copy M1-M4 and S1 to `mistakes.md` (step `gate`, round 1) before round 2 overwrites this file.
