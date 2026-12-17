# Package: chatgpt-voice-gpt-live (workflow step 2)

## The viewer's moment (L16)
- **Who** (`docs/voice.md`): someone who talks to ChatGPT out loud now and then, at work or on a walk, and has one minute.
- **The pain today:** you say "plan dinner", stop for a second to think, and the voice starts answering before your "no nuts": OpenAI says Advanced Voice works in turns and takes silence as the end of your turn, so a brief pause could be mistaken for it (`research.md` rows 6, 7, 8).
- **The moment they're paying for:** you pause to think, and the voice waits; you add "no nuts" and it hears it (row 10: OpenAI says "ChatGPT Voice now waits instead of jumping in"), because GPT-Live listens while it talks, deciding to wait (rows 5, 9, 10). It is ChatGPT's default voice model since December 11, 2026, except live video and screen share (rows 1, 3).

## 10 titles (`title.py`)
| # | Title | Score | Issues |
|---|---|---|---|
| 1 | GPT-Live Explained in 60 Seconds | 100 | no hook; repeats the thumbnail's promise |
| 2 | ChatGPT Voice Since Dec 11: Pause to Think, It Waits | 94 | mobile; "since Dec 11" without the live video exception (row 3) |
| 3 | ChatGPT's GPT-Live: Why You Can Pause Mid-Sentence (2026) | 94 | mobile |
| 4 | ChatGPT Voice Is Now GPT-Live (Dec 11): No More "Over" | 94 | mobile; "Is Now" without the exception (row 3) |
| 5 | GPT-Live: ChatGPT Voice Stops Taking Your Pause as "Over" | 76 | no number |
| 6 | ChatGPT Voice After Dec 11: It Listens While It Talks | 94 | mobile; the exception (row 3) |
| 7 | GPT-Live vs Advanced Voice: Walkie-Talkie vs Phone (2026) | 94 | mobile; sells the story, not the moment |
| 8 | Why ChatGPT Voice Now Waits When You Pause (GPT-Live, 2026) | 94 | mobile; "ChatGPT Voice" without the exception |
| 9 | ChatGPT GPT-Live: Listens While It Talks, Since Dec 11 | 94 | mobile |
| 10 | OpenAI GPT-Live: ChatGPT Voice Without the Walkie-Talkie (2026) | 76 | 63 characters |

Added to match the hook: "ChatGPT's GPT-Live: Why You Can Pause Mid-Request (2026)" (56 chars, 94, mobile): "mid-request" is our example's pause between "plan dinner" and "no nuts".

## Top 3
1. **ChatGPT's GPT-Live: Why You Can Pause Mid-Request (2026)** (94): the hook's moment ("so you can pause"); the year of the switch.
2. ChatGPT's GPT-Live: Why You Can Pause Mid-Sentence (2026) (94; our example pauses between two parts of a request, not inside a sentence).
3. ChatGPT GPT-Live: Listens While It Talks, Since Dec 11 (94; "since Dec 11" needs the live video exception).

## Chosen
- **Title:** ChatGPT's GPT-Live: Why You Can Pause Mid-Request (2026) (56 characters; subject in the first 40; a number; only the topic's name repeats the thumbnail).
- **Thumbnail text:** "LEARN OPENAI'S" / "GPT-LIVE" / "IN 60 SECONDS" (brand card). Pair score with `title.py --title ... --thumb ...`: 66 (duplicate on "gpt, live", the brand card's topic name, allowed by `docs/workflow.md`; thumb-length, the brand card).
- **Thumbnail picture:** an old walkie-talkie with a crossed-out "OVER" bubble beside a phone with a teal sound wave going both ways (no other words).

## The 3 searches
| Search | Words in the title | Words in description lines 1-2 |
|---|---|---|
| chatgpt gpt-live | ChatGPT, GPT-Live | line 1 |
| chatgpt voice pause interrupt | ChatGPT, Pause | line 1 ("ChatGPT's voice", "pause"), line 2 ("cut in") |
| gpt-live vs advanced voice | GPT-Live | line 1 ("Advanced Voice") |

## Description, first two lines (the searches' words, each with its condition)
OpenAI's GPT-Live, ChatGPT's voice model, listens while it talks, so you can pause; OpenAI says Advanced Voice works in turns and takes your silence as the end of your turn.
Since December 11, 2026, GPT-Live is ChatGPT's default for voice conversations (live video and screen share still use Advanced Voice); OpenAI says you can also cut in with a question.
