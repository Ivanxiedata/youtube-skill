## 1 Main idea
Normally when Claude uses a tool that takes a long time, it just waits and can't talk to you; with "async tools" the app can say "still running", so Claude keeps answering you until the result arrives.

## 2 What I learned
- Ordinary tool calls make Claude wait. The video's example was a 20-minute test: while it runs, Claude stands "by the host's stand" like someone waiting to hear their name, and your question just sits there until the test ends.
- Async tools are like a restaurant pager. Your app tells Claude "still running", Claude carries on working and answering your questions, and when the test finishes the result shows up (the pager buzzes).
- This only works if your app supports it ("if your app allows"), so it is not automatic.
- There is a warning: unlike a real pager, fake text (for example in an email) can look like the real result. Anthropic warns about this.

## 3 Gaps
- "Async tools in Claude's A P I": what is an API here, and what exactly is an "async tool"? I only got the pager comparison.
- "Tool" and "tool call": never defined. What tools does Claude use, other than a test?
- "if your app allows": what is "your app", and what does it have to do to allow it? Taken on faith.
- "You'd think Claude can chat while a tool runs; Anthropic says ordinary tool calls make it wait." Why does it wait? Not explained.
- "fake text can look like the result": how, and why is it a risk? Who writes the fake text? The email example was too brief to follow.
- "Claude answers you before a twenty-minute test ends": does it answer the same question, or other questions? Unclear.
- Scroll-away moments: "Want more? Subscribe, and comment what we should explain next." and the repeated recap, "So, what we learned: through a twenty-minute test, ordinary tool calls keep Claude by the stand..." (the "by the stand" phrase is a bit confusing).

## 4 Answers
Q1: While Claude runs a twenty-minute test, what changes for you with async tools compared with ordinary tool calls, and which restaurant wait matches each? A: With ordinary tool calls, your question waits until the test ends. That is like waiting by the host's stand to hear your name. With async tools, Claude keeps working and answering you while the test runs. That is like having a pager and waiting anywhere.
Q2: How does Claude get its pager, and who decides whether it gets one? A: Your app hands it the pager by saying "still running". Your app decides, because it only works "if your app allows".
Q3: How is Claude's pager unlike a restaurant pager, and whose warning is that? A: Fake text can look like the real result, for example a note in an email made to look like the result. A real pager can't be faked that way. It is Anthropic's warning.
