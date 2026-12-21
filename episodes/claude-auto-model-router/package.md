# Package: claude-auto-model-router (workflow step 2)

## The viewer's moment (L16)
- **Who** (`docs/voice.md`): someone who uses Claude at work through their company's Claude Enterprise plan, sees three model names in the picker, and has one minute.
- **The pain today:** you open a chat and have to choose Haiku, Sonnet or Opus yourself, and "it isn’t always clear which model to choose" (`research.md` row 3); or your company set one default model for everyone, which "can also keep employees from using a more capable model when their work calls for one" (row 4).
- **The moment they're paying for:** once your Claude Enterprise admin turns on Auto, in beta (rows 1, 2, 16), you just type: Auto reads your first message and picks the model (row 1), then the chat generally stays on it (row 10), unless you switch (row 13), since a switch rereads the whole chat at a higher cost (row 12).

## 10 titles (`title.py`)
| # | Title | Score | Issues |
|---|---|---|---|
| 1 | Claude Auto Model Router: 1 Model Per Chat, From Message 1 | 94 | mobile; "1 model per chat" is said only at 26 s ("keeps one model"), past 10 s (L16) |
| 2 | Claude's Auto Picks 1 of 3 Models From Your First Message | 94 | mobile; line 1 says it word for word |
| 3 | Claude Auto Model Router: Why 1 Chat Keeps 1 Model | 94 | mobile; "keeps" said at 26 s; drops "generally" (row 10) |
| 4 | Claude Enterprise Auto: 3 Models, Picked From Message 1 | 94 | mobile; "Claude Enterprise Auto" is not the product's name |
| 5 | Claude Auto Router (Dec 2026): Why It Rarely Switches | 94 | mobile; "rarely" is not row 10's "generally" |
| 6 | Claude's Auto Router Keeps 1 Model Per Chat. Here's Why | 94 | mobile; drops "generally" (row 10) |
| 7 | Claude Auto Model Router Explained in 60 Seconds | 94 | mobile; no viewer moment |
| 8 | Claude Auto: Haiku, Sonnet or Opus, Picked For You in 2026 | 94 | mobile; "for you" without "from your first message" |
| 9 | Claude Auto Model Router: Message 1 Picks the Model | 94 | mobile; "message 1" is not how the voice says it |
| 10 | Claude Auto: Why Switching Models Mid-Chat Costs More | 76 | mobile; no number |

## Top 3
1. **Claude's Auto Picks 1 of 3 Models From Your First Message** (94): line 1's own words, spoken by about 5 s.
2. Claude Auto Model Router: 1 Model Per Chat, From Message 1 (94; its promise is spoken after 10 s).
3. Claude Auto Model Router Explained in 60 Seconds (94; sells the format, not the moment).

## Chosen
- **Title:** Claude's Auto Picks 1 of 3 Models From Your First Message (57 characters; subject in the first 40; a number; only the topic's name "Claude's Auto" repeats the thumbnail).
- **Thumbnail text:** "LEARN CLAUDE'S" / "AUTO" / "IN 60 SECONDS" (`film/thumb.json`: learn "LEARN CLAUDE'S", topic "Auto").
- Pair score (`title.py --title ... --thumb "LEARN CLAUDE'S AUTO IN 60 SECONDS"`): 66, flags "duplicate" on "auto, claude's" (the topic's name, allowed by workflow step 2) and "thumb-length" (the brand card, allowed: "Where we deviate").

## The 3 searches (`/yt-seo`)
| Search | Words in the title | Words in description lines 1-2 |
|---|---|---|
| claude auto model router | claude, auto, model | claude, auto, model, router |
| claude enterprise model router | claude, model | claude, enterprise, model, router |
| claude auto pick model | claude, auto, picks, model | claude, auto, picks, model |

## Description lines 1-2 (drafts; each carries its condition, L26)
1. Claude's Auto, Anthropic's model router in beta for Claude Enterprise, picks Claude Haiku 5.5, Sonnet 5.5 or Opus 5.5 and an effort level from the first message of each new chat, once an admin turns it on.
2. Anthropic says the rest of the chat generally stays on that model, unless you switch, because each model has its own cache and switching mid-chat means reprocessing the full conversation at a higher cost.
