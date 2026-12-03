# Package: gemini-4-live (workflow step 2)

Made 2026-12-03 with `/yt-package` and `/yt-seo`, before the script. Facts: `research.md`.

## The viewer's moment (lesson L16)
- **Who** (`docs/voice.md`): someone who talks to an AI by voice (Gemini Live in the Gemini app, or a company's phone assistant) and hears a new model name every week; curious, not an engineer.
- **The pain today (before):** you ask a voice AI something simple and sit through over a second of silence before it starts speaking (Gemini 3.8 Live, row 2); ask it something hard, like moving a booking, and a fast one struggles while a smart one keeps you waiting (Google's words, rows 1, 1b). Like a chess player who rushes every move and blunders, or thinks long even on easy moves (S3, S5).
- **The moment they're paying for:** the simple question gets its first words in under half a second (0.39 s, Google, row 2), and for the hard request the app's builders can turn its thinking up (row 4). Like a chess player who moves fast when it's simple and thinks long on the hard position (S2, S4).

## The 10 titles
Thumbnail words: LEARN, GOOGLE'S, GEMINI, 4, LIVE, IN, 60, SECONDS; so no "learn", "Google's", "60" or "seconds" in the title besides the topic's name ("Gemini 4 Live").
Every title carries a digit (lesson L21). `python3 .claude/skills/yt-package/title.py titles.txt` (alone).

| # | Title | Chars | Alone | Issues |
|---|---|---|---|---|
| 1 | Gemini 4 Live: Under Half a Second Before It Speaks | 51 | 94 | mobile; "second" repeats a thumbnail word (SECONDS) |
| 2 | Gemini 4 Live Starts Talking 3x Faster, Thinks When Needed | 58 | 94 | mobile; "thinks when needed" says it decides by itself (narrowing 3: app builders set it) |
| 3 | Gemini 4 Live: Fast or Smart? Now 0.39 s and a Thinking Dial | 60 | 94 | mobile; a decimal in the title (L31 keeps decimals for the description) |
| 4 | Gemini 4 Live 2026: Quick Replies, More Thinking for Hard Asks | 62 | 76 | over 60; "replies" drops "first words" (narrowing 1) |
| 5 | Gemini 4 Live: Why Your Voice AI Waits Less in 2026 | 51 | 94 | mobile; says nothing of the thinking dial |
| 6 | Gemini 4 Live: 0.39 Seconds to Its First Word | 45 | 94 | mobile; decimal; "seconds" repeats a thumbnail word |
| 7 | Gemini 4 Live 2026: The Wait Before It Speaks Is Now a Dial | 59 | 94 | mobile; mixes the two parts: the wait is cut, the thinking is the dial |
| 8 | **Gemini 4 Live: 3x Faster First Words, Thinking on a Dial** | 56 | 94 | mobile (subject survives: "Gemini 4 Live: 3x Faster First Words,...") |
| 9 | Gemini 4 Live: Like a Chess Clock, 3x Faster First Words | 56 | 94 | mobile; the story, not the viewer's moment |
| 10 | Gemini 4 Live (2026): Fast on Easy Turns, Deeper on Hard Ones | 61 | 76 | over 60; "deeper" with no condition (narrowing 3-4) |

## Top 3 (with the thumbnail, `title.py --title "..." --thumb "LEARN GOOGLE'S GEMINI 4 LIVE IN 60 SECONDS"`)
| Title | Alone | Pair | Pair issues |
|---|---|---|---|
| Gemini 4 Live: 3x Faster First Words, Thinking on a Dial | 94 | 66 | mobile, duplicate (gemini, 4, live: the topic's name, allowed), thumb-length (the brand card, by design) |
| Gemini 4 Live 2026: The Wait Before It Speaks Is Now a Dial | 94 | 66 | same; mixes the two parts |
| Gemini 4 Live: Under Half a Second Before It Speaks | 94 | 66 | same; "second" repeats "SECONDS" |

## Chosen
- **Title:** Gemini 4 Live: 3x Faster First Words, Thinking on a Dial (56 characters; the subject "Gemini 4 Live" in the first 13; the digits 4 and 3; "3x faster" is Google's number for the wait before the first words against Gemini 3.8 Live, rows 2-3, narrowing 1-2; "on a dial" says the thinking is set, not automatic, narrowing 3-4).
- **Thumbnail text (brand card, `docs/brand.md`):** "LEARN GOOGLE'S" / "GEMINI 4 LIVE" / sticker "IN 60 SECONDS" (`film/thumb.json`: `{"learn": "LEARN GOOGLE'S", "topic": "Gemini 4 Live"}`). Besides the topic's name the title repeats no thumbnail word.
- **Thumbnail picture:** a chess clock with one side's button pressed and the other's flag up, beside a phone with a sound wave (the story's one image, no words but a stamp-like label).

## The 3 searches (`/yt-seo`)
| Search | Its words in the title | In description lines 1-2 |
|---|---|---|
| gemini 4 live | "Gemini 4 Live" | line 1: "Gemini 4 Live" |
| gemini 4 live latency | "Gemini 4 Live" | line 1: "latency" |
| gemini 4 live thinking level | "Gemini 4 Live", "Thinking" | line 2: "thinking level" |

Description lines 1-2 (draft; the finish step copies them, after `claims.md`):
1. "Gemini 4 Live, Google's new real-time voice model, cuts initial latency to 0.39 seconds before it starts speaking, Google says: over 3x faster than Gemini 3.8 Live, which took over a second."
2. "Developers can adjust its thinking level: faster for simple turns, turned up for harder tasks; at high thinking Google reports 79.6% on Tau Voice v2, up from 65.1% on Gemini 3.8 Live."
