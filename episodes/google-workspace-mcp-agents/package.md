# Package: google-workspace-mcp-agents (workflow step 2)

Made 2026-11-29 with `/yt-package` and `/yt-seo`, before the script. Facts: `research.md`.

## The viewer's moment (lesson L16)
- **Who** (`docs/voice.md`): someone at work who lets an AI agent (in Claude, Antigravity or a tool their company built) into Gmail and Drive, and wonders what it could do there on its own; curious, not an engineer.
- **The pain today (before):** like card details that, in Europe, often paid online alone, with no second check (S1): through the REST APIs, "a valid OAuth token implied user intent" (Google, about the REST APIs, row 2), and the user review prompts did not apply (row 10); in our example, the reply the agent drafted for a client and its send both ran on the key.
- **The moment they're paying for:** like the bank that asks for a code or a fingerprint before some payments (S2): through Google's Workspace MCP servers, each agent step is checked against your company's permissions, DLP rules and classification labels (row 5), drafting the reply runs alone (row 8b), and, by default, sending it waits until you pick Allow once or Don't allow (rows 7b, 8c), unless you always allow (row 8d).

## The 10 titles
Thumbnail words: LEARN, GOOGLE, WORKSPACE, MCP, IN, 60, SECONDS; so no "learn", "60" or "seconds" in the title besides the topic's name ("Google Workspace MCP").
Every title carries a digit (lesson L21). `python3 .claude/skills/yt-package/title.py titles.txt` (alone).

| # | Title | Chars | Alone | Issues |
|---|---|---|---|---|
| 1 | Google Workspace MCP: Your AI Agent Waits for Your Yes (2026) | 61 | 80 | over 60 characters |
| 2 | Google Workspace MCP (2026): AI Agents Now Ask Before Sending | 61 | 80 | over 60 characters |
| 3 | Google Workspace MCP: 1 Yes Before Your AI Agent Sends Email | 60 | 98 | mobile; the "1" is our example's count |
| 4 | Google Workspace MCP: An Agent's Key Isn't Your OK (2026) | 57 | 98 | mobile; "key" needs the video to explain it |
| 5 | Google Workspace MCP (2026): Your AI Agent Asks Before It Sends | 63 | 80 | over 60 characters |
| 6 | Google Workspace MCP: The 2027 Rule for AI Agents in Gmail | 58 | 98 | mobile; the rule is enforced in 2027, but the asking is today's; vague on what the rule is |
| 7 | Google Workspace MCP: AI Agents Draft Alone, Send on Your Yes (2026) | 68 | 80 | over 60 characters |
| 8 | Google Workspace MCP (2026): Sending Waits for Your Yes | 55 | 98 | mobile; drops "by default" (claims.md row 28: narrower) |
| 9 | Google Workspace MCP: Why Your AI Agent Asks Before Sending (2026) | 66 | 80 | over 60 characters |
| 10 | Google Workspace MCP (2026): Access Is No Longer Your OK to Send | 64 | 80 | over 60 characters |
| 11 | **Google Workspace MCP 2026: Sending Waits for You by Default** | 59 | 98 | mobile (subject survives: "Google Workspace MCP 2026: Sending..."); added after the claim check (claims.md row 28) |

## Top 3 (with the thumbnail, `title.py --title "..." --thumb "LEARN GOOGLE WORKSPACE MCP IN 60 SECONDS"`)
| Title | Alone | Pair | Pair issues |
|---|---|---|---|
| Google Workspace MCP 2026: Sending Waits for You by Default | 98 | 70 | mobile, duplicate (google, mcp, workspace), thumb-length 7 (by design) |
| Google Workspace MCP (2026): Sending Waits for Your Yes | 98 | 70 | same; dropped by the claim check (no "by default") |
| Google Workspace MCP: An Agent's Key Isn't Your OK (2026) | 98 | 70 | same |
| Google Workspace MCP: 1 Yes Before Your AI Agent Sends Email | 98 | 70 | same |

The duplicate and thumb-length issues are on purpose (`docs/workflow.md`, deviations): the brand card repeats the topic's name, which search needs in the title.

## Chosen
**Google Workspace MCP 2026: Sending Waits for You by Default** (59 characters; the subject at character 1; the digits 2026, the year the servers became generally available, row 1; no thumbnail word besides the topic's name; 98 alone, 70 with the thumbnail, by design).
It replaced "Google Workspace MCP (2026): Sending Waits for Your Yes" after the claim check (claims.md row 28: the title dropped "by default"); the first try with the condition, "Google Workspace MCP (2026): Sending Waits for You by Default", was 61 characters.
It holds in Google's words: "require user confirmation by default unless permitted by user or administrator policy" (row 8), and "MCP servers and the CLI enforce explicit user confirmation before agents send email" (row 6).
The first seconds confirm it: the hook names Google Workspace MCP as your AI agent's door and says a reply is never sent before your yes, by default, over a SEND button that waits behind a gate while the phone shows "ALLOW ONCE".

## Thumbnail text
`film/thumb.json`: learn **"LEARN"**, topic **"GOOGLE WORKSPACE MCP"**, read as **LEARN GOOGLE WORKSPACE MCP IN 60 SECONDS** (brand card).
Picture: a phone in a hand-free stand, showing a teal approval card with two buttons drawn as shapes (a teal pill and a grey pill, no words), and behind it a paper envelope held back by a small amber gate; no words or digits (lesson L54).
The mascot, left, wears the story's costume: an amber bank-teller visor with a dusk-purple band (palette, lesson L88).

## The 3 searches this video should win (`/yt-seo`; picked after the title, from words it and description lines 1-2 hold, lesson L37)
| Search | Words in the title | Words in the first two description lines |
|---|---|---|
| google workspace mcp | Google, Workspace, MCP | line 1 |
| google workspace mcp servers | Google, Workspace, MCP | line 1 ("Google Workspace MCP servers") |
| google workspace mcp ai agent | Google, Workspace, MCP | line 1 ("Google Workspace MCP", "AI agent's"), line 2 ("every AI agent call") |

Proposed first two description lines (step 5; every condition from `research.md`'s narrowing list, re-read after the claim check; claims.md rows 37, 42):
1. `Google Workspace MCP servers (generally available Nov 24, 2026), explained in 60 seconds with a bank card: at the servers, an AI agent's access to your Gmail is no longer your OK to send; by default, sending waits for your yes.`
2. `Google says every AI agent call through the servers is checked against your organization's Workspace permissions, DLP rules and classification labels; drafting runs without asking, and sending waits until you pick Allow once or Don't allow, unless you or your admin chose to always allow it.`
Line 3: `Google's blog says AI agents must use the Workspace MCP servers or the Workspace CLI rather than existing REST APIs; technical enforcement begins February 1, 2027.`
