gate: fail (1 must-fix, 2 should-fix)

(Critic, round 3, re-gate, the last round. G0: pass. `viewer.md` holds only the spoken lines and what is on screen. Its spoken block equals `film/script.txt` line for line: `diff` shows only the blank line before "## On screen". `wc -w film/script.txt` = 120; `awk 'NF{print NF}'` = 15 5 8 9 11 19 10 13 20 10, which matches `beats.md`'s word table. The main idea is 25 words by `sed -n 's/^Main idea: //p' lesson.md | wc -w`.)

---
# Student notes (round 3)

## Main idea
ChatGPT is moving to one shared usage allowance, like one phone data plan covering every phone, so Codex (the coding agent) now draws from the same pool as chat, while plain Instant text chats still don't use any of it.

## What I learned
1. Shared allowance, via the phone plan. Phones used to each have their own data plan. Now one data allowance covers every phone, and texts don't count against it. The video used this to explain how ChatGPT's usage is being pooled.

2. How Plus used to work. ChatGPT Plus used to count Chat separately from Codex, OpenAI's coding agent. So there were two separate bars, like separate data plans per phone. Now Codex shares one allowance with the rest, and this is rolling out.

3. What counts and what doesn't. You might think every chat counts, even on Instant, the default model. The video's example was ten Instant text chats, and they don't move the bar, like texts. Voice, images, higher reasoning models and Codex all take slices from the one allowance.

4. Bigger tasks use more. Like streaming video eats more data than a text, a big Codex task takes a large slice and a small task a thin one. OpenAI counts what models read and write, meaning the words going in and out.

## Unclear, on faith, scroll-away
- "Rolling out": when, and to whom? Not said. I'd take it on faith.
- "Instant text chats never count": the claim comes with no reason why. Does it really cost them nothing, or is it just not counted? The "ten chats" figure is labeled "our example", so I can't tell if there's a limit.
- "Higher reasoning models": I can't say what makes a model "higher reasoning", or how it differs from Instant.
- "Codex" and "OpenAI's coding agent": I only get a loose idea of what it does.
- "Allowance": no number or size is given, so I don't know how big the bar is or how fast slices drain.
- "What models read and write": no unit (tokens?) is named, and I can't tell how that turns into a slice.
- Line 4 "A phone plan shows how." The phone analogy is shaky: on the phone plan, texts are free and data is shared, but the old Plus split is compared to "each phone with its own plan", which feels like a different thing from Chat vs Codex.
- Scroll-away moments: the opening line 4 is dense, with "shared usage is rolling out, but... never count" packed in. The "What we learned" recap (line 16) repeats the earlier points, so I'd skim past it. The subscribe/comment ask at the end is another scroll-away point.
- I also can't tell whether a Plus user is better or worse off now. Is my allowance bigger or smaller? Not said.

## Answers
Q1. The ten Instant text chats use none of the allowance; the bar doesn't move. On the phone plan, texts work the same way: they don't count against the data allowance.

Q2. Voice, images, higher reasoning models and Codex share ChatGPT's one allowance now. Before, ChatGPT Plus counted Chat apart from Codex, with separate bars. On the phone plan, the change is that each phone once had its own data plan, and now one data allowance covers every phone.

Q3. Bigger tasks use more because OpenAI counts what models read and write, so more words in and out means a bigger slice. On the phone plan, video works the same way: a video takes a large slice of data and a text takes none.

---

# Critic (round 3)

## Earlier fails, now
| Round | Fail | Status now |
|---|---|---|
| 1, fix 1 (must) | the "now" was a rule that remained | **Fixed** (since round 2). The now is still Codex: "now Codex shares one allowance, rolling out." The student's main idea puts Codex in the change and Instant under "still". |
| 1, fix 2 (must) | "Instant" had no kind word | **Fixed** ("even on Instant, the default model."; chip on item 10). |
| 1, fix 3 (must) | "higher reasoning" had no kind word | **Fixed**. It is now "higher reasoning models" in line 7, item 13, `beats.md`'s flow section and `package.md` description line 2. `grep -rniE 'higher reasoning( and|,| or)'` outside the gate files hits only `research.md` rows 9 and 10, which are verbatim source quotes. |
| 1, fix 4 (must) | Q1 asked "what changes" (L118) | **Fixed** (Q1 asks "How much ..."). |
| 1, fix 5 (should) | "Plus" had no kind word | Dropped with the L92 record (round 2 accepted it). Not counted again. |
| 1, fix 6 (should) | stop X2 drawn on neither side | **Closed.** `research.md` moved row 11 to "Left out" with its reason: a data allowance is no fixed number of videos either, so the story does not break there. I agree. "Left out" and the X table were updated in the same edit (L101), and the L101 entry says so. |
| 2, fix 1 (must) | main idea 26 words | **Fixed.** 25 by the record's `wc -w`. The text is round 2's suggested sentence, word for word. The L58 entry points to the record and states no number, which L74 (2026-12-11) allows. |
| 2, fix 2 (must) | takeaway's before side had no time word | **Fixed.** "like separate data plans, Plus once counted Codex apart;". Line 5 says "ChatGPT Plus once counted Chat apart from Codex", and item 8, item 17, the item 19 card and `beats.md` shots 7, 16 and 18 take "ONCE". The L66, L98 and L100 entries quote the new sentence. The payment (line 5, "used to count" -> "once counted", -1) keeps line 1 whole, and the voice stays at 120 words. |
| 2, fix 3 (must) | sweep record's allowed hits were files and typed categories | **Partly fixed; still open** (must-fix 1 below). The stale names are fixed, and the allowed hits are now `path:line` from the output. But the record's header still lists whole files as exempt, and each hit's reason is a per-file template, wrong on some lines. |
| 2, fix 4 (should) | "rolling out" never says to whom | **Still open** (should-fix 1 below). The student asks again, for the third round running ("'Rolling out': when, and to whom?"). The writer's L92 record names no cut tried and gives a reason that L129 removes. |

## G1-G13
| # | Check | Result | Fix |
|---|---|---|---|
| G0 | Viewer file | pass | - |
| G1 | Main idea is an insight (full) | pass. "In ChatGPT shared usage, Codex, Voice, images and higher reasoning models now share one allowance, bigger tasks using more; Instant text chats still don't count." It is 25 words. Its subject is the product by name, with "In ChatGPT shared usage" as the scope. It states what to believe, not who or when. It has no absolute word ("still don't count" is row 2's "remain unlimited" and row 8's "don't count toward your allowance"). | - |
| G2 | Deepest true idea (full) | pass. The sources' "not yet" is the Plus rollout (rows 4, 5). It is a condition, not a deeper idea, and "rolling out" carries it. Row 10 (a switch to higher reasoning counts) is narrower, and line 7 covers it. Row 19 (resets "more often than before") is OpenAI's forecast, left out with a reason. It is also the student's "bigger or smaller?" wish. | - |
| G3 | The student got it (full) | pass. Main idea: "Codex ... now draws from the same pool as chat, while plain Instant text chats still don't use any of it". That is `lesson.md`'s core: one allowance with Codex in it, Instant text chats still free. "bigger tasks" is in the student's item 4 and in Q3. Q1, Q2 and Q3 are each answered whole, story parts included. The student's faith marks fall on no key: "Rolling out" is in no key (should-fix 1). "Why are they free?" has no row giving a reason, and Q1 asks how much. "No unit (tokens?)" and "how big the bar is" are wishes for detail the length cannot hold: row 11 says the percentage is no fixed number. | - |
| G4 | Questions worth asking | pass. Q2's question asks "how did ChatGPT Plus count Codex before", and its key is "ChatGPT Plus once counted Chat apart from Codex", the line 5 clause pasted after the round's last cut. | - |
| G5 | Shown, not asserted | pass (unchanged; item 8's card carries "ONCE") | - |
| G6 | Why it matters | pass. Its first quote now reads "ChatGPT Plus once counted Chat apart from Codex, OpenAI's coding agent.", word for word line 5. The other three quotes are unchanged and current. | - |
| G7 | Misconception | pass (unchanged) | - |
| G8 | No faith steps | pass. The record prints all three "like"s with the 6 words after each, and each is followed by the act the story shares. | - |
| G9 | Every line serves | pass on the changed lines. "once counted" is the one verb "count", and item 8 reads "CHATGPT PLUS ONCE COUNTED CHAT". Body scroll-aways: the recap only (line 1 is the opening, the close is exempt). The student calls the phone mapping "shaky" (phones vs Chat/Codex), but answers Q2's story part right, so no fix (see G13). The hedge "rolling out" without its other case: should-fix 1. | S1 |
| G10 | True main idea (full) | pass. Takeaway: "So, what we learned: like separate data plans, Plus once counted Codex apart; now Codex shares one allowance, rolling out." The before side names Plus (narrowing list: "The before is Plus's separate Chat limits ... told with 'once'"). Only the step that changed takes the past (L100). The now side keeps line 1's condition "rolling out" after the claim (L66). The item 19 card carries the same words in the same order. Every claim has its row (rows 2, 3-5, 13-15). | - |
| G11 | Carry-over limits | pass. X1 is drawn (items 5-7 texts only; item 12 Voice takes a slice). X2 left the table with a reason. | - |
| G12 | Lessons | **fail, must** (L74): the sweep record still exempts whole files and gives per-file reasons (must-fix 1). Also: the L92 entry omits round 2's should-fix 4, and the dropped record names no cut tried (in should-fix 1). The L108 entry, `beats.md:44` and `mistakes.md:23` say round 2's payment cut "your", but it cut "but" (should-fix 2). | 1, S1, S2 |
| G13 | A story everyone knows | pass (S1-S4 carry the before, the now and "bigger uses more"). The student finds "each phone with its own plan" a different thing from Chat vs Codex. The mapping (each device, each product, its own count) holds, and the student's Q2 answer uses it correctly. A bridging "like" in line 5 would cost about 3 words the budget does not have. No fix. | - |

Key re-tick against `film/script.txt` (round 3; every key of every question, after this round's last cut):
- Q1: "Like texts, our ten Instant text chats don't." (line 6), "Texts don't count." (line 4).
- Q2: "Voice, images, higher reasoning models and Codex share one allowance." (line 7), "ChatGPT Plus once counted Chat apart from Codex" (line 5), "Each phone once had its own data plan." (line 3), "One data allowance covers every phone." (line 4).
- Q3: "bigger tasks use more: OpenAI counts what models read and write." and "Like video," (line 8).
- All are spoken, and the record's `qcheck.py` found 82 of 82 quotes. `grep -niF 'used to count' lesson.md` hits only the L108 entry (payment history) and the record. No key holds the old words.

Word budget: 120 now. Must-fix 1 changes 0 spoken words. Should-fix 1's shortest form is +2 and its best paired cut is -1 (net +1, see its entry). Should-fix 2 changes 0 words.

## Must-fix 1: the sweep record still exempts files, and its reasons are per-file templates
- **What:** `lesson.md`'s sweep record, an earlier must-fix (round 2, fix 3) that is only partly fixed. Severity: must-fix (G12, L74 repeated 2026-12-17: "an allowed hit is a line, never a file"; 2026-12-18: "allowed hits are copied from that run's output, never typed").
  - The header still lists files as exempt. `lesson.md:77`, the record's opening parenthesis, still lists whole files and areas: "`mistakes.md`; ... the gate history files `gate_round*.md` and `gate_student*.md`, which quote the old lines; ...".
    - It also names exemptions this run never hit: "`research.md`'s quoted source rows 18 and S4", "the scaffold's comment in `film/sets/symbolic.js`".
    - This is round 2's prose list, left in place beside the new line list.
  - Each allowed hit's reason is a template chosen by file, not by line, and three are wrong:
    - `gate_student1.md:22`, `gate_round1.md:27`: "gate history: quotes an old line". The hit is the student's own "that word isn't used", which is "used" in another sense, not an old line.
    - `gate_student2.md:8`, `gate_round2.md:13`: the same reason. These hits are the student's own words, "each phone used to have its own plan", not a quote of an old line.
    - `lesson.md:64`: "lesson.md: current quote of the script or of this record". It is the L108 entry, quoting the old words 'used to count' as payment history, not a current quote.
  - The run's own invocation is never pasted, only described ("printed by $RUNNER_TEMP/.../sweep.py, unedited"). Neither is the invocation of `cutlist2.py`, which built the cut list (L74, 2026-12-18: "the sweep command is pasted in the record exactly as run").
  - Every hit the run printed is in fact allowable. The fault is the record, not a stale line.
- **Fix:** net 0 spoken words.
  - Cut from `lesson.md:77` everything after "the old record was cut before it ran." up to the closing parenthesis.
  - Paste above the first `$` line the two commands as run: `$ python3 .../cutlist2.py ...` and `$ python3 .../sweep.py ...`.
  - Give each allowed hit its own reason, written for that line:
    - `gate_student1.md:22`, `gate_round1.md:27`: "the student's 'isn't used', another sense".
    - `gate_student2.md:8`, `gate_round2.md:13`: "the student's own 'used to have'".
    - `lesson.md:64`: "L108 entry: payment history names the cut words".
    - `beats.md:24`: "draft-voicing history".
    - `beats.md:44`: "hook-section history of round 2's payment".
    - Keep "gate history" only for lines that quote an old script line.
  - Re-run `sweep.py` unedited after the edit (the record is cut first, L122), and copy the hit list from that output.
- **Rule:** An allowed hit's reason is written for its line, never chosen by its file; a fix that replaces a record's prose deletes the old prose in the same edit.

## Should-fix 1: "rolling out" still never says to whom (third round)
- **What:** The takeaway "... now Codex shares one allowance, rolling out." and line 1 "is rolling out" never say it is Plus still waiting. Row 4: "Shared usage is rolling out to Plus." The student has asked in all three rounds. Severity: should-fix (G9, a hedge without its other case). G10 is not broken: "rolling out" keeps the claim true.
  - `lesson.md:25`'s drop record gives the wrong reason. It says +2 "makes the takeaway 22 words, over the 20-word cap (L117)". L129 says the "So, what we learned:" conclusion "is the one exception to L117's cap", so 22 words is allowed.
  - It also says "no paired cut was found" without naming the cut tried (L92, 2026-12-13: "write its shortest form ... and the cut tried").
  - The L92 Lesson check entry ("round-1 should-fixes 5 and 6") does not list this drop.
- **Fix:** Shortest form, the takeaway (+2, 20 -> 22 words, one sentence, L129): "So, what we learned: like separate data plans, Plus once counted Codex apart; now Codex shares one allowance, rolling out to Plus." Source: row 4 "Shared usage is rolling out to Plus."
  - Card item 19's amber line becomes "NOW CODEX SHARES ONE ALLOWANCE, ROLLING OUT TO PLUS.", and `beats.md` shots 17 and 18 change with it.
  - Paired cut tried, line 6 (-1, 11 -> 10 words): "You'd think every chat counts on Instant, the default model."
    - It keeps the believed subject "every chat" (L120) and the gloss, and the item 10 card becomes "EVERY CHAT COUNTS ON INSTANT?".
    - It also needs the Misconception, L63, L89 and L120 entries re-quoted.
  - No second body word was found outside the keys, the glosses, the turn and the brand's fixed words. Line 1's "but" is barred by L128 (pay from the body). Dropping "Plus" from the before side breaks the narrowing list. "data" in "data plans" or "data allowance" would merge the story's unit with ChatGPT's (L76).
  - Net +1 (121 words, roughly +0.3 s on the 59.4 s estimate). That breaks the owner's net-0 rule for this round, so apply it only if the owner accepts 121 words. Otherwise leave the script as it is.
  - Either way, rewrite `lesson.md:25`'s record:
    - the reason: "the voice is at 120 words and about 59.4 s; L129 allows 22 words, so the cap is not the reason";
    - the cut tried: "'even' in line 6, -1; no second body word";
    - and add round 2's should-fix 4 to the L92 entry.
- **Rule:** none (L92 already says to name the cut tried; L129 already exempts the conclusion from L117).

## Should-fix 2: the history says round 2's payment cut "your"; it cut "but"
- **What:** Round 2's fix 2 proposed "OpenAI's ChatGPT shared usage is rolling out; your Instant text chats still never count.". It cut "but" and kept "your". Severity: should-fix (G12 bookkeeping). The writer's choice not to cut from line 1 stands on L128 anyway.
  - Three places record it as cutting "your":
    - `lesson.md:64`, the L108 entry: "never with line 1's 'your'";
    - `beats.md:44`: "Gate round 2 suggested paying the takeaway's 'once' with line 1's 'your'";
    - `mistakes.md:23`: "Round 2's suggested payment cut 'your' from line 1, which L108 forbids".
  - Also `research.md:54`: "What changed is Codex: Plus counted it apart (rows 13-15)". This is the one before-side sentence without "once", which the narrowing list asks of every before line.
- **Fix:** 0 spoken words.
  - In all three places, write that round 2 cut "but" from line 1, and that it was turned down under L128 (a line-1 cut; pay from the body).
  - `mistakes.md:23`'s cause becomes "the critic's payment cut a line-1 word (L128)".
  - `research.md:54`: "Plus once counted it apart".
  - Add the changed spans to the next sweep's cut list.
- **Rule:** none (a one-off misreading).
