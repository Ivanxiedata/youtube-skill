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
