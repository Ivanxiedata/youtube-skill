# Beats: chatgpt-skydive-live-screen (workflow step 3)

Written 2026-12-16 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"ChatGPT Skydive: Steer It on Your Mac Mid-Task (2026)"** (judge round 1 M2) + thumbnail **"LEARN OPENAI'S SKYDIVE IN 60 SECONDS"**.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. Every claim traces to `research.md` / `brief.json`. The renderer times every cut from the real `vo_lines.json`.

## Per-beat word table (written before any body line, L21; sum target 115-120, cap 125; spoken counts are `awk 'NF{print NF}' film/script.txt`)
| Line | Beat | Budget | Spoken words |
|---|---|---|---|
| 1 | hook (maker, name, kind word, the live view, you steer) | 15 | 14 |
| 2 | turn ("Here's how, with a Mars rover.") + story before (too far to joystick, drives then photographs for the next plan) | 21 | 21 |
| 3 | tech before (OpenAI's loop: act, screenshot; "past computer use agents") | 14 | 14 |
| 4 | misconception + now (must stop to look; watches live, even mid-click) + steer mid-task + OpenAI's chart example | 25 | 25 |
| 5 | proof (two minutes vs eleven before, desktop test, similar accuracy) | 17 | 17 |
| 6 | takeaway (before word, story, the chart) | 20 | 20 |
| 7 | close | 10 | 10 |
| | **total** (`wc -w film/script.txt`) | 122 | 121 |

History: the gate passed at 131 words (9 lines); the draft voicing ran 63.2 s, and the claim check ruled 15 rows narrower; the claim-fix pass cut the plans line (now in the description), renamed the before, and replaced "so you steer" with "and you steer". Judge round 1 (`evaluation_round1.md`) then asked for "computer use" back in the before's name (M6), the chart in the conclusion (M5) and 1.3 s beat holds (M10); paid for by "as you steer it" in line 1, "Mars is too far to joystick it", "photographs", and dropping "with words" (the joystick shrinking into the speech bubble still draws that stop).

## The flow (lesson L25)
- **The story (`research.md` S1-S4):** Mars is too far for NASA to steer a rover live ("joy-sticking" is impossible); the rover drives a planned route, then photographs for the next plan.
- **One example from first beat to last:** OpenAI's own example (row 9), a chart on a slide; mid-task you say "legend on the right".
- **The meter** counts OpenAI's unit, minutes per task on its desktop task test (row 8): amber 11 "BEFORE", teal 2 "SKYDIVE", with the chip "SIMILAR ACCURACY". The before scene shows the loop (act, screenshot) on the same chart, with no counter (L71).
- **The how on one scene that grows:** the slide chart on a Mac screen -> the loop (act, screenshot, act) -> the live video ribbon from the screen to the AI -> the legend moving right while it works.
- **The proof** is OpenAI's own number (row 8), said with "OpenAI says".
- **Where the story stops** (`research.md` stop 1): with a joystick you drive; with Skydive it clicks and you speak: the joystick in the mascot's hand shrinks away and a speech bubble takes its place (shot 12).
- **Colours** (`docs/brand.md`): ground dusk purple; amber for the before tab, the topic and the 11 bar; teal for Skydive, its cursor, the live ribbon and the 2 bar; Mars ground a dim rust drawn from the palette's amber at low alpha; red only on the sticker and Subscribe.
- **Costume:** the mascot wears a mission-control headset (a NASA flight controller's), the same face and coral hoodie.

## Hooks
Read `hookscore.py`'s lists first (L33): you (first 6 words), a digit, stakes (before, never, stop, cost, risk), curiosity (but, until, before, how, what).
Line 1 opens with the maker and the topic's name as the title card reads ("LEARN OPENAI'S SKYDIVE", L14), then the kind word as an apposition (L67): those 6 words push "you" to word 10.
The spoken hook has no digit (the number belongs to the proof line with its test, L26).

### 1 (chosen) 40 WEAK (formula: the outcome itself)
"OpenAI's Skydive, a ChatGPT Mac feature, watches your screen live as you steer it." (14 spoken words; re-scored after judge round 1: 40)
Scorer groups: you in first 6 ✗ (word 10, after the maker, name and kind word); digit ✗; stakes ✗; curiosity ✗.
Why below 72 (L33, two rounds then stop): the gate passed with "..., so you steer it mid-task" (57); the claim check (row 3) ruled "so" narrower (OpenAI ties steering to low latency); "and"/"as" score 40. "before it's done" variants scored 53 but cost words the 60 s no longer has. Kept for truth and the 3-second test.

### 2 (runner-up) 53 WEAK
"OpenAI's Skydive, a ChatGPT Mac feature, watches your screen live, and you can steer it before it's done."

## Shots
Times come from `vo_lines.json` at build. Shot 0 cuts on the measured pause after "Skydive" inside line 1 (L16); a voice line over about 4 s gets two or three shots (L1). Each beat change holds about 1.5 s while the voice pauses (L94).

| # | Line | Spoken line (part) | ON SCREEN | Purpose |
|---|---|---|---|---|
| 0 | 1a | "OpenAI's Skydive," | Full-screen title card: "LEARN OPENAI'S" small, "SKYDIVE" huge in amber, red tilted sticker "IN 60 SECONDS"; corner tag "Skydive · 60s" | hook |
| 1 | 1b | "a ChatGPT Mac feature," | The mascot (mission-control headset) at a desk with a Mac screen showing a slide with a bar chart and its key below it, tagged "LEGEND"; a teal cursor on the screen; label "SKYDIVE: A CHATGPT MAC FEATURE"; linear push to 1.1 | hook |
| 2 | 1c | "watches your screen live" | Closer on the screen: a teal "LIVE" dot pulses in its corner; a teal ribbon runs from the screen to a small AI (a screen for a head) beside it, tagged "SKYDIVE" in teal; label "WATCHES YOUR SCREEN LIVE"; push to 1.1 | hook |
| 3 | 1d | "as you steer it." | Cut: the mascot at the desk points at the screen while the teal cursor drags the chart's legend a little (the live ribbon still flowing); label "AS YOU STEER IT" | hook |
| 4 | 2a | "Here's how, with a Mars rover." | Cut: the card "HERE'S HOW, WITH A MARS ROVER" over rust Mars ground with the rover small at the bottom; push to 1.1 | turn |
| 5 | 2b | "Mars is too far" | Cut: Earth small at the top left, Mars at the bottom right, a long dotted signal line between them with a dot crawling along it slowly; label "MARS IS TOO FAR" (row S1) | before (story) |
| 6 | 2c | "to joystick it." | Cut: Mars ground with the six-wheeled rover; on the left an Earth control desk where the mascot holds a joystick, a soft "X" over the joystick's cable; label "TOO FAR TO JOYSTICK IT" (row S1) | before (story) |
| 7 | 2d | "It drives, then photographs for the next plan." | Cut: the rover rolls a short way along a dotted route and stops; its mast camera flashes; a photo card flies up to the mascot at the Earth desk, he draws the next short route, and it flies back to the rover; label "IT DRIVES, THEN PHOTOGRAPHS FOR THE NEXT PLAN" (rows S2-S4) | before (story) |
| 8 | 3a | "OpenAI says past computer use agents looped:" | Cut: amber tab "BEFORE: PAST COMPUTER USE AGENTS"; the slide chart on the Mac screen; an amber loop arrow around it; label "OPENAI SAYS: THEY LOOPED" (row 5) | before |
| 9 | 3b | "act, then screenshot to see what happened." | The amber cursor clicks the chart and the chip "ACT" lights on the same frame as the click; then the screen freezes into a white-edged snapshot that flies to a second small AI drawn in amber, tagged "PAST COMPUTER USE AGENT", and the chip "SCREENSHOT" lights on the frame the snapshot leaves (ACT dims then); then "ACT" again with the next click (rows 5, L34, L116, L123) | before |
| 10 | 4a | "You'd think Skydive must stop to look," | Cut: the card "SKYDIVE MUST STOP TO LOOK?" over the dimmed screen; push 1.03 | misconception |
| 11 | 4b | "but OpenAI says Skydive watches live, even mid-click." | Cut: teal tab "NOW: SKYDIVE"; the same chart; the teal ribbon flows continuously from the screen to the teal AI tagged "SKYDIVE" while the teal cursor clicks; label "OPENAI SAYS: WATCHES LIVE, EVEN MID-CLICK" (row 6) | now |
| 12 | 4c | "Like a joystick, you steer mid-task:" | Cut: split frame: top, the mascot steers a rover on Earth ground live with a joystick, the rover turning as he moves it; bottom, the chart with the teal cursor at its legend; label "LIKE A JOYSTICK: STEER MID-TASK" | now |
| 13 | 4d | ""legend on the right."" | Cut: the mascot's joystick shrinks away in his hand and a speech bubble "LEGEND ON THE RIGHT" from the mascot grows in its place (scale only, drawn at full alpha); the legend slides to the right of the chart while the cursor works (row 9, stop 1: with Skydive you speak, it clicks) | now / stop |
| 14 | 5a | "OpenAI says a desktop test task took Skydive about two minutes," | Cut: meter "MINUTES A DESKTOP TEST TASK"; the teal bar "SKYDIVE" grows to "ABOUT 2"; "OPENAI SAYS" over it (rows 7, 8) | proof |
| 15 | 5b | "versus eleven before, at similar accuracy." | The amber bar "BEFORE" grows to "11" beside it; the chip "SIMILAR ACCURACY" eases in under both (row 8) | proof |
| 16 | 6a | "So, what we learned:" | Cut: "WHAT WE LEARNED" card eases in over the rover scene (linear push 1.03) | payoff |
| 17 | 6b | "before, agents stopped to look, like the rover;" | Mini panel "BEFORE, LIKE THE ROVER: COMPUTER USE AGENTS": the rover's photo card beside the screen's snapshot flying to the amber "PAST COMPUTER USE AGENT" figure, the "ACT" and "SCREENSHOT" chips, the amber loop arrow (the same state as shots 7 and 9) | payoff |
| 18 | 6c | "Skydive watches live as you steer the chart." | The BEFORE panel stays, smaller, above a mini panel "NOW: SKYDIVE": the teal ribbon to the teal AI tagged "SKYDIVE", the mascot's bubble "LEGEND ON THE RIGHT" and the chart with its legend on the right (same state as shot 13's end); takeaway card: "SKYDIVE WATCHES LIVE," / amber "AS YOU STEER THE CHART" | payoff |
| 19 | 7a | "Want more?" | The mascot (headset) waves | close |
| 20 | 7b | "Subscribe, and comment what we should explain next." | Red Subscribe button and a comment button grow in (button and text at full alpha; text never under 44 px); nothing under them (L24) | close |
