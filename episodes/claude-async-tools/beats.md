# Beats: claude-async-tools (workflow step 3)

Written 2026-12-13 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"Claude Async Tools 2026: Like a Restaurant Pager for Agents"** + thumbnail **"LEARN CLAUDE'S ASYNC TOOLS IN 60 SECONDS"**. The hook (after gate round 1: "Anthropic's developer A P I", L67) sells the viewer's moment (Claude answers you while a slow test runs, if your app allows); the tech (the app's "still running" result) comes after, as the how. Every claim traces to `research.md` / `brief.json`.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. The renderer times every cut from the real `vo_lines.json` and the measured pauses; the film ends at 60.0 s at most.

**The story everyone knows (lesson L3, gate G13): waiting for a table at a busy restaurant** (`research.md` rows S1-S4). Before: your name goes on a list and you wait by the host's stand to hear it called (S2, S3). Now: many restaurants hand you a pager that buzzes when your table is free, so you can wait anywhere (S1).
The mascot is the diner (an amber pager clipped to his hoodie). Claude is a robot with a teal screen for a head (visibly AI, casting rule). The host stand is "YOUR APP"; the test machine is the slow tool (Anthropic's own example, a 20-minute test, row 4).
Where it stops (`research.md` stops 1-3, drawn or said, L101): a fake result can fool Claude (said, shot 11, rows 20, 20b); your app does the tracking (the stand labelled "YOUR APP", shots 3, 8, rows 17, 17b); Claude keeps working, not only waiting (shot 10). "Only slow tools" is in the narrowing list, carried by "a twenty-minute code test".

The flow the owner chose (lesson L25): **one counted example, Anthropic's own: one 20-minute code test** (rows 4, 10; "TOOL: ANTHROPIC'S 20-MINUTE CODE TEST" on its first card, "ANTHROPIC'S 20-MINUTE CODE TEST" on the recap) and your question during it (row 10), from the hook to the close;
a **meter "CLAUDE WAITS"** that fills over the whole 20 minutes in BEFORE and stays almost empty in NOW, beside the same test bar filling to "20 MIN"; it counts minutes, the maker's unit for the example ("20-minute", L84); the chip's state ("CLAUDE WAITS" / "ANSWERING YOU") is tied to its own bubble's drawing, never to the BEFORE/NOW tab (L34);
**the how on one desk that grows** (robot + test machine -> the stand "YOUR APP" -> the pager "STILL RUNNING" -> the answer bubble -> the RESULT card) with a highlight on what the voice names.

Colours (`docs/brand.md`, lesson L88): ground dusk purple `#120C22` -> `#2A1C46`; the host stand, the test machine body `#2A1C46` with off-white `#F8E9CC` edges; the pager, the test bar's fill and the WAITS meter amber `#FFC66E`; the pager's light, STILL RUNNING, the answer bubble, ANSWERING YOU and the ticks teal `#2DB2AE`; the waiting question bubble and CLAUDE WAITS chip grey `#8C8299`; the FAKE RESULT stamp grey `#8C8299` (never red); text off-white `#F8E9CC` outlined `#120A1C`. Red `#E4493F` only on the "IN 60 SECONDS" sticker and the Subscribe button.
Corner tag: "Claude async tools · 60s", inside the safe area (x 60-918, y 100-1536), at least 44 px (L79).

## Word table (planned per beat before the body; pasted `awk 'NF{print NF}' film/script.txt`)
| beat | line | planned | actual (awk) |
|---|---|---|---|
| hook | 1 | 19 | 20 |
| story before | 2 | 12 | 13 |
| tech before + misconception | 3 | 17 | 20 |
| story now | 4 | 12 | 12 |
| tech now | 5 | 17 | 16 |
| where the story stops | 6 | 12 | 11 |
| takeaway | 7 | 25 | 28 |
| close | 8 | 10 | 10 |
| total (`wc -w film/script.txt`) | | 124 | 130 (gate round 1: +1 line 1, +3 line 3, -1 line 6, +2 line 7; round 2: +1 line 7 "code"; line 1 "before ... test ends" -> "during ... code test", net 0; 4% over 125, inside the critic's 5%; round 2's should-fix S1, +3 words, left open: 133 would be 6.4% over) |

Draft voicing 1 (Sonnet subagent, `$RUNNER_TEMP/claude-async-tools/draft1/`, 124 words): last line ends 51.48 s; line 1 is 7.05 s (under 7.5 s, L46). Line 1 gained "developer" and "Anthropic's" for "Claude's" in gate round 1: re-timed in draft 2 before the full voicing.

## Hooks
Written after reading `hookscore.py`'s word lists (lesson L33). Every one opens with the topic's name (lesson L14), with the maker's product and the condition in the same sentence (L67, L26). Four-group ticks (you in the first 6 words / a digit / a stakes word / a curiosity word) beside each.

### 1 (chosen) 46 WEAK (formula: none matched; re-scored after gate round 2)
"Async tools in Anthropic's developer A P I: Claude answers you during a 20-minute code test, if your app allows." (20 by `wc -w`; round-1 draft "Async tools in Claude's A P I: Claude answers you before a 20-minute test ends, ..." scored 58, voiced 7.05 s; round 2 put "code test" in it, which cost "before ... ends")
Ticks: you in first 6 words: no (the topic name and "in Anthropic's developer A P I" fill words 1-8, L14/L67) / digit: yes (20) / stakes: no / curiosity: no.
Why under 72 (should-fix, written down per L33): gate round 2 (M1) asked for "code test" in line 1 at net 0 words, which replaced "before ... ends" (the stakes and curiosity word); "before a twenty-minute code test ends" makes line 1 21 words, over the cap of 20 (L46). Before that: the topic's name first, the product it lives in and the condition "if your app allows" take 11 of the 20-word cap, so "you" cannot sit in the first six words; "but only if your app allows" scored 66 but made line 1 22 spoken words (over 20, L46).
3-second test: someone who knows no AI tech hears "Claude can answer me while a long test runs, if the app lets it". No architecture word; it ends on the outcome, not "but how?" (L31); the 20-minute test is Anthropic's own example (row 4).
Panels: title card; the robot "CLAUDE" at its desk answering the mascot's question while the "TOOL: ANTHROPIC'S 20-MINUTE CODE TEST" bar fills; "IF YOUR APP ALLOWS".

### 2 (runner-up) 66 WORKABLE
"Async tools in Anthropic's developer A P I: Claude answers you before a 20-minute code test ends, but only if your app allows." (24 spoken words: over the 20-word cap, L46)
Ticks: you in first 6: no / digit: yes / stakes: yes / curiosity: yes ("before", "but").

## Shots (one per `viewer.md` item; PLACE letters: a new letter after every cut, L47)
| # | time (draft voice) | spoken line (span) | ON SCREEN | purpose | place |
|---|---|---|---|---|---|
| 1 | 0.0-3.0 | "Async tools in Anthropic's developer A P I:" | Title card from frame 0: "LEARN CLAUDE'S", amber "ASYNC TOOLS", red sticker "IN 60 SECONDS"; cut on the measured pause after "A P I" (L16) | hook | A |
| 2 | 2.6-5.6 | "Claude answers you during a twenty-minute code test," | Robot "CLAUDE" at desk; test machine "TOOL: ANTHROPIC'S 20-MINUTE CODE TEST", bar filling; mascot's "?" bubble, robot's teal answer bubble; push to 1.1 | hook | B |
| 3 | 5.6-7.6 | "if your app allows." | Box "YOUR APP" with a teal tick, "IF YOUR APP ALLOWS" | hook | C |
| 4 | 7.6-11.9 | "At a restaurant, you wait by the host's stand to hear your name." | Restaurant entrance; host stand with a name list; mascot leaning in, hand at ear; bench and street behind; "WAIT BY THE STAND"; push to 1.1 | story before | D |
| 5 | 11.9-14.5 | "You'd think Claude answers you while a tool runs." | Robot by the test machine, thought bubble of it answering a speech bubble; "YOU'D THINK: CLAUDE ANSWERS YOU" | misconception | E |
| 6 | 14.5-19.5 | "Anthropic says ordinary tool calls get one result, so Claude waits." | Tab "BEFORE: ORDINARY TOOL CALLS"; one arrow "ONE RESULT" from the machine to the robot; robot still; bar to "20 MIN"; question bubble grey, chip "CLAUDE WAITS"; meter "CLAUDE WAITS" fills; split at "so" into two shots (L1) | before | F, F2 |
| 7 | 19.0-23.7 | "Now a pager lets you wait anywhere until your table is free." | Host hands mascot a pager; he sits on the bench; pager lights teal and buzzes; "WAIT ANYWHERE" | story now | G |
| 8 | 23.7-26.0 | "Async tools are Claude's pager:" | Tab "NOW: ASYNC TOOLS"; stand "YOUR APP" hands the robot a pager | now | H |
| 9 | 26.0-28.0 | "your app says still running;" | Pager screen "STILL RUNNING"; test bar keeps filling | now | I |
| 10 | 28.0-30.8 | "Claude keeps working and answering you." | Robot works and answers; chip "ANSWERING YOU"; meter stays near empty while the bar fills; pager buzzes, "RESULT" card arrives | now | J |
| 11 | 30.8-36.0 | "Unlike a pager, a fake result can fool Claude, Anthropic warns." | Card "UNLIKE A PAGER:"; real "RESULT" card beside a look-alike card in an email stamped "FAKE RESULT"; robot with a "?"; "CAN FOOL CLAUDE" | where it stops | K |
| 12 | 36.4-38.6 | "So, what we learned:" | Card "WHAT WE LEARNED", "ANTHROPIC'S 20-MINUTE CODE TEST", two mini panels (left: chip "CLAUDE WAITS"; right: chip "ANSWERING YOU", L38) | takeaway | L |
| 13 | 38.6-47.0 | "as before, ordinary tool calls keep Claude by the stand through Anthropic's twenty-minute code test. ... if your app allows." | Left panel lights: "AS BEFORE, ORDINARY TOOL CALLS KEEP CLAUDE BY THE STAND"; then right lights: "ASYNC TOOLS ARE ITS PAGER, IF YOUR APP ALLOWS"; two shots, cut at the full stop (L1) | takeaway | M, N |
| 14 | 47.0-end | "Want more? Subscribe, and comment what we should explain next." | Red SUBSCRIBE button, comment button; nothing under them (L24) | close | O |
