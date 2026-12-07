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
