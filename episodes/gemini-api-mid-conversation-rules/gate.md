gate: fail (1 must-fix, 1 should-fix)

Round 3 (re-gate, the last). Critic: a fresh agent that did not write the episode and did not see earlier rounds' conversation. Script graded: `film/script.txt` at 130 words (`wc -w`). Per line (`awk 'NF{print NF}'`): 20 5 13 29 31 22 10, so line 1 is at 20. Budget: style A, about 120-125, cap 131 (125 + 5%). Neither fix below changes a spoken word, so the script stays at 130.
G0: pass. The spoken section of `viewer.md` matches `film/script.txt` line for line (`diff` with blank lines removed is empty). `viewer.md` holds no notes, ids, rows or shot numbers.
Re-checked: round 2's M1-M3 (round 1's M1-M4 and S1 are still met). Every changed line: script lines 5 and 6, viewer items 15 and 18, `lesson.md` (the main idea, Q1, Q3's key, the L59, L66, L69, L74, L81, L93, L96, L98, L100, L108, L114 and L115 entries, the sweep record), `beats.md`'s word table, `research.md`'s "only 'dozens'" sentence, and `package.md`'s moment bullet. G1, G2, G3 and G10 were run in full.
I verified the bookkeeping by re-running the record's own script, `$RUNNER_TEMP/gemini-api-mid-conversation-rules/sweep3.sh`, under bash, which runs GNU grep and so keeps the `./` prefix the filter needs. I diffed its output against `lesson.md` lines 69-148. Every pasted command and its output reproduce exactly. The only new hits are the record's own lines, now inside `lesson.md`, which its note declares. Every other hit is named under "Allowed hits": give (research 12, 20; lesson 59; beats 31, 43, 48, 50), your agent (beats 51), but (beats 34, 49, 52, 54), eighty, House, 1789, changed, new rule, a turn-forty and says it keeps. The record has one pattern per cut word, its filter is the one the L74 entry describes, and its round label is 3.

## Student notes and answers (verbatim, from `gate_student3.md`)

## Main idea
Google's Gemini API now lets you add a new rule partway through a chat by tacking it on at the end, so the app doesn't have to reread the whole conversation. It's like adding an amendment to the Constitution instead of rewriting it.

## What I learned
1. The old way: say you run a support agent and at turn 40 you need to pause refunds. Before, you had to edit the opening rules at the top. Because the start changed, all 40 earlier turns got reread, which cost more money and made people wait longer.
2. The Constitution comparison: Congress adds amendments at the end and leaves the original text alone. Weaving them into the middle would have changed the original.
3. The new way (in preview, so still a beta): a "system input step" adds "refunds pause" at the end, after turn 40. The opening rules stay unchanged, so the earlier turns aren't reread. Google says the rule still counts fully.
4. Where the comparison breaks: unlike the Constitution, the chat has a reread cost that the amendment avoids. The parchment has no such meter.

## Can't explain / faith / scroll away
- "Reread": I don't really know why changing the start forces a reread. It says it does, but not why (caching is my guess, but the video never says so).
- "Cost" and "waiting": no numbers. "More cost" is how much more? Not said.
- "System input step": what is it in practice? A parameter, a message type? Not shown.
- "Google says the rule keeps full weight": I had to take that on faith. Nothing shows why a rule at the end counts as much as one at the start.
- "Preview": the video says "still a beta" but not what that risks.
- "Gemini A P I mid-conversation instructions" in the first line is a mouthful, and I'd scroll away during the Constitution detour: "Here's why, with the Constitution." It delays the actual point.
- The "turns reread" meter counts 40 turns, but the video doesn't say what a turn costs.

## Answers
Q1. Before, a rule change meant editing the opening rules at the top. The start changed, so all 40 earlier turns were reread, which meant more cost and more waiting. Congress put amendments at the end and left the original text whole, rather than weaving them in.

Q2. The system input step adds the rule at the end, after turn 40, so the opening rules stay unchanged and earlier turns aren't reread. That's like an amendment, which is added below the original and leaves it untouched.

Q3. I think nothing changes: the rule keeps full weight even at the end. Google says so.

## G1-G13

| # | Result | Notes |
|---|---|---|
| G1 | pass | The main idea is "In the Gemini API, in preview, a rule added at the end, like an amendment, leaves the start whole, so earlier turns aren't reread." That is 24 words (`sed -n 4p lesson.md \| wc -w` gives 24). It says what the viewer will think differently: a rule given mid-chat no longer costs a reread. It is not a headline, and it is not only a mechanism. The product, not its category, is the subject. It holds no absolute word and no superlative. The condition list holds only "in preview", with no before-side word. |
| G2 | pass | The deeper candidate is still "you no longer trade cost for authority": rows 6 and 8, where the user-message workaround kept the cache but lost weight. It needs a second before, which the 1 word left under the 131 cap can't hold. The done-but-not-yet gap ("in preview", rows 1, 16, 19) is spoken twice and glossed on screen ("IN PREVIEW: STILL A BETA"). |
| G3 | pass | The student's main idea matches `lesson.md`'s core: the rule goes at the end, like an amendment, so the earlier turns aren't reread. "In preview" sits in its learned item 3. I re-ticked every key part against `film/script.txt`. Q1: "Until now, you had to weave that into the opening rules: the start changes, so forty turns get reread: more cost, more waiting" is line 4, and "Congress put amendments at the end, not woven in" is line 3. The student has every part ("editing the opening rules ... The start changed, so all 40 earlier turns were reread ... more cost and more waiting ... at the end ... rather than weaving them in"). Q2: "your system input step adds the rule at the end, like an amendment. The start stays whole: earlier turns aren't reread." is line 5, and "the original stays whole" is line 3. The student has every part ("leaves it untouched"). Q3: "Google says the rule keeps full weight." is line 5, word for word (round 2 M2 met). The student answers "the rule keeps full weight ... Google says so". Its "taken on faith" note on full weight is about a credited maker's claim: no source gives a cause or a test (row 8 is the claim itself), the credit is spoken, and the other side (the same seal as OPENING RULES) is drawn in item 15. So the wish rule applies. Its "I think nothing changes" hedge comes from Q3's wording (S1). |
| G4 | **should-fix: S1** | Q1 asks why, what it cost, and the story part. Its new wording ("rather than weave them in") uses the spoken "weave" (round 2 M3b met). Q2 asks how plus how-like. Each key pastes only its own clauses: Q2 leaves out line 5's credit, which is Q3's answer. Q3, "What changes in how much the rule counts ...?", has the answer "nothing: full weight". The student read that as a trick and hedged ("I think nothing changes"). |
| G5 | pass | Unchanged. The meter goes 0 -> 40 (item 10) against 0 (items 14, 16). The sheet woven in and crossed out (item 6), the amber changing start (item 9) against the start that stays whole (item 14), and the shared seal (item 15). |
| G6 | pass | Why it matters (lesson line 7) is lines 4 and 5 word for word, including "Google says the rule keeps full weight." (L72). |
| G7 | pass | Unchanged since round 2. The belief "must be woven into the agent's opening rules" is spoken as "you had to weave that into the opening rules" and corrected in line 5. The hook is read against narrowing 4 ("no reread cost", not "no cost"). |
| G8 | pass | "Google says the rule keeps full weight" credits row 8. Every "had to" carries its reason ("the start changes, so forty turns get reread"). |
| G9 | pass (round 2 M2 met) | Line 5's third sentence now opens with "Google says the rule", so the noun is no longer read as "the start". Re-read for a second meaning: there is none. "The rule" is line 4's refunds-pause rule and item 12's card. Cards against the voice: item 15 "GOOGLE SAYS THE RULE KEEPS FULL WEIGHT" and item 18 "UNTIL NOW, OUR TURN-40 RULE MEANT A 40-TURN REREAD" are the voice's words. The `package.md` moment bullet and `beats.md` shots 14 and 17 and its on-screen-words row carry the same words. |
| G10 | pass (round 2 M1 met) | The main idea is no wider than rows 1, 2, 7, 9 and 16, and the takeaway restates it. The takeaway is "So, what we learned: until now, our turn-forty rule meant a forty-turn reread; now it's an amendment at the end, in preview." "Until now" opens the before side, "our" names whose example it is (L66, L98), and "in preview" follows the now claim. Item 18's card matches. L100 (repeated 2026-12-10) asks for the present tense when the before is something that still exists. Here the before is the Gemini API's own old behaviour, which has changed (row 4, Google's own "Until now, you couldn't ..."). The past tense with its time word is what L100's rule prescribes, and it can't be heard as some other product's past. Row 6's user-message workaround did not carry a rule's full weight, so "a forty-turn reread" for a rule holds (row 4: "couldn't give the model a new system instruction ... without invalidating the cache"). |
| G11 | pass | Item 16 is unchanged: "UNLIKE THE CONSTITUTION:" over "EARLIER TURNS AREN'T REREAD". The student's item 4 slightly garbles it but suggests nothing false. L93: "Google says the rule keeps full weight." |
| G12 | **fail: M1** | Round 2 M3 is met. The L115 entry is re-quoted, Q1 says "weave", and the L81 entry is pasted output (16, 8, 7). The sweep record reproduces exactly (see above), keeps `lesson.md` in, and lists every allowed hit by file and line. A new stale count: this round cut "new" from the main idea, so the pasted `sed -n 4p lesson.md \| wc -w` now gives 24, but the L58 entry (lesson line 31) still says "25 words by `wc -w` (pasted below)". That count is not the pasted output (L74 repeated 2026-11-27 and 2026-12-03: recount every word count with `wc -w` after any rewrite, and paste it, never write it by hand). I ticked every other entry against the current script and `viewer.md`, and each holds: L3, L59, L60, L61, L62, L63, L64, L65, L66, L67, L68, L69, L70, L71, L72, L74, L76, L77, L78/L84/L92/L97/L102 n/a, L81, L89, L93, L95, L96, L98, L100, L101, L103, L108, L109, L114, L115, L116. The Misconception and Picture lines (items 6, 9-11, 12-14, 15) match too. `beats.md`'s word table is pasted `awk` output (130). |
| G13 | pass | Unchanged. Congress's amendments at the end (S4, S6) carry the before ("not woven in") and the now ("the original stays whole"). Line 4 uses the story's word ("weave"), and the takeaway brings back "amendment". |

## Must-fix

**M1. `lesson.md`'s L58 entry states the main idea at "25 words", but its own pasted `wc -w` says 24 (G12: L74 repeated 2026-11-27, 2026-12-03). Must-fix, 0 spoken words.**
- What: lesson.md line 31 reads "L58 (...): 25 words by `wc -w` (pasted below)". This round's main-idea edit ("a new rule added" -> "a rule added") made it 24, and the pasted record (lesson line 72) prints 24. A stated count that its pasted output contradicts is a hand count.
- Fix: in lesson.md line 31, replace "25 words by `wc -w` (pasted below)" with "24 words by `wc -w` (pasted below: `sed -n 4p lesson.md | wc -w` -> 24)". Net 0 spoken words; the script stays at 130. Then rerun `sweep3.sh` into a fresh record, so the pasted block stays the command's own output. No sweep pattern changes, because no spoken word changes.
- Rule: none. L74 already says it: after any rewrite of a counted sentence, every count `lesson.md` states is re-pasted from `wc -w`, the main idea's included.

## Should-fix

**S1. Q3's question asks "what changes" when the answer is that nothing changes (G4). Should-fix, 0 spoken words.**
- What: lesson.md line 15, "Q: What changes in how much the rule counts when it is added at the end, and who says so?" Its key, "Google says the rule keeps full weight.", means that nothing changes, so the student hedged: "I think nothing changes".
- Fix: Q3 becomes "Q: How much does the rule count when it is added at the end, and who says so?" The key and the picture are unchanged. Net 0 spoken words.
- Rule: When a question's answer is "it stays the same" (full weight, as good), ask "how much" or "how well", never "what changes", so the student doesn't read it as a trick.

## Not failed (student's notes)
- "Reread: why does changing the start force a reread? Caching?" The voice gives the reason ("the start changes, so forty turns get reread"), and the student repeated it. How the cache works inside is the wish rule (rows 9, 10 go in the description).
- "More cost: how much? What does a turn cost?" Google gives no figures (rows 5, 15). The example counts turns.
- "System input step: a parameter, a message type?" Line 5 says what it does and whose it is ("your"), and item 13 draws it attaching after turn 40. The API detail (row 18) goes in the description.
- "Full weight taken on faith": this is credited, and no source gives a cause or a test (see G3).
- "Preview: what does it risk?" No source says. "STILL A BETA" is row 19's gloss.
- Scroll-aways: line 1 (the hook) and line 2 (the announcement) are exempt, and the body has none.

## Word budget
After M1 and S1: 130 + 0 + 0 = 130 (`wc -w`). Per line 20 5 13 29 31 22 10, under the 131 cap, with line 1 at 20 and no brand-fixed word cut (L108).
This is round 3, the last. Per "The loop", the owner decides. Copy M1 and S1 to `mistakes.md` (step `gate`, round 3).
