# Beats: claude-data-certified-queries (workflow step 3)

Written 2026-12-01 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"Claude Data Certified Queries: Why 2 AI Charts Can Disagree"** + thumbnail **"LEARN CLAUDE DATA CERTIFIED QUERIES IN 60 SECONDS"**. The hook sells the viewer's moment (two revenue numbers, and which one is the data team's); the tech (Claude writing each chart's query; the certified query Claude can reuse; the badge) comes after, as the how. Every claim traces to `research.md` / `brief.json`.
Spoken text: `script.md`; as the voice says it: `film/script.txt` ("A I" spelled, "meter" for "metre"). The renderer times every cut from the real `vo_lines.json` and the measured pauses; the film ends at 60.0 s at most.

**The story everyone knows (lesson L3, gate G13): the metre** (`research.md` rows S1-S5). Before, a unit could differ from town to town, and many traders used their own measuring devices (S1, S2); then France set one official metre (S3), with marble copies placed all over Paris to help people adopt it (S4, S4c); people kept the old measures for years (S5).
The mascot is the data team member (a lanyard card "DATA TEAM") and, in the story, a Paris shopper (a dusk-purple bicorne with an amber cockade). Claude is a robot with a teal screen for a head (visibly AI, casting rule).
Where it stops (`research.md`): the metre became law, Claude only "can reuse" a certified query; no source says people checked their sticks on the marble, so nobody is drawn holding a stick to it; a revenue query is a choice of what to count.

The flow the owner chose (lesson L25): **one counted example, our example: revenue on two charts**, from the hook to the close;
a **counter "REVENUE NUMBERS"** under the two charts: "2" before (shot 9) and "MATCH" with a tick now (shot 14), tied to the charts' bars and badges, never to the tab (L34);
**the how on one board that grows** (two charts -> a query card under each -> the certified card replacing both -> the badges, and the unbadged QUERY C chart) with a highlight on what the voice names;
the proof is **Anthropic's own words** (rows 4, 5, 6).

Colours (`docs/brand.md`, lesson L88): ground dusk purple `#120C22` -> `#2A1C46`; chart cards `#2A1C46` with off-white `#F8E9CC` frames; bars grey `#8C8299` before, teal `#2DB2AE` once certified; query cards off-white with dark `#120A1C` code lines, the differing line amber `#FFC66E`; the CERTIFIED stamp and badges teal `#2DB2AE`; the official metre bar, the measuring sticks and the cockade amber `#FFC66E`; the marble shelf off-white `#F8E9CC` with grey `#8C8299` veins; the bicorne dusk purple `#2A1C46`; the robot teal screen, dusk-grey body `#8C8299`; text off-white outlined `#120A1C`. Red `#E4493F` only on the "IN 60 SECONDS" sticker and the Subscribe button.
Corner tag: "Claude Data · 60s", inside the safe area (x 60-918, y 100-1536), at least 44 px (L79).

## Word budget per beat (table first, but written after a whole-body draft: mistakes.md row 1, L21; spoken words, "A I" = 2)
| Beat | Lines | Budget | Actual (after gate round 3) |
|---|---|---|---|
| Hook + turn | 1-2 | 25 | 25 |
| Before (story, then tech) | 3-5 | 35 | 34 |
| Now (story, then tech) | 6-8 | 37 | 37 |
| Takeaway | 9 | 20 | 19 |
| Outro | 10 | 10 | 10 |
| Total | | 127 | 125 (`wc -w film/script.txt`) |

## Hooks
Written against `.claude/skills/yt-script/hooks.json` after reading `hookscore.py`'s word lists (lesson L33): each draft has "you", a digit, a stakes word ("risk") and a curiosity word ("but", "which"). Every one opens with the topic's name (lesson L14), in one sentence with the hook (lesson L16). Picked by the 3-second test (lesson L16), then the score.

### 1 (chosen, after gate round 1 M1) 70 WORKABLE with the digit ("2 revenue numbers"), 60 WORKABLE as spoken ("two")
"Claude Data, Anthropic's A I dashboards, has certified queries: you risk two revenue numbers, but which is your data team's?" (20 spoken words, "A I" counted as 2)
Gate round 1 (M1, L67) asked for the product's kind word in line 1 said as what Claude Data is; the first hook ("Claude Data certified queries: you risk two revenue numbers in Anthropic's A I dashboards, ...", 74 with the digit) read the kind word as a place. A 77-scoring variant ("... queries: before, you risk ...") was rejected: it puts the risk in the past.
3-second test: someone who knows no data tech hears "Claude Data is Anthropic's AI dashboards; I can get two different revenue numbers; this tells me which one my data team stands behind". The topic is the first words; no architecture word; it ends on a real question, not "but how?" (L31).
Panels: title card; two revenue charts with different bars under "OUR EXAMPLE: 2 REVENUE NUMBERS"; the DATA TEAM figure between them with a question mark.

### 2 (runner-up) 70 WORKABLE
"Claude Data certified queries, Anthropic's AI dashboards: you risk 2 revenue numbers, but which did your data team approve?" (20 words)

## Shots (one per `viewer.md` item; every shot 1.5-3.5 s at about 2.9 words a second; PLACE letters: a new letter after every cut, L47)
| # | time (est.) | spoken line (span) | ON SCREEN | purpose | place |
|---|---|---|---|---|---|
| 1 | 0.0-3.0 | "Claude Data, Anthropic's A I dashboards, has certified queries:" | Full-screen title card from frame 0: small "LEARN CLAUDE DATA", huge amber "CERTIFIED QUERIES", red tilted sticker "IN 60 SECONDS"; cut on the measured pause after "queries:" inside line 1 (L16) | hook | A |
| 2 | 3.0-5.2 | "you risk two revenue numbers," | Two chart cards "REVENUE", bars grey, left taller than right, each with a total drawn as "$" + grey blocks (no digits); label "OUR EXAMPLE: 2 REVENUE NUMBERS" (enters with the cards, L26); linear push to 1.1 | hook | B |
| 3 | 5.2-7.2 | "but which is your data team's?" | The mascot with the lanyard card "DATA TEAM" between the charts, head turning; a big amber "?" | hook | C |
| 4 | 7.6-9.4 | "Here's how, with the meter." | The mascot in the bicorne holds up a long amber measuring stick with ticks | turn | D |
| 5 | 10.8-13.4 | "Before, units could differ town to town." | Tab "BEFORE"; two stalls "TOWN A" / "TOWN B", each trader (dusk-grey and cream figures, not mapped to rank) holds a stick, B's visibly shorter; label "DIFFERS TOWN TO TOWN" | beat (before, story) | E |
| 6 | 14.8-16.4 | "Same metric, same number?" | The two revenue charts again, a big "=" between them with an amber "?" on it | beat (before, misconception) | F |
| 7 | 16.4-19.2 | "Without a certified query, Claude writes each chart's own query:" | The robot (label "CLAUDE") writes a card under each chart: "QUERY A", "QUERY B" (each card eases in on scale, text at 1.0) | beat (before) | G |
| 8 | 19.2-21.0 | "code saying what it counts." | Close on both cards: 3 code lines each, the last line differs and is highlighted amber; label "QUERY: CODE SAYING WHAT IT COUNTS" | beat (before) | H |
| 9 | 21.4-23.8 | "So our example's two revenue charts disagree." | Both charts, bars at different heights; counter "REVENUE NUMBERS" at "2" with "OUR EXAMPLE" (one entrance) | beat (before) | I |
| 10 | 25.2-27.0 | "Then France set one official meter," | Tab "THEN" with small "FRANCE"; one amber bar on a stand, label "1 OFFICIAL METER" | beat (now, story) | J |
| 11 | 27.0-29.8 | "with marble copies around Paris to help people adopt it." | A Paris wall: under a window a marble shelf with an engraved line and "MÈTRE", small "MÈTRE: FRENCH FOR METER"; two smaller shelves on far walls; in the background one trader still holding his own shorter stick (no label, S5); label "MARBLE COPIES · TO HELP PEOPLE ADOPT IT"; linear push to 1.1 | beat (now, story) | K |
| 12 | 31.2-34.0 | "Now, in beta, your data team certifies the official query;" | Tab "NOW" with small "BETA: EARLY VERSION"; the mascot (DATA TEAM card) stamps the card "REVENUE QUERY": teal "CERTIFIED" (stamp scales in over 0.5 s) | how | L |
| 13 | 34.0-35.6 | "Claude can reuse it." | The robot places a copy of the certified card under each of the two charts (cards cross-fade in, no slide across the frame, L23); chip "CAN REUSE" | how | M |
| 14 | 36.0-38.4 | "Only charts built on it carry a badge." | The two charts each get a teal round "CERTIFIED" badge with a tick (eases in 0.5 s); bars cross-fade (0.7 s) to teal, same heights; counter cross-fades to "MATCH" with a tick; beside them a third, smaller revenue chart with its own card "QUERY C", no badge, label "NO BADGE: NOT BUILT ON IT" | how | N |
| 15 | 39.8-41.4 | "So, what we learned:" | Card "WHAT WE LEARNED", two mini panels: "BEFORE" (grey bars at different heights, counter "REVENUE NUMBERS: 2"), "NOW" (teal bars, badges, counter "REVENUE NUMBERS: MATCH" tick): the same states and labels as shots 9 and 14 (L38); grows slowly from its first frame (L23) | payoff | O |
| 16 | 41.4-42.8 | "like the marble copies," | The marble shelf "MÈTRE" at the top of the takeaway card, labelled "MARBLE COPIES", "FRENCH FOR METER" under it | payoff | P |
| 17 | 42.8-46.4 | "the badge marks revenue charts built on your data team's query." | Line one off-white "THE BADGE MARKS REVENUE CHARTS", line two amber "BUILT ON YOUR DATA TEAM'S QUERY", a teal badge beside (one entrance); slow push | payoff | Q |
| 18 | 47.8-51.4 | "Want more? Subscribe, and comment what we should explain next." | Red "SUBSCRIBE" button and a comment button; nothing under them (L24) | close | R |

## The parts, in one line each
- Charts: our example's two revenue charts (invented, "OUR EXAMPLE").
- Query cards: the query Claude writes for each chart, "code saying what it counts" (row 4).
- CERTIFIED stamp and card: "the official queries your data team has approved" (row 5), in beta (row 3).
- CAN REUSE: "Claude can reuse them when it builds new dashboards" (row 5).
- Badge: "Charts built on certified queries carry a badge" (row 5); QUERY C, no badge (rows 5, 7c). Clicking a number to check it (row 5): description only (gate round 1 M2).
- Official metre and marble shelves: rows S3, S4, S4b.
