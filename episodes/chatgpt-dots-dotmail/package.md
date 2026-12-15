# Package: chatgpt-dots-dotmail (workflow step 2)

Made 2026-12-15 with `/yt-package` and `/yt-seo`, before the script. Facts: `research.md` (rows 1-19, story S1-S5). Narrowing list re-read before the description lines (L26).

## The viewer's moment (lesson L16)
- **Who** (`docs/voice.md`): someone with a ChatGPT dot (Pro or Business) who would love help with email, but doesn't want an AI going through every message in their inbox; curious, not an engineer.
- **The pain today (before):** for a dot to work on your email, you connect your Gmail or Outlook inbox, and ChatGPT can search the mailbox you connected (rows 16, 17): in our example, all two thousand emails (ours, row 19), when you only wanted help with one.
- **The moment they're paying for:** you forward one hotel confirmation to your dot's own address and ask for a reminder a day before free cancellation ends (OpenAI's example, row 4); it reads that email, not your inbox, unless you connect it (rows 3, 16, 17). On Pro and Business, rolling out (rows 6, 8).

## The 10 titles
Thumbnail words: LEARN, OPENAI'S, DOTMAIL, IN, 60, SECONDS; no title word repeats them besides the topic's name ("Dotmail"). Every title carries a digit (L21). `python3 .claude/skills/yt-package/title.py titles.txt` (alone):

| # | Title | Chars | Alone | Issues |
|---|---|---|---|---|
| 1 | ChatGPT Dotmail: Forward 1 Email, Keep Your Inbox Private | 57 | 94 | mobile (subject survives: "ChatGPT Dotmail: Forward 1 Email, Keep...") |
| 2 | ChatGPT Dots Get Email (Dec 2026): Your Inbox Stays Private | 59 | 94 | mobile; "Dotmail" not in it |
| 3 | Dotmail: Your ChatGPT Dot Reads Only the 1 Email You Send (scored as "Sees"; the voice's verb is "reads") | 57 | 94 | mobile; "only the 1 email" reads as a limit of one |
| 4 | Dotmail (Dec 8): ChatGPT Dots Get Their Own Email Address | 57 | 94 | mobile; the headline, not the moment |
| 5 | ChatGPT Dotmail Explained: 1 Address, Zero Inbox Access | 55 | 94 | mobile; "zero" is absolute |
| 6 | Dotmail 2026: How Your ChatGPT Dot Works on Email Privately | 59 | 94 | mobile; vague |
| 7 | Dotmail: Your ChatGPT Dot Gets 1 Email Address, Not Your Inbox | 62 | 76 | length |
| 8 | Dotmail: Give Your ChatGPT Dot Email Without Your Inbox (2026) | 62 | 76 | length |
| 9 | Dotmail: Email Your ChatGPT Dot Without Connecting Gmail (2026) | 63 | 76 | length |
| 10 | Dotmail: CC Your ChatGPT Dot Instead of Connecting Gmail (2026) | 63 | 76 | length |

## Top 3 (with the thumbnail, `title.py --title "..." --thumb "LEARN OPENAI'S DOTMAIL IN 60 SECONDS"`)
| Title | Alone | Pair | Pair issues |
|---|---|---|---|
| ChatGPT Dotmail: Forward 1 Email, Keep Your Inbox Private | 94 | 66 | mobile, duplicate (dotmail), thumb-length 6 (by design) |
| Dotmail: Your ChatGPT Dot Reads Only the 1 Email You Send (scored as "Sees") | 94 | 66 | same |
| Dotmail (Dec 8): ChatGPT Dots Get Their Own Email Address | 94 | 66 | same |

The duplicate and thumb-length issues are on purpose (`docs/workflow.md`, deviations): the brand card repeats the topic's name, which search needs in the title.

## Chosen
**ChatGPT Dotmail: Forward 1 Email, Keep Your Inbox Private** (57 characters; subject at character 1; the digit 1; besides the topic's name no thumbnail word).
It sells the moment, not the tech: you hand over one email and your inbox stays yours. It holds in OpenAI's words: "forward it a thread", "doesn't give it access to the rest of your inbox", "You don't need to connect your Gmail or Outlook inbox" (rows 1-3).
The first seconds confirm it: line 1 names OpenAI's Dotmail, says "you'd think dots need your inbox before helping", and corrects it: "Not with Dotmail."

## Thumbnail text
**LEARN OPENAI'S / DOTMAIL / IN 60 SECONDS** (brand card; `film/thumb.json` `{"learn": "LEARN OPENAI'S", "topic": "Dotmail"}`).
Picture (from the story): a desk with its own in-tray holding one letter, and a dot (round, visibly AI) reading that one letter; beside it, a tall in-tray with its lid closed. Mascot in an office cardigan and tie (the story's costume). No words on the picture.

## The 3 searches this video should win (`/yt-seo`)
| Search | Words in the title | Words in the first two description lines |
|---|---|---|
| chatgpt dotmail | ChatGPT, Dotmail | line 1 |
| chatgpt dot email address | ChatGPT, Email | line 1 ("dot", "email address") |
| chatgpt email without connecting gmail | ChatGPT, Email | line 1 ("without connecting your Gmail") |

Proposed first two description lines (step 5; each carries its condition):
1. `ChatGPT Dotmail explained in 60 seconds: since December 8, 2026, a ChatGPT dot can have its own email address on Pro and Business (rolling out; Enterprise off by default in an admin preview), so you email it a task, forward a thread or CC it without connecting your Gmail or Outlook inbox.`
2. `OpenAI says your dot can read what you forward, and the address doesn't give it access to the rest of your inbox; a CC'd dot normally replies to everyone in To or Cc, even people outside your workspace, so for a private reply forward to it alone.`
