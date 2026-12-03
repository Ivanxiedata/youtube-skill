# Beats: gemini-4-live (workflow step 3)

Written 2026-12-03 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"Gemini 4 Live: 3x Faster First Words, Thinking on a Dial"** + thumbnail **"LEARN GOOGLE'S GEMINI 4 LIVE IN 60 SECONDS"**. The hook sells the viewer's moment (it starts speaking within half a second, and can think longer); the how (the wait before the first words; the thinking level that app builders set) comes after. Every claim traces to `research.md` / `brief.json`.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. The renderer times every cut from the real `vo_lines.json` and the measured pauses; the film ends at 60.0 s at most.

**The story everyone knows (lesson L3, gate G13): a chess clock** (`research.md` S1-S6). Rushing brings mistakes (S3); dawdling on simple moves wastes time (S5); then players move fast when it's simple and think long when it's hard (S2, S4).
The mascot is the chess player and the caller (coral hoodie; costume: an amber pawn badge on the hoodie). The opponent across the board is a stick figure in a grey-violet cardigan (a person, story only). Gemini is a robot with a teal screen for a head, inside a phone (visibly AI, brand casting); the fast and the smart old voice AIs are the same robot shape in off-white outline, labelled.
Where it stops (`research.md`): a player picks his own time; Gemini's thinking level is set by the app's builders (the dial says "SET BY THE APP", the voice says "app builders can turn its thinking up"); chess waits are minutes, a voice reply's are under a second; no game clock limits Gemini.

The flow the owner chose (lesson L25): **one counted example, our example: one call to move your booking**, with a simple turn ("ARE YOU OPEN FRIDAY?") and a hard one ("MOVE MY BOOKING TO FRIDAY"), from the hook to the close;
a **meter "WAIT BEFORE IT SPEAKS"** (Google's "initial latency", row 2) on the simple turn: it fills to "OVER 1 SECOND" before (Gemini 3.8 Live) and stops at "UNDER HALF A SECOND" now, tied to the bubble it counts (the meter runs until the robot's first word appears), never to the BEFORE/NOW tab (L34);
**the how on one phone screen that grows** (the robot -> the simple turn and its meter -> the two meters side by side -> the thinking dial -> the hard turn with the dial up) with a highlight on what the voice names;
the proof is **Google's own number** (0.39 s, "over a second" before, row 2); the 79.6% vs 65.1% score goes in the description (no words left in 60 s).

Colours (`docs/brand.md`, lesson L88): ground dusk purple `#120C22` -> `#2A1C46`; the chess board squares `#2A1C46` and `#F8E9CC` at 35% alpha; the chess clock body `#120A1C` with off-white `#F8E9CC` faces, the running side's face teal `#2DB2AE`; the phone `#2A1C46` with an off-white frame; the robot's screen, the "NOW" meter fill, the dial's needle and ticks teal `#2DB2AE`; tabs, the pawn badge, the "BEFORE" meter fill and the dial's "THINKING" label amber `#FFC66E`; "MISTAKE", "TIME WASTED" and the old robots in off-white at 60% alpha over the ground; red `#E4493F` only on the sticker and Subscribe.

## Word table (per beat, written before the body, L21; 123 spoken words in round 1, 125 after gate rounds 1 and 2, `wc -w`)
| Beat | Line(s) | Budget | Spoken words (`wc -w`) |
|---|---|---|---|
| hook | line 1 (name + hook) | 18 | 18 ("four" 1, "A I" 2) |
| turn | line 2 | 5 | 5 |
| before (story, tech) | lines 3-4 | 27 | 9 + 16 = 25 (gate round 1: the story's opening two words -2, M4; "multi-step" +1, M1; round 2: "slow play" -> "dawdling" -1) |
| now (story, tech) | lines 5-7 | 41 | 9 + 18 + 15 = 42 (gate round 1: "Gemini" before 3.8 +1, M2; round 2: "So" -1; "like moving a booking" -4, "Google says that's more reliable" +5, M2) |
| takeaway | line 8 | 22 | 25 (gate round 1: "Google says it starts speaking" +5, the story words -3, M4; round 2: "three point eight's" +3, "like chess," -2, M1) |
| close | line 9 | 10 | 10 |
| total | | 123 | 125 |

## Hooks
Written against `.claude/skills/yt-script/hooks.json` after reading `hookscore.py`'s word lists (lesson L33). Each opens with the topic's full name, then the kind word and maker as an apposition (L14, L67), at most 20 spoken words (L46).

### 1 (chosen) 50 WEAK as written with "within" (formula: Unclassified; the outcome stated)
"Gemini 4 Live, Google's voice AI, speaks to you within half a second, but can think longer." (18 spoken words; "A I" 2.)
Why below 72: the scorer's stakes words ("before", "never", "cost", "waste") and a second "you" each cost words; the 23-word version "... speaks to you before half a second passes, but can think longer on your hard tasks." scored 69 but runs over the 20-word cap for line 1 (L46), and the 20-word "... waits under half a second before speaking to you, but can think longer." scored 59 with "you" late. The 7.5 s line-1 limit and the narrowing ("speaks", the first words, not the full answer; "can", the thinking is optional) outrank the 72 check (should-fix at the judge).
3-second test: someone who knows no AI tech hears "Google's voice AI starts talking back almost at once, and it can also take longer to think". The topic is the first words; no architecture word; it ends on the outcome, not "but how?" (L31).
Panels: title card; the phone with the robot and the meter "WAIT BEFORE IT SPEAKS" stopping at "UNDER HALF A SECOND"; the dial "THINKING" turned up, "SET BY THE APP".

### 2 (runner-up) 69 WORKABLE
"Gemini 4 Live, Google's voice AI, speaks to you before half a second passes, but can think longer on your hard tasks." (23 spoken words: over the 20-word line-1 cap.)

## Shots (one per `viewer.md` item; every shot 1.5-3.5 s at about 3 words a second, none over 5 s; PLACE letters: a new letter after every cut, L47)
| # | time (est.) | spoken line (span) | ON SCREEN | purpose | place |
|---|---|---|---|---|---|
| 1 | 0.0-2.6 | "Gemini four Live, Google's voice A I," | Full-screen title card from frame 0: small "LEARN GOOGLE'S", huge amber "GEMINI 4 LIVE", red tilted sticker "IN 60 SECONDS"; cut on the measured pause inside line 1 (L16) | hook | A |
| 2 | 2.6-4.8 | "speaks to you within half a second," | The mascot holds a phone; on its screen the robot (teal screen head); the mascot's own bubble finishes, then a small clock face "WAIT BEFORE IT SPEAKS" starts from zero, runs and stops at "UNDER HALF A SECOND" as the robot's bubble appears (gate round 1 M5, S1); slow linear push to 1.1 | hook | B |
| 3 | 4.8-6.3 | "but can think longer." | Beside the robot a dial "THINKING" turns from low to high; small "SET BY THE APP" under it (one entrance with the dial) | hook | C |
| 4 | 7.0-8.8 | "Here's how: a chess clock." | A large chess clock: two faces, two buttons; the mascot presses his button and the other face starts running | turn | D |
| 5 | 10.2-12.0 | "Rushing brings mistakes;" | Tab "BEFORE"; the board; the mascot slaps the clock fast, a piece of his is taken; label "RUSHED: MISTAKE" | beat (before, story) | E |
| 6 | 12.0-14.2 | "dawdling on simple moves wastes time." | The mascot's hand on his chin over a simple move (label "SIMPLE MOVE", gate round 1 M3), his clock face running down; label "TIME WASTED" | beat (before, story) | F |
| 7 | 14.4-16.6 | "Google says fast voice A I struggles on hard, multi-step requests;" | Tab "BEFORE"; the phone; "OUR EXAMPLE: MOVE MY BOOKING TO FRIDAY" with three small steps "FIND BOOKING · CHECK FRIDAY · CHANGE IT" (gate round 1 M1); a robot labelled "FAST" with a bubble "?"; label "STRUGGLES ON HARD REQUESTS"; source tag "GOOGLE" | beat (before) | G |
| 8 | 16.6-18.6 | "smart ones keep you waiting." | On a cut: a robot labelled "SMART", an empty bubble "..."; the mascot waits with the phone; label "KEEPS YOU WAITING" | beat (before) | H |
| 9 | 20.0-21.8 | "Players move fast when simple," | Tab "NOW"; the board; the mascot takes back a piece at once, his clock face barely moves; label "SIMPLE: FAST" | beat (now, story) | I |
| 10 | 21.8-23.4 | "think long when hard." | A crowded position; hand on chin, his clock face running; label "HARD: THINK LONG" | beat (now, story) | J |
| 11 | 23.4-26.0 | "Google says Gemini four Live starts speaking within half a second;" | Tab "NOW"; the phone; "OUR EXAMPLE: ARE YOU OPEN FRIDAY?"; the caller's bubble finishes, then the clock face "WAIT BEFORE IT SPEAKS" starts from zero and stops at "UNDER HALF A SECOND" as the robot's bubble "YES, ..." appears; tag "GEMINI 4 LIVE · GOOGLE'S NUMBER" (one entrance with the meter) | beat (now) | K |
| 12 | 26.0-28.4 | "Gemini three point eight, over a second." | Two meters stacked: "GEMINI 3.8 LIVE" filled amber to "OVER 1 SECOND"; "GEMINI 4 LIVE" teal to "UNDER HALF A SECOND" | how | L |
| 13 | 28.4-30.4 | "App builders can turn its thinking up" | The dial "THINKING" with "SET BY THE APP"; a hand from the side turns it from low to high; the robot's hands stay off the dial; beside it, small, a chess player's hand on his own clock, crossed through: "UNLIKE CHESS: THE APP SETS IT, NOT GEMINI" (gate round 1 M5, round 2 S1) | how | M |
| 14 | 30.4-33.0 | "for hard requests; Google says that's more reliable." | "OUR EXAMPLE: MOVE MY BOOKING TO FRIDAY" in the phone, with its three steps; the dial on high beside the robot; the robot answers at once "LET ME CHECK..." (row 7, gate round 1 S2), then gears turn on its screen and each step gets a tick; then a bubble "MOVED TO FRIDAY" and a tag "MORE RELIABLE · GOOGLE" (row 3, gate round 2 M2) | how | N |
| 15 | 34.4-36.0 | "So, what we learned:" | Card "WHAT WE LEARNED", two mini panels: "BEFORE": the bar "GEMINI 3.8 LIVE" at "OVER 1 SECOND", the robot "SMART" with "..."; "NOW": the bar "GEMINI 4 LIVE" at "UNDER HALF A SECOND", the dial on high "SET BY THE APP" (same states and labels as shots 8, 11-14, L38); grows slowly from its first frame | payoff | O |
| 16 | 36.0-38.4 | "Google says it starts speaking within half a second, not three point eight's over one," | Takeaway card, a small chess clock beside it; line one off-white "STARTS SPEAKING WITHIN HALF A SECOND", small "GEMINI 3.8 LIVE: OVER 1 SECOND · GOOGLE'S NUMBERS" under it (one entrance; gate round 1 M4, round 2 M1) | payoff | P |
| 17 | 38.4-41.0 | "and can think long when hard." | Line two amber "CAN THINK LONG WHEN HARD" | payoff | Q |
| 18 | 42.4-46.0 | "Want more? Subscribe, and comment what we should explain next." | Red "SUBSCRIBE" button and a comment button; nothing under them (L24) | close | R |

## The parts, in one line each
- The robot in the phone: Gemini 4 Live in a voice call (rows 2-4, 9); the old robots "FAST" and "SMART": Google's general trade-off (row 1), not named models.
- The meter "WAIT BEFORE IT SPEAKS": Google's "initial latency" / "time to first audio" (rows 2-3): "OVER 1 SECOND" for Gemini 3.8 Live, "UNDER HALF A SECOND" (0.39 s) for Gemini 4 Live.
- The dial "THINKING", "SET BY THE APP": "developers can also now adjust their thinking levels" (row 4); high is optional (rows 3, 5).
- "MOVED TO FRIDAY": our example's hard request done (row 1b, "coordinate a booking"; "more reliable task completion", row 3); no time is claimed for it (narrowing 8).
- The chess clock: two clocks, one runs at a time (S1); more or less time on any move (S2); rushing brings mistakes (S3); long thought on hard positions (S4), wasted on simple ones (S5).
