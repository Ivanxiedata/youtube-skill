# Package: amazon-ergo-open-weights (workflow step 2)

Made 2026-12-08 with `/yt-package` and `/yt-seo`, before the script. Facts: `research.md`.

## The viewer's moment (lesson L16)
- **Who** (`docs/voice.md`): someone who uses a coding assistant or an AI chatbot at work, hears "open weights" in the Ergo news, and has a minute to find out what it means for them; curious, not an engineer.
- **The pain today (before):** the top models you use at work are closed: you reach them only through their maker, or a cloud it licenses to, so every prompt about your company's code goes there (row 13). Like a restaurant: your order goes to its kitchen.
- **The moment they're paying for:** Ergo's weights are a free download, under its license (rows 4, 5): run it on your own servers and your prompts stay there; but Amazon says testing it and putting guardrails in place for your use case is then your job (rows 6, 6b), even though Amazon tested it before release (row 7). Or Amazon runs it for you on Amazon Bedrock (rows 3, 9). Like the restaurant sharing its recipe: you cook at home, and cooking it safely is your job (S1, S4).

## The 10 titles
Thumbnail words: LEARN, AMAZON, ERGO, IN, 60, SECONDS; so no "learn", "in", "60" or "seconds" in the title besides the topic's name ("Amazon Ergo").
Every title carries a digit (lesson L21). `python3 .claude/skills/yt-package/title.py titles.txt` (alone).

| # | Title | Chars | Alone | Issues |
|---|---|---|---|---|
| 1 | Amazon Ergo (Dec 2026): Who Tests an AI You Run Yourself? | 57 | 98 | mobile (subject survives: "Amazon Ergo (Dec 2026): Who Tests an AI...") |
| 2 | Amazon Ergo 2026: A Free AI You Run, and You Test | 49 | 94 | mobile; "free" without "to download" (narrowing 1); drops guardrails |
| 3 | Amazon Ergo 2026: Free to Download, Yours to Test | 49 | 94 | mobile; "yours to test" without "when you run it yourself" (narrowing 4) |
| 4 | Amazon Ergo 2026: Open Weights Mean Testing Is Your Job | 55 | 94 | mobile; "open weights" is the jargon the video explains; no condition |
| 5 | Amazon Ergo 2026: Your Servers, Your Prompts, Your Tests | 56 | 94 | mobile; reads as a list, no promise |
| 6 | Amazon Ergo 2026: Open Weights Explained With a Recipe | 54 | 94 | mobile; the story, not the viewer's moment |
| 7 | Amazon Ergo 2026: The Free AI Download That Makes You the Tester | 64 | 76 | over 60 |
| 8 | Amazon Ergo 2026: What Open Weights Change for You | 50 | 94 | mobile; vague |
| 9 | Amazon Ergo 2026: Open Weights, So Testing and Guarding Is Yours | 64 | - | over 60 (not scored) |
| 10 | Amazon Ergo 2026: Free Download, but Testing Is on You | 54 | 94 | mobile; drops guardrails and the condition |
| 11 | Amazon Ergo Open Weights (2026): Who Tests It? You Do | 53 | 94 | mobile; "You Do" without "when you run it yourself" |

## Top 3 (with the thumbnail, `title.py --title "..." --thumb "LEARN AMAZON ERGO IN 60 SECONDS"`)
| Title | Alone | Pair | Pair issues |
|---|---|---|---|
| Amazon Ergo (Dec 2026): Who Tests an AI You Run Yourself? | 98 | 70 | mobile, duplicate (amazon, ergo: the topic's name, allowed), thumb-length 6 (the brand card, by design) |
| Amazon Ergo 2026: Free to Download, Yours to Test | 94 | 66 | same; drops the condition |
| Amazon Ergo Open Weights (2026): Who Tests It? You Do | 94 | 66 | same; drops the condition |

## Chosen
- **Title:** Amazon Ergo (Dec 2026): Who Tests an AI You Run Yourself? (57 characters; the subject "Amazon Ergo" in the first 11; the date Dec 2026; the condition "you run yourself" kept, narrowing 4; it asks the hook's question).
- **Thumbnail text (brand card, `docs/brand.md`):** "LEARN" / "AMAZON ERGO" / sticker "IN 60 SECONDS" (`film/thumb.json`: `{"learn": "LEARN", "topic": "Amazon Ergo"}`). Besides the topic's name the title repeats no thumbnail word.
- **Thumbnail picture:** a recipe card and a cooking pot on a home stove, with a thermometer in the pot (the story's one image: you cook it, so you check it), no words except a stamp-like label.

## The 3 searches (`/yt-seo`)
| Search | Its words in the title | In description lines 1-2 |
|---|---|---|
| amazon ergo open weights | "Amazon Ergo" | line 1: "Amazon Ergo", "open weights" |
| amazon ergo hugging face download | "Amazon Ergo" | line 1: "Hugging Face", "download" |
| amazon ergo bedrock price | "Amazon Ergo" | line 2: "Amazon Bedrock", "priced" (search word "price" by its stem; the finish step writes "price" if it fits) |

Description lines 1-2 (draft; the finish step copies them, after `claims.md`):
1. "Amazon Ergo (December 1, 2026) is an open weights model for coding and agent work: a free download from Hugging Face, under its license, to run on your own servers or another cloud."
2. "Run it yourself, and Amazon says testing it and putting guardrails in place for your use case is your job; or Amazon Bedrock runs it for you, at a price of $1 input / $3 output per million tokens."
