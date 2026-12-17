# Beats: chatgpt-voice-gpt-live (workflow step 3)

Written 2026-12-17 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"ChatGPT's GPT-Live: Why You Can Pause Mid-Request (2026)"** + thumbnail **"LEARN OPENAI'S GPT-LIVE IN 60 SECONDS"**.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. Every claim traces to `research.md` / `brief.json`. The renderer times every cut from the real `vo_lines.json`.

## Per-beat word table (written before any body line, L21; sum target 115-120, cap 125)
| Line | Beat | Budget | Spoken words (`awk 'NF{print NF}' film/script.txt`) |
|---|---|---|---|
| 1 | hook (maker, name, kind word, listens while it talks, you can pause) | 19 | 16 |
| 2 | turn + story before (walkie-talkie: one person at a time; "over" means "your turn") | 16 | 14 |
| 3 | tech before (OpenAI says Advanced Voice, kind word, works in turns, silence is its "over") | 16 | 15 |
| 4 | our example before ("plan dinner", pause, it can answer before "no nuts") | 13 | 12 |
| 5 | misconception + now (G P T Live takes silence as "over"? OpenAI says G P T Live, like a phone, listens while it talks, deciding to wait for "no nuts") | 24 | 29 |
| 6 | takeaway (walkie-talkie: Advanced Voice; phone: G P T Live, "no nuts"; "OpenAI says" on both sides, L69; "older" on the before side) | 22 | 29 |
| 7 | close | 10 | 10 |
| | **total** (`wc -w film/script.txt`) | 120 | 125 |

History: draft 1 had 124 words; its Sonnet draft voicing (`$RUNNER_TEMP/chatgpt-voice-gpt-live/draft1`) ran 55.58 s with 0.95 s beat gaps and line 1 took 9.13 s (over 7.5 s, L46). Line 1 was cut from 20 to 16 words ("keeps listening" -> "listens", "pause before you finish" -> "pause"); line 2 lost "and"; line 5 took "listens while it talks" so one act keeps one verb (L76). Then the takeaway took "OpenAI says" after each claim (L69, L66: +4), paid in part by "too" in line 5 (-1). Gate round 1 (`gate_round1.md`, 6 must-fix): line 5's belief became "takes silence as "over"" and its reason "deciding to wait" (M1, +2), the takeaway took "older" (M2, +1), paid by "talks" in line 2 and "and" in line 4 (-2; the critic's payment cut the turn sentence, which evaluator row 8 forbids). Gate round 2 (`gate_round2.md`, 2 must-fix): line 5's "like a phone" moved before "listens while it talks", so "deciding" follows "it talks" (M1, net 0); shots 13-14 swapped.

## The flow (lesson L25)
- **The story (`research.md` S1, S3, S4):** a walkie-talkie: one person at a time, and "over" means "your turn"; a phone call: both talk and are heard at once.
- **One example from first beat to last (our example, invented):** you say "plan dinner", pause to think, then "no nuts". Drawn as two chips, "PLAN DINNER" and "NO NUTS": before, the amber answer starts before "NO NUTS" arrives (no tick for it); now, the teal figure waits and both chips get a teal tick.
- **No meter:** the sources give no number about pauses (L71, L84: no invented number on screen); the two chips are the count the example carries.
- **The how on one scene that grows:** the person and the screen-headed figure; the turn row (YOU, ADVANCED VOICE, YOU); the silence bubble turning into the "OVER" stamp; then the teal figure's lit ear while it talks; the phone line.
- **Where the story stops** (`research.md` stops 1-2): stop 1 in shot 9 (the walkie-talkie person says "OVER" out loud; the amber figure turns a silent bubble into "OVER"); stop 2 in shots 13 and 15 (the other end of the phone line is the screen-headed figure, not a person; label "UNLIKE A PHONE: GPT-LIVE, DECIDING TO WAIT FOR "NO NUTS"").
- **Colours** (`docs/brand.md`): ground dusk purple; amber for the BEFORE tab, Advanced Voice's figure and its answer bubble, the topic; teal for GPT-Live, its ear, waves and ticks; the mascot's coral hoodie and the "YOU" block in coral; walkie-talkies drawn in the outline dark #120A1C with an amber antenna light; red only on the sticker and Subscribe.
- **Costume:** a ranger hat (walkie-talkies are what park rangers carry), same face and coral hoodie.

## Hooks
Read `hookscore.py`'s lists first (L33): you (first 6 words), a digit, stakes (lose, cost, risk, before, stop, never ...), curiosity (but, until, before, how, what ...).
Line 1 opens with the maker and the topic's name as the title card reads ("LEARN OPENAI'S GPT-LIVE", L14), then the kind word as an apposition (L67): those 8 spoken words ("OpenAI's G P T Live, ChatGPT's voice model") push "you" to word 13. No digit: the topic has no number of its own.

### 1 (chosen) 37 WEAK (formula: the outcome itself)
"OpenAI's G P T Live, ChatGPT's voice model, listens while it talks, so you can pause." (16 spoken words)
Scorer groups: you in first 6 ✗ (word 13); digit ✗; stakes ✗; curiosity ✗.
Why below 72 (L33, two scoring rounds then stop, hooks in `$RUNNER_TEMP/chatgpt-voice-gpt-live/hooks*.txt`): the best, "... listens while it talks, so you can pause before you finish." (19 words, 53), and the 20-word "... keeps listening while it talks, so you can pause before you finish." (56) ran line 1 to 9.13 s in the draft voicing (L46: 7.5 s cap). Kept for time and the 3-second test.

### 2 (runner-up) 41 WEAK
"OpenAI's G P T Live, ChatGPT's voice model, listens while it talks, so you can stop to think." (18 words; over the line-1 time budget)

## Shots
Times come from `vo_lines.json` at build. Shot 0 cuts on the measured pause after "Live," inside line 1 (L16); a voice line over about 4 s gets two or three shots (L1). Each beat change holds about 1.4 s while the voice pauses (L94).

| # | Line | Spoken line (part) | ON SCREEN | Purpose |
|---|---|---|---|---|
| 0 | 1a | "OpenAI's G P T Live," | Full-screen title card: "LEARN OPENAI'S" small, "GPT-LIVE" huge in amber, red tilted sticker "IN 60 SECONDS"; corner tag "GPT-Live · 60s" | hook |
| 1 | 1b | "ChatGPT's voice model," | The mascot (ranger hat) holds a phone to his ear; beside him a small figure with a screen for a head, tagged in teal "GPT-LIVE: CHATGPT'S VOICE MODEL"; linear push to 1.1 (rows 2, 5) | hook |
| 2 | 1c | "listens while it talks," | Teal waves flow from the figure to the mascot while the mascot's coral waves flow into it; its ear glows teal; label "LISTENS WHILE IT TALKS" (row 5) | hook |
| 3 | 1d | "so you can pause." | The mascot looks up with a thought cloud "..."; the figure's ear stays lit and its waves stop; label "SO YOU CAN PAUSE" (row 10) | hook |
| 4 | 2a | "Here's how, with a walkie-talkie:" | Cut: card "HERE'S HOW, WITH A WALKIE-TALKIE" with a big walkie-talkie drawing; push to 1.1 | turn |
| 5 | 2b | "one person at a time." | Cut: two people with walkie-talkies; the left holds the button, waves flow one way to the right one, who listens; label "ONE PERSON AT A TIME" (row S1) | before (story) |
| 6 | 2c | ""Over" means "your turn."" | The left one's bubble "OVER"; he lets go of the button; an arrow passes to the right one, who talks back; label ""OVER" MEANS "YOUR TURN"" (row S3) | before (story) |
| 7 | 3a | "OpenAI says Advanced Voice, ChatGPT's older voice model," | Cut: amber tab "BEFORE: ADVANCED VOICE"; the mascot with his phone and a screen-headed figure drawn in amber, tagged "ADVANCED VOICE: CHATGPT'S OLDER VOICE MODEL"; "OPENAI SAYS" over them (row 6) | before |
| 8 | 3b | "works in turns:" | A row of turn blocks fills in left to right: coral "YOU", amber "ADVANCED VOICE", coral "YOU", never two at once; label "WORKS IN TURNS" (rows 6, 7) | before |
| 9 | 3c | "silence is its "over."" | The mascot stops talking: an empty dotted bubble floats to the amber figure and turns into a stamp "OVER" as it arrives; beside it, the walkie-talkie person says "OVER" out loud; label "UNLIKE A WALKIE-TALKIE: SILENCE IS ITS "OVER"" (row 8, stop 1) | before / stop |
| 10 | 4a | "Our example: "plan dinner," you pause:" | Cut: card "OUR EXAMPLE"; the mascot's chip "PLAN DINNER", then the thought cloud "..." (row 8) | before (example) |
| 11 | 4b | "it can answer before "no nuts."" | The amber figure's answer bubble with a dinner plate starts at once; the mascot's chip "NO NUTS" arrives after the answer has started, and the plate has no "NO NUTS" tick (no cross, no colour change: row 8 says only that it answers early); label "IT CAN ANSWER BEFORE "NO NUTS"" (row 8) | before (example) |
| 12 | 5a | "You'd think G P T Live takes silence as "over."" | Cut: card "GPT-LIVE TAKES SILENCE AS "OVER"?" over the dimmed scene; push 1.03 | misconception |
| 13 | 5b | "OpenAI says G P T Live, like a phone," | Cut: teal tab "NOW: GPT-LIVE"; the mascot on a phone call; the other end of the line is the teal screen-headed figure; waves run both ways along the line at once; label "OPENAI SAYS: LIKE A PHONE" (row S4, stop 2) | now (story) |
| 14 | 5c | "listens while it talks," | Cut: closer on the teal figure: it talks (waves out) while the mascot's waves come in and its ear glows; label "LISTENS WHILE IT TALKS" (rows 5, 9) | now |
| 15 | 5d | "deciding to wait for "no nuts."" | Cut: the example again: "PLAN DINNER", the thought cloud, the teal figure's ear lit and quiet with a teal "WAIT" light over its head; "NO NUTS" arrives, both chips tick teal, then a teal answer bubble with a dinner plate; small at the side, shot 13's phone line drawn plain under "UNLIKE A PHONE:"; over the teal figure "GPT-LIVE, DECIDING TO WAIT FOR "NO NUTS"" (rows 9, 10, stop 2; gate round 3 S1) | now (example) / stop |
| 16 | 6a | "So, what we learned:" | Cut: "WHAT WE LEARNED" card over the walkie-talkie scene (linear push 1.03) | payoff |
| 17 | 6b | "like a walkie-talkie, older Advanced Voice takes silence as "over," OpenAI says." | Mini panel "BEFORE: ADVANCED VOICE, LIKE A WALKIE-TALKIE": the "OVER" walkie-talkie beside the silence bubble turning into the "OVER" stamp, and the "NO NUTS" chip arriving after the amber answer bubble started (shots 6, 9, 11's drawing) | payoff |
| 18 | 6c | "Like a phone, G P T Live waits for "no nuts," OpenAI says." | The BEFORE panel stays, smaller, above a mini panel "NOW: GPT-LIVE, LIKE A PHONE": the phone line with waves both ways, the lit ear, both chips ticked teal (shots 13-15's drawing); takeaway card: "OLDER ADVANCED VOICE TAKES SILENCE AS "OVER," OPENAI SAYS" / amber "GPT-LIVE WAITS FOR "NO NUTS," OPENAI SAYS" (the voice's credit after each claim, gate round 3 M2) | payoff |
| 19 | 7a | "Want more?" | The mascot (ranger hat) waves | close |
| 20 | 7b | "Subscribe," | Red Subscribe button grows in (button by scale; text at full alpha, never under 44 px) | close |
| 21 | 7c | "and comment what we should explain next." | A comment button beside it; nothing under them (L24) | close |
