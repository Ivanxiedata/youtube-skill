gate: fail (4 must-fix, 1 should-fix)

# Student notes and answers (verbatim, gate_student2.md)

## 1 Main idea
Normally when Claude calls a tool in Anthropic's API, it has to sit and wait for the result; with "async tools" your app can say "still running" so Claude keeps working and chatting with you in the meantime.

## 2 What I learned
- Ordinary tool calls: Claude asks a tool (the video's example is a 20-minute test) to do something and gets exactly one result back. Until it arrives, Claude just waits and can't answer you. The video compared this to standing right by the host's stand at a restaurant, waiting to hear your name.
- Async tools: it's like a restaurant pager. Your app tells Claude "still running", Claude carries on working and answering your questions while the test runs, and the result shows up later (the pager buzzes and a RESULT card arrives). But it only works "if your app allows" it.
- A warning: with the pager approach, a fake result (a look-alike card inside an email from someone else) could fool Claude, and Anthropic warns about this.

## 3 Gaps
- "Anthropic's twenty-minute test": what test? Is it a real thing Anthropic ran, or an example job? Never explained.
- "if your app allows": allows what, and how does an app allow it? Taken on faith, repeated three times without detail.
- "Anthropic says ordinary tool calls get one result, so Claude waits." Why does one result mean waiting? Taken on faith.
- "Unlike a pager, a fake result can fool Claude": how does a fake result get in, and why is that specific to async? I'd scroll away here, it's confusing and rushed.
- What is a "tool call" or a "tool" exactly? Assumed known.
- "Your app says still running": says it to whom, in what form? Is it a message or a status code?
- "A P I": not explained (I roughly know it).
- "So, what we learned: as before, through Anthropic's twenty-minute test..." is a jumbled sentence; I'd scroll away.
- The restaurant "table is free: no pager" guest: what does that map to? Unclear.
- "Want more? Subscribe, and comment..." I'd scroll away.

## 4 Answers
Q1: While Claude runs Anthropic's twenty-minute test, what changes for you with async tools compared with ordinary tool calls, why does Claude wait with ordinary ones, and which restaurant wait matches each? A: With ordinary tool calls Claude can't answer you until the test finishes, because it only gets one result back, so it waits; that is like standing by the host's stand. With async tools Claude keeps working and answering you during the 20 minutes and the result arrives later; that is like waiting anywhere with a pager.
Q2: How does Claude get its pager, and who decides whether it gets one? A: Your app hands it the pager by telling Claude the job is "still running". Your app decides ("if your app allows").
Q3: How is Claude's pager unlike a restaurant pager, what can that do to Claude, and whose warning is that? A: Unlike a real pager, a fake result can be slipped in (like a look-alike card in an email from someone else), which can fool Claude into believing it. That's Anthropic's warning.

# Critic, gate round 2 (re-gate)

G0: pass. `viewer.md` holds only spoken lines and plain picture descriptions, and its 8 spoken lines match `film/script.txt` word for word (`diff`: no output).

Word budget: style A, about 120-125 words. `wc -w film/script.txt` gives 129, and `awk 'NF{print NF}'` gives `20 13 20 12 16 11 27 10`. Every sentence is 20 words or fewer when split on `.` and `?` (the sweep record prints them). The fixes below cost: M1 0 in line 1 and +1 in line 7, M2 0 (it is the same line-7 rewrite), M3 0 (picture only), M4 0 (bookkeeping only). That makes **130**, which is 4.0% over 125 and inside the 5% margin. Line 1 stays at 20 (`wc -w`). The should-fix (+3) would bring the total to 133, which is 6.4% over, so it does not fit unless the writer finds 2 words elsewhere.

## Round-1 fails re-checked
- **M1 (line 7: a 25-word sentence, no time word, no owner): fixed.** Line 7 is now 18 + 9 words. It says "as before", the example is "Anthropic's", and the new sentence opens with its noun ("Async tools are its pager"). The sweep splits sentences on `.` and `?` only. Items 12 and 13 match. **But** the changed line puts its condition before its claim, and its quote in `lesson.md`'s condition list is stale (see M2 below). The student also called it "a jumbled sentence; I'd scroll away".
- **M2 (line 3: no reason for the wait; "chat"): fixed.** "Anthropic says ordinary tool calls get one result, so Claude waits." The reason is row 15's cause. Q1 asks "why does Claude wait" and the student answered it correctly ("because it only gets one result back, so it waits"). The student's further "Why does one result mean waiting?" asks how it works inside, after repeating the spoken reason correctly, so the wish rule wins over G3. "chat" is gone from the script and the cards, and Why it matters and the Misconception entry were re-copied word for word.
- **M3 (line 1: no kind word or maker for the A P I): fixed.** "Async tools in Anthropic's developer A P I" names the maker and gives the kind word "developer" before "A P I". The topic's name stays first. The student no longer asks what "your app" is. "Allows what, and how" is answered by the student's own Q2 answer ("by telling Claude the job is 'still running'"), so the wish rule applies.
- **M4 (cards named the example two ways, in words the voice never says): fixed for the owner.** Items 2, 12 and the meter now use "ANTHROPIC'S", and "OUR EXAMPLE" and "YOUR QUESTION" are gone (the sweep shows no card hits). **But** "Anthropic's twenty-minute test", which M1 brought into the voice, is now heard as a test Anthropic ran (a benchmark), and the student asked exactly that: see M1 below. Item 7's new card "NO PAGER" is a card word the voice never says: see M3 below.
- **M5 (analogy stop 3 never shown; stale stop rows): partly fixed.** Stop 1's Said/Drawn text now matches line 6 and item 11, and the L101 entry quotes items for all 4 stops. **But** the fix drew stop 3 as a corner guest labelled "TABLE FREE: NO PAGER". That card uses a word the voice doesn't say. The student also asked "what does that map to? Unclear." And it is not where the analogy stops: a restaurant also gives no pager to a guest whose table is free. See M3 below.
- **S1 (line 6: fake text with no consequence): fixed.** "Unlike a pager, a fake result can fool Claude, Anthropic warns." Q3 asks "what can that do to Claude", and the student answered it. Item 11 shows "FAKE RESULT" and "CAN FOOL CLAUDE", and `research.md` stop 1 was updated.

## Table
| # | Check | Result | Note |
|---|---|---|---|
| G0 | viewer.md | pass | Spoken lines are identical to `film/script.txt`, and the file holds no production notes. |
| G1 | Main idea is an insight | pass | "With Claude's async tools, a slow tool no longer has to make Claude wait: if your app allows, Claude keeps working and answering you." It is 24 words (sweep). It states a belief, not a headline or a mechanism. "No longer has to" is row 3's "can move on". It has no absolute word. |
| G2 | Deepest true idea | pass | Rows 20b and 20c (fake results, a risky call before its approval) are limits, and line 6 says the first. Row 17's "the app does the work" is already in the main idea as "if your app allows". The Managed Agents beta (row 21b) is rightly left out. No deeper row fits 60 s. |
| G3 | The student got it | pass | The main idea matches ("your app can say 'still running' so Claude keeps working and chatting with you"). All 3 answers carry every part of their key. I ticked each key part against `film/script.txt`: Q1 is lines 2, 3, 4 and 5; Q2 is lines 5 and 1/7; Q3 is line 6 whole. Every key is pasted from the current lines. The student's two "taken on faith" notes (why one result means waiting; how an app allows) come after correct repeats of the spoken reason, so the wish rule applies. Q1's own wording, "Anthropic's twenty-minute test", must follow M1. |
| G4 | Questions worth asking | pass | All 3 ask how, why, what changes or whose, and each asks for every part of its key, including Q1's story part and reason and Q3's consequence. No key holds the takeaway line. Q3's key is line 6, which is not a takeaway line. |
| G5 | Shown, not asserted | pass | Item 6 vs item 10: the same 20-minute bar, "CLAUDE WAITS" vs "ANSWERING YOU". Items 8-9 show the app handing over the pager, "STILL RUNNING". Item 11 shows the look-alike beside the real result. |
| G6 | Why it matters | pass (re-copy after M1) | Both parts are spoken word for word now. After M1 changes line 1, re-copy "Claude answers you before a twenty-minute test ends" from the new line (L72). |
| G7 | Misconception | pass | "You'd think Claude answers you while a tool runs. Anthropic says ordinary tool calls get one result, so Claude waits." It is said, corrected and given a cause, and the subject is kept (L120). The before is not true by default, so no "must" or "only" is needed. |
| G8 | No faith steps | should-fix (S1) | Lines 3, 6 and 7 say whose claim they are (L69). Line 5 gives its reason in the same breath. S1: line 6 doesn't say why async opens the door to a fake result (row 20b: "While a call is running"). The student would scroll away there. |
| G9 | Every line serves | **must-fix (M1, M3)** | M1: the test, which is the example tool, has no kind word, so "Anthropic's twenty-minute test" reads as the maker's test (a benchmark), and "tool" is never tied to it (L67). M3: item 7's card "TABLE FREE: NO PAGER" has a word the voice never says, and it maps to nothing (L76). The other cards were re-read against the voice: items 2-6 and 8-14 use only voice words. |
| G10 | True main idea | **must-fix (M2)** | The now side keeps "if your app allows" word for word. The before side says "as before", is in the present tense, names "ordinary tool calls" and credits "Anthropic's". M2: the condition "through Anthropic's twenty-minute test" comes before the claim it limits (L98, G10 must-fix 2026-12-07), and `lesson.md`'s condition list quotes "a twenty-minute test" in line 7, but line 7 doesn't say it (L74). |
| G11 | Carry-over limits | pass for stops 1, 2 and 4; stop 3 is in M3 | Stop 1 is said and drawn under "UNLIKE A PAGER:". Stop 4's difference is said aloud ("Claude keeps working"). Stop 3 is not a place the analogy stops (M3). No speed or cost win is claimed (L93 n/a). The analogy lends no person's authority (L92 n/a). |
| G12 | Lessons | **must-fix (M4)**, plus the M2 stale quote | L74: the sweep record prints `$ grep -inE "<word>" <every file but gate*.md, mistakes.md> + lesson.md without this record`. That is not a command anyone can run: `sweep.py` does a Python `re.search` over a hand-built file list. It is a summary in a command's shape, which is what L74 (repeated 2026-12-06, -12-07 and -12-10) forbids. I re-ticked the other Lesson check entries against the current `film/script.txt`: L3, L58, L60, L61, L62, L63, L64, L65, L66 (the quote), L67, L69, L70, L71, L76, L77, L84, L89, L95, L96, L98 (now side), L114, L116, L117 and L120 quote current lines. L101 must change with M3, and L71, L84 and L114 must change with M1's new card words. |
| G13 | A story everyone knows | pass | The before ("wait by the host's stand") and the now ("a pager lets you wait anywhere") are told in the restaurant's words (rows S1-S3), and the takeaway returns to "the stand" and "its pager". |

## Must-fix

### M1: the test is never said to be a code test, so "Anthropic's twenty-minute test" reads as a benchmark (G9/L67; it came from round 1's M1 and M4). Must-fix.
- **What**: Line 1 says "a twenty-minute test" and line 7 says "Anthropic's twenty-minute test". Neither says what kind of test it is. Row 4's "a 20-minute test suite" and row 10's "Your coding agent starts a long test run" make it tests of your code. On this channel, "Anthropic's ... test" sounds like the maker's own measurement. The student wrote: "'Anthropic's twenty-minute test': what test? Is it a real thing Anthropic ran, or an example job? Never explained." `research.md`'s narrowing list says the 20 minutes is "not a measured speed-up". The voice also never ties "a tool" (line 3) to the test. Both students asked "what is a tool exactly?".
- **Fix**: 
  - Line 1: replace "Claude answers you before a twenty-minute test ends, if your app allows." with "Claude answers you during a twenty-minute code test, if your app allows." Line 1 becomes "Async tools in Anthropic's developer A P I: Claude answers you during a twenty-minute code test, if your app allows.", which is 20 words by `wc -w`, **net 0**.
  - Line 7: "... through Anthropic's twenty-minute code test", **net +1** (the full line is in M2).
  - Cards: item 2's test-machine label becomes "TOOL: ANTHROPIC'S 20-MINUTE CODE TEST" ("tool" is line 3's word), and item 12 becomes "ANTHROPIC'S 20-MINUTE CODE TEST".
  - Same edit, in the other files:
    - Q1 says "Anthropic's twenty-minute code test".
    - Re-copy Why it matters.
    - Re-word the L71, L84 and L114 entries.
    - `research.md` rows 4 and 10 note "code test" as the script's word for "test suite".
    - `package.md` and `beats.md` take "code test".
- **Rule**: When the counted example is the maker's scenario, not its measurement, say what kind of thing it is the first time ("a twenty-minute code test"), so "<maker>'s test" isn't heard as a benchmark.

### M2: the takeaway's condition comes before its claim, and its tick is stale (G10/L98, L66; G12/L74). Must-fix.
- **What**: "So, what we learned: as before, through Anthropic's twenty-minute test, ordinary tool calls keep Claude by the stand." The condition "through ... test" comes before the claim it limits (L98; G10 must-fix, repeated 2026-12-07). The student called it "a jumbled sentence; I'd scroll away". `lesson.md`'s condition list says "'slow tool' ... -> 'a twenty-minute test' in line 7", but line 7 doesn't say "a twenty-minute test".
- **Fix**: replace line 7's first sentence with "So, what we learned: as before, ordinary tool calls keep Claude by the stand through Anthropic's twenty-minute code test." That is 19 words (`wc -w`), **net +1**, and it includes M1's "code". The second sentence, "Async tools are its pager, if your app allows.", stays.
  - Item 13 card: "AS BEFORE, ORDINARY TOOL CALLS KEEP CLAUDE BY THE STAND".
  - `lesson.md`: re-quote the L66/L3 entries and the condition list: "slow tool" -> "through Anthropic's twenty-minute code test", right after the before claim it limits. The now sentence's "its pager" answers that same test.
  - `script.md` and `beats.md` line 13 take the new order.
- **Rule**: none (L98 already says a condition comes right after the claim it limits; L74 says to re-quote).

### M3: item 7's corner guest "TABLE FREE: NO PAGER" uses a word the voice never says and teaches nothing (G9/L76, G11/L101). Must-fix.
- **What**: Round 1's M5 fix drew stop 3 as a second guest labelled "TABLE FREE: NO PAGER". No line speaks to it: "NO PAGER" is not in the voice (L76, card words, repeated 2026-12-08 and -12-10). The student asked: "the 'table is free: no pager' guest: what does that map to? Unclear." It is also not a place the analogy stops. A restaurant gives no pager to a guest whose table is free, and an app answers a quick call the ordinary way. That is the analogy holding, not breaking, so it doesn't belong among the stop rows.
- **Fix**: picture only, **net 0**.
  - Remove the corner guest and its label from item 7.
  - In `research.md`, move stop 3 out of "Where the analogy stops" and into the narrowing list: "custom tools that take minutes (rows 12, 14), carried in the voice by 'twenty-minute code test' (lines 1, 7); seconds-long tools in the description".
  - Re-write `lesson.md`'s L101 entry for stops 1, 2 and 4 with their `viewer.md` items, and update its "What we leave out" row-14 bullet to match.
- **Rule**: A "where the analogy stops" row names a real difference between the story and the tech; a limit the story shares (a free table needs no pager) is a narrowing condition carried by the voice, not a stop drawn with a label of its own.

### M4: the sweep record prints commands that were never run (G12/L74). Must-fix.
- **What**: Each cut-word line reads `$ grep -inE "chat" <every file but gate*.md, mistakes.md> + lesson.md without this record`. `sweep.py` runs no `grep`. It does a Python `re.search` over a file list it builds itself (gate*.md, mistakes.md and media files left out). L74 (repeated 2026-12-06, -12-07 and -12-10) requires the pasted command to be the one that ran, a `grep -rinE` over the whole episode folder, with its own output. A summary in the shape of a command fails.
- **Fix**: bookkeeping, **net 0**. Make `sweep.py` run, for each cut word or span alone, the literal `grep -rinE "<word>" .` from the episode folder, and paste that command and its unedited output. Hits in `gate*.md`, `mistakes.md` and the record's own lines are listed by file as allowed round history. Re-run it after the M1-M3 edits with this round's removed words, each alone: "before" (line 1), "ends", "through Anthropic's twenty-minute test", "TABLE FREE", "NO PAGER". Label the record "Round 3".
- **Rule**: none (L74 already says it).

## Should-fix

### S1: line 6 doesn't say why async lets a fake result in (G8, side step). Should-fix. It does not fit the budget as it stands.
- **What**: "Unlike a pager, a fake result can fool Claude, Anthropic warns." Row 20b gives the window: "While a call is running, text in another tool's output can look like that call's result". The student wrote: "how does a fake result get in, and why is that specific to async? I'd scroll away here."
- **Fix**: replace line 6 with "Unlike a pager, while a tool runs, a fake result can fool Claude, Anthropic warns." That is 15 words, **net +3**, and brings the total to 133 (6.4% over). Apply it only if the writer finds 2 words to cut elsewhere without touching brand-fixed words (L108) or a counted thing's noun (L95). Otherwise skip it and note why in `progress.md`. If applied, Q3's key takes the new line.
- **Rule**: A risk line says when the risk opens ("while a tool runs"), not only that it exists.

Total after the must-fixes: 129 + 0 + 1 + 0 + 0 = 130 words (4.0% over 125); line 1 stays at 20.
