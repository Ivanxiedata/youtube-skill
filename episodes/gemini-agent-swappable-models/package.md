# Package: gemini-agent-swappable-models (workflow step 2)

Made 2026-12-10 with `/yt-package` and `/yt-seo`, before the script. Facts: `research.md`.

## The viewer's moment (lesson L16)
- **Who** (`docs/voice.md`): someone at work who uses an AI assistant and hears that another company's model (Claude) is better at one kind of task; curious, not an engineer.
- **The pain today (before):** in an AI app that runs only its own maker's models, giving Claude one task step means opening a second app and copying your work into it (row 7: "switch tools or copy drafts across apps"). Like a compact camera: the lens is built in, so a new lens means a second camera (S3).
- **The moment they're paying for:** in the Gemini agent, once your company's admin allows Claude (rows 3, 5), Claude takes that one task step and your work stays (row 6: "your context, your skills, and your governance controls stay intact"). Like a system camera: the lens comes off, even other makers'; the photos stay in the body (S1, S4, S5).

## The 10 titles
Thumbnail words: LEARN, GOOGLE'S, GEMINI, AGENT, IN, 60, SECONDS; so no "learn", "60" or "seconds" in the title besides the topic's name ("Gemini Agent").
Every title carries a digit (lesson L21). `python3 .claude/skills/yt-package/title.py titles.txt` (alone).

| # | Title | Chars | Alone | Issues |
|---|---|---|---|---|
| 1 | Gemini Agent Adds Claude 5.5: Swap the AI, Keep Your Work | 57 | 98 | mobile; "swap the AI" drops the admin opt-in and is not the script's word |
| 2 | Gemini Agent 2026: Claude Plugs In, Your Work Stays Put | 55 | 94 | mobile |
| 3 | Gemini Agent Runs Claude Opus 5.5 Without a Second App | 54 | 94 | mobile; "runs" without the admin opt-in |
| 4 | Gemini Agent 2026: The AI Model Is Now a Swappable Lens | 55 | 94 | mobile; "lens" means nothing before the video |
| 5 | Gemini Agent + Claude 5.5: One Agent, Swappable AI Models | 57 | 94 | mobile; "agent" twice |
| 6 | Gemini Agent 2026: Give Claude 1 Step, Keep Your Work | 53 | 94 | mobile |
| 7 | Gemini Agent Now Takes Claude 5.5 Like a Camera Takes Lenses | 60 | 94 | mobile; at the 60 cut |
| 8 | Gemini Agent 2026: Why the Model Inside Can Now Change | 54 | 94 | mobile; vague |
| 9 | **Gemini Agent Takes Claude 5.5: No Second App for Your Work** | 58 | 94 | mobile (subject survives: "Gemini Agent Takes Claude 5.5: No...") |
| 10 | Gemini Agent 2026: Agent and AI Model Are Separate Parts | 56 | 94 | mobile; the mechanism, not the moment |

## Top 3 (with the thumbnail, `title.py --title "..." --thumb "LEARN GOOGLE'S GEMINI AGENT IN 60 SECONDS"`)
| Title | Alone | Pair | Pair issues |
|---|---|---|---|
| Gemini Agent Takes Claude 5.5: No Second App for Your Work | 94 | 66 | mobile, duplicate (gemini, agent: the topic's name, allowed), thumb-length 7 (the brand card, by design) |
| Gemini Agent 2026: Give Claude 1 Step, Keep Your Work | 94 | 66 | same |
| Gemini Agent + Claude 5.5: One Agent, Swappable AI Models | 94 | 66 | same; "agent" twice |

## Chosen
- **Title:** Gemini Agent Takes Claude 5.5: No Second App for Your Work (58 characters; the subject "Gemini Agent" in the first 12; the digits 5.5, the version Google names, rows 3, 4).
  "Takes" as a camera takes a lens; "second app" and "your work" are the script's own words; the admin's yes ("allows") is in the now line (line 6), the takeaway and description line 1 (narrowing 1).
- **Thumbnail text (brand card, `docs/brand.md`):** "LEARN GOOGLE'S" / "GEMINI AGENT" / sticker "IN 60 SECONDS" (`film/thumb.json`: `{"learn": "LEARN GOOGLE'S", "topic": "Gemini Agent"}`). Besides the topic's name the title repeats no thumbnail word.
- **Thumbnail picture:** a camera body with a teal lens being swapped in, a second lens beside it (the story's one image), no words but a stamp-like label.

## The 3 searches (`/yt-seo`)
| Search | Its words in the title | In description lines 1-2 |
|---|---|---|
| gemini agent claude | Gemini, Agent, Claude | line 1 |
| gemini agent claude opus 5.5 | Gemini, Agent, Claude, 5.5 | line 1 ("Claude Opus 5.5") |
| gemini agent openai models | Gemini, Agent | line 2 ("OpenAI models", "models") |

## Description lines 1-2 (drafts, every condition in its line, L26)
1. Gemini agent, Google's work agent, takes Anthropic's Claude Opus 5.5 and Sonnet 5.5 once your company's admin allows them (Google, 2026-12-09), and your work stays in the agent.
2. OpenAI models come to the Gemini agent in preview from next week, Google says; here's why the agent and its AI models are separate parts, told with a camera and its lenses.
