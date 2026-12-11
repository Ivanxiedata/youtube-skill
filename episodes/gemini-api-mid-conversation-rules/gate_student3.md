## Main idea
Google's Gemini API now lets you add a new rule partway through a chat by tacking it on at the end, so the app doesn't have to reread the whole conversation. It's like adding an amendment to the Constitution instead of rewriting it.

## What I learned
1. The old way: say you run a support agent and at turn 40 you need to pause refunds. Before, you had to edit the opening rules at the top. Because the start changed, all 40 earlier turns got reread, which cost more money and made people wait longer.
2. The Constitution comparison: Congress adds amendments at the end and leaves the original text alone. Weaving them into the middle would have changed the original.
3. The new way (in preview, so still a beta): a "system input step" adds "refunds pause" at the end, after turn 40. The opening rules stay unchanged, so the earlier turns aren't reread. Google says the rule still counts fully.
4. Where the comparison breaks: unlike the Constitution, the chat has a reread cost that the amendment avoids. The parchment has no such meter.

## Can't explain / faith / scroll away
- "Reread": I don't really know why changing the start forces a reread. It says it does, but not why (caching is my guess, but the video never says so).
- "Cost" and "waiting": no numbers. "More cost" is how much more? Not said.
- "System input step": what is it in practice? A parameter, a message type? Not shown.
- "Google says the rule keeps full weight": I had to take that on faith. Nothing shows why a rule at the end counts as much as one at the start.
- "Preview": the video says "still a beta" but not what that risks.
- "Gemini A P I mid-conversation instructions" in the first line is a mouthful, and I'd scroll away during the Constitution detour: "Here's why, with the Constitution." It delays the actual point.
- The "turns reread" meter counts 40 turns, but the video doesn't say what a turn costs.

## Answers
Q1. Before, a rule change meant editing the opening rules at the top. The start changed, so all 40 earlier turns were reread, which meant more cost and more waiting. Congress put amendments at the end and left the original text whole, rather than weaving them in.

Q2. The system input step adds the rule at the end, after turn 40, so the opening rules stay unchanged and earlier turns aren't reread. That's like an amendment, which is added below the original and leaves it untouched.

Q3. I think nothing changes: the rule keeps full weight even at the end. Google says so.
