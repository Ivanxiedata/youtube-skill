gate: pass (2 should-fix)

# Content gate: aws-greenlight-agent-rules (round 3, critic, re-gate mode)

G0: viewer.md holds only spoken lines and on-screen items. The critic ran `diff` on its Spoken section, with "AWS" -> "A W S" and "AI" -> "A I", against `$RUNNER_TEMP/aws-greenlight-agent-rules/draft.txt`. The only difference is the trailing blank line (`15d14 <`). Word count, run by the critic: `wc -w draft.txt` -> `125 /home/runner/work/_temp/aws-greenlight-agent-rules/draft.txt`, inside the budget (120-125, at most 5% over). The episode was graded.
Re-checked: every round-1 fail (A, B, D, E, F, G) and every round-2 fail (H, I, J, K). Every changed line was re-checked: spoken line 1 ("rules you confirm"), viewer.md item 2 ("CONFIRMED"), lesson.md Q2, the L66 entry and the "For the takeaway" list, and the fix-K edits in research.md "Our example", beats.md and package.md. G1, G2, G3 and G10 were run in full. The critic re-ran every pasted grep in lesson.md over the whole folder, with and without its filter, and ran `wc -w` on the main idea (-> `25`).

## Student (round 3, verbatim from gate_student3.md)

## Main idea
AWS Greenlight lets you put a rule you've confirmed outside your AI agent, so the agent can't skip it, instead of just writing the rule in its instructions where it can ignore it.

## What I learned
1. Instructions are like a note by the till. A note says big refunds need a manager, but a rushed cashier can skip it. The agent's instructions are the same kind of note: while chasing its task (refund the customer), it can run past the rule and the refund goes through.

2. Greenlight moves the rule outside the agent. Like a till that locks big refunds until a manager types a PIN, the rule sits outside the agent's box and checks every action once you switch it on. In the example, "look up order" and "send email" pass, but "big refund" waits for a manager.

3. Before you switch it on, it checks the rule with math. It goes through every order the agent's actions could happen in during a task and looks for any path that skips the rule. The video showed one row where "big refund" ran past the rule, caught as "a skip". Unlike the till, this is checked first.

## Can't explain / on faith / scroll away
- "Math checks every order of actions": I don't know what kind of math, or how it covers every order. I have to take it on faith. (Line: "Before switch-on, math checks every order of actions in a task for any skip.")
- "Rules you confirm": confirm how? Who writes the rule, and is it written in plain words? Not explained. The "CONFIRMED" tick appears with no detail.
- "Checked on every action": by what? How does it sit outside the agent, and what if the agent has some other route? On faith.
- "Once you switch it on": it isn't said whether this is a setting, a button or code.
- "Greenlight, Amazon's service": I don't know if it's available, what it costs, or which agents it works with.
- The "OUR EXAMPLE" meter: it's an illustration, not real data. I can't tell how often agents really skip rules, so "one icon fills" doesn't tell me how big the problem is.
- Does "none skip" mean it is guaranteed? The claim felt strong.
- Scroll-away moments: the opening title card and the sticker; the repeated shop-till scenes (cashier rushing, queue) before the agent version shows up; the "What we learned" recap repeats the takeaway card, so I'd skip it.

## Answers
Q1. The agent's rule is just text in its instructions. While it chases its task it can skip the rule, so it may break it. That's like the note by the till, where a rushed cashier doesn't look at the note, taps refund, and the drawer opens.

Q2. The rule sits outside the agent, so the agent can't talk itself past it. It applies to every action the agent takes, from the moment you switch it on. That's like the till that locks: a big refund is locked until a manager approves, and the cashier tapping does nothing.

Q3. Before you switch it on, it's checked by math. It tries every order in which the agent's actions could happen in one task and looks for any skip, where an action like a big refund gets past the rule. In the example it caught one such skip, and the other orders all ended at the rule.

## Checks

| # | Check | Result |
|---|---|---|
| G1 | Main idea is an insight | pass (run in full): "A rule in your agent's instructions is a note it can skip; outside it, once you switch it on, it's a lock on every action." `wc -w` -> `25`. It states a belief about where a rule is checked, not a headline or a mechanism. Its absolute word, "every action", is supported by row 8. It has no superlative. |
| G2 | Deepest true idea | pass (run in full): the "done, but not yet" gap ("once you switch it on", rows 6 and 10) is carried. The deeper candidates are row 18 (the policy itself can be wrong) and rows 15-15c (not verified or inconclusive results). Each needs more than 60 s; both are left out on purpose and named for the description. |
| G3 | The student got it | pass (run in full). The critic re-ticked every key part against the draft. Q1: "Your agent's instructions are that note: chasing its task, it can skip them." / "A note says big refunds need a manager; rushed cashiers can skip it." Q2: "Greenlight puts your rule outside the agent, checked on every action once you switch it on." / "Now the till locks big refunds until a manager approves." Q3: "Before switch-on, math checks every order of actions in a task for any skip." All are spoken word for word. The student's answers carry every part. Q2 now has "from the moment you switch it on" (fix I met), and Q3 has "every order ... in one task ... any skip". The student's main idea keeps the core (outside the agent vs instructions it can ignore) and "a rule you've confirmed" (H met), but drops "once you switch it on", which its Q2 answer holds. The faith notes ("what kind of math", "by what? ... some other route", "confirm how?", "setting, a button or code") come after the student repeated the spoken reason correctly, so the wish rule applies. |
| G4 | Questions worth asking | pass (re-checked I). Q2 now asks "and from when does it apply", which covers its condition. Every key is pasted from the spoken lines. Q1 and Q2 ask for their story part. Q3 compares nothing with the story. |
| G5 | Shown, not asserted | pass (unchanged items 5-15): the cashier's tap does nothing beside the PIN; the unmarked "LOOK UP ORDER" and "SEND EMAIL" pass beside "BIG REFUND" stopping; one row "A SKIP: CAUGHT" sits beside the rows that end at the rule card. |
| G6 | Why it matters | pass (re-checked): the quotes match lines 1, 4, 6 and 7 word for word, line 1 with "rules you confirm". |
| G7 | Misconception | pass: "Here's why instructions aren't enough: a shop till." then "Your agent's instructions are that note: chasing its task, it can skip them." Both quotes are current. |
| G8 | No faith steps | pass: "chasing its task" (why it skips), "rushed cashiers" (why the cashier skips), "outside the agent, checked on every action" (why the lock holds), "for any skip" (what the check looks for). The hook names Amazon in the same sentence as the design. |
| G9 | Every line serves | pass (re-checked H, A, E, F). "Confirm" is said only for your rules (line 1, item 2 "CONFIRMED"), and "approve" only for the manager (line 5, item 10 "MANAGER APPROVED"). The kind word "Amazon's service" follows the name directly. Body scroll-away moments: 2 (the repeated till scenes, the recap), within the limit; the title card is the opening. |
| G10 | True main idea | pass (run in full). The main idea and the takeaway are supported: "outside" (rows 7, 7b), "every action" (row 8), "once you switch it on" / "you switch on" (rows 6, 10: log only mode does not block), "math checks every order of actions in a task" (rows 12, 14). Line 1's "stop ... before it breaks them" is supported by row 7 ("blocked before it runs"). "Greenlight puts your rule outside the agent" does not claim that Greenlight enforces it (narrowing 2, row 9). The takeaway keeps both limiting conditions. Cards 17-18 match it. The L66 entry no longer points at an earlier line (J met). |
| G11 | Carry-over limits | pass: there is no speed or cost win (L93 n/a). The stop row "UNLIKE THE TILL: CHECKED BY MATH FIRST" sits under a difference heading (L101). The robot and the PIN as a person's yes are drawn. |
| G12 | Lessons | pass, with should-fixes 1 and 2 (re-checked K, G). Each pasted grep was re-run. Its raw output matches what lesson.md shows (the `approved rules` and `OVER THE LIMIT` hits included), it uses `-i`, and it covers the whole folder, research.md and brief.json included. research.md line 70 now reads "once you switch it on". beats.md shots 14-15 match viewer.md. The main idea's count is pasted `wc -w` output. The filter's beats.md patterns exempt single lines, not a section. The critic checked every line they hide (beats.md 24, 25, 26, 35, 41): each quotes an old word as named history, and none hides a stale planning word. Two stale spots outside the grep's cut words remain, below. |
| G13 | A story everyone knows | pass: before "A note says big refunds need a manager; rushed cashiers can skip it."; now "Now the till locks big refunds until a manager approves."; the takeaway returns to the note and the lock. Facts: S1-S6. |

## Fixes

Word budget: 125 now. Should-fix 1: 0 spoken words. Should-fix 2: 0 spoken words. **125** after both.

### 1. Fix H did not reach the description: "once you approve them" (should-fix; G9, L76)
- **What**: package.md's description line 1, which the finish step copies to the viewer, says "... once you approve them and switch them on". package.md "The moment they're paying for" says "once you approve the rule". The voice and the cards now keep "approve" for the manager only.
- **Fix** (0 spoken words): in package.md description line 1, change "once you approve them and switch them on" to "once you confirm them and switch them on". In "The moment they're paying for", change "once you approve the rule and it's switched on" to "once you confirm the rule and switch it on".
- **Rule**: A word swap made for the voice and cards is carried into the description drafts in the same edit.

### 2. The planning files still describe screens the film no longer has (should-fix; G12, L74)
- **What**: research.md line 71 ("Our example") says "The meter counts "WAYS PAST THE RULE CHECKED": tests ... the solver ... Drawn as paths". viewer.md's meter is "BIG REFUNDS THAT SKIP THE MANAGER". beats.md line 9 gives the analogy's stop as "the till's lock is trusted because people try it", which no research.md row says; research.md's stop row is "nothing in the story checks every order of button presses in advance". beats.md line 12 says "NONE SKIP" where the label is "NONE SKIP THE MANAGER". The cut-word grep cannot find these, because they were never spoken words.
- **Fix** (0 spoken words):
  - research.md line 71: replace that sentence with "The meter counts "BIG REFUNDS THAT SKIP THE MANAGER" (our example, no digits): one icon before, none now."
  - beats.md line 9: change "the till's lock is trusted because people try it" to "nothing in the story checks every order of button presses in advance".
  - beats.md line 12: change "NONE SKIP" to "NONE SKIP THE MANAGER".
- **Rule**: After the gate, re-read every on-screen label and analogy-stop row in research.md and beats.md against viewer.md, not only the cut words.

## Not fails (recorded so no later reader re-raises them)
- The student's main idea drops "once you switch it on" (the third student to do so), but its Q2 answer holds it, and the takeaway says it. The core claim matches, so this is not a G3 difference. The judge may weigh how strongly the condition lands.
- "What kind of math", "by what? ... some other route", "confirm how? Who writes the rule", "a setting, a button or code", availability and cost: each asks for more than 60 s can hold, after the spoken reason was repeated correctly. Plain-English rules, preview status and price go in the description (rows 5, 22, 24).
- "Does none skip mean guaranteed?": the meter is tagged "OUR EXAMPLE" every time (round 1 E). Row 18's caveat is left out on purpose, for the description.
- Scroll-away at the title card, the till scenes and the recap: that is pacing, owned by the judge.
