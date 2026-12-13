# Package: claude-async-tools (workflow step 2)

Made 2026-12-13 with `/yt-package` and `/yt-seo`, before the script. Facts: `research.md`.

## The viewer's moment (lesson L16)
- **Who** (`docs/voice.md`): someone who uses a Claude coding agent or builds one at work, and has watched it go silent while a long test or build runs; curious, not an engineer.
- **The pain today (before):** with ordinary tool calls, Claude waits for every tool result, Anthropic says (row 2): your agent starts a 20-minute test run (Anthropic's own example, row 4), you ask a quick question, and it can't answer until the tests finish (row 10); like waiting by a restaurant's host stand for your name (S2, S3).
- **The moment they're paying for:** with async tools, if your app answers the slow call with "still running" (rows 3, 18), Claude keeps working and answering you while the test runs (rows 4, 11); like a pager that lets you wait anywhere until your table is free (S1).

## The 10 titles
Thumbnail words: LEARN, CLAUDE'S, ASYNC, TOOLS, IN, 60, SECONDS; the topic's name is "Claude async tools", so the title repeats only that. Every title carries a digit (lesson L21). `python3 .claude/skills/yt-package/title.py titles.txt` (alone).

| # | Title | Chars | Alone | Issues |
|---|---|---|---|---|
| 1 | Claude Async Tools (2026): Your Agent Answers During a 20-Min Test | 66 | 76 | over 60 characters; no condition |
| 2 | Claude Async Tools: 1 Slow Tool No Longer Freezes Your Agent | 60 | 94 | mobile; "freezes" is a new verb for "waits" (L76); no condition |
| 3 | Claude Async Tools 2026: Answers While a 20-Minute Test Runs | 60 | 94 | mobile; drops "if your app allows" (L26) |
| 4 | Claude Async Tools: Your Agent Keeps Working for 20 Minutes | 59 | 94 | mobile; no condition |
| 5 | Claude API Async Tools (2026): Keep Working While Tools Wait | 60 | 98 | the subject reads "Claude API Async Tools", not the topic's name |
| 6 | Claude Async Tools 2026: Your Agent Talks During Slow Tools | 59 | 94 | mobile; no condition |
| 7 | Claude Async Tools: A 20-Minute Test No Longer Blocks Claude | 60 | 94 | mobile; no condition |
| 8 | Claude Async Tools (Dec 2026): Stop Waiting on Slow Tools | 57 | 94 | mobile; "stop waiting" overclaims: Claude still waits for the result (row 16) |
| 9 | **Claude Async Tools 2026: Like a Restaurant Pager for Agents** | 59 | 94 | mobile (subject survives) |
| 10 | Claude Async Tools: 20-Minute Tests, Answers Meanwhile | 54 | 94 | mobile; no condition |

## Top 3 (with the thumbnail, `title.py --title "..." --thumb "LEARN CLAUDE'S ASYNC TOOLS IN 60 SECONDS"`)
| Title | Alone | Pair | Pair issues |
|---|---|---|---|
| Claude Async Tools 2026: Like a Restaurant Pager for Agents | 94 | 66 | mobile, duplicate (async, tools), thumb-length 7 (by design) |
| Claude Async Tools 2026: Answers While a 20-Minute Test Runs | 94 | 66 | same; drops the condition |
| Claude Async Tools: A 20-Minute Test No Longer Blocks Claude | 94 | 66 | same; drops the condition |

The duplicate and thumb-length issues are on purpose (`docs/workflow.md`, deviations): the brand card repeats the topic's name, which search needs in the title.

## Chosen
**Claude Async Tools 2026: Like a Restaurant Pager for Agents** (59 characters; the subject at character 1; the digits 2026, the year async tools became generally available, row 1; 94 alone, 66 with the thumbnail, by design).
It states no feature claim without its condition (L26): it names the story the video tells (S1, S2), and the video says what the pager is ("your app says still running").
The first seconds confirm it: the title card "CLAUDE'S ASYNC TOOLS", then the hook (Claude answers you during a 20-minute code test, if your app allows) and the restaurant.

## Thumbnail text
`film/thumb.json`: learn **"LEARN CLAUDE'S"**, topic **"ASYNC TOOLS"**, read as **LEARN CLAUDE'S ASYNC TOOLS IN 60 SECONDS** (brand card).
Picture: a restaurant pager (a dark square puck with amber lights) glowing teal on a small table beside a laptop with a teal progress bar; no words or digits (lesson L54).
The mascot, left, wears the story's costume: a small amber restaurant pager clipped at the hoodie, with a teal light (palette, lesson L88).

## The 3 searches this video should win (`/yt-seo`)
| Search | Words in the title | Words in the first two description lines |
|---|---|---|
| claude async tools | Claude, Async, Tools | line 1 |
| claude api async tools | Claude, Async, Tools | line 1 ("Claude API") |
| async tool calls claude | Async, Tools, Claude | line 2 ("tool calls") |

Proposed first two description lines (step 5; every condition from `research.md`'s narrowing list):
1. `Claude async tools (generally available in the Claude API's Messages API, Dec 9, 2026; beta in Claude Managed Agents), explained in 60 seconds with a restaurant pager.`
2. `With ordinary tool calls, Anthropic says Claude waits for every result; with async tools, if your app answers a slow tool call (one that takes minutes) with "still running", Claude keeps working and can answer you until the result arrives.`
Line 3: `Anthropic's example: a 20-minute test suite, while Claude writes release notes. Async tools run on Claude Opus 4.8 and newer models; for a tool that returns in seconds, an ordinary result is simpler. Anthropic's docs warn that fake text in another tool's output can look like a result, so enforce risky steps in your own code.`
