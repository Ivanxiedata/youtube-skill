# Student notes

## Main idea
When you give an AI agent a new rule partway through a long chat, Gemini now lets you add it at the end as its own step, so the model doesn't have to reread the whole earlier conversation. It works like adding an amendment to the Constitution instead of rewriting it.

## What I learned
1. The old way: Say the chat is at turn 40 and you want the agent to pause refunds. You put that rule into the opening rules at the top. That changes the start of the conversation, so all 40 turns get reread. That costs more money and makes you wait longer.
2. The Constitution comparison: In 1789 the House added amendments at the end instead of editing the original text. The original stays whole, and the changes sit below it.
3. The new way (in preview): A "system input step" adds the refund rule after turn 40, at the end. The opening rules don't change, so the earlier turns aren't reread. The video says the rule still keeps full weight, meaning the model treats it as seriously as an opening rule.

## Can't explain / faith / scroll away
- "Gemini A P I mid-conversation instructions: you give your agent a rule at turn forty, but why no reread cost?" The opener is a garbled question. I didn't know what "reread cost" meant until later.
- "Reread": I had to take on faith that the model rereads earlier turns whenever the start changes. The video doesn't say why a change to the start forces that. (I'm guessing it's something like caching.)
- "Turns": I'm only guessing that a turn is one message in the chat.
- "System input step": the video never says what this is or how you'd use it, such as a setting, an API field, or a message type.
- "In preview": I'm guessing this means it's not final yet. The video doesn't say what that means for me.
- "Full weight": the video gives no reason or evidence. The line "it keeps full weight" is just stated, and it was the vaguest claim. The screen shows the same teal border and wax seal, but I don't know what that stands for.
- "More cost, more waiting": there are no numbers. How much more?
- "Opening rules" is probably the system prompt, but the video never says so.
- The Constitution tangent: "the House" is not explained, and 1789 is a stretch for a software topic. I'd nearly scroll away at "Here's why, with the Constitution," and again during the history lines before the example.
- "UNLIKE 1789: the start stays whole, so earlier turns aren't reread" is on screen, but I don't see how it differs from the analogy. It's confusing.
- The closing "Want more? Subscribe" is a scroll-away moment.

## Answers
Q1. Putting a new rule into the agent's opening rules changed the start of the conversation. So the model had to reread everything after it, all 40 turns in the example. That meant more cost and more waiting. In 1789 the House put amendments at the end instead of weaving them in, so the original stayed whole.

Q2. The system input step adds the rule at the end of the chat, after turn 40, instead of into the opening rules. The opening rules stay unchanged, so the earlier turns aren't reread (the meter stays at 0). That is like an amendment: it is added below and the original stays whole.

Q3. Nothing changes. The rule keeps full weight when it is added at the end. The video says it counts as much as an opening rule, though it doesn't explain why.
