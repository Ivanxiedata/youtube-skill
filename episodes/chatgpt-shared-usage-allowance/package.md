# Package: chatgpt-shared-usage-allowance (workflow step 2)

## The viewer's moment (L16)
- **Who** (`docs/voice.md`): someone on ChatGPT Plus, Pro or Business who chats every day, sometimes runs Codex, and just saw one "Usage" bar replace the limits they knew.
- **The pain today:** you don't know what eats the new bar. ChatGPT Plus once counted Chat apart from Codex, OpenAI's coding agent (`research.md` rows 13-15); now one allowance covers both (row 2), and you wonder if every quick question drains it.
- **The moment they're paying for:** you keep asking Instant quick questions all afternoon and the bar doesn't move, because text chats on Instant still don't count (rows 2, 8: "remain unlimited"); you know Voice, images, higher reasoning models and Codex do (row 9), and that bigger tasks use more (rows 7, 16). Rolling out since December 14, 2026; on Pro and Business now, rolling out to Plus (rows 1-5).

## 10 titles (`title.py`)
| # | Title | Score | Issues |
|---|---|---|---|
| 1 | ChatGPT and Codex Share 1 Allowance Now: What Counts? | 98 | mobile; "Now" without "rolling out" (rows 3, 4); subject not the topic's name first |
| 2 | ChatGPT Shared Usage: 1 Allowance for ChatGPT and Codex | 94 | mobile; repeats "ChatGPT"; sells the tech, not the moment |
| 3 | ChatGPT Shared Usage: What Counts Since Dec 14, 2026 | 94 | mobile; the date carries the rollout start (row 3) |
| 4 | ChatGPT Shared Usage: Instant Text Chats Count 0 | 94 | mobile; no date or rollout condition |
| 5 | ChatGPT Shared Usage (Dec 2026): Which Chats Don't Count | 94 | mobile; "chats" without "text chats on Instant" (row 8) |
| 6 | ChatGPT Shared Usage: Why Codex Now Drains Your 1 Allowance | 94 | mobile; "drains" is not OpenAI's word; "now" without "rolling out" |
| 7 | ChatGPT Shared Usage: What Drains Your 1 Allowance in 2026 | 94 | mobile; "drains" not the script's verb ("count") |
| 8 | ChatGPT Shared Usage: 1 Pool, and Instant Text Chats Are Free | 76 | 61 characters; "pool" is a second word for "allowance" (L76) |
| 9 | ChatGPT Shared Usage Explained: 1 Allowance, 0 for Instant Text | 76 | 63 characters |
| 10 | ChatGPT Shared Usage: Codex, Voice and Images Share 1 Allowance | 76 | 63 characters |

## Top 3
1. **ChatGPT Shared Usage: What Counts Since Dec 14, 2026** (94): the moment is "what counts"; the date is the rollout's start (row 3). The hook answers it in its first sentence.
2. ChatGPT Shared Usage: Instant Text Chats Count 0 (94; no date or rollout condition).
3. ChatGPT and Codex Share 1 Allowance Now: What Counts? (98; the topic's name is not first, and "Now" drops "rolling out").

## Chosen
- **Title:** ChatGPT Shared Usage: What Counts Since Dec 14, 2026 (52 characters; subject in the first 40; a date; besides the topic's name it repeats no thumbnail word).
- **Thumbnail text:** "LEARN OPENAI'S" / "CHATGPT SHARED USAGE" / "IN 60 SECONDS" (brand card). Pair score (`title.py --title ... --thumb ...`): 66, duplicate on "chatgpt", "shared", "usage" (the topic's name, allowed by `docs/workflow.md`) and thumb-length (the brand card).
- **Thumbnail picture:** one teal allowance bar shared by a phone and a laptop (Codex), with chat bubbles passing beside it and the bar unchanged (no words).

## The 3 searches
| Search | Words in the title | Words in description lines 1-2 |
|---|---|---|
| chatgpt shared usage | ChatGPT Shared Usage | line 1: "ChatGPT shared usage" |
| chatgpt codex usage limit | ChatGPT | line 1: "ChatGPT", "Codex", "usage"; line 2: "limit" |
| what counts toward chatgpt usage | What Counts, ChatGPT | line 2: "what counts toward", "usage" |

## Description lines 1-2 (draft; the finish step copies them into `upload.json` after reading `claims.md`)
1. ChatGPT shared usage: since December 14, 2026, OpenAI is rolling out one usage allowance for ChatGPT and Codex, OpenAI's coding agent, on Pro and Business now and rolling out to Plus.
2. What counts toward it: OpenAI says text chats on Instant don't count toward your allowance, even after you reach your limit; higher reasoning models, Voice, images and Codex do, and bigger tasks generally use more.
