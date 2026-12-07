gate: fail (5 must-fix, 1 should-fix)

# Content gate: aws-greenlight-agent-rules (round 1, critic)

G0: viewer.md holds only spoken lines and on-screen items; its spoken lines equal `$RUNNER_TEMP/aws-greenlight-agent-rules/draft.txt` once "AWS" -> "A W S" and "AI" -> "A I" (checked with `diff`, no difference). Word count: `wc -w draft.txt` -> `120`. Graded.

## Student (round 1, verbatim from gate_student1.md)

## Main idea
AWS Greenlight lets you put a rule outside your AI agent, so the agent can't skip it the way it can skip a line in its own instructions.

## What I learned
**Instructions can be skipped.** Think of a shop till with a note saying big refunds need a manager. A rushed cashier taps refund without reading it. The agent's instructions are that note. When it is busy with its task (the video's example was "refund the customer"), it can run past the rule and the refund goes through.

**A rule outside the agent works like a locking till.** The till locks big refunds until a manager types a PIN. Greenlight keeps your rule outside the agent's box and checks every action it takes once you switch it on. Looking up an order and sending an email pass. The big refund waits for a manager.

**The rule is checked before switch-on.** Before you turn it on, "math" checks every order the agent's actions could happen in during one task, to see that each one ends up at the rule. The video says this is unlike the till, which has no such check.

## Can't explain / on faith / scroll away
- "Greenlight puts your rule outside the agent": I'm not told how or where it sits. I took it on faith.
- "Approved rules": approved by whom? It is never explained.
- "Math checks every order of actions": which math, and what does "checks against it" mean? Faith. This is also the moment I'd scroll away (the tree of action orders, "EVERY ORDER OF ACTIONS", "IN ONE TASK").
- "Checked on every action once switched on": the video doesn't say who switches it on or what happens if it's off. The OFF/ON switch appears twice and is unclear.
- Why the agent skips the note ("chasing its task"): asserted, not explained. Does it forget? Ignore it?
- "UNLIKE THE TILL: CHECKED BY MATH FIRST": confusing. The till analogy breaks down here.
- Whether the "meter" showing none skipping is a real result or only an illustration. Unclear.
- "Manager" in the agent setting: is that a person? How do they approve? Unclear.
- "AWS Greenlight · 60s", "Amazon's service": I don't know if it is real or available, or what it costs.
- The opening line is dense, and the subscribe ending is skippable.

## Answers
Q1. The agent's instructions are only a note it reads while it works, and when it is chasing its task it can skip them. That is like the note by the till, which a rushed cashier can ignore, so a big refund goes through without the manager.

Q2. The rule sits outside the agent, so the agent can't skip it. It is checked on every action once switched on, and a big refund waits for a manager. That is like the till that locks big refunds until a manager approves with a PIN.

Q3. Before it is switched on, math checks every order that the agent's actions could happen in during one task, and each one has to run into the rule.

## Checks

| # | Check | Result |
|---|---|---|
| G1 | Main idea is an insight | pass: 25 words (`wc -w` -> 25, re-run by the critic); a belief, not a headline; "every action" has row 8. (Fix D edits its wording; it stays an insight.) |
| G2 | Deepest true idea | pass: the deeper candidates (row 18 "the math can be right even when the policy is wrong", rows 15-15c results) need more than 60 s and are left out on purpose in `lesson.md`. |
| G3 | The student got it | **fail (must-fix, A and B)**: the student's main idea matches the core claim but drops "once switched on"; for Q2's key part "once switched on" the student lists "doesn't say who switches it on ... The OFF/ON switch appears twice and is unclear" (A); for Q3, "Math checks every order of actions ... what does 'checks against it' mean? Faith" (B). Q1 got in full. |
| G4 | Questions worth asking | pass: Q1 and Q2 ask how/why/what changes and ask for the story part; Q3 has no story part; every key is pasted from the spoken lines (re-paste after fixes A, B, D). |
| G5 | Shown, not asserted | **fail (must-fix, B)**: Q3's picture (items 14-15) shows every row ending at the rule card, so the check is only shown passing; nothing shows it catching an order that gets past (L61). Q1 (meter fills) and Q2 (tap does nothing; two ticked chips beside "BIG REFUND" waiting) pass. |
| G6 | Why it matters | pass: says what changes ("stop your AI agent before it breaks them"); every part copies a spoken line. Rewrite it after fixes A and B (L72). |
| G7 | Misconception | pass: "Here's why instructions aren't enough" then "Your agent's instructions are that note: chasing its task, it can skip them." Worded as where the rule is checked. Re-quote after fix A's line 2 change. |
| G8 | No faith steps | **fail (must-fix, B)**: line 10's step "math checks ... against it" never says what the check looks for or why it runs before switch-on, and the sources give it (row 12: "searches every possible sequence of calls in a session for one that breaks a rule ... finds the gaps that tests miss"). "Chasing its task" (row 2) and "outside the agent" (repeated correctly by the student; the how-inside wish is not a fail) pass. |
| G9 | Every line serves | **fail (must-fix, A, F; should-fix E)**: "once switched on" is a passive hedge with no one who decides, and "your approved rules" never says who approves (A, L67); item 9's card "OVER THE LIMIT: LOCKED" uses "limit", which the voice never says (F, L76); the meters "BIG REFUNDS THAT SKIP THE MANAGER" / "NONE SKIP THE MANAGER" are not tagged as our example, so the student asked whether "none skipping is a real result" (E). Kind words: "AWS Greenlight, Amazon's service" in line 1 as apposition, pass. One scroll-away moment in the body (items 14-15), pass. |
| G10 | True main idea | **fail (must-fix, D)**: the takeaway "switched on, a lock" is shorter than the now line it restates ("Greenlight puts your rule outside the agent, checked on every action once switched on") and drops "outside the agent", a condition `lesson.md` itself lists for the takeaway; its condition comes before its claim (L98). The main idea's claims are supported (rows 2, 7, 8, 10). |
| G11 | Carry-over limits | pass: no speed or cost win (L93 n/a, correctly). The three "where the analogy stops" rows are drawn (item 15 "UNLIKE THE TILL: CHECKED BY MATH FIRST" under a difference heading, L101; the robot; the yes as a person's in both). |
| G12 | Lessons | **fail (must-fix, A, B, D, F, G)**: L67 (A), L61 and L64 (B), L66 and L98 (D: the Lesson check entries for L66 and L98 quote the takeaway as meeting them; wrong entries), L76 (F: the L76 entry misses "LIMIT"), L74/L109 (G: the counts are summaries, not pasted commands and output). |
| G13 | A story everyone knows | pass: a shop till's refund limit with a manager PIN (S1-S6), carrying before ("A note says big refunds need a manager; a rushed cashier can skip it.") and now ("Now the till locks big refunds until a manager approves."); the story returns in the takeaway. |

## Fixes

Word budget: 120 now; A +1, B +1, D +3, the rest 0: **125** after all fixes (`wc -w` of the rewritten draft, run by the critic: `125`).

### A. Who approves and who switches it on is never said (must-fix; G3, G9, G12 L67)
- **What**: line 1 "lets your approved rules stop your A I agent" and line 8 "checked on every action once switched on" are passive: no one approves, no one switches. The student: "approved by whom? It is never explained" and "the video doesn't say who switches it on ... The OFF/ON switch appears twice and is unclear". "Once switched on" is Q2's key part and the main idea's condition (rows 6, 10: you approve, then it applies). The picture adds to it: item 14 puts the switch "back at OFF" with no word saying why.
- **Fix**:
  - Line 1 "lets your approved rules stop your A I agent before it breaks them." -> "lets rules you approve stop your A I agent before it breaks them." (net 0; "you"/"your" stay in line 1, L108).
  - Line 8 "checked on every action once switched on." -> "checked on every action once you switch it on." (net +2).
  - Pay: line 2 "Here's why instructions aren't enough: a shop till." -> "Why aren't instructions enough? A shop till." (net -1; the wrong belief is still said aloud, G7). Net for A: +1.
  - viewer.md item 14: "The switch is back at OFF" -> the switch at "OFF" with the label "BEFORE YOU SWITCH IT ON" (words the voice now says in lines 8 and 10).
  - lesson.md: Q2 key, Why it matters, Misconception and the Lesson check re-pasted from the new lines 1, 2 and 8.
- **Rule**: A condition the viewer must meet (approve it, switch it on) names who does it ("once you switch it on"), never the passive, the first time it is said.

### B. Q3 never says or shows what the math looks for (must-fix; G3, G5, G8, G12 L61, L64)
- **What**: line 10 "Before switch-on, math checks every order of actions in a task against it." The student: "which math, and what does 'checks against it' mean? Faith. This is also the moment I'd scroll away", and found "UNLIKE THE TILL: CHECKED BY MATH FIRST" confusing. Row 12 says what it looks for: "a solver searches every possible sequence of calls in a session for one that breaks a rule". The picture (items 14-15) shows every row reaching the rule card, so the check is only ever seen passing (L61). Which math it is, how it works inside: the wish rule, not a fail.
- **Fix**:
  - Line 10 "... every order of actions in a task against it." -> "Before switch-on, math checks every order of actions in a task for any skip." (net +1; "skip" is the episode's one word for getting past the rule, L76; "any" rests on row 12's "every possible sequence").
  - viewer.md item 14: the highlight sweeps the rows; one row where "BIG REFUND" runs past the rule card is caught in red with "A SKIP: CAUGHT", the switch still "OFF"; the other rows end at the rule card. Item 15 unchanged ("UNLIKE THE TILL: CHECKED BY MATH FIRST" still matches "math checks" and "before switch-on"). Quote the item in lesson.md's Q3 Picture.
  - lesson.md: Q3 key and Why it matters re-pasted from the new line 10.
- **Rule**: A check that runs before switch-on says in its line what it looks for ("for any skip"), and its picture shows it catching one, not only passing.

### D. The takeaway drops "outside the agent" and puts its condition before its claim (must-fix; G10, G12 L66, L98)
- **What**: line 12 "before, the refund rule was a note the agent could skip; switched on, a lock." restates line 8 but drops "outside the agent", which `lesson.md` lists as a condition the takeaway rests on; its L66 tick quotes only "switched on". "Switched on, a lock" puts the condition before the claim it limits (L98), and lesson.md's L98 tick quotes this very line as meeting it.
- **Fix**:
  - Line 12 "... skip; switched on, a lock." -> "So, what we learned: before, the refund rule was a note the agent could skip; now, an outside lock you switch on." (net +3; "So, what we learned:" kept, brand).
  - viewer.md item 18 "SWITCHED ON: A LOCK" -> "NOW: AN OUTSIDE LOCK YOU SWITCH ON"; item 16's NOW panel unchanged (it draws the rule card outside the box and the switch ON) (L66: the takeaway and every card that restates it in one edit).
  - lesson.md: main idea reworded to match: "A rule in your agent's instructions is a note it can skip; outside it, once you switch it on, it's a lock on every action." (`wc -w` -> 25, run by the critic; paste your own run), and the L66 and L98 ticks re-quoted.
- **Rule**: The takeaway carries every condition `lesson.md` lists for it, each right after the claim it limits; tick it against that list, word by word.

### F. A card says "LIMIT", which the voice never says (must-fix; G9, G12 L76)
- **What**: item 9 "OVER THE LIMIT: LOCKED". The voice says "big refunds", never a limit; the card brings a second word for the same thing.
- **Fix**: item 9 -> "BIG REFUND: LOCKED" (net 0 spoken words). beats.md shot 9 likewise.
- **Rule**: none (L76 already says it: every card term is a word the voice says).

### G. lesson.md's counts are summaries, not pasted commands and output (must-fix; G12 L74, L109)
- **What**: the main idea's count reads "(`echo "<main idea>" | wc -w` -> `25`)", a placeholder for the command; the L109 entry reads "`wc -w draft.txt` -> 120" with no path and no pasted output. L74 (repeated 2026-12-06) makes a summarised count a must-fix.
- **Fix**: paste the commands as run and their output: `echo "A rule in your AI agent's ..." | wc -w` -> `25` (with the full sentence), `wc -w $RUNNER_TEMP/aws-greenlight-agent-rules/draft.txt` -> `125 ...` after the fixes, and the case-insensitive grep across the folder for the cut words "Here's why", "approved rules", "once switched on", "against it", "switched on, a lock", "OVER THE LIMIT", "back at OFF", with its output (net 0 spoken words).
- **Rule**: none (L74 already says it).

### E. The meters are not marked as our example (should-fix; G9)
- **What**: the student: "Whether the 'meter' showing none skipping is a real result or only an illustration. Unclear." "OUR EXAMPLE" is drawn only on item 7; the meters in items 5, 6, 8, 10, 13 and 16 carry no tag.
- **Fix**: the tag "OUR EXAMPLE" beside the meter wherever it is drawn (net 0 spoken words).
- **Rule**: A meter that counts our example, not the maker's result, carries the "OUR EXAMPLE" tag every time it is drawn.

## Not fails (recorded so the next round need not re-raise them)
- "How or where it sits", "which math", "Does it forget? Ignore it?", "real or available, what it costs": wishes for more detail than 60 s holds; the student repeated each spoken reason correctly. Preview status belongs to the claim check (narrowing list item 6) and the description.
- "Manager in the agent setting, is that a person?": drawn as a person's yes in both, as `research.md`'s analogy-stop row records; AWS's approval call is in the description.
- The dense opening line and the subscribe close: hook craft and the brand close are out of scope.
