# Beats: gemini-api-mid-conversation-rules (workflow step 3)

Written 2026-12-11 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"Gemini API Mid-Conversation Instructions: Rules at Turn 40"** + thumbnail **"LEARN GEMINI API MID-CONVERSATION INSTRUCTIONS IN 60 SECONDS"**.
The story: Congress put the Constitution's amendments at the end not woven into the text (`research.md` S1-S6; the vote's date and chamber stay in `research.md`, gate round 1 M2).
Spoken text: `script.md`; as the voice says it: `film/script.txt`. Times are estimates; the renderer re-times every cut to the real `vo_lines.json`.

## Word table (budget written before the body; then `awk 'NF{print NF}' film/script.txt` pasted; after gate round 2)
| Beat | Line | Budget | Words |
|---|---|---|---|
| hook | 1 | 20 | 20 |
| turn | 2 | 5 | 5 |
| before + now (story) | 3 | 18 | 13 |
| before (tech, our example) | 4 | 24 | 29 |
| now (tech) | 5 | 24 | 31 |
| takeaway | 6 | 20 | 22 |
| close | 7 | 10 | 10 |
| sum | | 121 | 130 |
```
$ awk 'NF{print NF}' film/script.txt
20
5
13
29
31
22
10
$ wc -w film/script.txt
130 film/script.txt
```
Gate round 1 moved words: M1 added the kind word "Google's developer tool" to line 1 (paid by "give your agent a rule" -> "change agent rules" and "but" cut, so line 1 stays at 20); M2 cut line 3's "In seventeen eighty nine, the House" for "Congress" and paid line 4's "you had to" and present tense; M3 split line 5 and credited Google. Gate round 2: M1 "our" for the takeaway's example (0 words), M2 "the rule" for the pronoun after the split (+1). 130 is inside the gate's 5% (131).

## Hooks
Scored with `python3 .claude/skills/yt-script/hookscore.py` (digits in `hooks.txt`, L33). Each draft ticked for the four groups before scoring: "you"/"your" in the first 6 words, a digit, a stakes word (cost, never), a curiosity word (but, why).

### 1 (chosen, after gate round 1) 59 WORKABLE as written with the digit
"Gemini API mid-conversation instructions, Google's developer tool: you change agent rules at turn 40: why no reread cost?" (The Question). 20 spoken words ("A P I" = 3).
Why below 72: gate round 1 M1 (L67) requires the maker and kind word in line 1 right after the topic's full name, which puts "you" at word 8, past the scorer's first six (ADDRESS 46); the 20-word cap (L46) leaves no room to move it. The round-1 hook (below) scored 72 before the kind word.
Panel: the title card, then the agent's chat with 40 turn bubbles and the card "CHANGE AGENT RULES" at turn 40, "REREAD COST?" over the stack.
3-second test: a viewer hears they can change an agent's rules late in a chat and wonders why there is no reread cost.

### 2 (round 1, before the gate) 72 STRONG
"Gemini API mid-conversation instructions: you give your agent a rule at turn 40, but why no reread cost?" No maker or kind word (gate round 1 M1).

### All drafts scored
| Score | Hook | Note |
|---|---|---|
| 72 | ... instructions: you give your agent a rule at turn 40, but why no reread cost? | round 1; no kind word (M1) |
| 72 | ... instructions: you add a rule at turn 40, but why doesn't it cost you a reread? | 21 words |
| 70 | ... instructions: give your agent a rule at turn 40, but why no reread cost? | |
| 69 | ... instructions: you change your agent's rules at turn 40, but never pay to reread it all? | "never pay" overclaims row 15 (cached-token rates are paid) |
| 61 | ... instructions, Google's developer tool: you add a rule at turn 40, but why no reread cost? | 21 words |
| 59 | ... instructions, Google's developer tool: you change agent rules at turn 40: why no reread cost? | chosen |
| 57 | ... instructions: you change an agent's rules at turn 40, but it won't cost a full reread. | no question |

## Shots (about 2-3 s each; times estimated; costume: a tricorn hat on the mascot in the story shots)
Palette (`docs/brand.md`): ground dusk `#120C22`-`#2A1C46`, amber `#FFC66E` accents, teal `#2DB2AE` new parts, off-white `#F8E9CC` text outlined `#120A1C`; red `#E4493F` only on the sticker and Subscribe. The parchment is off-white; the agent is a robot with a screen for a head (teal).
| # | Time | Spoken (part) | ON SCREEN | Purpose |
|---|---|---|---|---|
| 0 | 0.0-3.0 | "Gemini A P I mid-conversation instructions, Google's developer tool:" | Title card: "GEMINI API" off-white, "MID-CONVERSATION INSTRUCTIONS" huge amber, red sticker "IN 60 SECONDS" | hook |
| 1 | 3.0-5.2 | "you change agent rules at turn forty:" | Chat column: robot agent at the top, a tall stack of small turn bubbles; label "TURN 40" on the last; card "CHANGE AGENT RULES" eases in beside it (0.5 s) | hook |
| 2 | 5.0-7.0 | "why no reread cost?" | A big amber "?" over the stack and the label "REREAD COST?" | hook |
| 3 | 7.0-9.0 | "Here's why, with the Constitution." | Mascot in a tricorn hat holding a parchment "THE CONSTITUTION" | turn |
| 4 | 9.4-11.0 | "Congress put amendments" | Parchment with lines of text; header "CONGRESS"; a new sheet "AMENDMENT" | before (story) |
| 5 | 11.6-13.4 | "at the end, not woven in:" | Left: the sheet tucked into the middle of the text, faded and crossed with an amber X, label "NOT WOVEN IN"; right: the sheet attached under the parchment, teal, label "AT THE END" | before/now (story) |
| 6 | 13.4-15.4 | "the original stays whole." | The parchment's text glows softly, unchanged; amendment below; label "THE ORIGINAL STAYS WHOLE" | now (story) |
| 7 | 16.8-19.4 | "Our example: turn forty, refunds pause." | Chat column again; card "OUR EXAMPLE: TURN 40, REFUNDS PAUSE"; the opening block at the top labelled "OPENING RULES" | before (tech) |
| 8 | 19.4-22.4 | "Until now, you had to weave that into the opening rules: the start changes," | Tag "UNTIL NOW"; the "REFUNDS PAUSE" card moves (on a cut) into the opening block, which turns amber; label "THE START CHANGES" | before (tech) |
| 9 | 22.4-25.0 | "so forty turns get reread:" | A scan line sweeps down all 40 turn bubbles, each lighting amber; meter "TURNS REREAD · OUR EXAMPLE" counts 0 -> 40 with the sweep | before (tech) |
| 10 | 25.0-27.0 | "more cost, more waiting." | Two chips under the meter: coins "MORE COST", a clock "MORE WAITING" | before (tech) |
| 11 | 28.4-31.0 | "Now, in preview, your system input step adds the rule" | Tag "NOW · IN PREVIEW" with "IN PREVIEW: STILL A BETA" under it; fresh chat, opening block teal; a teal card "SYSTEM INPUT STEP: REFUNDS PAUSE" | now (tech) |
| 12 | 31.0-33.2 | "at the end, like an amendment." | The card attaches at the bottom of the stack, after turn 40; a small parchment icon with its amendment beside it, label "LIKE AN AMENDMENT" | now (tech) |
| 13 | 33.2-35.4 | "The start stays whole: earlier turns aren't reread." | Opening block glows unchanged, label "THE START STAYS WHOLE"; meter "TURNS REREAD · OUR EXAMPLE" stays at 0; label "EARLIER TURNS AREN'T REREAD" | now (tech) |
| 14 | 35.4-37.4 | "Google says the rule keeps full weight." | The step card and the opening block get the same teal border and weight icon (a seal); label "GOOGLE SAYS THE RULE KEEPS FULL WEIGHT" | now (tech) |
| 15 | 37.4-39.6 | (pause) | Analogy stop in the story's picture: parchment with its amendment beside the chat; heading "UNLIKE THE CONSTITUTION:" over "EARLIER TURNS AREN'T REREAD"; the chat beside it keeps the meter at 0, the parchment has none (gate round 1 S1) | now (tech) |
| 16 | 39.6-42.4 | "So, what we learned: until now, our turn-forty rule meant a forty-turn reread;" | WHAT WE LEARNED split: BEFORE mini panel (shot 9's picture: woven-in rule, meter 40, "TURNS REREAD · OUR EXAMPLE") | payoff |
| 17 | 42.4-45.4 | "now it's an amendment at the end, in preview." | NOW mini panel (shot 13's picture: step at the end, meter 0); takeaway card "UNTIL NOW, OUR TURN-40 RULE MEANT A 40-TURN REREAD" / amber "NOW IT'S AN AMENDMENT AT THE END, IN PREVIEW" | payoff |
| 18 | 46.8-50.0 | "Want more? Subscribe, and comment what we should explain next." | Red Subscribe button and a comment button; nothing under them (L24) | close |

## On-screen words and their sources
| Words | Source |
|---|---|
| "GEMINI API", "MID-CONVERSATION INSTRUCTIONS" | `research.md` rows 1, 18; "Google's developer tool": row 20 |
| "CHANGE AGENT RULES" | row 3 ("rules, permissions and available tools change") |
| "IN PREVIEW: STILL A BETA" | row 19 |
| "GOOGLE SAYS THE RULE KEEPS FULL WEIGHT" | row 8 |
| "TURN 40", "OUR EXAMPLE: TURN 40, REFUNDS PAUSE" | our example (40); refunds paused: row 14 |
| "REREAD COST?", "TURNS REREAD · OUR EXAMPLE", "MORE COST", "MORE WAITING" | rows 2, 5 ("adding cost and latency") |
| "CONGRESS", "AMENDMENT", "NOT WOVEN IN", "AT THE END", "THE ORIGINAL STAYS WHOLE" | S1-S4, S6 |
| "OPENING RULES", "THE START CHANGES", "THE START STAYS WHOLE" | rows 9, 10 |
| "UNTIL NOW" | row 4 |
| "NOW · IN PREVIEW", "SYSTEM INPUT STEP: REFUNDS PAUSE", "LIKE AN AMENDMENT" | rows 1, 7, 14 |
| "EARLIER TURNS AREN'T REREAD" | rows 2, 8, 9 |
| "UNLIKE THE CONSTITUTION:" | `research.md` "Where the analogy stops" 1 |
