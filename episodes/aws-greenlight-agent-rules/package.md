# Package: aws-greenlight-agent-rules (workflow step 2)

Made 2026-12-07 with `/yt-package` and `/yt-seo`, before the script. Facts: `research.md`.

## The viewer's moment (lesson L16)
- **Who** (`docs/voice.md`): someone at work who uses AI and is being asked to let an AI agent do real tasks (refunds, bookings, records); curious, not an engineer.
- **The pain today (before):** you write "refunds over five hundred need a manager" into the agent's instructions, and hope; chasing its task, the agent can find its way around a rule there or ignore it (row 2); tests cover only the cases someone thought to write (row 3b), and a person checking every step doesn't scale (row 3). Like a note by a shop till that rushed cashiers can skip.
- **The moment they're paying for:** once you confirm the rule and enforce it, it is checked outside the agent, where the agent can't change it, on every action, and the big refund waits for the manager's approval (rows 6-10, 13); and before it's switched on, a solver searched every order of actions in one task for a way past it (row 12). Like a till that itself asks for the manager's override (S1-S3).

## The 10 titles
Thumbnail words: LEARN, AWS, GREENLIGHT, IN, 60, SECONDS; so no "learn", "60" or "seconds" in the title besides the topic's name ("AWS Greenlight").
Every title carries a digit (lesson L21). `python3 .claude/skills/yt-package/title.py titles.txt` (alone).

| # | Title | Chars | Alone | Issues |
|---|---|---|---|---|
| 1 | AWS Greenlight 2026: Rules Your AI Agent Can't Skip Once On | 59 | 98 | mobile; "can't skip" is AWS's claim with no credit in a title (narrowing 7) |
| 2 | AWS Greenlight (2026): Your Agent's Rules Become Locks | 54 | 98 | mobile; drops "once you enforce it" |
| 3 | AWS Greenlight 2026: A Request vs a Lock for AI Agent Rules | 59 | 98 | mobile; "request" is not the story's word (note) |
| 4 | AWS Greenlight 2026: Checking Every Action of Your AI Agent | 59 | 98 | mobile; "every action" drops "once you enforce it"; the mechanism, not the moment |
| 5 | **AWS Greenlight 2026: AI Agent Rules as a Lock, Not a Note** | 57 | 98 | mobile (subject survives: "AWS Greenlight 2026: AI Agent Rules as...") |
| 6 | AWS Greenlight 2026: Rules Checked Before Each Agent Action | 59 | 98 | mobile; "each" drops "once you enforce it" |
| 7 | AWS Greenlight Preview 2026: Agent Rules Outside the Agent | 58 | 98 | mobile; "agent" twice |
| 8 | AWS Greenlight 2026: AI Agent Rules Checked Outside the Agent | 61 | 80 | over 60 |
| 9 | AWS Greenlight 2026: Why Agent Rules Belong Outside the Agent | 61 | 80 | over 60 |
| 10 | AWS Greenlight 2026: Your AI Agent's Rules, Checked on Every Call | 65 | 80 | over 60; "call" is jargon |

## Top 3 (with the thumbnail, `title.py --title "..." --thumb "LEARN AMAZON'S AWS GREENLIGHT IN 60 SECONDS"`)
| Title | Alone | Pair | Pair issues |
|---|---|---|---|
| AWS Greenlight 2026: AI Agent Rules as a Lock, Not a Note | 98 | 70 | mobile, duplicate (aws, greenlight: the topic's name, allowed), thumb-length 7 (the brand card, by design) |
| AWS Greenlight 2026: A Request vs a Lock for AI Agent Rules | 98 | 70 | same; "request" is not the story's word |
| AWS Greenlight 2026: Rules Checked Before Each Agent Action | 98 | 70 | same; drops "once you enforce it" |

## Chosen
- **Title:** AWS Greenlight 2026: AI Agent Rules as a Lock, Not a Note (57 characters; the subject "AWS Greenlight" in the first 14; the digit 2026). The title states the idea (where the rule lives), not a result; "you confirm" is in the hook and "once you enforce it" in the now line and description line 1 (narrowing 1).
- **Thumbnail text (brand card, `docs/brand.md`):** "LEARN AMAZON'S" / "AWS GREENLIGHT" / sticker "IN 60 SECONDS" (`film/thumb.json`: `{"learn": "LEARN AMAZON'S", "topic": "AWS Greenlight"}`). Besides the topic's name the title repeats no thumbnail word.
- **Thumbnail picture:** the shop till with its screen "NEEDS A MANAGER" and a teal padlock, a torn sticky note beside it (the story's one image; judge round 1 S2: not "LOCKED", which repeats the title's "Lock" by stem).

## The 3 searches (`/yt-seo`)
| Search | Its words in the title | In description lines 1-2 |
|---|---|---|
| aws greenlight | "AWS Greenlight" | line 1: "AWS Greenlight" |
| aws greenlight ai agent rules | "AWS Greenlight", "AI Agent Rules" | line 1: "AWS Greenlight", "AI agent", "rules" |
| aws greenlight automated reasoning | "AWS Greenlight" | line 1: "AWS Greenlight"; line 2: "automated reasoning" |

Description lines 1-2 (draft; the finish step copies them, after `claims.md`):
1. "AWS Greenlight for Agents (preview, Dec 1, 2026) turns your AI agent rules into policies checked outside the agent on every action, once you confirm them and set the gateway or box to enforce (claims.md row 27)."
2. "Before you enforce them, automated reasoning searches every possible sequence of calls in one task for a way past a rule: verified, not verified (with the path) or inconclusive."

Description line 3 (draft, after `claims.md` row 24): "AWS says the rules are enforced outside your agent's harness, where your agent can't change or bypass them; Greenlight writes and checks them, and your gateway's policy engine or your Strands Box enforces them."
