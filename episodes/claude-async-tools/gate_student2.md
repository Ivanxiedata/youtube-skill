## 1 Main idea
Normally when Claude calls a tool in Anthropic's API, it has to sit and wait for the result; with "async tools" your app can say "still running" so Claude keeps working and chatting with you in the meantime.

## 2 What I learned
- Ordinary tool calls: Claude asks a tool (the video's example is a 20-minute test) to do something and gets exactly one result back. Until it arrives, Claude just waits and can't answer you. The video compared this to standing right by the host's stand at a restaurant, waiting to hear your name.
- Async tools: it's like a restaurant pager. Your app tells Claude "still running", Claude carries on working and answering your questions while the test runs, and the result shows up later (the pager buzzes and a RESULT card arrives). But it only works "if your app allows" it.
- A warning: with the pager approach, a fake result (a look-alike card inside an email from someone else) could fool Claude, and Anthropic warns about this.

## 3 Gaps
- "Anthropic's twenty-minute test": what test? Is it a real thing Anthropic ran, or an example job? Never explained.
- "if your app allows": allows what, and how does an app allow it? Taken on faith, repeated three times without detail.
- "Anthropic says ordinary tool calls get one result, so Claude waits." Why does one result mean waiting? Taken on faith.
- "Unlike a pager, a fake result can fool Claude": how does a fake result get in, and why is that specific to async? I'd scroll away here, it's confusing and rushed.
- What is a "tool call" or a "tool" exactly? Assumed known.
- "Your app says still running": says it to whom, in what form? Is it a message or a status code?
- "A P I": not explained (I roughly know it).
- "So, what we learned: as before, through Anthropic's twenty-minute test..." is a jumbled sentence; I'd scroll away.
- The restaurant "table is free: no pager" guest: what does that map to? Unclear.
- "Want more? Subscribe, and comment..." I'd scroll away.

## 4 Answers
Q1: While Claude runs Anthropic's twenty-minute test, what changes for you with async tools compared with ordinary tool calls, why does Claude wait with ordinary ones, and which restaurant wait matches each? A: With ordinary tool calls Claude can't answer you until the test finishes, because it only gets one result back, so it waits; that is like standing by the host's stand. With async tools Claude keeps working and answering you during the 20 minutes and the result arrives later; that is like waiting anywhere with a pager.
Q2: How does Claude get its pager, and who decides whether it gets one? A: Your app hands it the pager by telling Claude the job is "still running". Your app decides ("if your app allows").
Q3: How is Claude's pager unlike a restaurant pager, what can that do to Claude, and whose warning is that? A: Unlike a real pager, a fake result can be slipped in (like a look-alike card in an email from someone else), which can fool Claude into believing it. That's Anthropic's warning.
