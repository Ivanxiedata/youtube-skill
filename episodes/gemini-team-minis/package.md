# Package: gemini-team-minis (workflow step 2)

## The viewer's moment (L16)
- **Who** (`docs/voice.md`): someone who uses Gemini in Google Workspace at work, hears "AI coworker" every week, and has one minute.
- **The pain today:** you want an AI helper for your team's project, but the helper you have works as you: Google says your Gemini agent operates under your own Workspace identity (`research.md` row 7), across your entire Workspace (row 8), and its email goes out as you (row 9). Our example: all twenty of your folders.
- **The moment they're paying for:** your team gets a coworker agent with its own Workspace account (row 3) that starts with zero access to your private data (row 4); Google says it opens only the one folder you share (rows 4, 5, 16). In preview, starting December 9, 2026 (rows 1, 6).

## 10 titles (`title.py`)
| # | Title | Score | Issues |
|---|---|---|---|
| 1 | Gemini Team Minis: An AI Coworker That Starts at 0 Access | 94 | mobile; "0 access" without "to your private data" (row 4) |
| 2 | Gemini Team Minis Start With 0 Access to Your Private Data | 94 | mobile |
| 3 | Gemini Team Minis: 0 Access Until You Share | 94 | mobile; "0 access" without "to your private data" |
| 4 | Gemini Team Minis vs Your Gemini Agent: 2 Kinds of Access | 94 | mobile; "2 kinds" is ours, not Google's |
| 5 | Gemini Team Minis: The AI Coworker With 0 of Your Files | 94 | mobile; "files" for row 4's "private data" |
| 6 | Gemini Team Minis (Dec 2026): AI With Its Own Account | 94 | mobile; no viewer moment |
| 7 | Gemini Team Minis: Why Your AI Needs Its Own Account in 2026 | 94 | mobile; 60 characters |
| 8 | Gemini Team Minis: 1 AI Coworker, Its Own Account, 0 Access | 94 | mobile; list title |
| 9 | Gemini Team Minis: An AI Teammate That Never Logs In as You | 76 | mobile; no number |
| 10 | Gemini Team Minis: Your Team's AI Starts With 0 Access | 94 | mobile; "0 access" without "to your private data" |

## Top 3
1. **Gemini Team Minis Start With 0 Access to Your Private Data** (94): row 4's words; the hook speaks them by 7 s.
2. Gemini Team Minis: An AI Coworker That Starts at 0 Access (94; drops "to your private data").
3. Gemini Team Minis (Dec 2026): AI With Its Own Account (94; sells the tech, not the moment).

## Chosen
- **Title:** Gemini Team Minis Start With 0 Access to Your Private Data (58 characters; subject in the first 40; a number; only the topic's name repeats the thumbnail).
- **Thumbnail text:** "LEARN GOOGLE'S" / "GEMINI TEAM MINIS" / "IN 60 SECONDS" (brand card). Pair score with `title.py --title ... --thumb ...`: duplicate on "gemini", "team", "minis" (the brand card's topic name, allowed by `docs/workflow.md`); thumb-length (the brand card).
- **Thumbnail picture:** the team mini (a figure with a teal screen for a head) with its own teal badge, holding one teal folder, beside a shelf of dark folders (no words).

## The 3 searches
| Search | Words in the title | Words in description lines 1-2 |
|---|---|---|
| gemini team minis | Gemini Team Minis | line 1: "Gemini team minis" |
| gemini agent own account | (none) | line 1: "Gemini", "own", "account"; line 2: "agent" |
| ai agent private data access | Access, Private Data | line 2: "AI", "agent", "private data", "access" |

## Description lines 1-2 (draft; the finish step copies them into `upload.json` after reading `claims.md`)
1. Gemini team minis, in preview in Google Workspace since December 9, 2026, are coworker agents: each gets its own verified Workspace account, Google says.
2. A new team mini starts with zero access to your private data. You share Drive folders, forward email threads or invite it into a Chat space, so the AI agent sees only the context its role needs, Google says.
