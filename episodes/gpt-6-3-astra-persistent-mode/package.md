# Package: gpt-6-3-astra-persistent-mode (workflow step 2)

Made 2026-12-14 with `/yt-package` and `/yt-seo`, before the script. Facts: `research.md`.

## The viewer's moment (lesson L16)
- **Who** (`docs/voice.md`): someone who uses a coding assistant (Codex) at work on a paid ChatGPT plan; hears "max effort" and "persistent mode" and wants to know which to pick.
- **The pain today (before):** you turn the thinking level up to max effort on a hard job; OpenAI says max effort spends less time on one request than persistent mode, so a wrong answer is yours to read and prompt again (rows 1, 6, 9).
- **The moment they're paying for:** in paid Codex agents, you switch on persistent mode and Astra spends hours trying, testing and trying again before it answers, without another prompt (rows 2, 3, 9); on OpenAI's hard math research problems, about 79% instead of about 67% (row 5); retrying can cost more (rows 8, 8b). Like a chef who tests the food as they go, not once at the end (S1-S3).

## The 10 titles
Thumbnail words: LEARN, OPENAI'S, PERSISTENT, MODE, IN, 60, SECONDS; so no "learn", "OpenAI's", "60" or "seconds" in the title besides the topic's name ("Persistent Mode").
`python3 .claude/skills/yt-package/title.py titles.txt` (alone):

| # | Title | Chars | Alone | Issues |
|---|---|---|---|---|
| 1 | Persistent Mode in GPT-6.3 Astra: More Time Than Max Effort | 59 | 98 | mobile |
| 2 | **GPT-6.3 Astra Persistent Mode: Retry and Test for Hours** | 55 | 98 | mobile |
| 3 | Persistent Mode: GPT-6.3 Astra Scored 79% vs 67% at Max Effort | 62 | 80 | over 60; mobile; drops "OpenAI's hard math research problems" (narrowing 2) |
| 4 | Persistent Mode 2026: Why Retrying Can Beat Max Effort | 54 | 94 | mobile |
| 5 | GPT-6.3 Persistent Mode: Hours to Retry, Not One Long Think | 59 | 98 | mobile; "one long think" is not OpenAI's word (narrowing 5) |
| 6 | Persistent Mode Explained: GPT-6.3 Astra Tests Its Own Work | 59 | 98 | mobile; Astra tests its changes at any setting (row 14) |
| 7 | Persistent Mode (GPT-6.3): More Time Beat Max Effort on Math | 60 | 98 | mobile |
| 8 | GPT-6.3 Astra: Persistent Mode Retries Like a Chef Tastes | 57 | 98 | mobile; "tastes" is a second verb for "test" (L76) |
| 9 | Persistent Mode in Codex: 79% on OpenAI's Hard Math Problems | 60 | 94 | mobile; repeats "OpenAI's"; the test was not run in Codex |
| 10 | Persistent Mode 2026: Give Astra Hours, Not Max Effort | 54 | 94 | mobile; reads as "never use max effort" |

## Top 3 (with the thumbnail, `title.py --title "..." --thumb "LEARN OPENAI'S PERSISTENT MODE IN 60 SECONDS"`)
| Title | Alone | Pair | Pair issues |
|---|---|---|---|
| GPT-6.3 Astra Persistent Mode: Retry and Test for Hours | 98 | 70 | mobile, duplicate (persistent, mode: the topic's name, allowed), thumb-length 7 (the brand card, by design) |
| Persistent Mode in GPT-6.3 Astra: More Time Than Max Effort | 98 | 70 | same |
| Persistent Mode 2026: Why Retrying Can Beat Max Effort | 94 | 66 | same |

## Chosen
- **Title:** GPT-6.3 Astra Persistent Mode: Retry and Test for Hours (55 characters; the subject in the first 29; the digits 6.3; "retry and test", the script's words; "for hours", row 2).
- **Thumbnail text (brand card, `docs/brand.md`):** "LEARN OPENAI'S" / "PERSISTENT MODE" / sticker "IN 60 SECONDS" (`film/thumb.json`: `{"learn": "LEARN OPENAI'S", "topic": "Persistent Mode"}`). Besides the topic's name the title repeats no thumbnail word.
- **Thumbnail picture:** the robot (teal screen face) holding a tasting spoon over a pot, a teal retry-and-test circle of arrows above it (the story's one image, no words).

## The 3 searches (`/yt-seo`)
1. "gpt-6.3 astra persistent mode"
2. "codex persistent mode vs max effort"
3. "openai persistent reasoning"

## Description drafts (lines 1-2 carry the searches' words; every line keeps its condition, L26)
1. GPT-6.3 Astra persistent mode, in 60 seconds: in paid Codex agents, OpenAI says max effort spends less time than persistent mode, which lets Astra, OpenAI's model, retry and test for hours.
2. On OpenAI's hard math research problems, given up to 24 hours each, persistent mode scored 78.5% vs 67.3% at max effort; retrying can cost more (persistent reasoning, beta, in the Responses API).
