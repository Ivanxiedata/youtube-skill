# Student notes

## Main idea
In Google's Gemini API, you can now add a new rule in the middle of a chat by putting it at the end, like a constitutional amendment, so the model doesn't have to reread the whole earlier conversation. It is still in preview.

## What I learned
1. The old problem. If an AI agent has opening rules and you need to change one at turn 40 (the video's example: refunds pause), you had to rewrite the opening rules. Because the start changed, all 40 turns had to be reread, which costs more money and makes you wait longer.
2. The Constitution comparison. Congress adds amendments at the end instead of rewriting the original text, so the original stays whole. The video says Gemini now works the same way.
3. The new way. A "system input step" adds the refunds-pause rule after turn 40, at the end. The opening rules stay unchanged, so earlier turns are not reread (the meter stays at 0). Google says the rule keeps full weight. This is in preview, which the video calls "still a beta".

## Can't explain / faith / scroll away
- "system input step": what is it exactly? Is it a field, a message type, a function? I couldn't set one up from this.
- "Reread": I took on faith that the model rereads the whole conversation when the start changes. The video doesn't say why, and I guess it is something like caching. It never uses that word.
- "Turns reread: 40" is just the example's number. How much does it really cost or slow things down? "More cost, more waiting" has no figures.
- "Google says it keeps full weight": what does "full weight" mean? How would the model treat a rule at the end compared with one at the start? It's the company's word, with no test shown.
- "Preview": the video says "still a beta", but not what could change or when it will be generally available.
- Line I'd scroll away from: "Gemini A P I mid-conversation instructions, Google's developer tool: you change agent rules at turn forty: why no reread cost?" It is dense and a bit garbled.
- Another one: "Here's why, with the Constitution." The history detour feels long before I get to the point.
- The recap "So, what we learned: until now, a turn-forty rule meant a forty-turn reread..." repeats what I just heard.
- The "unlike the Constitution" screen is confusing. The audio never says what the difference is.

## Answers
Q1. Until now, changing a rule at turn 40 meant editing the opening rules at the start. Since the start changed, the 40 turns after it had to be reread, which meant more cost and more waiting. Congress put amendments at the end and did not weave them into the original text, so the original stays whole.

Q2. Your system input step adds the rule at the end of the chat, after turn 40, instead of inside the opening rules. The start stays whole, so earlier turns are not reread. This is like an amendment: it is attached at the end and the original is untouched.

Q3. I believe the video says the rule keeps full weight when it is added at the end, meaning it counts as much as if it were at the start. The one saying so is Google.
