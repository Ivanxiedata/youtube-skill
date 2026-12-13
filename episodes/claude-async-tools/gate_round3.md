gate: fail (4 must-fix, 2 should-fix)

# Student notes and answers (verbatim, gate_student3.md)

## 1 Main idea
Normally when Claude uses a tool that takes a long time, it just sits and waits for the result and can't talk to you. With "async tools" your app can say "still running", so Claude keeps working and chatting with you until the result arrives.

## 2 What I learned
- Ordinary tool calls: Claude calls a tool (the example was a 20-minute code test) and gets exactly one result at the end. While it runs, Claude waits and doesn't answer you. The video compared this to standing by the host's stand at a restaurant, listening for your name.
- Async tools: it's like a restaurant pager. Your app tells Claude "still running", Claude carries on working and answering your questions, and when the test finishes the result buzzes in like a pager. You can wait anywhere, not just by the stand.
- Condition: this only works if your app supports it ("if your app allows").
- Risk: a fake result (for example one pasted inside an email from someone else) can fool Claude into thinking it's the real tool result. Anthropic warns about this.

## 3 Gaps
- "Async tools in Anthropic's developer A P I": what is the API here, and who sets this up, a developer? I'm not sure if I as a normal user get this.
- "Anthropic's twenty-minute code test": what is this test? A real product, or just an example of a slow tool?
- "if your app allows": what does the app have to do to allow it? Never explained.
- "your app says still running": how does the app say that technically? Taken on faith.
- "a fake result can fool Claude": how would a fake result get in, and why does the pager version make that possible when ordinary calls don't? "Unlike a pager" confused me; it says it but not why.
- "Claude waits" meter / "CLAUDE WAITS": waiting for what exactly, a percentage of what? Just the 20 minutes?
- Moment I'd scroll away: "So, what we learned: as before, ordinary tool calls keep Claude by the stand through Anthropic's twenty-minute code test." It's a long, jargon-heavy repeat.
- Also the opening line, "Claude answers you during a twenty-minute code test, if your app allows", was dense.

## 4 Answers
Q1: While Claude runs Anthropic's twenty-minute code test, what changes for you with async tools compared with ordinary tool calls, why does Claude wait with ordinary ones, and which restaurant wait matches each? A: With ordinary tool calls Claude gets only one result, at the end, so it waits and can't answer you for the 20 minutes. That matches waiting by the host's stand. With async tools Claude keeps working and answering you while the test runs, and the result arrives later. That matches the pager, where you can wait anywhere.
Q2: How does Claude get its pager, and who decides whether it gets one? A: Your app hands it the pager, by saying "still running". Your app decides, since it only works if your app allows it.
Q3: How is Claude's pager unlike a restaurant pager, what can that do to Claude, and whose warning is that? A: A fake result can fool Claude, such as a look-alike result card inside an email from someone else. A restaurant pager doesn't have that problem. The warning is Anthropic's.

# Critic, gate round 3 (re-gate, the last round)

G0: pass. `viewer.md` holds only the spoken lines and plain picture descriptions. Its 8 spoken lines match `film/script.txt` word for word (`diff` of the Spoken section against the non-empty lines of `film/script.txt`: no output).

Word budget: style A, about 120-125 words, 131 at most (5% over 125). `wc -w film/script.txt` gives 130 and `awk 'NF{print NF}'` gives `20 13 20 12 16 11 28 10`. Every sentence is 20 words or fewer (the record splits on `.` and `?`). The fixes below cost: M1 +1 (line 6), and M2, M3, M4, S1 and S2 0 each, since they are bookkeeping or picture only. That makes **131**, which is 4.8% over 125. Line 1 is untouched at 20 (`wc -w`).

## Round-2 fails re-checked
- **M1 (the test had no kind word, so "Anthropic's test" sounded like a benchmark): fixed in the voice and on the cards. Not fixed in `package.md`.**
  - Lines 1 and 7 now say "twenty-minute code test". Item 2 reads "TOOL: ANTHROPIC'S 20-MINUTE CODE TEST" and item 12 reads "ANTHROPIC'S 20-MINUTE CODE TEST".
  - The student now ties the test to the tool: "Claude calls a tool (the example was a 20-minute code test)". Their leftover "a real product, or just an example of a slow tool?" is answered by their own section 2, so the wish rule applies.
  - Q1, Why it matters, and the L71, L84 and L114 entries all say "code test".
  - **But** round 2's fix said "`package.md` and `beats.md` take 'code test'". `package.md`'s description line 3 still says "a 20-minute test suite". See M3.
- **M2 (the takeaway's condition came before its claim): fixed.** "So, what we learned: as before, ordinary tool calls keep Claude by the stand through Anthropic's twenty-minute code test." This is 19 words, the claim comes first and the condition after it, and item 13 matches.
  - **But** the condition list it re-quoted now ticks "slow tool" on the before side. See M4.
- **M3 (the corner guest "TABLE FREE: NO PAGER"): fixed.**
  - Item 7 has no corner guest.
  - "Only slow tools" is in `research.md`'s narrowing list, and the stops are renumbered 1-3.
  - The L101 entry quotes items 11, 3/8 and 10.
  - The sweep shows "TABLE FREE" and "NO PAGER" only in round-history files and the record.
- **M4 (the sweep printed commands that never ran): partly fixed.**
  - The record is now literal `grep -rinE ... .` commands with their output, labelled "Round 3", over the whole folder.
  - **But** the removed words are grepped inside longer phrases ("test ends", "before a twenty"), never alone.
  - The pattern for the removed span, "through Anthropic's twenty-minute test", never ran.
  - See M2.
- **S1 (line 6 doesn't say when the fake-result risk opens): still open, and now a must-fix.**
  - This is the third student in a row to ask: "how would a fake result get in, and why does the pager version make that possible when ordinary calls don't? 'Unlike a pager' confused me; it says it but not why."
  - `beats.md` and `mistakes.md` drop it for the budget ("133 would be 6.4% over") but name no cut tried. That breaks L92 ("when a fix is dropped for the word budget, name the cut you tried").
  - Round 2 also counted the fix as +3, but "while a tool runs," adds 4.
  - A one-word version fits the budget. See M1.

## Table
| # | Check | Result | Note |
|---|---|---|---|
| G0 | viewer.md | pass | The spoken lines are identical to `film/script.txt`. There are no production notes. |
| G1 | Main idea is an insight | pass | "With Claude's async tools, a slow tool no longer has to make Claude wait: if your app allows, Claude keeps working and answering you." It is 24 words (record). It states a belief, not a headline or a mechanism. Its subject is the product. It has no absolute word ("no longer has to" is row 3's "can move on"). |
| G2 | Deepest true idea | pass | Rows 20b and 20c (a fake result, a risky call before its approval) are limits, and line 6 says the first. Row 17b ("your app ... does the waiting") is in the main idea as "if your app allows". The beta in Managed Agents (row 21b) is rightly left out. Row 6 ("as long as Claude has other work") is in the description. No deeper row fits 60 s. |
| G3 | The student got it | pass | The main idea matches: "your app can say 'still running', so Claude keeps working and chatting with you until the result arrives". I re-ticked every key against `film/script.txt` after round 2's cut. Q1's 4 parts are lines 3, 2, 5 and 4, each verbatim. Q2's parts are line 5 ("your app says still running") and lines 1 and 7 ("if your app allows"). Q3's key is line 6 whole. The student answered every part of all 3. Its faith notes ("how does the app say that technically", "what does the app have to do") come after a correct repeat of the spoken answer, so the wish rule applies. The fake-result "why" is M1. |
| G4 | Questions worth asking | pass (M1 rewords Q3) | All 3 ask how, why, what changes or whose, and each asks for every part of its key. No key holds a takeaway line whole. If M1's "mid-test" goes into Q3's key, Q3 must ask "when" in the same edit (L60, repeated 2026-12-07). |
| G5 | Shown, not asserted | pass | Item 6 vs item 10: the same 20-minute bar, with "CLAUDE WAITS" vs "ANSWERING YOU". Items 8 and 9 show the app handing over the pager, "STILL RUNNING". Item 11 shows the look-alike beside the real result. |
| G6 | Why it matters | pass | Every quoted part is a current spoken line, word for word: line 3, line 1's "Claude answers you during a twenty-minute code test, if your app allows", and line 5's "Claude keeps working and answering you". |
| G7 | Misconception | pass | "You'd think Claude answers you while a tool runs. Anthropic says ordinary tool calls get one result, so Claude waits." The belief is said, then corrected with its cause, and the subject is kept (L120). The belief is not true by default, so no "must" or "only" is needed. |
| G8 | No faith steps | **must-fix (M1)** | Lines 3, 6 and 7 credit Anthropic (L69). Line 3 gives the cause for the wait. Line 6 still doesn't say when a fake result gets in (row 20b: "While a call is running"). That was round 2's S1, and it was dropped without a tried cut (L92). |
| G9 | Every line serves | **must-fix (M3)**, should-fix (S1) | I re-read every card against the voice (items 2-15), and all use the voice's words. M3: `package.md`'s description draft still says "test suite" and "fake text" after the voice swapped them for "code test" and "fake result" (L76, repeated 2026-12-07; round 2 M1's own fix). S1: the meter "CLAUDE WAITS" has no base, and it is a second "CLAUDE WAITS" beside the chip. The student asked "a percentage of what?". |
| G10 | True main idea | **must-fix (M4)** | The before side opens with "as before", is in the present tense, names "ordinary tool calls" and credits "Anthropic's". Its condition comes after its claim. The now side keeps line 1's condition "if your app allows" word for word, after its claim. M4: `lesson.md`'s condition list ticks "slow tool" to "through Anthropic's twenty-minute code test ... after 'keep Claude by the stand'". Those are before-side words (G10 must-fix, L66/L68, repeated 2026-12-09). |
| G11 | Carry-over limits | pass for stops 1 and 3; should-fix (S2) for stop 2 | Stop 1 is said and drawn under "UNLIKE A PAGER:". Stop 3's difference (Claude keeps working, not idling) is said aloud in line 5. Stop 2 ("the host does it all") is not a difference: the host *is* "your app" in the mapping, so it is the analogy holding (S2). No speed or cost win is claimed (L93 n/a). The analogy lends no person's authority (L92 n/a). |
| G12 | Lessons | **must-fix (M2)**, plus M1's L92 | L74 (repeated 2026-12-12): each removed word or span is grepped alone. The record greps "test ends" and "before a twenty" (the removed "ends" and "before" inside longer phrases) and never runs the span "through Anthropic's twenty-minute test". I ran them alone myself: no stale hit outside history, source quotes and the record. The fault is in the record, not the files. I re-ticked the other Lesson check entries against the current script and `viewer.md`, and they quote current lines and items: L3, L58, L60-L65, L66, L67, L69-L71, L76, L77, L84, L89, L95, L96, L98, L101, L114, L116 and L117. L92's entry says n/a for the analogy, but its second clause (name the cut tried) is broken by S1's drop; see M1. |
| G13 | A story everyone knows | pass | The before ("wait by the host's stand") and the now ("a pager lets you wait anywhere") are in the restaurant's words (rows S1-S3). The takeaway returns to "the stand" and "its pager". |

## Must-fix

### M1: line 6 still doesn't say when a fake result gets in, and the should-fix was dropped with no cut tried (G8; G12/L92). Must-fix.
- **What**: "Unlike a pager, a fake result can fool Claude, Anthropic warns."
  - All three students asked how a fake gets in and why only with the pager. This round's student wrote: "it says it but not why".
  - Row 20b gives the window: "While a call is running, text in another tool's output can look like that call's result".
  - Round 2's S1 was left open for "133 would be 6.4% over", with no cut tried, which L92 requires. That count was also wrong: "while a tool runs," is +4.
- **Fix**: replace line 6 with **"Unlike a pager, a fake result can fool Claude mid-test, Anthropic warns."** That is 12 words (`wc -w`), **net +1**, and the total becomes 131 (4.8% over 125). "Mid-test" ties the risk to the code test already named in lines 1 and 7 (row 20b).
  - Same edit:
    - **Item 11**: the test bar is still filling behind the two cards, and the caption under them becomes "CAN FOOL CLAUDE MID-TEST".
    - **Q3** becomes "How is Claude's pager unlike a restaurant pager, what can that do to Claude and when, and whose warning is that?"; its key is the new line 6 (L60, repeated 2026-12-07).
    - **`research.md`**: stop 1's "Said" text takes the new line.
    - **`lesson.md`**: the L69 entry takes the new line, and the L92 entry records that the should-fix was paid at +1 with no cut.
    - **`beats.md`**: line 6's row and the word table take the new line.
    - Re-run the sweep with "a fake result can fool Claude, Anthropic" as the removed span.
- **Rule**: Before dropping a should-fix for the word budget, try the shortest wording (one word such as "mid-test" for "while a tool runs") and write down the cut you tried; a fix whose shortest form fits is never dropped.

### M2: the sweep greps removed words inside longer phrases and misses the removed span (G12/L74, repeated 2026-12-12). Must-fix.
- **What**: The record greps `'test ends'` and `'before a twenty'`. "test" and "a twenty" are kept words, so the removed words "ends" and "before" are only ever searched inside longer phrases. This is the "lost its tone" case that L74 (repeated 2026-12-12) fails. The removed span "through Anthropic's twenty-minute test" (line 7's old order, which round 2's M4 fix listed by name) was never grepped.
- **Fix**: bookkeeping, **net 0**.
  - Give `sweep.py` one pattern per removed word or span, each alone: `grep -rinE 'before' .`, `grep -rinE 'ends' .`, `grep -rinE "through Anthropic's twenty-minute test" .`, `grep -rinE 'TABLE FREE' .` and `grep -rinE 'NO PAGER' .`. Add M1's removed span "a fake result can fool Claude, Anthropic".
  - Paste the output unedited and keep the "Allowed hits" note. Hits for "before" in "as before" and "BEFORE:" are current script and card words.
  - Drop the longer-phrase patterns.
- **Rule**: none (L74 already says it).

### M3: `package.md`'s description draft keeps the words the voice swapped out (G9/L76, repeated 2026-12-07). Must-fix.
- **What**: `package.md` line 55 says "Anthropic's example: a 20-minute test suite" and "Anthropic's docs warn that fake text in another tool's output can look like a result". The voice says "code test" (round 2 M1, whose fix named `package.md`) and "fake result" (round 1 S1). L76 (repeated 2026-12-07) requires a word swap to go into `package.md`'s description drafts in the same edit.
- **Fix**: description only, **net 0** spoken words. Make line 55 read "Anthropic's example: a 20-minute code test, while Claude writes release notes. ... Anthropic's docs warn that a fake result in another tool's output can fool Claude mid-test, so enforce risky steps in your own code." The "mid-test" wording assumes M1 is applied.
- **Rule**: none (L76 already says it).

### M4: `lesson.md`'s condition list ticks "slow tool" on the takeaway's before side (G10/L66, L68, repeated 2026-12-09). Must-fix.
- **What**: The list reads: "'slow tool' (rows 12, 14) -> 'through Anthropic's twenty-minute code test' in line 7, after 'keep Claude by the stand'". That is a before-side word, which G10 (repeated 2026-12-09) forbids in the condition list. Slowness is also not a condition the main idea's trust rests on. Row 14 says that for a seconds-long tool an ordinary result is "simpler", not that async fails, so the now claim "Async tools are its pager, if your app allows" stays true without it.
- **Fix**: bookkeeping, **net 0**. The condition list holds only "if your app allows" (rows 3, 7, 19), ticked in line 7's now sentence after "Async tools are its pager". Move "slow tool" to a note: "the scenario, not a condition (row 14: ordinary is simpler for seconds-long tools); carried by line 1's 'during a twenty-minute code test' and the narrowing list". Update the L66 entry to match.
- **Rule**: A condition list holds only words without which the takeaway's now claim would be false; a scope of usefulness ("slow tools") is a narrowing note, never ticked on the before side.

## Should-fix

### S1: the meter "CLAUDE WAITS" has no base and repeats the chip (G9, a number or fill without its base). Should-fix.
- **What**: Items 6 and 10 draw a meter "CLAUDE WAITS" beside a chip that also says "CLAUDE WAITS". The student asked: "waiting for what exactly, a percentage of what? Just the 20 minutes?"
- **Fix**: picture only, **net 0**. Cut the meter. The chip ("CLAUDE WAITS" vs "ANSWERING YOU") and the same test bar filling to "20 MIN" already carry the contrast (G5 still passes). In the same edit, update `lesson.md` (Q1's Picture, L61 and L95), `beats.md` line 12 and item 10's "the meter stays almost empty".
- **Rule**: A meter on screen shows its full mark in the voice's words, or is cut when a chip already says the same thing.

### S2: `research.md` stop 2 ("the host does it all") is not a place where the analogy stops (G11). Should-fix.
- **What**: The mapping makes the host stand "your app". That the app tracks the work and sends the result is the analogy holding, not breaking: round 2's M3 rule.
- **Fix**: bookkeeping, **net 0**. Move stop 2 into the mapping paragraph ("the host = your app, which runs the work, tracks it and sends the result, rows 17, 17b"). Renumber the stops to 1-2 in `research.md`, `beats.md` line 9 and `lesson.md`'s L101 entry.
- **Rule**: none (round 2's M3 rule covers it).

Total after the must-fixes: 130 + 1 (M1) + 0 + 0 + 0 = 131 words (4.8% over 125); line 1 stays at 20.
