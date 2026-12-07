gate: fail (4 must-fix, 0 should-fix)

# Content gate: aws-greenlight-agent-rules (round 2, critic, re-gate mode)

G0: viewer.md holds only spoken lines and on-screen items. Its spoken lines equal `$RUNNER_TEMP/aws-greenlight-agent-rules/draft.txt` once "AWS" is changed to "A W S" and "AI" to "A I". The critic ran `diff`, and the only difference is the trailing blank line. Word count, run by the critic: `wc -w draft.txt` -> `125 /home/runner/work/_temp/aws-greenlight-agent-rules/draft.txt`. The episode was graded.
Re-checked: every round-1 fail (A, B, D, E, F, G) and every changed line (spoken lines 1, 3, 6, 7, 8; on-screen items 5, 6, 9, 14, 15, 16, 18; lesson.md's main idea, keys, Why it matters and Lesson check). G1, G2, G3 and G10 were run in full.

## Student (round 2, verbatim from gate_student2.md)

## Main idea
AWS Greenlight keeps your rule outside the AI agent, so the agent can't skip it the way it can skip a note in its own instructions.

## What I learned
1. Instructions are like a note by a shop till. A note says big refunds need a manager, but a rushed cashier can ignore it. An agent chasing its task (the video's example: "refund the customer") can run past the rule in its instructions the same way.
2. Greenlight is like a till that locks. The till shows "BIG REFUND: LOCKED" until a manager types a PIN. Greenlight puts your rule outside the agent's box and checks every action once you switch it on. In the example, "look up order" and "send email" pass, and "big refund" waits for a manager.
3. The rule is checked before switch-on. The video says "math" checks every order of actions in a task for any skip. It showed a tree of action orders, and one row where the big refund got past the rule was caught.

## Can't explain / on faith / scroll away
- "Math checks every order of actions": I don't know what kind of math, or how it covers every order. I took it on faith.
- "Greenlight puts your rule outside the agent": I don't know how it does that technically, or what it plugs into. I took it on faith.
- "Rules you approve": who approves, and where do I write the rule? The video doesn't say.
- "Switch it on": I don't know where the switch is or what it costs.
- "Checked on every action": I don't know if this slows the agent down.
- "Amazon's service": I can't tell if it's a product I can buy or use today.
- The meter labelled "OUR EXAMPLE" is invented, not real data. "None skip the manager" reads like a guarantee, and I can't tell how far it goes.
- "Caught" in the amber label: caught by what, and then what happens? Does it block the switch-on, or only warn me?
- I'd scroll away at the "tree of action orders" part. It was fast and abstract, and I couldn't read it.
- I'd also scroll away at the "unlike the till: checked by math first" line, because the comparison is thin.
- "Learn Amazon's" and "60s" tags: no problem.

## Answers
Q1. The agent can skip a rule in its instructions because it is chasing its task. It runs straight to the refund and leaves the rule behind. That is like the note by the till. A rushed cashier taps refund without looking at the note, because nothing forces them to read it.

Q2. The rule moves outside the agent, onto a post beside its box. Every action passes the rule card, and a big refund waits for a manager's approval. That is like the till that locks: the cashier taps and nothing happens until the manager enters a PIN. So the skip can't happen, and the meter of skipped refunds stays empty.

Q3. Before you switch it on, math checks every possible order of the agent's actions in a task. It looks for any path where the big refund runs past the rule without the manager. In the example it found one such row and flagged it as a skip caught.

## Checks

| # | Check | Result |
|---|---|---|
| G1 | Main idea is an insight | pass (run in full): "A rule in your agent's instructions is a note it can skip; outside it, once you switch it on, it's a lock on every action." The critic ran `wc -w` -> `25`. It states a belief about where a rule is checked, not a headline or a mechanism. Its absolute word "every action" has row 8. |
| G2 | Deepest true idea | pass (run in full): the "done, but not yet" gap (rows 6, 10: nothing applies until you switch it on) is carried in the main idea. The deeper candidates are row 18 ("The math can be right even when the policy is wrong") and the not verified / inconclusive results (rows 15-15c). Both need more than 60 s and are left out on purpose, named for the description. |
| G3 | The student got it | **fail (must-fix, I; evidence for H)** (run in full). The student's main idea keeps the core (outside the agent vs a note it can skip) but drops "once you switch it on", the second round in a row. In Q2 the student also drops "once you switch it on", a part of Q2's key, though its notes say "checks every action once you switch it on". The cause is Q2 not asking for it (I). "Rules you approve: who approves ... The video doesn't say" points to H. Q1 and Q3 were fully answered: Q3's "any path where the big refund runs past the rule" matches "for any skip". The "math" and "how it does that technically" faith notes are wishes: the student repeated the spoken reason correctly, so the wish rule wins. |
| G4 | Questions worth asking | **fail (must-fix, I)**. Re-checked: every key is pasted from the spoken lines. Q2 asks "What changes when Greenlight puts your rule outside the agent", but its key holds a condition, "once you switch it on", that the question never asks for (L60: "asks for every part of its answer"). |
| G5 | Shown, not asserted | pass (re-checked B). Item 14 now catches one row: "BIG REFUND" runs past the rule card, "A SKIP: CAUGHT", with the switch at "OFF". Item 15 shows the other rows ending at the rule card. Q1 and Q2 are unchanged and pass. |
| G6 | Why it matters | pass (re-checked). Each part matches the current lines 1, 4, 6 and 7 word for word. After fix H, re-paste line 1's quote. |
| G7 | Misconception | pass: "Here's why instructions aren't enough: a shop till." then "Your agent's instructions are that note: chasing its task, it can skip them." (line 2 is unchanged; the quotes are current). |
| G8 | No faith steps | pass (re-checked B). Line 7 says what the check looks for ("for any skip", row 12). The student's "caught by what, and then what happens?" asks for more than the length can hold (row 15b's trace); the switch drawn still at "OFF" shows that nothing switches on by itself. |
| G9 | Every line serves | **fail (must-fix, H)**. Re-checked A, E, F. A is met: "rules you approve", "once you switch it on", "BEFORE YOU SWITCH IT ON". E is met: "OUR EXAMPLE" is beside the meter in items 5, 7 and 16. F is met: "BIG REFUND: LOCKED". New in changed line 1: "approve" names two different acts. You approve the rules (line 1, item 2 "YOUR RULE ✓ APPROVED"), and the manager approves a refund (line 5, item 10 "MANAGER APPROVED"). Both are drawn in teal (L76). Scroll-away moments in the body: 2 (items 14 and 15), not more than 2, pass. |
| G10 | True main idea | **fail (must-fix, J)** (run in full). The main idea and the takeaway are supported: rows 2, 6, 7, 8, 10. The takeaway "now, an outside lock you switch on" keeps "outside" and "you switch it on", with the condition right after "lock" (D is met; cards 17-18 match). But lesson.md lists "every action" as a condition the takeaway rests on, and its L66 entry excuses the gap with "'every action' is in the main idea and line 6". L66's rule forbids exactly that excuse ("even when an earlier line said it"), so the entry is wrong. |
| G11 | Carry-over limits | pass: there is no speed or cost win (L93 n/a). The stop row "UNLIKE THE TILL: CHECKED BY MATH FIRST" sits under a difference heading (L101). The robot and the PIN as a person's yes are drawn. |
| G12 | Lessons | **fail (must-fix, H, I, J, K)**: L76 (H), L60 (I), L66 (J: a wrong entry). L74 (K): round 1's G is only part met, because the cut-word grep is limited to three files and one result is summarised. Re-ticked: the Picture lines for Q1-Q3 match viewer.md items 5-15; every key matches the current lines. The L108 payment ("rushed cashiers") cuts no brand word. |
| G13 | A story everyone knows | pass (re-checked line 3): before "A note says big refunds need a manager; rushed cashiers can skip it."; now "Now the till locks big refunds until a manager approves."; the story returns in the takeaway. Facts: S1-S6. |

## Fixes

Word budget: 125 now; H 0, I 0, J 0, K 0: **125** after all fixes. The critic ran `wc -w` on the draft with fix H applied: `125`.

### H. "Approve" names two acts: you approve the rules, the manager approves the refund (must-fix; G9, G12 L76, G3)
- **What**: line 1 "lets rules you approve stop your A I agent" (changed in round 1) and line 5 "until a manager approves" use one word for two acts by two people. Item 2's teal "APPROVED" on "YOUR RULE" and item 10's teal "MANAGER APPROVED" repeat the clash on screen. The student asks "Rules you approve: who approves ...? The video doesn't say", though the line says "you". lesson.md's L76 entry ("'manager' always the person who approves") misses the clash.
- **Fix**:
  - Line 1 "lets rules you approve stop your A I agent before it breaks them." -> "lets rules you confirm stop your A I agent before it breaks them." (net 0; "confirm" is AWS's own word in row 6, "approve a policy set and confirm the change"; "you" stays, L108). "Approve" then belongs only to the manager, in the story and in AWS's example (row 13, "a manager's approval").
  - viewer.md item 2: "a teal tick "APPROVED"" -> "a teal tick "CONFIRMED""; beats.md shots 2 and the hook notes likewise.
  - lesson.md: re-paste line 1 into Why it matters and the L62 and L67 entries; L76 entry: add "'confirm' only you, for your rules; 'approve' only the manager, for a refund". Then grep `-i "rules you approve"` across the folder and paste the output.
- **Rule**: One verb for one person's act: when the viewer and a person in the story both give a yes, each yes gets its own word, on the cards too.

### I. Q2 never asks for its condition, "once you switch it on" (must-fix; G4, G3, G12 L60)
- **What**: Q2 "What changes when Greenlight puts your rule outside the agent, and how is that like the till that locks?" Its key is "Greenlight puts your rule outside the agent, checked on every action once you switch it on." The student's Q2 answer drops "once you switch it on". So does its main idea, the second student in a row, while its notes hold the words.
- **Fix**: lesson.md Q2 -> "What changes when Greenlight puts your rule outside the agent, and from when does it apply, and how is that like the till that locks?" (0 spoken words; the key is unchanged).
- **Rule**: none (L60 already says it: a question asks for every part of its answer, a condition included).

### J. lesson.md's L66 entry excuses a missing takeaway condition with earlier lines (must-fix; G10, G12 L66, L74)
- **What**: the "For the takeaway" list names three conditions: "you switch it on", "outside" and "every action". The L66 entry ticks "every action" because it "is in the main idea and line 6". L66's rule: "keeps every condition the main idea needs, even when an earlier line said it". The entry is wrong either way.
- **Fix** (0 spoken words): in lesson.md's "For the takeaway" list and the L66 entry, keep "outside" (row 7) and "you switch it on" (rows 6, 10) as the conditions. Move "every action" out with its reason: it widens the claim rather than limiting it, and the takeaway's "lock" carries it. Do not add words to line 8; the budget is full.
- **Rule**: The takeaway's condition list holds only words that limit the claim; a word that widens it ("every action") is not a condition, and no condition is ticked by pointing at an earlier line.

### K. The cut-word grep is still limited to three files, and one result is a summary (must-fix; G12 L74, round 1 G only part met)
- **What**: every pasted grep uses `--include=lesson.md --include=viewer.md --include=script.md`. Its own L74 entry promises `--include=beats.md`, and L74 (repeated 2026-12-03, 2026-12-06) wants the whole folder with research.md included. The last result reads "(two lesson.md hits, the Q1 key and the story paragraph, fixed; re-run: no output)", a summary. The critic's run over the whole folder finds old words:
  - research.md line 70, "Our example": "the policy is checked outside the agent on every action once switched on".
  - beats.md line 7: "a rushed cashier can skip it".
  - beats.md shots 14-15 put "A SKIP: CAUGHT" on shot 15, while viewer.md and lesson.md put it on item 14.
- **Fix** (0 spoken words):
  - research.md line 70 "once switched on" -> "once you switch it on".
  - beats.md line 7 "a rushed cashier can skip it" -> "rushed cashiers can skip it".
  - Align beats.md shots 14-15 with viewer.md items 14-15.
  - Re-run `grep -rinF "<phrase>" episodes/aws-greenlight-agent-rules` (no `--include`, every file but the gate and mistakes history) for each round-1 and round-2 cut word, "rules you approve", "APPROVED" (item 2) and "a rushed cashier can" included. Paste each command and its raw output, naming any history-file hit by its one phrase.
- **Rule**: none (L74 already says it).

## Not fails (recorded so the next round need not re-raise them)
- "What kind of math", "how it does that technically", "where the switch is or what it costs", "does it slow the agent down", "can I buy it today": the student asks for more detail than 60 s can hold, and it repeated each spoken reason correctly. Preview status and price belong in the description.
- "None skip the manager reads like a guarantee": the meter is tagged "OUR EXAMPLE" every time (round 1 E met). Enforcement on every action is AWS's documented design (rows 7, 8). The policy-can-be-wrong caveat (row 18) is left out on purpose and goes in the description.
- The tree of action orders being "fast and abstract" (items 14-15): two scroll-away moments, within G9. How long it stays on screen is the judge's call.
- "Unlike the till: checked by math first ... the comparison is thin": the stop row is drawn as a difference under a heading (L101); how it looks is out of scope.
