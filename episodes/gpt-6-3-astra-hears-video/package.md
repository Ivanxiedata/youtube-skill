# Package: gpt-6-3-astra-hears-video (workflow step 2)

Written 2026-12-12 with `/yt-package` and `/yt-seo`, before the script. Every fact traces to `research.md`.

## The viewer's moment (lesson L16)
- **Who:** someone who uses ChatGPT or Codex at work and hands it recordings: calls, meetings, screen recordings (`docs/voice.md`).
- **The pain today:** you upload a call where the customer says a flat "fine"; until now the model read transcripts and still frames made by tools (row 1), and the transcript keeps the word, not the tone (row 2).
- **The moment they're paying for:** in the paid ChatGPT Work and Codex agents, GPT-6.3 Astra takes in the recording's sound and motion itself and can catch that flat tone (rows 2, 3, 6, 7).

## The 10 titles (`title.py titles.txt`)
| # | Title | Chars | Score | Issues |
|---|---|---|---|---|
| 1 | GPT-6.3 Astra Hears Your Recording's Tone, Not Just Words | 57 | 98 | mobile cut; "Hears" drops the maker's "can" (narrowing 2) |
| 2 | GPT-6.3 Astra: AI That Hears Tone a Transcript Misses | 53 | 98 | mobile cut; "Misses" drops "might" (narrowing 6) |
| 3 | GPT-6.3 Astra Hears Sound and Sees Motion in Your Videos | 56 | 98 | mobile cut |
| 4 | Why GPT-6.3 Astra Hears What a Transcript Misses | 48 | 98 | mobile cut; drops "might" |
| 5 | GPT-6.3 Astra Takes In Sound and Motion, Not Transcripts | 56 | 98 | mobile cut |
| 6 | GPT-6.3 Astra vs Transcripts: Tone and Movement Now Count | 57 | 98 | mobile cut |
| 7 | GPT-6.3 Astra Video Understanding: Dec 11, 2026, Explained | 58 | 98 | mobile cut; a headline, no moment |
| 8 | GPT-6.3 Astra Audio and Video Understanding in ChatGPT Work | 59 | 98 | mobile cut; drops Codex |
| 9 | How GPT-6.3 Astra Catches the Tone Your Transcript Lost | 55 | 98 | mobile cut; "Lost" stronger than "might miss" |
| 10 | GPT-6.3 Astra: The Judge in the Room, Not the Transcript | 56 | 98 | mobile cut; the story, not the moment |

## Top 3 (with the thumbnail: `title.py --title "..." --thumb "LEARN OPENAI'S GPT-6.3 ASTRA IN 60 SECONDS"`)
1. "GPT-6.3 Astra Can Hear the Tone a Transcript Might Miss": 55 chars, 70 with the thumb (duplicate: the topic's name only, allowed; thumb-length: the brand card, allowed). Keeps the maker's "can" and "might miss" (row 2).
2. "GPT-6.3 Astra Takes In Sound and Motion, Not Transcripts": 56 chars, 98 alone.
3. "GPT-6.3 Astra vs Transcripts: Tone and Movement Now Count": 57 chars, 98 alone.

## Chosen
- **Title:** GPT-6.3 Astra Can Hear the Tone a Transcript Might Miss (55 characters; subject "GPT-6.3 Astra" in the first 13; the number "6.3"; no thumbnail word besides the topic's name).
- **Thumbnail text:** `film/thumb.json` {"learn": "LEARN OPENAI'S", "topic": "GPT-6.3 Astra"} with the brand's "IN 60 SECONDS" sticker. Picture: the judge at the bench with amber tone lines reaching him, beside a grey transcript page (no words but a stamp).

## The 3 searches (`/yt-seo`)
| Search | Where its words sit |
|---|---|
| gpt-6.3 astra | title; description line 1 |
| chatgpt video understanding | description line 1 ("ChatGPT Work and Codex", "video understanding") |
| ai hear tone recording | title ("Hear the Tone"); description line 2 ("recording's tone") |

## Description lines 1-2 (drafts, every condition in its line, L26)
1. GPT-6.3 Astra (OpenAI, Dec 11, 2026) brings audio and video understanding to the paid ChatGPT Work and Codex agents (eligible Plus, Pro, Business and Enterprise; audio is rolling out).
2. Until now, OpenAI's models relied on tools, for example transcribing speech or extracting individual frames; Astra can pick up tone and motion in uploaded recordings that transcripts or still frames might miss, though OpenAI says analysis can be incomplete or inaccurate.
