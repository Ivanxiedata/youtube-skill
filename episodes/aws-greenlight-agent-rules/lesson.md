# Lesson: aws-greenlight-agent-rules

Main idea (one sentence, at most about 25 words: what the viewer will think differently; not the headline, not the mechanism):
A rule in your agent's instructions is a note it can skip; outside it, once you enforce it, it's a lock on every action.
```
$ echo "A rule in your agent's instructions is a note it can skip; outside it, once you enforce it, it's a lock on every action." | wc -w
24
```
(after the claim check: "once you switch it on" -> "once you enforce it", claims.md row 8)

Why it matters (to the viewer or the field, with the research.md row; every part spoken, L72):
Greenlight "lets rules you confirm stop your AI agent breaking them" (rows 6-8). "Your agent's instructions are that note: chasing its task, it can skip them" (row 2); "Greenlight puts your rule outside the agent, checked on every action once you enforce it" (rows 7, 8, 10); "Before enforcing, math checks every order of actions in a task for any skip" (rows 12, 14).

Misconception it corrects:
"Writing a rule into my agent's instructions is enough to make it follow the rule." Said and corrected: "Why instructions aren't enough: a shop till." then "Your agent's instructions are that note: chasing its task, it can skip them." Worded as the step the main idea changes (where the rule is checked), not an end state (safe, trusted) (L89).

The 3 questions a viewer can answer afterwards (how / why / what changes, never "what happened"), each with its full answer and the picture that shows it working:
1. Q: Why can your agent skip a rule written in its instructions, and how is that like the note by the shop till? / A: "Your agent's instructions are that note: chasing its task, it can skip them."; like the till's note: "A note says big refunds need a manager; rushed cashiers can skip it." / Picture: viewer.md items 5-6, the amber note "BIG REFUNDS NEED A MANAGER", the rushed cashier with a queue tapping "REFUND" without looking, the drawer opening, the meter "BIG REFUNDS THAT SKIP THE MANAGER" filling one icon; items 7-8, the robot's scroll "ITS INSTRUCTIONS" with the same note, the flag "ITS TASK: REFUND THE CUSTOMER", the robot running past the note, the refund going through, the meter icon filling. [row 2, S5, S6]
2. Q: What changes when Greenlight puts your rule outside the agent, and from when does it apply, and how is that like the till that locks? / A: "Greenlight puts your rule outside the agent, checked on every action once you enforce it."; like the till: "Now the till locks big refunds until a manager approves." / Picture: items 9-10, "BIG REFUND: LOCKED", the cashier's tap doing nothing, the PIN, "MANAGER APPROVED", "NONE SKIP THE MANAGER"; items 11-13, the robot inside the box "THE AGENT", the card "YOUR RULE: BIG REFUNDS NEED A MANAGER" outside it, "LOOK UP ORDER" and "SEND EMAIL" ticked, the "ENFORCE" switch grey -> teal, then "BIG REFUND" stopping with "WAITS FOR A MANAGER" and "OUR BIG REFUND: LOCKED" on the same frame (judge round 1 M1). [rows 7, 8, 10, S6]
3. Q: How is your rule checked before you enforce it, and what does the check look for? / A: "Before enforcing, math checks every order of actions in a task for any skip." / Picture: items 14-15, the "ENFORCE" switch grey with "BEFORE YOU ENFORCE IT", the tree of action orders, the highlight sweeping each row, "EVERY ORDER OF ACTIONS", the rows of action chips in different orders, the orders that "ASK MANAGER" before "REFUND" ticked, the one order with "REFUND" and no "ASK MANAGER" caught in amber, "A SKIP: CAUGHT" (judge round 1 M4, S3: drawn as built), "IN ONE TASK"; the small till "UNLIKE THE TILL: CHECKED BY MATH FIRST". [rows 12, 14]

The counted example: our example, one big refund (AWS's own example, row 13: a manager's approval for any refund over USD $500, said as "big refunds"), from the REFUND button in item 2 to the takeaway; the meter "BIG REFUNDS THAT SKIP THE MANAGER", said as "big refunds", "skip", "manager": one icon filled before (items 6, 8), empty now: "NONE SKIP THE MANAGER" in the till scene (item 10), "OUR BIG REFUND: LOCKED" in the agent scenes (items 13, 16; claims.md row 12); the tag "OUR EXAMPLE" is drawn with the meter every time (items 5, 16; gate round 1 E).

The story (rows S1-S6): a shop till. A note says big refunds need a manager, rushed cashiers can skip it (our scene) = a rule in the agent's instructions, skipped while chasing its task (row 2); the till itself locks a big refund until a manager's PIN (S5, S6: over the till's refund maximum) = the rule checked outside the agent on every action (rows 7, 8). Where it stops (`research.md`): nothing checks the till's every order of button presses in advance, while Greenlight's rule is checked by math across every order of actions in one task before it is enforced (drawn: item 15, "UNLIKE THE TILL: CHECKED BY MATH FIRST"); the cashier is a person, the agent a robot (items 6, 2); the manager's PIN vs an approval call: drawn as a person's yes in both (item 10), the description names the approval call.

What we leave out on purpose (and why):
- Greenlight writes and checks the rules; the gateway's policy engine or the Strands Box enforces them (row 9): said as "Greenlight puts your rule outside the agent"; the names AgentCore Gateway, Strands Box, Dogwood go in the description.
- Results other than verified (not verified with the way through, inconclusive, rows 15-15c) and the assumptions each result lists (row 16), and the press's point that the math can be right while the policy is wrong (rows 18, 18b): in the description; the voice claims only that math checks every order of actions, not that it always proves the rule.
- Log only mode (row 10): carried by "once you enforce it"; named in the description.
- Preview status, regions, Kiro / Claude Code / Codex (rows 19, 22): in the description.
- People checking each step (row 3) and tests (row 3b): another way to say the before; the voice keeps one before (the note); the description names both.

Lesson check (before every student run; quoted from the current `$RUNNER_TEMP/aws-greenlight-agent-rules/draft.txt` (what `film/script.txt` will hold), round 3, after the gate round 1 fixes A, B, D, E, F, G and the round 2 fixes H, I, J, K): each open `check: gate` lesson, then the line that meets it, or "n/a" and why.
- L3 / G13 (a story everyone knows, carrying before -> now): before: "A note says big refunds need a manager; rushed cashiers can skip it."; now: "Now the till locks big refunds until a manager approves."; takeaway: "a note the agent could skip; now, Amazon says, an outside lock you enforce." Facts: S1-S6; the note is our scene.
- L58 (belief, at most 25 words, no who/when/how many): `wc -w` pasted above -> 24; no date, count or maker.
- L59 (test a "done but not yet" gap): the gap is "once you enforce it" (rows 6, 10; log only blocks nothing): spoken in "checked on every action once you enforce it" and "an outside lock you enforce".
- L60 (how/why/what-changes questions; each asks for its story part; every key part spoken): Q1 key "Your agent's instructions are that note: chasing its task, it can skip them." / "A note says big refunds need a manager; rushed cashiers can skip it."; Q2 key "Greenlight puts your rule outside the agent, checked on every action once you enforce it." / "Now the till locks big refunds until a manager approves."; Q3 key "Before enforcing, math checks every order of actions in a task for any skip." (Q3 compares nothing with the story, so it asks for no story part; it asks for what the check looks for, "any skip".)
- L61 (contrast or caught mistake; an unmarked item beside the marked): "LOOK UP ORDER" and "SEND EMAIL" pass with ticks beside "BIG REFUND" that stops (item 12); the cashier's tap that does nothing (item 9) beside the PIN that opens the drawer (item 10); the one order with "REFUND" and no "ASK MANAGER" caught, "A SKIP: CAUGHT", beside the ticked orders that "ASK MANAGER" first (items 14-15).
- L62 (why it matters names what changes): "lets rules you confirm stop your AI agent breaking them".
- L63 (wrong belief said, then corrected): "Why instructions aren't enough" then "Your agent's instructions are that note: chasing its task, it can skip them."
- L64 (reason in the same breath): why it skips: "chasing its task" (row 2); why the cashier skips: "rushed cashiers"; why the lock holds: "outside the agent, checked on every action"; what the check looks for: "for any skip" (row 12).
- L65 (cut lines serving no question): line 1 (hook), line 2 (turn) and the close are exempt; every other line is a key of Q1, Q2 or Q3; the takeaway restates Q1 and Q2.
- L66 (takeaway keeps every condition): "now, Amazon says, an outside lock you enforce" keeps both conditions in its own words: "outside" (row 7) and "you enforce" (rows 6, 10); "Amazon says" credits the lock (claims.md row 10). "Every action" is not a condition: it widens the claim (the lock acts on every action, row 8), and the takeaway's "lock" carries it (gate round 2 J).
- L67 (say what a label or stand-in is; a hedge names who decides): "Amazon's service" (the kind word, apposition right after the name); "rules you confirm" and "once you enforce it" name who decides (gate round 1 A; "confirm" for your yes, gate round 2 H); "math" is what checks (row 12: "automated reasoning ... formal logic"); "in a task" = one session (row 14); "skip" = getting past the rule, said in lines 3, 4, 7 and 8; the meter's words "big refunds", "skip", "manager" are all spoken.
- L68 (absolute words need a row): "every action" (row 8: "deterministic checks on every action before it runs"); "every order of actions in a task" and "any skip" (row 12: "searches every possible sequence of calls in a session for one that breaks a rule").
- L69 (say whose claim): line 1 names Amazon; the lines state AWS's documented design, no estimate or result.
- L70 (show what slips through without the check): the skipped note and the refund going through (items 6, 8), the meter filling; the skip the math catches (item 14).
- L71 (every number on screen said): no digits on screen but the brand's "60s" and "IN 60 SECONDS".
- L72 (every part of why it matters spoken): each part above is quoted from lines 1, 4, 6 and 7 of the round-3 draft.
- L74 (re-quote before each student run; grep the cut words): every quote above re-pasted from the round-3 draft. Words cut in rounds 1 and 2 and their grep over the whole folder, `grep -rinF "<phrase>" episodes/aws-greenlight-agent-rules`, raw output pasted below; hits in the history files (`gate.md`, `gate_round1.md`, `gate_round2.md`, `gate_student*.md`, `mistakes.md`) and in `beats.md`'s round notes, which quote the old lines as history, are filtered by `grep -v` in the command itself.
- L76 (one word for one thing): "note" always the skipped rule; "lock"/"locks" always the till's or the outside rule; "manager" always the person who approves; "confirm" only you, for your rules; "approve" only the manager, for a refund (gate round 2 H); "action" always the agent's step; "enforce"/"enforcing" always the rule turned on to block (claims.md rows 8, 20); "instructions" always the rules inside the agent; "skip" always getting past the rule; "big refund(s)" always the counted example (card "BIG REFUND: LOCKED", gate round 1 F, no "limit").
- L77 (say what the before withheld): "Your agent's instructions are that note" (no check outside the agent).
- L78, L81, L84, L92, L93: n/a (no rate, no proof line with numbers, no unit to convert, no advice carrying a test result, no speed or cost win).
- L89 (misconception as the step): where the rule is checked, not "safe".
- L95: the refund keeps its noun "big refunds" / "refund rule" in every line that counts it.
- L96 (the story's before carries the tech's own risk, no thief): the cashiers are rushed, not dishonest; the robot chases its task.
- L97 (a check acts on the example's own steps): the rule card acts on "BIG REFUND" (item 12) and the math catches the order with "REFUND" and no "ASK MANAGER" (item 14); the rule named ("BIG REFUNDS NEED A MANAGER") is AWS's example, row 13.
- L98 (story words first, condition right after its claim): "before, the refund rule was a note the agent could skip; now, Amazon says, an outside lock you enforce." ("you enforce" right after "lock", the claim it limits).
- L100 (present tense for what still exists): the note, the instructions and the till in the present ("says", "are", "locks"); only the takeaway's recap of the before is past ("was", "could").
- L101 (every "where it stops" row in the picture): "UNLIKE THE TILL: CHECKED BY MATH FIRST" (item 15); the robot (item 2); the PIN as a person's yes (item 10).
- L102 (option list shows only options the voice names): the switch shows only "ENFORCE" ("you enforce it").
- L103 (a plain word for a source's unit shown on the example's label): "action" for "tool call" shown on the chips "LOOK UP ORDER", "SEND EMAIL", "BIG REFUND" (item 12).
- L108 (gate fixes never cut brand-fixed words): round 1 paid with "a rushed cashier" -> "rushed cashiers" (body), not with "you" in line 1, the name or the close.
- L109 (tick before the run, `wc -w` and grep): `wc -w` pasted below.

```
$ wc -w $RUNNER_TEMP/aws-greenlight-agent-rules/draft.txt
125 /home/runner/work/_temp/aws-greenlight-agent-rules/draft.txt
$ F='gate.md:|gate_round1.md:|gate_round2.md:|gate_student[0-9].md:|mistakes.md:|beats.md:[0-9]+:Gate round|beats.md:[0-9]+:\| (before|now|how|takeaway|total)|beats.md:41:|lesson.md:[0-9]+:\$ grep'
$ grep -rinF 'approved rules' episodes/aws-greenlight-agent-rules | grep -vE "$F"
episodes/aws-greenlight-agent-rules/research.md:31:| 8 | On every action | "Approved rules are enforced outside the agent, with deterministic checks on every action before it runs." | [N] |
episodes/aws-greenlight-agent-rules/brief.json:80:   "text": "On every action: \"Approved rules are enforced outside the agent, with deterministic checks on every action before it runs.\"",
$ grep -rinF 'rules you approve' episodes/aws-greenlight-agent-rules | grep -vE "$F"
(no output)
$ grep -rinF 'once switched on' episodes/aws-greenlight-agent-rules | grep -vE "$F"
(no output)
$ grep -rinF 'against it' episodes/aws-greenlight-agent-rules | grep -vE "$F"
(no output)
$ grep -rinF 'switched on, a lock' episodes/aws-greenlight-agent-rules | grep -vE "$F"
(no output)
$ grep -rinF 'OVER THE LIMIT' episodes/aws-greenlight-agent-rules | grep -vE "$F"
episodes/aws-greenlight-agent-rules/research.md:65:| S6 | Over the limit, the till asks for a manager | "If the maximum refund amount configured is exceeded on the Point of Sale app, supervisor approval is needed to perform the refund. To override the limit, enter a manager PIN and tap Override ." | [S3] |
$ grep -rinF 'back at OFF' episodes/aws-greenlight-agent-rules | grep -vE "$F"
(no output)
$ grep -rinF 'a rushed cashier can' episodes/aws-greenlight-agent-rules | grep -vE "$F"
(no output)
$ grep -rinF 'YOU APPROVED IT' episodes/aws-greenlight-agent-rules | grep -vE "$F"
(no output)
$ grep -rinF 'tick "APPROVED"' episodes/aws-greenlight-agent-rules | grep -vE "$F"
(no output)
```
Notes on the hits: "Approved rules" (research.md row 8, brief.json) is AWS's own sentence, quoted word for word; "OVER THE LIMIT" (research.md S6) is the till source's own sentence ("To override the limit"); neither is a script or screen word. beats.md:41 (the runner-up hook, written before round 1) is filtered with a note there.

For the takeaway, the conditions the main idea's trust rests on (words that limit the claim): "outside" (row 7), "you enforce" (rows 6, 10). Both are in the takeaway: "now, Amazon says, an outside lock you enforce". ("Every action", row 8, widens the claim and is carried by "lock"; gate round 2 J.)
