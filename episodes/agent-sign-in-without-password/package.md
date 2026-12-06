# Package: agent-sign-in-without-password (workflow step 2)

Made 2026-12-06 with `/yt-package` and `/yt-seo`, before the script. Facts: `research.md`.

## The viewer's moment (lesson L16)
- **Who** (`docs/voice.md`): someone who uses ChatGPT at work or at home, has tried letting it do a task on a website (book a flight), and keeps passwords in a password manager; curious, not an engineer.
- **The pain today (before):** your AI is booking your flight and stops at the airline's login; you stop what you're doing and type the password yourself (row 12), or, as people often did with browser-use AI apps, paste it into the chat, where it may reach the AI and its model (rows 14-15).
- **The moment they're paying for:** the AI reaches the login, 1Password asks you, you tap yes, and 1Password fills the login out of the AI's view (rows 4-7); OpenAI says your password isn't shown to the AI model (row 3); the yes lasts up to 30 days for that login (row 9). Like a doorman who keeps your key and lets the dog walker in after your yes (S1, S2).

## The 10 titles
Thumbnail words (judge round 1 fix: the topic is "1Password in ChatGPT", the words line 1 opens with): LEARN, 1PASSWORD, IN, CHATGPT, 60, SECONDS; so no "learn", "60" or "seconds" in the title besides the topic's name ("1Password", "ChatGPT").
Every title carries a digit (lesson L21). `python3 .claude/skills/yt-package/title.py titles.txt` (alone).

| # | Title | Chars | Alone | Issues |
|---|---|---|---|---|
| 1 | 1Password in ChatGPT: Your AI Signs In, Not With Your Password | 62 | 76 | over 60 |
| 2 | **1Password in ChatGPT 2026: Your AI Signs In After Your Yes** | 58 | 94 | mobile (the subject survives: "1Password in ChatGPT 2026: Your AI...") |
| 3 | 1Password in ChatGPT: Let AI Sign In Without Pasting Passwords | 62 | 76 | over 60 |
| 4 | ChatGPT + 1Password: Your AI Signs In, Password Kept | 52 | 94 | "Password Kept" is vague |
| 5 | 1Password in ChatGPT (Dec 2026): AI Sign-In After Your Yes | 58 | 94 | "Sign-In" repeats the thumbnail |
| 6 | 1Password in ChatGPT: Stop Pasting Passwords Into Your AI | 57 | 94 | sells the before, not the moment |
| 7 | 1Password in ChatGPT 2026: AI Signs In, Never Sees Your Password | 64 | 76 | over 60; "never sees" without "OpenAI says" (narrowing 1) |
| 8 | 1Password in ChatGPT: Approve Once, AI Signs In for 30 Days | 59 | 94 | "for 30 days" drops "up to" and "that login" (narrowing 2) |
| 9 | 1Password in ChatGPT 2026: Stop Pasting Your Password to AI | 59 | 94 | sells the before; "pasting" was a habit of browser AI apps, not ChatGPT's ask (narrowing 4) |
| 10 | 1Password in ChatGPT: Your AI Logs In Like a Doorman Lets You In | 64 | 76 | over 60; the story, not the moment |

## Top 3 (with the thumbnail, `title.py --title "..." --thumb "LEARN 1PASSWORD IN CHATGPT IN 60 SECONDS"`)
| Title | Alone | Pair | Pair issues |
|---|---|---|---|
| 1Password in ChatGPT 2026: Your AI Signs In After Your Yes | 94 | 66 | mobile; duplicate "1password" (the topic's name, allowed); thumb-length 8 (the brand card, by design) |
| 1Password in ChatGPT 2026: Stop Pasting Your Password to AI | 94 | 66 | same; sells the before |
| 1Password in ChatGPT: Approve Once, AI Signs In for 30 Days | 94 | 66 | same; drops "up to" |

## Chosen
- **Title:** 1Password in ChatGPT 2026: Your AI Signs In After Your Yes (58 characters; the subject "1Password in ChatGPT" in the first 20; the digits 1 and 2026; the condition "after your yes" kept).
- **Thumbnail text (brand card, `docs/brand.md`):** "LEARN" / "1PASSWORD IN CHATGPT" / sticker "IN 60 SECONDS" (`film/thumb.json`: `{"learn": "LEARN", "topic": "1Password in ChatGPT"}`; judge round 1 M1: the topic's name on card, tag and thumbnail is the first spoken words). Besides the topic's name the title repeats no thumbnail word.
- **Thumbnail picture:** the doorman holding a key on a ring beside a door, a dog on a lead at the door (the story's one image; no words).

## The 3 searches (`/yt-seo`)
| Search | Its words in the title | In description lines 1-2 |
|---|---|---|
| 1password chatgpt | "1Password in ChatGPT" | line 1: "1Password", "ChatGPT" |
| chatgpt ai sign in password | "ChatGPT", "AI Signs In" | line 1: "ChatGPT", "sign in"; line 2: "AI", "password" |
| 1password chatgpt dots | "1Password in ChatGPT" | line 1: "dots" |

Description lines 1-2 (draft; the finish step copies them, after `claims.md`):
1. "Since December 2, 2026, ChatGPT Work and dots can sign in to websites with a login saved in 1Password, after you approve it in 1Password."
2. "1Password fills the login outside the AI's view, and OpenAI says your password isn't shown to the AI model; your approval lasts up to 30 days for that login."
