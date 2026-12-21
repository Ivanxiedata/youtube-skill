# Beats: claude-auto-model-router (workflow step 3)

Written 2026-12-21 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"Claude's Auto Picks 1 of 3 Models From Your First Message"** + thumbnail **"LEARN CLAUDE'S AUTO IN 60 SECONDS"**.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. Every claim traces to `research.md` / `brief.json`. The renderer times every cut from the real `vo_lines.json`.

## Per-beat word table (sum target 115-120, cap 125, gate +5% = 131; spoken counts are `awk 'NF{print NF}' film/script.txt`: 14 6 14 22 17 23 25 10 )
| Line | Beat | Budget | Spoken words |
|---|---|---|---|
| 1 | hook (topic name, maker + kind word "Anthropic's model router", one of three models, from your first message) | 14 | 14 |
| 2 | turn ("A phone help line shows how.") | 6 | 6 |
| 3 | before, story + tech (you pick Haiku, Sonnet or Opus, like pressing one, two or three) | 14 | 14 |
| 4 | now, condition + story (your Claude Enterprise admin, in beta testing; Auto picks like a help line asking how it can help) | 22 | 22 |
| 5 | misconception + correction (must switch mid-chat; Anthropic says generally keeps one model, unless you switch) | 17 | 17 |
| 6 | why + where the story stops (a switch costs more money; unlike a transfer, many callers repeat; the new model, not you, rereads) | 23 | 23 |
| 7 | takeaway, one sentence (story words first; before and now) | 25 | 25 |
| 8 | close | 10 | 10 |
| | **total** (`wc -w film/script.txt`) | 131 | 131 |

Draft voicing (Sonnet worker, 128-word draft, 2026-12-21): voice 52.63 s, line 1 5.02 s; the 130-word script adds about 1 s, so it ends near 56 s with 1.4 s holds.

## The flow (lesson L25)
- **The story (`research.md` S1-S3):** a phone help line. An old phone menu makes you pick ("press 1, press 2"); a newer line asks "How can I help you?" and routes the call; a transfer makes many callers repeat their story.
- **One example from first beat to last:** one chat, drawn as a chat window whose first message bubble (grey lines, no words) is read; its bubbles stack as the chat grows (shots 2, 4, 8, 10, 11, 12, 14, 15).
- **The meter** (shot 12 on): two meters, "KEEPS ONE MODEL" with a short fill and "A SWITCH" filling as the chat moves to a new tile (the base of "costs more money").
- **The how on one scene that grows:** the chat + 3 tiles -> your hand picks a tile -> the AUTO switch on -> Auto's arrow to one tile -> bubbles stack on the same tile -> a switch moves the chat, the meter fills, the reading line sweeps the whole chat.
- **Where the story stops** (`research.md` X1): shot 14, the caller repeating at the second desk beside the new model's reading line sweeping the chat while the narrator stands still; card "UNLIKE A TRANSFER: THE NEW MODEL, NOT YOU, REREADS THE WHOLE CHAT".
- **Colours** (`docs/brand.md`): ground dusk purple; amber for what you pick (your tapped tile, the pressed menu row); teal for Auto, its lit tile, the switch on, the help line's lit desk; off-white text outlined in `#120A1C`; red only on the sticker and Subscribe.
- **Costume:** the mascot wears a phone headset (the story's caller), same face and coral hoodie.
- **Cast:** desk workers are stickmen with the same cream skin tone as the mascot; the admin is a stickman with the same tone; Auto is a figure with a teal screen for a head; the models are tiles, not people.

## Hooks
Read `hookscore.py`'s lists first (L33): you (first 6 words), a digit, stakes (cost, lose, before, never, stop, risk), curiosity (but, why, how, until).
Line 1 opens with the topic's name as the title card reads ("LEARN CLAUDE'S AUTO", L14), then the maker and kind word ("Anthropic's model router", L67), which pushes "your" past word 6.
Two rounds scored, then stopped (L33): the stakes and curiosity forms ("..., but a switch can cost more.") need a third comma or go over 15 words (L46), so the stakes move to lines 5-6.

### 1 (chosen) "Claude's Auto, Anthropic's model router, picks one of three models from your first message." (14 spoken words, 2 commas; formula: the outcome itself)
Scored as spoken (words, not digits): 37 WEAK (`hookscore.py --hook`); kept because L67 (maker and kind word in line 1), L14 (topic first) and L46 (at most 2 commas, under 7.5 s) leave no room for a stakes or curiosity word; the stakes are spoken in line 6 ("a switch costs more money."). Panel: shot 2, Auto reads the first bubble and one of the three tiles lights.
### 2 "Claude's Auto, Anthropic's model router, picks your model from your first message, but a switch can cost more." (53 WEAK, 18 words, 3 commas: over the L46 comma cap)
Panel: shot 2, then the meter of shot 12.

## Shots (about 2-3 s each; PLACE letters: A chat, B card, C phone menu, D admin, E help line, F recap, G close)
| # | Time (planned) | Spoken line (part) | ON SCREEN | Place | Purpose |
|---|---|---|---|---|---|
| 1 | 0.0-1.6 | "Claude's Auto," | Title card: "LEARN" / "CLAUDE'S AUTO" (amber) / red "IN 60 SECONDS" sticker | B | hook |
| 2 | 1.6-5.5 | "Anthropic's model router, picks one of three models from your first message." | Chat window, narrator (headset) types the first bubble; tiles HAIKU (small) / SONNET (medium) / OPUS (large) under "ONE OF THREE MODELS"; the first bubble long, three bulleted rows of grey lines; teal screen-head AUTO reads it; OPUS lights teal; words "PICKS FROM YOUR FIRST MESSAGE" | A | hook |
| 3 | 5.5-7.8 | "A phone help line shows how." | Card "A PHONE HELP LINE SHOWS HOW" above a phone handset | B | turn |
| 4 | 8.2-10.6 | "Without Auto, you pick Haiku, Sonnet or Opus," | Same chat, no Auto; the narrator's hand taps SONNET (amber); words "WITHOUT AUTO: YOU PICK" | A | before |
| 5 | 10.6-13.3 | "like pressing one, two or three." | Phone menu card PRESS 1 / PRESS 2 / PRESS 3; narrator with phone presses, PRESS 2 lights amber; words "LIKE PRESSING 1, 2 OR 3" | C | before (story) |
| 6 | 13.8-16.5 | "Your Claude Enterprise admin can turn on Auto, in beta testing." | Admin stickman tagged "YOUR CLAUDE ENTERPRISE ADMIN" flips the AUTO switch on (teal cross-fade 0.5 s); chip "IN BETA TESTING"; words "CAN TURN ON AUTO, IN BETA TESTING" | D | now (condition) |
| 7 | 16.5-18.6 | "Auto picks like a help line asking how it can help." (first half) | Help line: bubble "HOW CAN I HELP?"; narrator answers (grey lines); arrow to one of 3 desks, it lights teal; words "A HELP LINE ASKING HOW IT CAN HELP" | E | now (story) |
| 8 | 18.6-21.0 | (second half) | Chat: Auto reads the long first bubble (three bulleted rows), tiles in rising size, arrow to one tile, it lights teal; help-line inset in the corner; words "AUTO PICKS LIKE A HELP LINE" | A | now |
| 9 | 22.9-25.4 | "You'd think Auto must switch models mid-chat." | Card over the dimmed chat "AUTO MUST SWITCH MODELS MID-CHAT?"; tiles flicker under it (each flicker a 0.5 s cross-fade) | B | misconception |
| 10 | 25.7-27.9 | "Anthropic says Auto generally keeps one model," | Chat bubbles stack; the same tile stays teal; words "ANTHROPIC SAYS: GENERALLY KEEPS ONE MODEL" | A | correction |
| 11 | 27.9-29.5 | "unless you switch." | The narrator's hand taps another tile, it lights amber; words "UNLESS YOU SWITCH" | A | correction (other case) |
| 12 | 30.0-31.6 | "A switch costs more money." | Chat moves from one tile to another; two meters: "KEEPS ONE MODEL" short fill, "A SWITCH" fills; words "A SWITCH COSTS MORE MONEY" | A | why |
| 13 | 31.9-34.6 | "Unlike a transfer, where many callers repeat their story," | Help line: call moves desk 1 -> desk 2; caller repeats (grey bubble + loop arrow); words "A TRANSFER: MANY CALLERS REPEAT THEIR STORY" | E | why (story) |
| 14 | 35.0-37.9 | "the new model, not you, rereads the whole chat." | Left inset: caller repeating at desk 2; right: new tile's teal reading line sweeps every bubble; narrator still; words "UNLIKE A TRANSFER: THE NEW MODEL, NOT YOU, REREADS THE WHOLE CHAT" | A | why + stop (X1) |
| 15 | 38.9-43.5 | "So, what we learned: like pressing one, you pick without Auto; like a help line, Auto picks from your first message," | "WHAT WE LEARNED" + two whole recalls at one scale, BEFORE above NOW (shots 5+4; shots 7+8+10), labels at 44 px | F | takeaway |
| 16 | 43.5-47.4 | "then generally keeps it." | Takeaway card: "LIKE PRESSING 1, YOU PICK WITHOUT AUTO;" / amber "LIKE A HELP LINE, AUTO PICKS FROM YOUR FIRST MESSAGE, THEN GENERALLY KEEPS IT." | F | takeaway |
| 17 | 48.3-49.2 | "Want more?" | Narrator waves | G | close |
| 18 | 49.4-50.4 | "Subscribe," | Red Subscribe button | G | close |
| 19 | 50.4-52.4 | "and comment what we should explain next." | Comment button joins | G | close |
