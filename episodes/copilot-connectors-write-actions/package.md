# Package: copilot-connectors-write-actions (workflow step 2)

Made 2026-12-02 with `/yt-package` and `/yt-seo`, before the script. Facts: `research.md`.

## The viewer's moment (lesson L16)
- **Who** (`docs/voice.md`): someone at work who uses Microsoft 365 Copilot Chat and keeps tickets, records or tasks in other apps (a project tracker, a CRM); curious, not an engineer.
- **The pain today (before):** Copilot reads your ticket and tells you what to change; then you switch to the tracker and make the change yourself ("only allowed Microsoft 365 Copilot to read", row 2; "switching between Copilot and third-party services", row 2b). Like a helper who reads your bills and says who to pay, while you write each cheque.
- **The moment they're paying for:** where the connector provides the tools (row 4), Copilot fills in the change for you in chat, as you, so only what your account is allowed to change (rows 5-6), shows it, and sends nothing before your yes (rows 9-10), by default, unless you tell it not to ask again for that action (rows 13-14b). Like a cheque someone fills in for you: it pays only from your account, and only once you sign (S1-S4).

## The 10 titles
Thumbnail words: LEARN, COPILOT, CONNECTORS, IN, 60, SECONDS; so no "learn", "60" or "seconds" in the title besides the topic's name ("Copilot Connectors").
Every title carries a digit (lesson L21). `python3 .claude/skills/yt-package/title.py titles.txt` (alone).

| # | Title | Chars | Alone | Issues |
|---|---|---|---|---|
| 1 | Copilot Connectors Now Edit Your Apps, But Only After Your Yes | 62 | 58 | over 60; no number; drops "by default"; "edit" is a second word for "change" (L76) |
| 2 | Copilot Connectors 2026: Edits in Your Apps Wait for Your Yes | 61 | 76 | over 60; drops "by default" |
| 3 | Copilot Connectors 2026: Changes Made as You, After Your Yes | 60 | 94 | mobile; drops "by default" |
| 4 | Microsoft 365 Copilot Connectors Can Now Change Your Apps | 57 | 94 | mobile; drops "where the connector provides the tools" and the approval, the point |
| 5 | Copilot Connectors 2026: It Changes Jira as You, Not as Itself | 62 | 76 | over 60; Jira is reached through Atlassian Rovo and the docs don't say it writes (row 21) |
| 6 | Copilot Connectors (2026): Your Yes Before Every Change | 55 | 94 | mobile; "every" drops "by default" |
| 7 | Copilot Connectors 2026: Why It Asks Before Each Change | 55 | 94 | mobile; "each" drops "by default" |
| 8 | Copilot Connectors 2026: Like a Cheque, It Waits to Be Signed | 61 | 76 | over 60; the story, not the viewer's moment |
| 9 | Copilot Connectors 2026: From Read-Only to Changes, by Default on Your Yes | 74 | 76 | over 60 |
| 10 | Copilot Connectors 2026: Changes Wait for Your Yes by Default | 61 | 76 | over 60 |
| 11 | **Copilot Connectors 2026: Changes Wait for a Yes by Default** | 58 | 94 | mobile (subject survives: "Copilot Connectors 2026: Changes Wait...") |

## Top 3 (with the thumbnail, `title.py --title "..." --thumb "LEARN COPILOT CONNECTORS IN 60 SECONDS"`)
| Title | Alone | Pair | Pair issues |
|---|---|---|---|
| Copilot Connectors 2026: Changes Wait for a Yes by Default | 94 | 66 | mobile, duplicate (copilot, connectors: the topic's name, allowed), thumb-length 6 (the brand card, by design) |
| Copilot Connectors 2026: Changes Made as You, After Your Yes | 94 | 66 | same; drops "by default" |
| Copilot Connectors 2026: Why It Asks Before Each Change | 94 | 66 | same; "each" drops "by default" |

## Chosen
- **Title:** Copilot Connectors 2026: Changes Wait for a Yes by Default (58 characters; the subject "Copilot Connectors" in the first 18; the digit 2026; the condition "by default" kept, research.md narrowing 3).
- **Thumbnail text (brand card, `docs/brand.md`):** "LEARN MICROSOFT'S" / "COPILOT CONNECTORS" / sticker "IN 60 SECONDS" (`film/thumb.json`: `{"learn": "LEARN MICROSOFT'S", "topic": "Copilot Connectors"}`). Besides the topic's name the title repeats no thumbnail word.
- **Thumbnail picture:** a cheque with "YOUR ACCOUNT" printed on it and an empty signature line, the mascot's pen above it (the story's one image).

## The 3 searches (`/yt-seo`)
| Search | Its words in the title | In description lines 1-2 |
|---|---|---|
| copilot connectors write actions | "Copilot Connectors" | line 1: "Copilot connectors", "write actions" |
| microsoft 365 copilot connectors approval | "Copilot Connectors" | line 1: "Microsoft 365 Copilot"; line 2: "approval" |
| copilot connectors always allow | "Copilot Connectors" | line 2: "Always allow" |

Description lines 1-2 (draft; the finish step copies them, after `claims.md`):
1. "Microsoft 365 Copilot connectors now support write actions: where a connector provides the tools, Copilot can create, update or delete items in other apps, as you."
2. "By default each change waits for your approval (Allow once); Always allow stops the asking for that one tool; Allow for conversation, for that chat." (claims.md row 53)
