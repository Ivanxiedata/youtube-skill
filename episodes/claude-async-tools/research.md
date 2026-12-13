# Research: claude-async-tools (workflow step 1)

Made 2026-12-13 from Anthropic's own announcement, docs and release notes, plus two pages for the story. Every page was fetched with `curl -sL` (browser user agent) and stripped of HTML; every quote below was found in the collapsed stripped text (letters, digits, single spaces) with Python `str.find` (lessons L20, L29, L40); the check script and its output: 33 quotes, 0 not found.
Each page was checked to be the article: [A] holds its headline "Keep agents working while they wait for tools" and "December 9, 2026"; [D] "Async tools" with "Answer a slow tool call on the Messages API right away"; [M] "Async tools in Claude Managed Agents"; [R] the "December 9, 2026" heading; [S] "Handle async tool output safely"; [K] "Make tool calls async"; [W] Wikipedia's "Pager"; [L] LRS's case study "Loveland Breakfast Club". The docs URLs [S] and [K] came from [D]'s own links (L51). HowStuffWorks' "How Restaurant Pagers Work" returned an empty page (HTTP 202) to `curl`; its fact is taken from [W] instead (L40).

Sources:
- **[A]** Anthropic (claude.com), "Keep agents working while they wait for tools", December 9, 2026: https://claude.com/resources/articles/async-tools
- **[D]** Claude Platform Docs, "Async tools": https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools
- **[M]** Claude Platform Docs, "Async tools in Claude Managed Agents": https://platform.claude.com/docs/en/managed-agents/async-tools
- **[R]** Claude Platform release notes, December 9, 2026: https://docs.claude.com/en/release-notes/overview.md
- **[K]** Claude Platform Docs, "Make tool calls async": https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async
- **[S]** Claude Platform Docs, "Handle async tool output safely": https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-async-tool-output-safely
- **[W]** Wikipedia, "Pager": https://en.wikipedia.org/wiki/Pager
- **[L]** LRS, case study "Loveland Breakfast Club" (guest paging): https://www.lrsus.com/case-studies/loveland-breakfast-club-lrs-coaster-call-guest-paging-system/

## Premise check
The premise holds in Anthropic's own words: async tools are generally available in the Messages API and in public beta in Claude Managed Agents (rows 1, 1b, 21b); the app answers a slow call with a "running" result and Claude keeps working (rows 3, 18); without them Claude waits for every tool result and can't answer the user (rows 2, 10, 13). Age: 4 days old today (2026-12-13).
Earlier posts on the same product (L26, 2026-12-10): the release notes of the last months hold no earlier async or background tool feature; "asynchronously" appears only for the Message Batches API (October 2024), a different thing (batch jobs, not tool calls). The before ("ordinary tool calls") is still the default today, so it is told in the present tense (L100).

## Facts
| # | Fact | Quoted sentence | Source |
|---|---|---|---|
| 1 | **Generally available on the Messages API; beta in Managed Agents** | "Today we're launching async tools, generally available in the Messages API. Async tools are also available in Claude Managed Agents, which is in public beta." | [A] |
| 1b | Announcement date | "Date December 9, 2026" | [A] |
| 2 | **Before: Claude waits for every tool result** | "Without async tools, Claude waits for the result of every tool call before it continues." | [A] |
| 3 | **Now: the app says a result comes later** | "With async tools, your application can tell Claude that a result is coming later, so Claude can move on to other work." | [A] |
| 4 | **The maker's own example: a 20-minute test suite** | "For example, say you ask Claude to run a 20-minute test suite and write unrelated release notes. Instead of waiting for the tests to finish, Claude can write the notes while they run." | [A] |
| 5 | How the example runs: "still running", then the results | "Your application tells Claude that the tests are still running, and Claude moves on to the release notes. When the tests finish, your application sends the results, and Claude can look into any failures." | [A] |
| 6 | **Condition: Claude needs other work to do** | "Running tests, analyzing large datasets, and searching across many documents are good uses for async tools, as long as Claude has other work to do while tool calls run." | [A] |
| 7 | The app decides call by call | "You can keep your existing tool definitions and decide, call by call, which results to send later." | [A] |
| 8 | Managed Agents: turned on per session; Claude answers your messages meanwhile | "In Claude Managed Agents, turn on async tools when you create a session, and Claude and its subagents can keep working while their tools run. Claude can also respond to your messages in the meantime." | [A] |
| 9 | **Models: Opus 4.8 and newer** | "Async tools are available on Claude Opus 4.8 and newer models." | [A] |
| 9b | The article's headline | "Keep agents working while they wait for tools" | [A] |
| 10 | **Before, in the docs: the user stares at a spinner** | "Your coding agent starts a long test run, and a moment later the user asks a quick question. Claude can’t answer or do other work until the tests finish, so the user stares at a spinner for minutes." | [D] |
| 11 | **Now: Claude calls other tools, tells the user, answers the next message** | "With async tools on the Messages API, your application answers the slow call right away, and Claude keeps working. You send the tool’s result when it’s ready. While the tool runs, Claude can call your other tools, tell the user what’s happening, and answer the user’s next message." | [D] |
| 12 | **Condition: for custom tools that take minutes** | "Async tools are for custom tools that take minutes, such as a test run, a build, or a job on another system." | [D] |
| 13 | Before: not even quicker tools' results | "Without async tools, Claude gets no results until the slow tool returns, not even from quicker tools that it called at the same time." | [D] |
| 14 | **For tools that take seconds, ordinary is simpler (costs another request)** | "For a tool that returns in seconds, an ordinary result is simpler because sending the result later usually costs another request and a response." | [D] |
| 15 | Ordinary vs async call, in one line each | "An ordinary tool call gets one result, and the conversation stops until that result arrives. An async call gets more than one result, so the conversation goes on while the tool runs." | [D] |
| 16 | The wait tool | "When Claude has nothing else to do or say until a result arrives, it calls the wait tool , which your application declares and answers." | [D] |
| 17 | The API tracks nothing; the app does | "The API keeps no connection open during a wait, measures no timeout, and doesn’t report which calls are running." | [D] |
| 17b | The app does the waiting and sends each result | "Your application runs the work, keeps track of the running calls, does the waiting, and sends each result when it’s ready." | [D] |
| 18 | Release note: the "running" status | "Your application can now answer a slow tool call right away with a `tool_result` block whose `status` is `"running"`. Claude keeps working, and you send the tool’s result when it’s ready." | [R] |
| 19 | Nothing marks a tool as async: the app chooses per call | "Nothing in a tool’s definition marks it as async, so you choose for each call whether to answer it this way." | [K] |
| 19b | Only custom tools | "Only a call to a custom tool can be async" | [K] |
| 20 | **Risk: fake text can look like a tool's result** | "That raises the chance that someone can use prompt injection to make fake text look like a tool’s result." | [S] |
| 20b | **Claude sometimes treats such text as the real result** | "While a call is running, text in another tool’s output can look like that call’s result, and Claude sometimes treats it as the real result. The API can’t prevent this, so plan for it." | [S] |
| 20c | Risk: a risky tool before its approval | "Claude keeps working while a call runs, so it can call the risky tool before the approval or the check has passed." | [S] |
| 20d | **The remedy: enforce risky steps in your own code** | "If a risky step, such as a deploy, refund, or payment, needs an approval or a check first, enforce that in your own code." | [S] |
| 21 | Managed Agents: the default can't answer you; turn it on per session | "By default, the agent can’t answer you or do anything else until the deploy ends. With async tools, the agent can keep working and respond to your messages while its tool calls run. You turn async tools on for one session when you create it." | [M] |
| 21b | Managed Agents status | "Status Beta" | [M] |

## The story everyone knows (lesson L3, gate G13): waiting for a table at a busy restaurant
| # | Fact | Quoted sentence | Source |
|---|---|---|---|
| S1 | **Now: a pager buzzes when your table is free** (portable receiver) | "Restaurant pagers remain in wide use since the 2000s. Customers are given a portable receiver that usually vibrates, flashes, or beeps when a table becomes free or when their meal is ready." | [W] |
| S2 | **Before: name on a waiting list, wait for it to be called, up to 45 minutes** | "As guests arrived to the Loveland Breakfast Club, their names were entered on a waiting list, and they waited for their name to be called; sometimes as long as 45 minutes." | [L] |
| S3 | **Before: miss your name and staff must search for you** | "the host or hostess yelled out the customer’s name, hoping that the customer would hear their name called out. If guests did not hear their name called, staff would have to leave the host or hostess stand, in search for the guest." | [L] |
| S4 | Guests wandered outside to wait | "As the waiting area filled up, customers would often wander outside to wait." | [L] |

How the story maps (our mapping, not Anthropic's): you, the guest = Claude; the host stand = your app; the table (being cleared) = the slow tool (the 20-minute code test, a coding agent's test run, rows 4, 10); waiting by the stand for your name (S2, S3) = an ordinary tool call: it gets one result, so Claude waits for it (rows 2, 15); the pager the host hands you (S1) = the "still running" result your app sends (rows 3, 5, 18); waiting anywhere with the pager = Claude keeps working and answering you (rows 4, 11); the buzz = your app sends the result (rows 5, 17b).
The counted example is Anthropic's own (row 4): one 20-minute test run, said as "Anthropic's twenty-minute code test" (rows 4, 10: "Your coding agent starts a long test run"); while it runs, you ask Claude a quick question (row 10). Before: the question waits until the test ends (row 10: "Claude can't answer or do other work until the tests finish"). Now: Claude answers it while the test runs (row 11), and looks into failures when the result comes (row 5). We count minutes of the test, the maker's own unit ("20-minute", row 4; L84).

## Where the analogy stops (each one drawn or said in the story's own scene, L101; "only slow tools" moved to the narrowing list in gate round 2: a restaurant pages only guests who must wait, so it is not a stop)
1. **A fake buzz.** A restaurant pager only buzzes from its own host stand. With async tools, fake text from another tool can look like a tool's result (row 20), and Claude sometimes treats it as the real one (rows 20, 20b). Said: "Unlike a pager, a fake result can fool Claude, Anthropic warns." Drawn (viewer.md item 11): a look-alike card inside an email, stamped "FAKE RESULT", with "CAN FOOL CLAUDE" under it. The remedy (your own code checks risky steps, row 20d) is in the description.
2. **The host does it all.** A pager buzzes itself when the host presses it; in the API, nothing is tracked for you: your app runs the work, keeps track and sends the result (rows 17, 17b). Carried by the line "your app says still running" and the host stand labelled "YOUR APP" (viewer.md items 3, 8).
3. **Wait anywhere vs keep working.** A guest with a pager just waits elsewhere; Claude keeps doing your work (rows 4, 11). The voice says "Claude keeps working and answering you" (viewer.md item 10).

## Narrowing list (every line stating the feature carries its condition; L26)
- Only if your app answers the call with "still running" (rows 3, 7, 19): the app chooses per call ("if your app allows").
- Custom tools that take minutes; for seconds an ordinary result is simpler; only worth it when Claude has other work (rows 6, 12, 14, 19b). Carried in the voice by "a twenty-minute code test" (lines 1 and 7); the rest in the description.
- Claude needs other work to do meanwhile (row 6).
- Models: Claude Opus 4.8 and newer (row 9); description only.
- Generally available in the Messages API; Claude Managed Agents: public beta, turned on per session (rows 1, 8, 21, 21b).
- "Claude sometimes treats" fake text as the result: "sometimes", not always (row 20b).
- The 20-minute test is Anthropic's own example (row 4), not a measured speed-up; no speed number is claimed.

## Left out (and why)
- The wait tool, `tool_result` blocks, progress updates, Managed Agents scripts (rows 16, 21): mechanism detail past 60 seconds; the description names the wait tool.
- Platforms (Bedrock, Foundry, Google Cloud) and ZDR/HIPAA: availability detail; description only.
- Quicker tools' results held back too (row 13): true, but a second idea; the one idea is "Claude can answer you".
