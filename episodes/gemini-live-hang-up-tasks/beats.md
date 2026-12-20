# Beats: gemini-live-hang-up-tasks (workflow step 3)

Written 2026-12-20 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"Gemini Live: Hang Up and 3 Jobs Keep Running"** + thumbnail **"LEARN GOOGLE'S GEMINI LIVE IN 60 SECONDS"**.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. Every claim traces to `research.md` / `brief.json`. The renderer times every cut from the real `vo_lines.json`.

## Per-beat word table (written before the body, L21; target 115-120, cap 125, gate cap 131; spoken counts are `awk 'NF{print NF}' film/script.txt`)
| Line | Beat | Budget (draft) | Spoken words (after gate round 2) |
|---|---|---|---|
| 1 | hook (topic name first, kind word "Google's voice agent" and condition "rolling out free" in apposition, "you", the count "three jobs", "keep running") | 15 | 17 |
| 2 | turn ("Your car shows how.") | 11 | 4 |
| 3 | story before (hours in the waiting room: S1, S2) | 8 | 6 |
| 4 | story now (drop it off; the shop texts when it's ready: S3, S4) | 12 | 10 |
| 5 | tech before in Google's words with its condition "to act", what you waited for, linked to the story (row 1) | 15 | 20 |
| 6 | misconception + correction with the believed subject as a noun + its own doer (rows 4, 5, 8) | 20 | 22 |
| 7 | the counted example, at once (rows 6, 2) | 10 | 10 |
| 8 | takeaway, one sentence (story words first on both sides; the before with "to act" and the product named; "once"; three jobs; "keeps ... running", row 8) | 25 | 32 |
| 9 | close | 10 | 10 |
| | **total** (`wc -w film/script.txt`) | 125 | 131 |

Draft voicing of the 123-word draft (Sonnet worker, 2026-12-20, `$RUNNER_TEMP/gemini-live-hang-up-tasks/vdraft/`): 49.2 s; line 1 4.86 s (14 words). Gate round 1 added 8 words and made line 1 17 words; it is re-timed in a draft voicing before the claim check (L46).

## The flow (lesson L25)
- **The story (`research.md` S1-S4):** a car repair shop. Wait hours in the waiting room, or drop it off; the shop texts when it's ready.
- **One example from first beat to last (Google's example, row 6):** three jobs: a dinner spot, an email reply, a reminder. Drawn as three job cards, each with its own progress bar, labelled "GOOGLE'S EXAMPLE" whenever "3" is printed.
- **The meter:** the waits in silence. Before (row 1): the three bars fill one after another, each step finishing before the next starts, while the mascot stands on the line in silence (no counter: gate round 1 M6). Now (rows 2, 4): the three bars fill together, the phone hung up, no wait.
- **The how on one scene that grows:** the phone call -> the three job cards -> hang up -> the bars keep moving -> the notification.
- **Where the story stops** (`research.md` X1, X2): shot 16, one heading "UNLIKE THE SHOP: 3 JOBS, ALL AT ONCE" over the shop's one car on its one lift beside the three bars filling together; shot 14, "UNLIKE THE SHOP'S TEXT: READY OR NEEDS YOU" over the shop's "YOUR CAR IS READY" bubble beside the email draft "NEEDS YOU" with its send button unpressed.
- **Colours** (`docs/brand.md`): ground dusk purple; amber for the topic and the waiting room's clock; teal for running job bars, the Gemini Live orb and the notification; off-white text outlined in `#120A1C`; red only on the sticker, the end-call button and Subscribe.
- **Costume:** the mascot carries an amber car key fob on his hoodie's zip (the story's car), same face and coral hoodie.
- **Cast:** the shop's mechanic is a stickman with the same cream tone as the mascot; the assistant and Gemini Live are drawn as visibly AI (a phone screen with a glowing orb), never as a person.

## Hooks
Read `hookscore.py`'s lists first (L33): you (first 6 words), a digit, stakes (before, never, stop, cost, risk, lose), curiosity (but, until, before, how, what, why).
Line 1 opens with the topic's name as the title card reads ("GEMINI LIVE", L14); the kind word ("Google's voice agent", rows 14, 17) and the condition ("rolling out free") sit in line 1's apposition (gate round 1 M2), so "you" is word 8.
The topic has no number of its own; the count is Google's example's three jobs, spoken as a word. Scored as spoken, two rounds, then stopped (L33, repeated 2026-12-15).

### 1 (chosen) 42 WEAK as spoken; 52 with the digit typed (`hookscore.py --hook`, re-scored after gate round 1; formula: the outcome itself)
"Gemini Live, Google's voice agent rolling out free: you hang up, but your three jobs keep running." (17 spoken words; row 8's "Tasks keep running after you hang up")
History: drafted as "Gemini Live: you hang up before your three jobs finish, but they keep running." (14 words, 57 as spoken, 69 typed); gate round 1 M2 (G9, L67, L14) moved the maker, the kind word and the condition into line 1's apposition, which pushed "you" to word 8 and cut "before".
Scorer groups: you in first 6 ✗ (word 8, after the name, maker and kind word); digit ✗ as spoken ("three"), ✓ typed; stakes ✗; curiosity ✓ ("but").
Why below 72: the gate's must-fix asks for the kind word and condition right after the name in the first sentence; with them, "you" cannot land in the first 6 words, and adding "before ... finish" (+2) makes line 1 19 words against the 17-word line-1 cap (L46). "never stop" (63 in the draft round) is an absolute no row says (a task can be stopped in the Activity panel, H). Kept for truth and the 3-second test: after the first sentence a viewer can say what they get (hang up, the jobs keep running).
Panel: the mascot on a call, three job cards beside him; he taps the red end-call button and the cards' teal bars keep moving.

### 2 62 WORKABLE as spoken
"Gemini Live: why can you hang up before your three jobs finish, and lose nothing?" (15 words)
Panel: the same, with the cards' bars paused on a question mark, then moving. Not chosen: "lose nothing" says more than row 5 ("does not cancel").

## Shots (about 2-3 s each; cuts on measured pauses; ON SCREEN text at 44 px or more inside x 60-918, y 100-1536)
Corner tag "Gemini Live · 60s" top-left inside the safe area on every frame.
| Shot | Voice (line) | ON SCREEN | Purpose |
|---|---|---|---|
| 1 | "Gemini Live," (1) | Title card: "LEARN GOOGLE'S" small, "GEMINI LIVE" huge in amber, red sticker "IN 60 SECONDS" | hook |
| 2 | "Gemini Live, Google's voice agent rolling out free:" (1) | A phone screen with a teal glowing orb and a sound wave, tagged "GEMINI LIVE · GOOGLE'S VOICE AGENT"; a chip "ROLLING OUT FREE" | hook |
| 3 | "you hang up," (1) | The mascot holds a phone to his ear; beside him three job cards stacked, tagged "GOOGLE'S EXAMPLE: 3 JOBS"; he taps the red end-call button. Words: "YOU HANG UP" | hook |
| 4 | "but your three jobs keep running." (1) | The phone, hung up, face down; the three cards' teal bars keep moving. Words: "YOUR 3 JOBS KEEP RUNNING" | hook |
| 5 | "Your car shows how." (2) | A card "YOUR CAR SHOWS HOW" above a car on a lift | turn |
| 6 | "Wait hours in the waiting room." (3) | A waiting room: the mascot on a chair, an amber wall clock whose hands sweep round; through a window the car on a lift. Words: "WAIT HOURS IN THE WAITING ROOM" | story before |
| 7 | "Or drop it off;" (4) | At the shop counter the mascot hands his key fob to the mechanic, his car on the lift behind the counter, and walks out. Words: "DROP IT OFF" | story now |
| 8 | "the shop texts you when it's ready." (4) | The mascot at a park bench; his phone lights with a text bubble "YOUR CAR IS READY". Words: "THE SHOP TEXTS" | story now |
| 9 | "Google says asking an assistant to act" (5) | BEFORE tab. The mascot on a call with a phone screen tagged "AN ASSISTANT"; the three job cards, the first bar filling, the other two grey. Words: "GOOGLE SAYS: ASKING AN ASSISTANT TO ACT" | before |
| 10 | "once meant waiting in silence for one step to finish," (5) | Same; a silent "..." bubble by the mascot; each bar fills only after the one before it is full. Words: "ONCE MEANT WAITING IN SILENCE FOR ONE STEP TO FINISH" | before |
| 11 | "like that room." (5) | A small inset of the waiting room (shot 6's drawing) beside the call. Words: "LIKE THAT ROOM" | before |
| 12 | "You'd think hanging up cancels your jobs." (6) | A card over the dimmed call: "YOU'D THINK: HANGING UP CANCELS YOUR JOBS?"; the end-call button glows red | misconception |
| 13 | "Google says hanging up doesn't." (6) | NOW tab. The phone hung up; the three cards' bars keep moving together. Words: "GOOGLE SAYS: HANGING UP DOESN'T" | now |
| 14 | "Gemini Live tells you when they're ready or need you." (6) | A notification slides onto the phone: dinner spot and reminder cards get "READY" ticks; the email reply card, a draft with an unpressed send button, gets the chip "NEEDS YOU". Beside it, small, the shop's text bubble "YOUR CAR IS READY" under "UNLIKE THE SHOP'S TEXT: READY OR NEEDS YOU" | now + stop X2 |
| 15 | "Google's example: dinner spot, email reply, reminder," (7) | The three cards labelled "DINNER SPOT", "EMAIL REPLY", "REMINDER", each lighting as named, tagged "GOOGLE'S EXAMPLE" | how |
| 16 | "all at once." (7) | One heading "UNLIKE THE SHOP: 3 JOBS, ALL AT ONCE" over the shop's one car on its one lift beside the three bars filling together | how + stop X1 |
| 17 | "So, what we learned:" (8) | A card "WHAT WE LEARNED" | payoff |
| 18 | "like a waiting room, asking an assistant to act once meant waiting in silence; like a dropped-off car, Gemini Live keeps three jobs running after you hang up." (8) | Two recall panels, BEFORE above NOW, each the source shot's own drawing at one scale: BEFORE (shot 10: the call, one bar at a time, "ONCE MEANT WAITING IN SILENCE FOR ONE STEP TO FINISH", the waiting-room inset); NOW (shot 13: the hung-up phone, three bars together, "GOOGLE'S EXAMPLE: 3 JOBS"). | payoff |
| 19 | (the 1.4 s hold after line 8) | The takeaway card: "LIKE A WAITING ROOM, ASKING AN ASSISTANT TO ACT ONCE MEANT WAITING IN SILENCE" / amber "LIKE A DROPPED-OFF CAR, GEMINI LIVE KEEPS 3 JOBS RUNNING AFTER YOU HANG UP" | payoff |
| 20 | "Want more?" (9) | The mascot waves | close |
| 21 | "Subscribe," (9) | A red Subscribe button | close |
| 22 | "and comment what we should explain next." (9) | A comment button joins it | close |
