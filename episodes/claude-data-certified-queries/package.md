# Package: claude-data-certified-queries (workflow step 2)

Made 2026-12-01 with `/yt-package` and `/yt-seo`, before the script. Facts: `research.md`.

## The viewer's moment (lesson L16)
- **Who** (`docs/voice.md`): someone at work who asks an AI for a chart of the company's numbers (revenue, signups) and shows it in a meeting; curious, not a data engineer.
- **The pain today (before):** without a certified query, Claude writes each chart's query, the code saying what it counts (row 4); so in our example, two revenue dashboards disagree, and nothing marks which count your data team stands behind; Anthropic built certified queries "so you don't end up building or working on dashboards with conflicting data" (row 6).
- **The moment they're paying for:** like the official metre with its marble copies around Paris, placed to help people adopt it (S3, S4, S4c): in Claude Data, in beta, your data team certifies the official revenue query, Claude can reuse it when it builds new dashboards, only charts built on it carry a badge (rows 3, 5); clicking a number to check it (row 5) goes in the description (gate round 1 M2).

## The 10 titles
Thumbnail words: LEARN, CLAUDE, DATA, CERTIFIED, QUERIES, IN, 60, SECONDS; so no "learn", "60" or "seconds" in the title besides the topic's name ("Claude Data Certified Queries").
Every title carries a digit (lesson L21). `python3 .claude/skills/yt-package/title.py titles.txt` (alone).

| # | Title | Chars | Alone | Issues |
|---|---|---|---|---|
| 1 | Claude Data Certified Queries: 2 Revenue Numbers, 1 Approved | 60 | 94 | mobile; "1 approved" reads as a fact about every dashboard |
| 2 | Claude Data Certified Queries (2026): Which Revenue Is Official? | 64 | 80 | over 60 characters |
| 3 | Claude Data Certified Queries: Why 2 AI Charts Disagree | 55 | 94 | mobile; "disagree" as a fact, our example says "can" |
| 4 | Claude Data Certified Queries 2026: The Badge on Approved Charts | 64 | 76 | over 60 characters |
| 5 | Claude Data Certified Queries (Beta, 2026): Your Team's Revenue | 63 | 76 | over 60 characters |
| 6 | Claude Data Certified Queries: 2 Dashboards, 2 Revenues? (2026) | 63 | 76 | over 60 characters |
| 7 | Claude Data Certified Queries 2026: Your Data Team's Badge | 58 | 94 | mobile; vague on what the badge does |
| 8 | Claude Data Certified Queries: The 1 Query Your Data Team Approved | 66 | 76 | over 60 characters |
| 9 | Claude Data Certified Queries 2026: When AI Charts Disagree | 59 | 94 | mobile; no question opened |
| 10 | Claude Data Certified Queries (2026 Beta): One Revenue Query | 60 | 94 | mobile; "one revenue query" says the mechanism, not the pain |
| 11 | **Claude Data Certified Queries: Why 2 AI Charts Can Disagree** | 59 | 94 | mobile (the subject survives: "Claude Data Certified Queries: Why 2 AI..."); title 3 with "can" (narrowing list 6) |

## Top 3 (with the thumbnail, `title.py --title "..." --thumb "LEARN CLAUDE DATA CERTIFIED QUERIES IN 60 SECONDS"`)
| Title | Alone | Pair | Pair issues |
|---|---|---|---|
| Claude Data Certified Queries: Why 2 AI Charts Can Disagree | 94 | 66 | mobile, duplicate (certified, claude, data, queries), thumb-length 8 (by design) |
| Claude Data Certified Queries 2026: When AI Charts Disagree | 94 | 66 | same |
| Claude Data Certified Queries: 2 Revenue Numbers, 1 Approved | 94 | 66 | same |

The duplicate and thumb-length issues are on purpose (`docs/workflow.md`, deviations): the brand card repeats the topic's name, which search needs in the title.

## Chosen
**Claude Data Certified Queries: Why 2 AI Charts Can Disagree** (59 characters; the subject at character 1; the digit 2 is our example's two revenue charts; no thumbnail word besides the topic's name; 94 alone, 66 with the thumbnail, by design).
It holds in Anthropic's words: without a certified query, "Claude writes a query for the data each chart needs" (row 4), and certified queries exist "so you don't end up building or working on dashboards with conflicting data" (row 6).
The first seconds confirm it: the hook names Claude Data, Anthropic's AI dashboards, and its certified queries, and says you risk two revenue numbers, over two revenue charts with different bars.

## Thumbnail text
`film/thumb.json`: learn **"LEARN CLAUDE DATA"**, topic **"CERTIFIED QUERIES"**, read as **LEARN CLAUDE DATA CERTIFIED QUERIES IN 60 SECONDS** (brand card).
Picture: two bar charts side by side, the left one's bars grey and uneven, the right one's teal with a round teal badge carrying a tick; behind them a marble slab with an engraved line; no words or digits (lesson L54).
The mascot, left, wears the story's costume: a dusk-purple bicorne hat with an amber cockade (palette, lesson L88).

## The 3 searches this video should win (`/yt-seo`; words from the title and description lines 1-2, lesson L37)
| Search | Words in the title | Words in the first two description lines |
|---|---|---|
| claude data certified queries | Claude, Data, Certified, Queries | line 1 ("Claude Data certified queries") |
| claude data | Claude, Data | line 1 ("Claude Data") |
| claude dashboards certified | Claude, Certified | line 1 ("certified"), line 2 ("Claude Dashboards") |

Proposed first two description lines (step 5; every condition from `research.md`'s narrowing list):
1. `Claude Data certified queries (in beta since Nov 10, 2026), explained in 60 seconds with the story of the metre: your data team certifies the official queries, Claude can reuse them when it builds new dashboards, and charts built on them carry a badge.`
2. `Before, in Claude Dashboards (the beta before Claude Data), and today without a certified query, Claude writes a query for each chart itself, so two dashboards can show conflicting numbers for one metric; to check a certified number, click it or open the data sidebar.`
