## 1 Main idea
Normally when Claude uses a tool that takes a long time, it just sits and waits for the result and can't talk to you. With "async tools" your app can say "still running", so Claude keeps working and chatting with you until the result arrives.

## 2 What I learned
- Ordinary tool calls: Claude calls a tool (the example was a 20-minute code test) and gets exactly one result at the end. While it runs, Claude waits and doesn't answer you. The video compared this to standing by the host's stand at a restaurant, listening for your name.
- Async tools: it's like a restaurant pager. Your app tells Claude "still running", Claude carries on working and answering your questions, and when the test finishes the result buzzes in like a pager. You can wait anywhere, not just by the stand.
- Condition: this only works if your app supports it ("if your app allows").
- Risk: a fake result (for example one pasted inside an email from someone else) can fool Claude into thinking it's the real tool result. Anthropic warns about this.

## 3 Gaps
- "Async tools in Anthropic's developer A P I": what is the API here, and who sets this up, a developer? I'm not sure if I as a normal user get this.
- "Anthropic's twenty-minute code test": what is this test? A real product, or just an example of a slow tool?
- "if your app allows": what does the app have to do to allow it? Never explained.
- "your app says still running": how does the app say that technically? Taken on faith.
- "a fake result can fool Claude": how would a fake result get in, and why does the pager version make that possible when ordinary calls don't? "Unlike a pager" confused me; it says it but not why.
- "Claude waits" meter / "CLAUDE WAITS": waiting for what exactly, a percentage of what? Just the 20 minutes?
- Moment I'd scroll away: "So, what we learned: as before, ordinary tool calls keep Claude by the stand through Anthropic's twenty-minute code test." It's a long, jargon-heavy repeat.
- Also the opening line, "Claude answers you during a twenty-minute code test, if your app allows", was dense.

## 4 Answers
Q1: While Claude runs Anthropic's twenty-minute code test, what changes for you with async tools compared with ordinary tool calls, why does Claude wait with ordinary ones, and which restaurant wait matches each? A: With ordinary tool calls Claude gets only one result, at the end, so it waits and can't answer you for the 20 minutes. That matches waiting by the host's stand. With async tools Claude keeps working and answering you while the test runs, and the result arrives later. That matches the pager, where you can wait anywhere.
Q2: How does Claude get its pager, and who decides whether it gets one? A: Your app hands it the pager, by saying "still running". Your app decides, since it only works if your app allows it.
Q3: How is Claude's pager unlike a restaurant pager, what can that do to Claude, and whose warning is that? A: A fake result can fool Claude, such as a look-alike result card inside an email from someone else. A restaurant pager doesn't have that problem. The warning is Anthropic's.
