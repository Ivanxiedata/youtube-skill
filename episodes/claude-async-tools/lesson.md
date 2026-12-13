# Lesson: claude-async-tools

Main idea (one sentence; count in the sweep record below):
With Claude's async tools, a slow tool no longer has to make Claude wait: if your app allows, Claude keeps working and answering you.

Why it matters (to the viewer, with the research.md row; the spoken lines' own words, L72):
Today, "Anthropic says ordinary tool calls get one result, so Claude waits" (row 15: "An ordinary tool call gets one result, and the conversation stops until that result arrives"; row 10: "Claude can't answer or do other work until the tests finish"). With async tools, "Claude answers you during a twenty-minute code test, if your app allows" and "Claude keeps working and answering you" (rows 4, 11: "While the tool runs, Claude can call your other tools, tell the user what's happening, and answer the user's next message").

Misconception it corrects (said out loud, then corrected in the same line, L63, L120):
"You'd think Claude answers you while a tool runs. Anthropic says ordinary tool calls get one result, so Claude waits." The believed subject (Claude) is kept: the correction says what Claude really does ("so Claude waits"), with the cause (one result). The belief is the step the main idea changes (Claude answering while a tool runs), not an end state (L89).

The 3 questions a viewer can answer afterwards:
1. Q: While Claude runs Anthropic's twenty-minute code test, what changes for you with async tools compared with ordinary tool calls, why does Claude wait with ordinary ones, and which restaurant wait matches each?
   A: With ordinary tool calls: "Anthropic says ordinary tool calls get one result, so Claude waits", like "you wait by the host's stand to hear your name". With async tools: "Claude keeps working and answering you", like "a pager lets you wait anywhere until your table is free".
   Picture: viewer.md items 4 (the mascot leaning in at the stand), 6 ("ONE RESULT", the chip "CLAUDE WAITS" and the meter "CLAUDE WAITS" filling over 20 MIN), 7 (the pager on the bench), 10 (the "ANSWERING YOU" chip, the meter nearly empty while the same bar fills). [rows 2, 4, 10, 11, 15; S1, S2, S3]
2. Q: How does Claude get its pager, and who decides whether it gets one?
   A: "your app says still running"; "if your app allows".
   Picture: items 3 ("YOUR APP" with the tick, "IF YOUR APP ALLOWS"), 8 (the stand "YOUR APP" hands the robot the pager), 9 (the pager's screen "STILL RUNNING" while the bar keeps filling). [rows 3, 5, 7, 18, 19]
3. Q: How is Claude's pager unlike a restaurant pager, what can that do to Claude, and whose warning is that?
   A: "Unlike a pager, a fake result can fool Claude, Anthropic warns."
   Picture: item 11 (the real "RESULT" card beside a look-alike card in an email stamped "FAKE RESULT", "CAN FOOL CLAUDE"). [rows 20, 20b]

What we leave out on purpose (and why):
- The wait tool, `tool_result` blocks, progress updates and Managed Agents scripts (rows 16, 21): mechanism past 60 seconds; the description names them.
- Quicker tools' results also held back today (row 13): a second idea; the one idea is that Claude can answer you.
- Which models and platforms (row 9), and that a tool returning in seconds is simpler without it (row 14): description, with the condition "slow" kept in the voice ("a twenty-minute code test").
- The remedy for a fake result (enforce risky steps in your own code, row 20d): description; the voice says the risk and whose warning it is.

## Lesson check (round 3, before the third student run; each entry quotes `film/script.txt` after round 2's fixes)
- L3 / G13 (a story everyone knows, carrying the before -> now): before "At a restaurant, you wait by the host's stand to hear your name." now "Now a pager lets you wait anywhere until your table is free." takeaway "as before, ordinary tool calls keep Claude by the stand through Anthropic's twenty-minute code test. Async tools are its pager". Rows S1-S3.
- L58 (main idea as belief, at most 25 words, no who/when/how many): see the record for its count; no date, no number.
- L59 (done-but-not-yet gap): Managed Agents is a beta (row 21b); the main idea rests on the generally available API (row 1). Left to the description, as the condition "if your app allows" already limits it.
- L60 / G4 (questions ask how/why/what changes and every part of their key; keys pasted from spoken lines; no key holds a takeaway line whole): Q1 asks for both sides and both restaurant waits; Q2 for how and who; Q3 for how it differs and whose warning. Keys are pasted clauses; none holds line 7.
- L61 / G5 (contrast drawn, a caught case): item 6 vs item 10 (the same test bar filling to "20 MIN", "CLAUDE WAITS" vs "ANSWERING YOU"); item 11 shows the look-alike that can fool Claude.
- L62 / L72 (why it matters is what changes, every part spoken): "Claude answers you during a twenty-minute code test" vs "Anthropic says ordinary tool calls get one result, so Claude waits".
- L63 / L120 (misconception said and corrected, subject kept): "You'd think Claude answers you while a tool runs. Anthropic says ordinary tool calls get one result, so Claude waits."
- L64 (reason in the same breath): "you wait by the host's stand to hear your name" (why you stay); "ordinary tool calls get one result, so Claude waits" (why Claude waits, row 15); "your app says still running; Claude keeps working" (why Claude can go on).
- L65 (every line serves a question): line 1 hook (exempt); 2-3 Q1; 4-5 Q1, Q2; 6 Q3; 7 takeaway; 8 close (exempt).
- L66 / L100 (takeaway keeps every condition of line 1, before product in the present): "as before, ordinary tool calls keep Claude by the stand through Anthropic's twenty-minute code test. Async tools are its pager, if your app allows." Each claim comes first and its condition after it ("through Anthropic's twenty-minute code test", "if your app allows", L98). Line 1's condition "if your app allows" word for word; "as before" opens the before side, "keep" is present tense, "ordinary tool calls" named, the example credited ("Anthropic's").
- L67 / L115 (kind words; maker in line 1): "Async tools in Anthropic's developer A P I" (maker, kind word "developer", the product they live in); "your app" is the developer's app the line names; "ordinary tool calls" said after "while a tool runs".
- L68 (no absolute word in the main idea without a row): none ("no longer has to" is row 3's "can move on").
- L69 (whose claim): "Anthropic says ordinary tool calls get one result, so Claude waits"; "a fake result can fool Claude, Anthropic warns"; "Anthropic's twenty-minute code test".
- L70 (what slips through without the check): item 11, the look-alike card stamped "FAKE RESULT", "CAN FOOL CLAUDE".
- L71 (every number on screen said): "20 MIN" / "20-MINUTE CODE TEST" said as "twenty-minute code test" in lines 1 and 7; "ONE RESULT" in line 3.
- L74 (bookkeeping): the record below is printed by one script, `$RUNNER_TEMP/claude-async-tools/sweep.py`, re-run whole before each student run.
- L76 (one word per thing; the story's act and the tech's act share a verb): "wait" for both ("you wait by the host's stand"; "so Claude waits"); "answers you" / "answering you" for Claude's act, never another word; "pager" for both ("a pager lets you wait anywhere"; "Async tools are Claude's pager"); "the stand" in line 7 is line 2's "host's stand".
- L77 (what was missing before): "so Claude waits" (no answer) vs "keeps working and answering you".
- L78: n/a, no number says a safeguard stops less.
- L81: n/a, no line holds 3 numbers.
- L84 (the maker's unit): the 20-minute test is Anthropic's own example and unit (row 4), credited on its cards ("TOOL: ANTHROPIC'S 20-MINUTE CODE TEST" item 2, "ANTHROPIC'S 20-MINUTE CODE TEST" item 12) and in line 7 ("Anthropic's twenty-minute code test"); the test is a coding agent's test run (row 10).
- L89 (misconception as the step, hook read against the narrowing list): the hook carries "if your app allows" and claims only answering (row 11), not a faster test.
- L92 (advice carried to the viewer's work): n/a, no test result is carried over; the analogy lends no person's authority.
- L93 (a speed win says the result is as good): n/a, no speed win is claimed; the test takes its 20 minutes either way.
- L95 (cuts never drop what a counted thing is): the meter says what it counts in the voice's words, "CLAUDE WAITS", beside the test bar filling to "20 MIN".
- L96 (the story's before carries the tech's own risk, no invented threat): the before costs only waiting; the fake result is Anthropic's own warning (rows 20, 20b).
- L97: n/a, no check board.
- L98 (story words first in the recap, conditions after their claim): "Async tools are its pager, if your app allows" (story word first, the condition last, after the claim it limits).
- L101 (every analogy stop in the story's picture, worded as a difference; research.md stops 1-3): 1 "Unlike a pager, a fake result can fool Claude, Anthropic warns." (item 11, headed "UNLIKE A PAGER:"); 2 the app does the work: items 3 and 8, the stand "YOUR APP"; 3 Claude keeps working, not only waiting: item 10, "Claude keeps working and answering you". "Only slow tools" is not a stop (a restaurant pages only guests who must wait); it is in research.md's narrowing list, carried by "a twenty-minute code test".
- L102: the option list n/a; the app tile reads "YOUR APP", not an acronym.
- L103: n/a, no stand-in unit.
- L108: no brand-fixed word cut.
- L114 (the counted example's card names its owner, in the voice's words): "TOOL: ANTHROPIC'S 20-MINUTE CODE TEST" (item 2) and "ANTHROPIC'S 20-MINUTE CODE TEST" (item 12), line 7: "Anthropic's twenty-minute code test"; "tool" is line 3's word; the chips "CLAUDE WAITS" and "ANSWERING YOU" are the voice's words.
- L116 (someone doing the before's effort): item 4, the mascot leaning in at the stand, hand cupped at his ear.
- L117 (no sentence over 20 words, counted from capital to full stop, never split on ";" or ":"; see the record): line 7 is two sentences; the sentence made by the split opens with its noun ("Async tools are its pager").
- L118: n/a, no "it stays the same" answer.

For the takeaway, every condition the main idea's trust rests on and the word that carries it: "if your app allows" (the app answers "still running", rows 3, 7, 19) -> "if your app allows" in line 7, after "Async tools are its pager"; "slow tool" (rows 12, 14) -> "through Anthropic's twenty-minute code test" in line 7, after "keep Claude by the stand".

## Sweep record
<!-- sweep:start -->
Round 3 record, printed by `$RUNNER_TEMP/claude-async-tools/sweep.py`: each command below ran as written (bash, in the episode folder, after this block was emptied), followed by its unedited output.
```
$ sed -n "/^Main idea/{n;p}" lesson.md | wc -w
24
$ wc -w < film/script.txt
130
$ awk 'NF{print NF}' film/script.txt | paste -sd' '
20 13 20 12 16 11 28 10
$ sed -n 1p film/script.txt | wc -w
20
$ tr '\n' ' ' < film/script.txt | sed -E 's/([.?]) +/\1\n/g' | awk 'NF{print NF": "$0}'
20: Async tools in Anthropic's developer A P I: Claude answers you during a twenty-minute code test, if your app allows.
13: At a restaurant, you wait by the host's stand to hear your name.
9: You'd think Claude answers you while a tool runs.
11: Anthropic says ordinary tool calls get one result, so Claude waits.
12: Now a pager lets you wait anywhere until your table is free.
16: Async tools are Claude's pager: your app says still running; Claude keeps working and answering you.
11: Unlike a pager, a fake result can fool Claude, Anthropic warns.
19: So, what we learned: as before, ordinary tool calls keep Claude by the stand through Anthropic's twenty-minute code test.
9: Async tools are its pager, if your app allows.
2: Want more?
8: Subscribe, and comment what we should explain next.
$ diff <(sed -n "/^## Spoken/,/^## On screen/p" viewer.md | grep -v "^##" | grep -v "^$") <(grep -v "^$" film/script.txt) && echo "(no difference)"
(no difference)
$ grep -rinE chat . | cut -c1-160
./gate_round2.md:6:Normally when Claude calls a tool in Anthropic's API, it has to sit and wait for the result; with "async tools" your app can say "still runni
./gate_round2.md:38:- **M2 (line 3: no reason for the wait; "chat"): fixed.** "Anthropic says ordinary tool calls get one result, so Claude waits." The reason i
./gate_round2.md:50:| G3 | The student got it | pass | The main idea matches ("your app can say 'still running' so Claude keeps working and chatting with you").
./gate_round2.md:95:- **What**: Each cut-word line reads `$ grep -inE "chat" <every file but gate*.md, mistakes.md> + lesson.md without this record`. `sweep.py`
./gate_student2.md:2:Normally when Claude calls a tool in Anthropic's API, it has to sit and wait for the result; with "async tools" your app can say "still run
./mistakes.md:13:| 31 | gate | round 1 M2 (must-fix): line 3 "make it wait" gave no reason; "chat" was a second word for "answer you" | before line written with
./gate.md:6:Normally when Claude calls a tool in Anthropic's API, it has to sit and wait for the result; with "async tools" your app can say "still running" so 
./gate.md:38:- **M2 (line 3: no reason for the wait; "chat"): fixed.** "Anthropic says ordinary tool calls get one result, so Claude waits." The reason is row 1
./gate.md:50:| G3 | The student got it | pass | The main idea matches ("your app can say 'still running' so Claude keeps working and chatting with you"). All 3 
./gate.md:95:- **What**: Each cut-word line reads `$ grep -inE "chat" <every file but gate*.md, mistakes.md> + lesson.md without this record`. `sweep.py` runs n
./gate_round1.md:18:- "You'd think Claude can chat while a tool runs; Anthropic says ordinary tool calls make it wait." Why does it wait? Not explained.
./gate_round1.md:42:| G7 | Misconception | pass (folded into M2) | The belief is said and corrected, with the subject kept (L120). Its verb "chat" is a second w
./gate_round1.md:58:- **What**: "You'd think Claude can chat while a tool runs; Anthropic says ordinary tool calls make it wait." This is the before's "couldn't
./gate_round1.md:63:- **What**: "Async tools in Claude's A P I:" gives no kind word for the A P I, and no maker. The student asked "what is an API here", and to
./gate_round1.md:65:- **Rule**: When "your app" or "your account" means the developer's software, not the viewer's chat app, line 1 says so with a kind word ("d
./gate_student1.md:14:- "You'd think Claude can chat while a tool runs; Anthropic says ordinary tool calls make it wait." Why does it wait? Not explained.
$ grep -rinE 'make it wait' . | cut -c1-160
./mistakes.md:13:| 31 | gate | round 1 M2 (must-fix): line 3 "make it wait" gave no reason; "chat" was a second word for "answer you" | before line written with
./gate_round1.md:18:- "You'd think Claude can chat while a tool runs; Anthropic says ordinary tool calls make it wait." Why does it wait? Not explained.
./gate_round1.md:41:| G6 | Why it matters | pass (re-copy) | Each part is spoken now. After M2, "Today 'ordinary tool calls make it wait'" no longer matches lin
./gate_round1.md:43:| G8 | No faith steps | **must-fix (M2)**, should-fix (S1) | M2: the "couldn't" in the before line ("make it wait") has no spoken reason, an
./gate_round1.md:58:- **What**: "You'd think Claude can chat while a tool runs; Anthropic says ordinary tool calls make it wait." This is the before's "couldn't
./gate_student1.md:14:- "You'd think Claude can chat while a tool runs; Anthropic says ordinary tool calls make it wait." Why does it wait? Not explained.
$ grep -rinE 'fake text' . | cut -c1-160
./gate_round2.md:42:- **S1 (line 6: fake text with no consequence): fixed.** "Unlike a pager, a fake result can fool Claude, Anthropic warns." Q3 asks "what can
./package.md:55:Line 3: `Anthropic's example: a 20-minute test suite, while Claude writes release notes. Async tools run on Claude Opus 4.8 and newer models; fo
./gate.md:42:- **S1 (line 6: fake text with no consequence): fixed.** "Unlike a pager, a fake result can fool Claude, Anthropic warns." Q3 asks "what can that d
./research.md:46:| 20 | **Risk: fake text can look like a tool's result** | "That raises the chance that someone can use prompt injection to make fake text look
./research.md:65:1. **A fake buzz.** A restaurant pager only buzzes from its own host stand. With async tools, fake text from another tool can look like a tool'
./research.md:75:- "Claude sometimes treats" fake text as the result: "sometimes", not always (row 20b).
./gate_round1.md:12:- There is a warning: unlike a real pager, fake text (for example in an email) can look like the real result. Anthropic warns about this.
./gate_round1.md:19:- "fake text can look like the result": how, and why is it a risk? Who writes the fake text? The email example was too brief to follow.
./gate_round1.md:26:Q3: How is Claude's pager unlike a restaurant pager, and whose warning is that? A: Fake text can look like the real result, for example a no
./gate_round1.md:37:| G2 | Deepest true idea | pass | Rows 20b and 20c (fake text, a risky call before its approval) are limits, not a deeper idea that fits 60 
./gate_round1.md:73:- **What**: Stop 3 is "Not every table needs a pager": async helps only slow, minutes-long tools and only when Claude has other work (rows 6
./gate_round1.md:80:- **What**: "Unlike a pager, fake text can look like the result, Anthropic warns." It doesn't say what follows: row 20b says "Claude sometim
./brief.json:117:   "text": "That raises the chance that someone can use prompt injection to make fake text look like a tool’s result. (row 20)",
./gate_student1.md:8:- There is a warning: unlike a real pager, fake text (for example in an email) can look like the real result. Anthropic warns about this.
./gate_student1.md:15:- "fake text can look like the result": how, and why is it a risk? Who writes the fake text? The email example was too brief to follow.
./gate_student1.md:22:Q3: How is Claude's pager unlike a restaurant pager, and whose warning is that? A: Fake text can look like the real result, for example a 
$ grep -rinE 'look like the result' . | cut -c1-160
./gate_round1.md:19:- "fake text can look like the result": how, and why is it a risk? Who writes the fake text? The email example was too brief to follow.
./gate_round1.md:26:Q3: How is Claude's pager unlike a restaurant pager, and whose warning is that? A: Fake text can look like the real result, for example a no
./gate_round1.md:73:- **What**: Stop 3 is "Not every table needs a pager": async helps only slow, minutes-long tools and only when Claude has other work (rows 6
./gate_round1.md:80:- **What**: "Unlike a pager, fake text can look like the result, Anthropic warns." It doesn't say what follows: row 20b says "Claude sometim
./gate_student1.md:15:- "fake text can look like the result": how, and why is it a risk? Who writes the fake text? The email example was too brief to follow.
./gate_student1.md:22:Q3: How is Claude's pager unlike a restaurant pager, and whose warning is that? A: Fake text can look like the real result, for example a 
$ grep -rinE 'OUR EXAMPLE' . | cut -c1-160
./gate_round2.md:40:- **M4 (cards named the example two ways, in words the voice never says): fixed for the owner.** Items 2, 12 and the meter now use "ANTHROPI
./mistakes.md:15:| 31 | gate | round 1 M4 (must-fix): cards said "OUR EXAMPLE" and "YOUR QUESTION" (never spoken) while item 2 said "ANTHROPIC'S EXAMPLE"; Lesso
./gate.md:40:- **M4 (cards named the example two ways, in words the voice never says): fixed for the owner.** Items 2, 12 and the meter now use "ANTHROPIC'S", a
./gate_round1.md:47:| G12 | Lessons | **must-fix (M1, M4, M5)** | L117: line 7 is a 25-word sentence, and the sweep hides it by splitting on `;` and `:`. L114 a
./gate_round1.md:68:- **What**: Item 2 says "ANTHROPIC'S EXAMPLE", but items 6, 10 and 12 say "OUR EXAMPLE". The meter and chips say "YOUR QUESTION", which no l
$ grep -rinE 'YOUR QUESTION' . | cut -c1-160
./gate_round2.md:10:- Async tools: it's like a restaurant pager. Your app tells Claude "still running", Claude carries on working and answering your questions w
./gate_round2.md:40:- **M4 (cards named the example two ways, in words the voice never says): fixed for the owner.** Items 2, 12 and the meter now use "ANTHROPI
./gate_student2.md:6:- Async tools: it's like a restaurant pager. Your app tells Claude "still running", Claude carries on working and answering your questions 
./mistakes.md:15:| 31 | gate | round 1 M4 (must-fix): cards said "OUR EXAMPLE" and "YOUR QUESTION" (never spoken) while item 2 said "ANTHROPIC'S EXAMPLE"; Lesso
./gate.md:10:- Async tools: it's like a restaurant pager. Your app tells Claude "still running", Claude carries on working and answering your questions while th
./gate.md:40:- **M4 (cards named the example two ways, in words the voice never says): fixed for the owner.** Items 2, 12 and the meter now use "ANTHROPIC'S", a
./gate_round1.md:9:- Ordinary tool calls make Claude wait. The video's example was a 20-minute test: while it runs, Claude stands "by the host's stand" like som
./gate_round1.md:10:- Async tools are like a restaurant pager. Your app tells Claude "still running", Claude carries on working and answering your questions, an
./gate_round1.md:24:Q1: While Claude runs a twenty-minute test, what changes for you with async tools compared with ordinary tool calls, and which restaurant wa
./gate_round1.md:47:| G12 | Lessons | **must-fix (M1, M4, M5)** | L117: line 7 is a 25-word sentence, and the sweep hides it by splitting on `;` and `:`. L114 a
./gate_round1.md:68:- **What**: Item 2 says "ANTHROPIC'S EXAMPLE", but items 6, 10 and 12 say "OUR EXAMPLE". The meter and chips say "YOUR QUESTION", which no l
./gate_student1.md:5:- Ordinary tool calls make Claude wait. The video's example was a 20-minute test: while it runs, Claude stands "by the host's stand" like s
./gate_student1.md:6:- Async tools are like a restaurant pager. Your app tells Claude "still running", Claude carries on working and answering your questions, a
./gate_student1.md:20:Q1: While Claude runs a twenty-minute test, what changes for you with async tools compared with ordinary tool calls, and which restaurant 
./beats.md:11:The flow the owner chose (lesson L25): **one counted example, Anthropic's own: one 20-minute code test** (rows 4, 10; "TOOL: ANTHROPIC'S 20-MINUTE
$ grep -rinE 'Claude'"'"'s A P I' . | cut -c1-160
./mistakes.md:14:| 31 | gate | round 1 M3 (must-fix): line 1 "Claude's A P I" had no maker and no kind word; the student took "your app" on faith | L67 (repeate
./gate_round1.md:15:- "Async tools in Claude's A P I": what is an API here, and what exactly is an "async tool"? I only got the pager comparison.
./gate_round1.md:62:### M3: line 1, "Claude's A P I" and "your app" have no kind word (G9/L67, G3). Must-fix.
./gate_round1.md:63:- **What**: "Async tools in Claude's A P I:" gives no kind word for the A P I, and no maker. The student asked "what is an API here", and to
./gate_round1.md:64:- **Fix**: replace "Async tools in Claude's A P I:" with "Async tools in Anthropic's developer A P I:". Line 1 becomes "Async tools in Anthr
./gate_student1.md:11:- "Async tools in Claude's A P I": what is an API here, and what exactly is an "async tool"? I only got the pager comparison.
./beats.md:37:"Async tools in Anthropic's developer A P I: Claude answers you during a 20-minute code test, if your app allows." (20 by `wc -w`; round-1 draft "
$ grep -rinE 'stand;' . | cut -c1-160
./gate_round1.md:53:- **What**: "So, what we learned: through a twenty-minute test, ordinary tool calls keep Claude by the stand; async tools are its pager, if 
$ grep -rinE 'test ends' . | cut -c1-160
./gate_round2.md:53:| G6 | Why it matters | pass (re-copy after M1) | Both parts are spoken word for word now. After M1 changes line 1, re-copy "Claude answers 
./gate_round2.md:67:  - Line 1: replace "Claude answers you before a twenty-minute test ends, if your app allows." with "Claude answers you during a twenty-minu
./gate.md:53:| G6 | Why it matters | pass (re-copy after M1) | Both parts are spoken word for word now. After M1 changes line 1, re-copy "Claude answers you bef
./gate.md:67:  - Line 1: replace "Claude answers you before a twenty-minute test ends, if your app allows." with "Claude answers you during a twenty-minute code
./research.md:62:The counted example is Anthropic's own (row 4): one 20-minute test run, said as "Anthropic's twenty-minute code test" (rows 4, 10: "Your coding
./gate_round1.md:9:- Ordinary tool calls make Claude wait. The video's example was a 20-minute test: while it runs, Claude stands "by the host's stand" like som
./gate_round1.md:20:- "Claude answers you before a twenty-minute test ends": does it answer the same question, or other questions? Unclear.
./gate_round1.md:24:Q1: While Claude runs a twenty-minute test, what changes for you with async tools compared with ordinary tool calls, and which restaurant wa
./gate_round1.md:64:- **Fix**: replace "Async tools in Claude's A P I:" with "Async tools in Anthropic's developer A P I:". Line 1 becomes "Async tools in Anthr
./gate_student1.md:5:- Ordinary tool calls make Claude wait. The video's example was a 20-minute test: while it runs, Claude stands "by the host's stand" like s
./gate_student1.md:16:- "Claude answers you before a twenty-minute test ends": does it answer the same question, or other questions? Unclear.
./gate_student1.md:20:Q1: While Claude runs a twenty-minute test, what changes for you with async tools compared with ordinary tool calls, and which restaurant 
./beats.md:29:| total (`wc -w film/script.txt`) | | 124 | 130 (gate round 1: +1 line 1, +3 line 3, -1 line 6, +2 line 7; round 2: +1 line 7 "code"; line 1 "befo
./beats.md:37:"Async tools in Anthropic's developer A P I: Claude answers you during a 20-minute code test, if your app allows." (20 by `wc -w`; round-1 draft "
./beats.md:39:Why under 72 (should-fix, written down per L33): gate round 2 (M1) asked for "code test" in line 1 at net 0 words, which replaced "before ... ends
./beats.md:44:"Async tools in Anthropic's developer A P I: Claude answers you before a 20-minute code test ends, but only if your app allows." (24 spoken words:
$ grep -rinE 'before a twenty' . | cut -c1-160
./gate_round2.md:53:| G6 | Why it matters | pass (re-copy after M1) | Both parts are spoken word for word now. After M1 changes line 1, re-copy "Claude answers 
./gate_round2.md:67:  - Line 1: replace "Claude answers you before a twenty-minute test ends, if your app allows." with "Claude answers you during a twenty-minu
./gate.md:53:| G6 | Why it matters | pass (re-copy after M1) | Both parts are spoken word for word now. After M1 changes line 1, re-copy "Claude answers you bef
./gate.md:67:  - Line 1: replace "Claude answers you before a twenty-minute test ends, if your app allows." with "Claude answers you during a twenty-minute code
./gate_round1.md:20:- "Claude answers you before a twenty-minute test ends": does it answer the same question, or other questions? Unclear.
./gate_round1.md:64:- **Fix**: replace "Async tools in Claude's A P I:" with "Async tools in Anthropic's developer A P I:". Line 1 becomes "Async tools in Anthr
./gate_student1.md:16:- "Claude answers you before a twenty-minute test ends": does it answer the same question, or other questions? Unclear.
./beats.md:39:Why under 72 (should-fix, written down per L33): gate round 2 (M1) asked for "code test" in line 1 at net 0 words, which replaced "before ... ends
$ grep -rinE 'TABLE FREE' . | cut -c1-160
./gate_round2.md:41:- **M5 (analogy stop 3 never shown; stale stop rows): partly fixed.** Stop 1's Said/Drawn text now matches line 6 and item 11, and the L101 
./gate_round2.md:56:| G9 | Every line serves | **must-fix (M1, M3)** | M1: the test, which is the example tool, has no kind word, so "Anthropic's twenty-minute 
./gate_round2.md:86:### M3: item 7's corner guest "TABLE FREE: NO PAGER" uses a word the voice never says and teaches nothing (G9/L76, G11/L101). Must-fix.
./gate_round2.md:87:- **What**: Round 1's M5 fix drew stop 3 as a second guest labelled "TABLE FREE: NO PAGER". No line speaks to it: "NO PAGER" is not in the v
./gate_round2.md:96:- **Fix**: bookkeeping, **net 0**. Make `sweep.py` run, for each cut word or span alone, the literal `grep -rinE "<word>" .` from the episod
./gate.md:41:- **M5 (analogy stop 3 never shown; stale stop rows): partly fixed.** Stop 1's Said/Drawn text now matches line 6 and item 11, and the L101 entry q
./gate.md:56:| G9 | Every line serves | **must-fix (M1, M3)** | M1: the test, which is the example tool, has no kind word, so "Anthropic's twenty-minute test" r
./gate.md:86:### M3: item 7's corner guest "TABLE FREE: NO PAGER" uses a word the voice never says and teaches nothing (G9/L76, G11/L101). Must-fix.
./gate.md:87:- **What**: Round 1's M5 fix drew stop 3 as a second guest labelled "TABLE FREE: NO PAGER". No line speaks to it: "NO PAGER" is not in the voice (L
./gate.md:96:- **Fix**: bookkeeping, **net 0**. Make `sweep.py` run, for each cut word or span alone, the literal `grep -rinE "<word>" .` from the episode folde
./gate_round1.md:74:- **Fix**: picture only, **net 0**. In item 7, a second guest whose table is already free walks straight in without a pager, labelled "TABLE
$ grep -rinE 'NO PAGER' . | cut -c1-160
./gate_round2.md:22:- The restaurant "table is free: no pager" guest: what does that map to? Unclear.
./gate_round2.md:40:- **M4 (cards named the example two ways, in words the voice never says): fixed for the owner.** Items 2, 12 and the meter now use "ANTHROPI
./gate_round2.md:41:- **M5 (analogy stop 3 never shown; stale stop rows): partly fixed.** Stop 1's Said/Drawn text now matches line 6 and item 11, and the L101 
./gate_round2.md:56:| G9 | Every line serves | **must-fix (M1, M3)** | M1: the test, which is the example tool, has no kind word, so "Anthropic's twenty-minute 
./gate_round2.md:86:### M3: item 7's corner guest "TABLE FREE: NO PAGER" uses a word the voice never says and teaches nothing (G9/L76, G11/L101). Must-fix.
./gate_round2.md:87:- **What**: Round 1's M5 fix drew stop 3 as a second guest labelled "TABLE FREE: NO PAGER". No line speaks to it: "NO PAGER" is not in the v
./gate_round2.md:92:- **Rule**: A "where the analogy stops" row names a real difference between the story and the tech; a limit the story shares (a free table n
./gate_round2.md:96:- **Fix**: bookkeeping, **net 0**. Make `sweep.py` run, for each cut word or span alone, the literal `grep -rinE "<word>" .` from the episod
./gate_student2.md:18:- The restaurant "table is free: no pager" guest: what does that map to? Unclear.
./gate.md:22:- The restaurant "table is free: no pager" guest: what does that map to? Unclear.
./gate.md:40:- **M4 (cards named the example two ways, in words the voice never says): fixed for the owner.** Items 2, 12 and the meter now use "ANTHROPIC'S", a
./gate.md:41:- **M5 (analogy stop 3 never shown; stale stop rows): partly fixed.** Stop 1's Said/Drawn text now matches line 6 and item 11, and the L101 entry q
./gate.md:56:| G9 | Every line serves | **must-fix (M1, M3)** | M1: the test, which is the example tool, has no kind word, so "Anthropic's twenty-minute test" r
./gate.md:86:### M3: item 7's corner guest "TABLE FREE: NO PAGER" uses a word the voice never says and teaches nothing (G9/L76, G11/L101). Must-fix.
./gate.md:87:- **What**: Round 1's M5 fix drew stop 3 as a second guest labelled "TABLE FREE: NO PAGER". No line speaks to it: "NO PAGER" is not in the voice (L
./gate.md:92:- **Rule**: A "where the analogy stops" row names a real difference between the story and the tech; a limit the story shares (a free table needs no
./gate.md:96:- **Fix**: bookkeeping, **net 0**. Make `sweep.py` run, for each cut word or span alone, the literal `grep -rinE "<word>" .` from the episode folde
./gate_round1.md:74:- **Fix**: picture only, **net 0**. In item 7, a second guest whose table is already free walks straight in without a pager, labelled "TABLE
$ grep -rinE 'ANTHROPIC'"'"'S TEST' . | cut -c1-160
./gate_round1.md:69:- **Fix**: cards only, **net 0**. Item 2: "ANTHROPIC'S TEST: 20 MIN". Item 6: the chip "CLAUDE WAITS" (M2's words), and the meter "ANTHROPIC
```
Allowed hits: `gate*.md` and `mistakes.md` (round history); `research.md` source quotes and fact descriptions; `brief.json` source quotes; `beats.md` and `lesson.md` lines naming an earlier round's draft as history.
<!-- sweep:end -->
