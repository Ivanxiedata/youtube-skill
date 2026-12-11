# Package: gemini-api-mid-conversation-rules (workflow step 2)

Made 2026-12-11 with `/yt-package` and `/yt-seo`, before the script. Facts: `research.md`.

## The viewer's moment (lesson L16)
- **Who** (`docs/voice.md`): someone who builds or runs an AI agent at work (a support bot, a coding helper) on the Gemini API; curious, not a machine-learning engineer.
- **The pain today (until now, `research.md` rows 4, 5):** your support agent is 40 turns into a chat (our example) when refunds pause; until now you had to weave that rule into its opening rules: the start changes, so the 40 turns get reread: more cost, more waiting.
- **The moment they're paying for (rows 7, 8, 9, 1):** in preview, your system input step adds the rule at the end, like an amendment; the start stays whole, the 40 earlier turns aren't reread, and Google says the rule keeps full weight.

## The 10 titles
Gate first (L21): every title carries a digit. `python3 .claude/skills/yt-package/title.py titles.txt`.
Thumbnail words: LEARN, GEMINI, API, MID-CONVERSATION, INSTRUCTIONS, IN, 60, SECONDS; besides the topic's name, the title repeats none of them.

| # | Title | Chars | Alone | Issues |
|---|---|---|---|---|
| 1 | Gemini API Mid-Conversation Instructions: Turn 40, No Reread | 60 | 98 | mobile; "No Reread" says more than row 2 (the new rule itself is read; earlier turns are not reread) |
| 2 | Gemini API system_input: Change an Agent's Rules at Turn 40 | 59 | 98 | mobile; the topic's searched name missing |
| 3 | Gemini API Mid-Conversation Rules: Add One at Turn 40 | 53 | 98 | mobile; "Rules" is not Google's name for it |
| 4 | Gemini API: Add Rules Mid-Chat, Keep 40 Turns Cached | 52 | 98 | mobile; "cached" is jargon; drops "in preview" |
| 5 | Gemini API Mid-Conversation Instructions (Preview, Dec 2026) | 60 | 98 | mobile; no viewer moment |
| 6 | **Gemini API Mid-Conversation Instructions: Rules at Turn 40** | 58 | 98 | mobile |
| 7 | Change Gemini Agent Rules at Turn 40 Without a Full Reread | 58 | 94 | mobile; topic name missing |
| 8 | Gemini API Mid-Conversation Instructions: New Rule at Turn 40 | 61 | 80 | length; the voice says "change agent rules" (gate round 1 M1) |
| 9 | Gemini API Mid-Conversation Instructions, Explained in 1789 Terms | 65 | 80 | length; the year is no longer said (gate round 1 M2) |
| 10 | Gemini API Mid-Conversation Instructions Like 1789 Amendments | 61 | 80 | length; the year is no longer said (gate round 1 M2) |

## Top 3 (with the thumbnail: `title.py --title "..." --thumb "LEARN GEMINI API MID-CONVERSATION INSTRUCTIONS IN 60 SECONDS"`)
| Title | Alone | Pair | Pair issues |
|---|---|---|---|
| **Gemini API Mid-Conversation Instructions: Rules at Turn 40** | 98 | 70 | duplicate (only the topic's name: allowed, `docs/workflow.md` step 2), thumb-length (the brand card) |
| Gemini API Mid-Conversation Instructions: Turn 40, No Reread | 98 | 70 | same; "No Reread" overclaims |
| Gemini API Mid-Conversation Instructions (Preview, Dec 2026) | 98 | 70 | same; no moment |

## Chosen
- **Title:** Gemini API Mid-Conversation Instructions: Rules at Turn 40 (58 characters; subject in the first 40; digit 40, our example).
- **Thumbnail (`film/thumb.json`):** learn "LEARN GEMINI API", topic "Mid-Conversation Instructions", sticker "IN 60 SECONDS". Picture: the Constitution's parchment with a new amendment sheet added at the bottom.

## The 3 searches (`/yt-seo`)
| Search | In the title | In description lines 1-2 |
|---|---|---|
| gemini api mid-conversation instructions | "Gemini API Mid-Conversation Instructions" | line 1: "Gemini API mid-conversation instructions" |
| gemini api system_input | "Gemini API" | line 1: "system_input" |
| change system instructions mid conversation | "Mid-Conversation Instructions" | line 2: "changing system instructions mid conversation" |

## Description lines 1-2 (drafts, every condition in its line, L26)
1. Gemini API mid-conversation instructions, in preview since Dec 3, 2026: a system_input step lets your app change an agent's rules at any turn, added at the end, so earlier turns stay cached.
2. Until now, changing system instructions mid conversation meant the model reread the whole chat, adding cost and waiting; our example: a rule at turn 40, told with how Congress put amendments at the end of the U.S. Constitution, not woven in.
