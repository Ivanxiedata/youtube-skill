gate: fail (5 must-fix, 1 should-fix)

# Student notes and answers (verbatim, gate_student1.md)

## 1 Main idea
Normally when Claude uses a tool that takes a long time, it just waits and can't talk to you; with "async tools" the app can say "still running", so Claude keeps answering you until the result arrives.

## 2 What I learned
- Ordinary tool calls make Claude wait. The video's example was a 20-minute test: while it runs, Claude stands "by the host's stand" like someone waiting to hear their name, and your question just sits there until the test ends.
- Async tools are like a restaurant pager. Your app tells Claude "still running", Claude carries on working and answering your questions, and when the test finishes the result shows up (the pager buzzes).
- This only works if your app supports it ("if your app allows"), so it is not automatic.
- There is a warning: unlike a real pager, fake text (for example in an email) can look like the real result. Anthropic warns about this.

## 3 Gaps
- "Async tools in Claude's A P I": what is an API here, and what exactly is an "async tool"? I only got the pager comparison.
- "Tool" and "tool call": never defined. What tools does Claude use, other than a test?
- "if your app allows": what is "your app", and what does it have to do to allow it? Taken on faith.
- "You'd think Claude can chat while a tool runs; Anthropic says ordinary tool calls make it wait." Why does it wait? Not explained.
- "fake text can look like the result": how, and why is it a risk? Who writes the fake text? The email example was too brief to follow.
- "Claude answers you before a twenty-minute test ends": does it answer the same question, or other questions? Unclear.
- Scroll-away moments: "Want more? Subscribe, and comment what we should explain next." and the repeated recap, "So, what we learned: through a twenty-minute test, ordinary tool calls keep Claude by the stand..." (the "by the stand" phrase is a bit confusing).

## 4 Answers
Q1: While Claude runs a twenty-minute test, what changes for you with async tools compared with ordinary tool calls, and which restaurant wait matches each? A: With ordinary tool calls, your question waits until the test ends. That is like waiting by the host's stand to hear your name. With async tools, Claude keeps working and answering you while the test runs. That is like having a pager and waiting anywhere.
Q2: How does Claude get its pager, and who decides whether it gets one? A: Your app hands it the pager by saying "still running". Your app decides, because it only works "if your app allows".
Q3: How is Claude's pager unlike a restaurant pager, and whose warning is that? A: Fake text can look like the real result, for example a note in an email made to look like the result. A real pager can't be faked that way. It is Anthropic's warning.

# Critic, gate round 1

G0: pass. `viewer.md` holds only spoken lines and plain picture descriptions, and its 8 spoken lines match `film/script.txt` word for word (`diff`: no output).

Word budget: style A, about 120-125 words. `wc -w film/script.txt` gives 124, and `awk 'NF{print NF}'` gives `19 13 17 12 16 12 25 10`. Split on sentence ends (`.` `?`), the sentences run 19 13 17 12 16 12 25 6 4, so line 7 is one 25-word sentence (see M1). The five must-fixes add +2, +3, +1, 0 and 0 words, which comes to **130**. The should-fix is **-1**, which brings it to **129**. That is 3.2% over 125, inside the 5% margin. Line 1 becomes 20 words, which is the cap.

| # | Check | Result | Note |
|---|---|---|---|
| G1 | Main idea is an insight | pass | It is a belief, not a headline: Claude keeps answering you while a slow tool runs. It is 24 words (sweep). The only near-absolute is "no longer has to", which row 3's "can move on" supports. |
| G2 | Deepest true idea | pass | Rows 20b and 20c (fake text, a risky call before its approval) are limits, not a deeper idea that fits 60 s. The Managed Agents beta (row 21b) is correctly left out, because the main idea rests on the GA API (row 1). |
| G3 | The student got it | **must-fix (M2, M3)** | The student's main idea matches, and all 3 answers are right. But the student took two answer parts on faith. Q1's before side: "Why does it wait? Not explained." (M2). Q2's "your app": "what is 'your app' ... Taken on faith." (M3). |
| G4 | Questions worth asking | pass (with follow-ups) | All 3 ask how, what changes or whose, and the keys are pasted clauses. None holds line 7 whole. When M2 adds the reason to Q1's key, Q1 must ask "why does Claude wait" in the same edit (L60). When S1 changes Q3's key, Q3 must be reworded the same way. |
| G5 | Shown, not asserted | pass | Item 6 vs item 10 shows the same 20 MIN bar, with the question waiting and then answered. Items 8 and 9 show the app handing over the pager, "STILL RUNNING". Item 11 shows the look-alike beside the real result. |
| G6 | Why it matters | pass (re-copy) | Each part is spoken now. After M2, "Today 'ordinary tool calls make it wait'" no longer matches line 3, so re-copy it from the new line (L72). |
| G7 | Misconception | pass (folded into M2) | The belief is said and corrected, with the subject kept (L120). Its verb "chat" is a second word for line 1's and line 5's "answer(ing) you". That is fixed in M2. |
| G8 | No faith steps | **must-fix (M2)**, should-fix (S1) | M2: the "couldn't" in the before line ("make it wait") has no spoken reason, and row 15 gives one. S1: the fake-text limit gives no consequence. |
| G9 | Every line serves | **must-fix (M3, M4)** | M3: "A P I" and "your app" have no kind word (L67). M4: cards use words the voice never says, and they name the example's owner two ways (L76, L114). |
| G10 | True main idea | **must-fix (M1)** | The takeaway's before side has no time word and doesn't say whose example it is (L100, L66 repeated 2026-12-11/12). The now side keeps "if your app allows" word for word. |
| G11 | Carry-over limits | **must-fix (M5)** | Analogy stop 3 ("not every table needs a pager") is not in the voice or the picture. `research.md` says it is "carried by 'the slow call' in the voice", but no line says that. Stop 1's "Said"/"Drawn" text is stale against the script and `viewer.md`. |
| G12 | Lessons | **must-fix (M1, M4, M5)** | L117: line 7 is a 25-word sentence, and the sweep hides it by splitting on `;` and `:`. L114 and L84: the Lesson check entries are wrong, because the voice never says "OUR EXAMPLE" or "YOUR QUESTION", and item 2 calls the example "ANTHROPIC'S". L101 and L74: the stop rows are stale or missing. I ticked the other entries against `film/script.txt`: L3, L58, L60, L61, L63, L64, L65, L66 (condition), L68, L69, L70, L71, L76 (wait, pager), L77, L89, L98 and L116. |
| G13 | A story everyone knows | pass | The before and now are told in the restaurant's own words (rows S1-S3). The takeaway returns to "the stand" and "pager". |

## Must-fix

### M1: line 7, the takeaway (G10, G12/L117, L100, L66). Must-fix.
- **What**: "So, what we learned: through a twenty-minute test, ordinary tool calls keep Claude by the stand; async tools are its pager, if your app allows." This is one 25-word sentence, over L117's 20. The sweep's "split on . ; ? :" hides it, so `lesson.md`'s L117 entry ("see the record") is wrong. The before side also has no time word, and it doesn't say whose example the test is (Anthropic's, row 4). L100 and L66 (repeated 2026-12-11/12) want the before side to say "as before" and name whose example it is.
- **Fix**: replace line 7 with "So, what we learned: as before, through Anthropic's twenty-minute test, ordinary tool calls keep Claude by the stand. Async tools are its pager, if your app allows." That is 18 + 9 = 27 words, **net +2**. The new sentence opens with its noun. Apply the same edit to items 12 and 13: "ANTHROPIC'S 20-MINUTE TEST" and "AS BEFORE, ORDINARY TOOL CALLS KEEP CLAUDE BY THE STAND". Change the sweep to count sentences split only on `.` `?` `!`.
- **Rule**: Count a sentence from capital to full stop; a semicolon or colon doesn't end it, so a sweep that splits on them hides a long sentence.

### M2: line 3, the misconception and its correction (G8, G3, G7/L76). Must-fix.
- **What**: "You'd think Claude can chat while a tool runs; Anthropic says ordinary tool calls make it wait." This is the before's "couldn't", and no reason is spoken. The student wrote: "Why does it wait? Not explained." Row 15 gives the reason: "An ordinary tool call gets one result, and the conversation stops until that result arrives. An async call gets more than one result". That reason also sets up line 5's "still running" as the first of two results. Separately, "chat" is a second word for "answers you" (lines 1 and 5), which breaks L76.
- **Fix**: replace line 3 with "You'd think Claude answers you while a tool runs. Anthropic says ordinary tool calls get one result, so Claude waits." That is 9 + 11 = 20 words, **net +3**. Item 5's label becomes "YOU'D THINK: CLAUDE ANSWERS YOU". Q1's key takes "ordinary tool calls get one result, so Claude waits", and Q1 asks "and why does Claude wait?" in the same edit. Re-copy Why it matters and the Misconception entry from the new line.
- **Rule**: When a before line says the tech couldn't do something, say the source's cause in the same breath, and name the act it couldn't do with the word the now line uses.

### M3: line 1, "Claude's A P I" and "your app" have no kind word (G9/L67, G3). Must-fix.
- **What**: "Async tools in Claude's A P I:" gives no kind word for the A P I, and no maker. The student asked "what is an API here", and took "if your app allows" on faith: "what is 'your app'". A viewer who uses the Claude chat app will hear "your app" as that app's setting. L67 (repeated 2026-12-11) wants line 1 to name the maker and a kind word.
- **Fix**: replace "Async tools in Claude's A P I:" with "Async tools in Anthropic's developer A P I:". Line 1 becomes "Async tools in Anthropic's developer A P I: Claude answers you before a twenty-minute test ends, if your app allows." That is 20 words, **net +1**. "Developer" tells the viewer that "your app" is the app a developer builds on it.
- **Rule**: When "your app" or "your account" means the developer's software, not the viewer's chat app, line 1 says so with a kind word ("developer").

### M4: cards name the example two ways, in words the voice never says (G9/L76, L114; G12 wrong entries). Must-fix.
- **What**: Item 2 says "ANTHROPIC'S EXAMPLE", but items 6, 10 and 12 say "OUR EXAMPLE". The meter and chips say "YOUR QUESTION", which no line speaks. `lesson.md`'s L114 entry claims the card is "in the voice's words", and its L84 entry claims "OUR EXAMPLE" for Anthropic's own example. Both are false.
- **Fix**: cards only, **net 0**. Item 2: "ANTHROPIC'S TEST: 20 MIN". Item 6: the chip "CLAUDE WAITS" (M2's words), and the meter "ANTHROPIC'S TEST: CLAUDE WAITS". Item 10: the chip "ANSWERING YOU", and the same meter label staying near empty. Item 12: "ANTHROPIC'S 20-MINUTE TEST" (M1). Re-write the L84, L95 and L114 entries from these cards.
- **Rule**: The counted example has one owner on every card, the owner the voice says, and no card carries a word the voice doesn't say.

### M5: analogy stop 3 is never shown, and the stop rows are stale (G11, G12/L101, L74). Must-fix.
- **What**: Stop 3 is "Not every table needs a pager": async helps only slow, minutes-long tools and only when Claude has other work (rows 6, 12, 14). `research.md` says it is "carried by 'the slow call' in the voice", but no line says "slow call", and no item draws it. Stop 1's "Said: '... can pass as the result'" and "Drawn: 'TESTS PASSED' ... 'FAKE'" don't match the script ("can look like the result") or item 11 ("FAKE TEXT"). `lesson.md`'s L101 entry quotes items for stops 1 and 2 only.
- **Fix**: picture only, **net 0**. In item 7, a second guest whose table is already free walks straight in without a pager, labelled "TABLE FREE: NO PAGER". Write stop 3's row as carried by that item and by "twenty-minute test" (lines 1 and 7). Re-copy stop 1's Said/Drawn text from the final line 6 and item 11, and quote all 4 stops' `viewer.md` items in the L101 entry.
- **Rule**: none (L101 and L74 already state it).

## Should-fix

### S1: line 6, the fake-text limit has no consequence (G8, side step; L69). Should-fix. It fits.
- **What**: "Unlike a pager, fake text can look like the result, Anthropic warns." It doesn't say what follows: row 20b says "Claude sometimes treats it as the real result." The student wrote: "how, and why is it a risk?"
- **Fix**: replace line 6 with "Unlike a pager, a fake result can fool Claude, Anthropic warns." That is 11 words, **net -1**. "Can" keeps row 20b's "sometimes". Item 11's stamp becomes "FAKE RESULT", and its caption "CAN FOOL CLAUDE". Q3's key takes the new clause, and Q3 asks "and what can it do to Claude?" in the same edit. Update `research.md` stop 1's Said/Drawn text in the same edit.
- **Rule**: A limit line says what goes wrong for the viewer when it bites, not only that the trick exists.

Total after all fixes: 124 + 2 + 3 + 1 + 0 + 0 - 1 = 129 words (3.2% over 125).
