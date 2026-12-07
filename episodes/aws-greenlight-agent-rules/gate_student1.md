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
