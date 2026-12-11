gate: fail (3 must-fix, 0 should-fix)

Round 2 (re-gate). Critic: a fresh agent that did not write the episode. Script graded: `film/script.txt` at 129 words (`wc -w`), line 1 at 20 (`awk 'NF{print NF}'`: 20 5 13 29 30 22 10). Budget: style A, about 120-125, cap 131 (125 + 5%). The fixes below add 1 word: 130, line 1 unchanged at 20.
G0: pass. `viewer.md`'s spoken lines match `film/script.txt` line for line (`diff` shows only a trailing blank line), and `viewer.md` holds no notes, ids, rows or shot numbers.
Re-checked: round 1's M1-M4 and S1, every changed line (script lines 1, 3, 4, 5, 6; viewer items 2, 5, 9, 12, 15, 16, 18; all of `lesson.md`; research rows 19, 20, S6, the analogy stop; `beats.md`; `package.md`), and G1, G2, G3 and G10 in full.

## Student notes and answers (verbatim, from `gate_student2.md`)

# Student notes

## Main idea
In Google's Gemini API, you can now add a new rule in the middle of a chat by putting it at the end, like a constitutional amendment, so the model doesn't have to reread the whole earlier conversation. It is still in preview.

## What I learned
1. The old problem. If an AI agent has opening rules and you need to change one at turn 40 (the video's example: refunds pause), you had to rewrite the opening rules. Because the start changed, all 40 turns had to be reread, which costs more money and makes you wait longer.
2. The Constitution comparison. Congress adds amendments at the end instead of rewriting the original text, so the original stays whole. The video says Gemini now works the same way.
3. The new way. A "system input step" adds the refunds-pause rule after turn 40, at the end. The opening rules stay unchanged, so earlier turns are not reread (the meter stays at 0). Google says the rule keeps full weight. This is in preview, which the video calls "still a beta".

## Can't explain / faith / scroll away
- "system input step": what is it exactly? Is it a field, a message type, a function? I couldn't set one up from this.
- "Reread": I took on faith that the model rereads the whole conversation when the start changes. The video doesn't say why, and I guess it is something like caching. It never uses that word.
- "Turns reread: 40" is just the example's number. How much does it really cost or slow things down? "More cost, more waiting" has no figures.
- "Google says it keeps full weight": what does "full weight" mean? How would the model treat a rule at the end compared with one at the start? It's the company's word, with no test shown.
- "Preview": the video says "still a beta", but not what could change or when it will be generally available.
- Line I'd scroll away from: "Gemini A P I mid-conversation instructions, Google's developer tool: you change agent rules at turn forty: why no reread cost?" It is dense and a bit garbled.
- Another one: "Here's why, with the Constitution." The history detour feels long before I get to the point.
- The recap "So, what we learned: until now, a turn-forty rule meant a forty-turn reread..." repeats what I just heard.
- The "unlike the Constitution" screen is confusing. The audio never says what the difference is.

## Answers
Q1. Until now, changing a rule at turn 40 meant editing the opening rules at the start. Since the start changed, the 40 turns after it had to be reread, which meant more cost and more waiting. Congress put amendments at the end and did not weave them into the original text, so the original stays whole.

Q2. Your system input step adds the rule at the end of the chat, after turn 40, instead of inside the opening rules. The start stays whole, so earlier turns are not reread. This is like an amendment: it is attached at the end and the original is untouched.

Q3. I believe the video says the rule keeps full weight when it is added at the end, meaning it counts as much as if it were at the start. The one saying so is Google.

## G1-G13

| # | Result | Notes |
|---|---|---|
| G1 | pass | "In the Gemini API, in preview, a new rule added at the end, like an amendment, leaves the start whole, so earlier turns aren't reread." It is 25 words (`sed -n 4p lesson.md \| wc -w` gives 25). The viewer comes away thinking that a rule given mid-chat no longer has to cost a reread. That is not a headline. The product (the Gemini API) frames the sentence, and it holds no absolute word or superlative. The condition list holds only "in preview", with no before-side word. |
| G2 | pass | The deeper candidate is still "you no longer trade cost for authority": rows 6 + 8, where the user-message workaround kept the cache but lost weight. It needs a second before, which the 2 words left under the cap can't hold. The done-but-not-yet gap ("in preview", rows 1, 16, 19) is spoken and glossed on screen. |
| G3 | pass | The student's main idea ("add a new rule ... at the end, like a constitutional amendment, so the model doesn't have to reread the whole earlier conversation ... still in preview") matches `lesson.md`'s. I re-ticked every key part against `film/script.txt`. Q1: "Until now, you had to weave that into the opening rules: the start changes, so forty turns get reread: more cost, more waiting" is line 4 word for word, and "Congress put amendments at the end, not woven in" is line 3. The student has all of it. Q2: "your system input step adds the rule at the end, like an amendment. The start stays whole: earlier turns aren't reread." is line 5, and "the original stays whole" is line 3. The student has all of it. Q3: "Google says it keeps full weight." is line 5, and the student answers "keeps full weight ... The one saying so is Google". The "I believe" and "what does full weight mean ... no test shown" notes repeat the spoken, credited claim correctly and then ask how it works inside, which no source shows. The wish rule wins, and the seal shared with OPENING RULES (item 15) draws the other side. The "reread: why?" note repeats the spoken reason ("Because the start changed, all 40 turns had to be reread") and asks about caching inside, which is also the wish rule. |
| G4 | pass | Q1 asks why plus the story part, Q2 asks how plus how-like, and Q3 asks what changes plus who says so. Each key is pasted from spoken clauses. Q2's key leaves out Q3's credit, and Q1's key leaves out "Our example: turn forty, refunds pause." After M2, re-paste Q3's key (its question already asks who says so). |
| G5 | pass | The meter goes 0 -> 40 (item 10) against 0 (items 14, 16). The sheet woven in and crossed out sits beside the sheet at the end (item 6). The amber changing start (item 9) stands against the start that stays whole (item 14). The seal shared with OPENING RULES (item 15). Unchanged since round 1. |
| G6 | pass | Why it matters is lines 4 and 5 word for word. Re-paste the line-5 part after M2 (L72). |
| G7 | pass (round 1 M2 fixed) | The belief is "must be woven into the agent's opening rules". The voice says "Until now, you had to weave that into the opening rules: the start changes, so forty turns get reread", then corrects it in line 5. "Had to" is the past step, and the consequence that still holds is in the present (row 4, row 10). The hook, "you change agent rules at turn forty: why no reread cost?", is read against the narrowing list: row 2 ("without re-reading the entire conversation or driving up costs") supports it. |
| G8 | pass (round 1 M3 credit fixed) | "Google says ... full weight" credits row 8. Every "had to" carries its reason in the same breath ("the start changes, so forty turns get reread"). |
| G9 | **fail: M2** | Round 1's M1 is met. Line 1 reads "Gemini A P I mid-conversation instructions, Google's developer tool", with the full name first, the maker and kind word as an apposition, and "you" kept. Round 1's M3 split is met (16, 8, 6 words). Round 1's M4 is met: item 12 reads "IN PREVIEW: STILL A BETA" (row 19). The split made a new problem: "Google says it keeps full weight." now follows "The start stays whole: earlier turns aren't reread.", so "it" is first heard as the start, not the rule (L98 and L67 repeated 2026-12-09: every line a word payment touched is re-read for a second meaning). Cards against the voice: every card is the voice's own words, apart from the L67 gloss "STILL A BETA". |
| G10 | **fail: M1** | The main idea is no wider than rows 1, 2, 7, 8, 9 and 16, and its subject sits in the Gemini API. The before claim matches row 4, Google's own "Until now, you couldn't give the model a new system instruction ... without invalidating the cache". The user-message workaround (row 6) was never a rule with full weight, so "had to" holds. The takeaway's before word opens the before side ("until now"), its tense marks what changed (L100), and "in preview" follows the now claim. But the before side, "a turn-forty rule", doesn't say whose rule it is. The turn-forty rule is our counted example, so the takeaway states our example's 40 as a general fact (L66, L98 repeated 2026-12-08: the before side names whose before it is, as in "our ten prompts"). The card in item 18 repeats the gap (L114). |
| G11 | pass (round 1 S1 met) | Item 16 is "UNLIKE THE CONSTITUTION:" over "EARLIER TURNS AREN'T REREAD". It opens with the part the story lacks, it is worded as a difference under a heading (L101 repeated 2026-12-06), and the parchment has no meter. The student still found it confusing, but the analogy suggests nothing false (Congress isn't said to save reading time), so this is not a fail. L93: the cost win has "Google says it keeps full weight". |
| G12 | **fail: M3** | `lesson.md`'s L115 entry quotes "your agent", which round 1 cut from line 1 (now "change agent rules"). That is a stale quote (L74). The sweep that should have caught it filters out the whole of `lesson.md` (`grep -vE '^\./(gate[^:]*\|mistakes\|lesson\|trace)\.md:'`). That exemption covers a whole file, not one phrase (L74 repeated 2026-12-02). Its patterns hold cut words inside longer phrases ("give your", "but why"), with no pattern for "your agent" (L74 repeated 2026-12-08 and 2026-12-09). Unswept, `lesson.md` keeps the cut word "weaving" in Q1's question (line 13; L74 repeated 2026-11-28: any hit outside a Picture line). The L81 entry's "16, 8 and 6 words" is a hand count, not pasted `wc -w` or `awk` output (L74 repeated 2026-12-03). I ticked every other entry against the current script and `viewer.md`, and each holds: L3, L58, L59, L60, L61, L62, L63, L64, L65, L66 (the quote is current; its gap is M1's), L67, L68, L69, L70, L71, L72, L76, L77, L78/L84/L92/L97/L102 n/a, L89, L93, L95, L96, L98, L100, L101, L103, L108, L109, L114, L116. The pasted `wc -w` and `awk` output and the round label ("round 2") are current. |
| G13 | pass | Congress's amendments at the end (S4, S6) carry the before ("not woven in") and the now ("at the end ... the original stays whole"). Line 4 says the before in the story's word ("weave"). The takeaway brings back "amendment". The story's facts have rows (S1-S6). |

## Must-fix

**M1. The takeaway's before side never says whose turn-forty rule it is (G10: L66, L98 repeated 2026-12-08; L114). Must-fix, 0 words.**
- What: line 6, "until now, a turn-forty rule meant a forty-turn reread". The 40 is our counted example ("Our example: turn forty"), but the takeaway states it as anyone's rule. The before side has to name whose before it is ("as before, our ten prompts ..."). The card in item 18, "UNTIL NOW, A TURN-40 RULE MEANT A 40-TURN REREAD", drops the example's owner, which every later card of the example must repeat.
- Fix: line 6 becomes "So, what we learned: until now, our turn-forty rule meant a forty-turn reread; now it's an amendment at the end, in preview." ("a" -> "our", net 0, still 22 words). In the same edit, change item 18's card to "UNTIL NOW, OUR TURN-40 RULE MEANT A 40-TURN REREAD", along with `viewer.md` line 14 and item 18, `script.md`, `beats.md` shots 16-17, and `lesson.md`'s L66, L98 and L100 entries (re-quoted).
- Rule: none (L66/L98, repeated 2026-12-08, already say it: the takeaway's before side names whose before it is, and for a counted example that owner is the example's "our").

**M2. "Google says it keeps full weight" reads as the start keeping its weight (G9: L98, L67 repeated 2026-12-09; G3 Q3). Must-fix, +1 word.**
- What: line 5's third sentence. Round 1's split put "it" right after "The start stays whole: earlier turns aren't reread.", so the nearest "it" is the start, not the rule. Q3 asks about the rule, and the student answered with "I believe".
- Fix: replace "Google says it keeps full weight." with "Google says the rule keeps full weight." (6 -> 7 words, +1; line 5 30 -> 31; script 129 -> 130, under the 131 cap). Item 15's card becomes "GOOGLE SAYS THE RULE KEEPS FULL WEIGHT". Re-paste Q3's key, Why it matters (L72), and the L69, L81 (now 16, 8, 7), L93 and L76 entries. Also update `lesson.md` line 23, `beats.md` shot 14 and its on-screen-words row, `script.md`, and `package.md`'s "moment" bullet ("Google says the rule keeps full weight"; L76 repeated 2026-12-07: a word swap reaches `package.md` in the same edit).
- Rule: When a fix splits a sentence, any pronoun now opening a new sentence is replaced by its noun ("the rule"), because the nearest noun in the sentence before is what the listener hears.

**M3. `lesson.md`'s bookkeeping misses its own stale words: the sweep exempts the whole file, and its patterns are phrases (G12: L74 repeated 2026-12-02, 2026-12-03, 2026-12-08, 2026-12-09, 2026-11-28). Must-fix, 0 spoken words.**
- What: (a) The L115 entry quotes "your agent", which is no longer spoken. (b) Q1's question (line 13) keeps the cut word "weaving". (c) The L81 entry's "16, 8 and 6 words" is a hand count. All three survive because the sweep's `grep -vE '^\./(gate[^:]*|mistakes|lesson|trace)\.md:'` drops every `lesson.md` hit, and its patterns "give your" and "but why" are phrases, with no "your agent" pattern.
- Fix: (a) Re-quote the L115 entry: "'Gemini A P I mid-conversation instructions, Google's developer tool' (line 1), 'agent rules' (line 1) and 'your system input step' (line 5)". (b) Q1 becomes "Until now, why did a rule change mid-conversation mean a reread, what did that cost, and what did Congress do with amendments rather than weave them in?" ("weave" is spoken in line 4; the key is unchanged). (c) Replace the L81 count with the pasted output of `sed -n 9p film/script.txt | tr '.' '\n' | awk 'NF{print NF}'` (16, 8, 7 after M2). Rerun the sweep for round 3 with one pattern per cut word or cut pair: "\bgive\b", "your agent", "\bbut\b", "eighty", "House", "1789", "weaving", "\bchanged\b", "got reread", "used to", "new rule", plus this round's "a turn-forty", "A TURN-40" and "says it keeps" (M1, M2). Filter out only `gate*.md`, `gate_student*.md`, `mistakes.md` and `trace.md`, and keep `lesson.md` in. List each allowed hit by file and line (in `lesson.md`: only the sweep record's own lines and the L74/L108 entries that name the cut words). Change the round label to "round 3", and describe the new filter in the L74 entry.
- Rule: none (L74 already says it: the sweep runs over the whole folder, `lesson.md` included, one pattern per cut word, with exemptions by single phrase, never by file).

## Should-fix
None.

## Not failed (student's notes)
- "System input step: a field, a message type, a function?" Line 5 says what it does and whose it is ("your"), and item 13 draws it attaching after turn 40. How to send it is beyond 60 seconds (rows 11, 18 go in the description).
- "Reread taken on faith / caching": the student repeated the spoken reason, so the wish rule applies (rows 9, 10 are how the cache works inside).
- "More cost, more waiting has no figures": Google gives none (row 5). The example counts turns.
- "Preview: what could change, when GA?": the sources give no date. "STILL A BETA" is the gloss row 19 supports.
- "Full weight: what does it mean, no test shown": the claim is credited, its other side (the opening rules' seal) is drawn in item 15, and no source gives a test.
- Scroll-aways: line 1 (the hook) and line 2 (the announcement) are exempt. The recap is 1 in the body, under the 2-moment limit. The item 16 confusion is covered under G11.

## Word budget
After M1-M3: 129 + 0 + 1 + 0 = 130 (`wc -w` on a scratch copy with the M1 and M2 lines; per-line awk 20 5 13 29 31 22 10). That is under the 131 cap, and line 1 stays at 20 spoken words. No brand-fixed word is cut (L108).
Copy M1-M3 to `mistakes.md` (step `gate`, round 2) before round 3 overwrites this file.
