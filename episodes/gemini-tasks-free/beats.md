# Beats: gemini-tasks-free (workflow step 3)

Written 2026-11-30 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"Tasks in Gemini, Now Free for 6 Countries: You Say the Yes"** + thumbnail **"LEARN TASKS IN GEMINI IN 60 SECONDS"**. The hook sells the viewer's moment (Gemini does the steps for you, built to stop for your yes before paying; line 2: once paid-only, rolling out free in six countries);
the tech (the Chat to Task toggle, Gemini doing the steps itself, Google's design to pause before "Buy") comes after, as the how. Every claim traces to `research.md` / `brief.json`; the words passed the content gate (`gate.md`, round 3) and then took the claim check's fixes (`claims.md`).
Spoken text: `script.md`; as the voice says it: `film/script.txt`. The renderer times every cut from the real `vo_lines.json` and the measured pauses; the film ends at 60.0 s at most.

**The story everyone knows (lesson L3, gate G13): a repair manual vs a garage** (`research.md` rows S1-S4). Before: a repair manual lists the steps, and you do them yourself (S1, S1b). Now: a California garage does the work, but must contact you before extra costs, and goes on with your "O.K., go ahead" (S2, S3, S3b).
The mascot is the car owner (amber mechanic's cap). Before: Chat is that manual: Gemini answers (row 10) and, in our example, you compare, check out, pay for a charger yourself; Tasks was once paid-only (row 11). Now: flip to Task (row 3); Gemini compares, gets the checkout ready (rows 4, 5; Google's words "helped me check out", "stages the checkout"); Google says it is built to stop for your yes, or pre-approval (rows 7, 8).
Where it stops (`research.md`): the garage contacts you by California's rules, Gemini pauses by Google's design ("designed to"); "Always allow" is for routine stuff you already trust (description); Gemini can make mistakes (row 14).

The flow the owner chose (lesson L25): **one counted example, our example: one phone charger, in 3 steps** (COMPARE, CHECK OUT, PAY), from the before to the close;
a **meter "YOUR STEPS"** with "OUR EXAMPLE" under it in every shot that shows it (claims.md row 10): it fills to 3 in BEFORE as the mascot does each step, and sits at 0 in NOW while Gemini compares and gets the checkout ready, then ticks to 1 when the mascot taps YES. It counts the viewer's own steps, the unit both sides share (L34), and every tick lands with the chip it counts, never on the BEFORE/NOW tab;
**the how on one strip that grows**: three chips COMPARE, CHECK OUT, PAY; BEFORE each turns coral "YOU" as the mascot does it; NOW COMPARE and CHECK OUT turn teal "GEMINI", PAY turns amber "BUILT TO STOP FOR YOUR YES OR PRE-APPROVAL", then teal "YOUR YES" after the tap;
the proof is **Google's own words** (row 7: "designed to ask for your confirmation or pre-approval before clicking "Buy""), with "Google says" where the voice states it.

Colours (`docs/brand.md`, lesson L88): ground dusk purple `#120C22` -> `#2A1C46`; the manual off-white `#F8E9CC` pages with an amber `#FFC66E` cover; the garage lift and the mascot's cap amber with a dusk-purple brim; the car grey `#8C8299`; Gemini drawn as a robot with a teal `#2DB2AE` screen for a head (visibly AI, casting rule); the mechanic in teal overalls; the "YOU" chips coral like the mascot's hoodie (the stickman engine's hoodie colour, not the brand red); the "GEMINI" chips, the TASK side of the toggle, the YES button and the ticks teal; the BUILT TO STOP chip amber; the phone dark `#120A1C` with an off-white screen edge; text off-white outlined `#120A1C`. Red `#E4493F` only on the "IN 60 SECONDS" sticker and the Subscribe button.
Corner tag: "Tasks in Gemini · 60s", inside the safe area (x 60-918, y 100-1536), at least 44 px (L79).

## Per-beat word budget (L21; written before the body at 123; 124 after the gate; 123 after the claim fixes)
| Beat | Lines | Budget | Final |
|---|---|---|---|
| Hook + what changed + turn | 1-2 | 26 | 32 |
| Before (story, then Chat) | 3-4 | 27 | 21 |
| Now (story, then Task, then the yes) | 5-7 | 40 | 39 |
| Takeaway | 8 | 20 | 21 |
| Close | 9 | 10 | 10 |
| **Total** | | **123** | **123** |

## Hooks
Written against `.claude/skills/yt-script/hooks.json` after reading `hookscore.py`'s word lists (lesson L33). Every one opens with the topic's name (lesson L14), in one sentence with the hook (lesson L16). Picked by the 3-second test (lesson L16), then the score.

### 1 (chosen) 54 WEAK as spoken (no digit left in line 1)
"Tasks in Gemini, Google's AI app, does the steps, built to stop for your yes before paying." (17 spoken words)
History: the first pick (`gate_round1.md`, line 1) scored 72 STRONG; the content gate made line 1 name the maker and Gemini's kind word (round 1 M1, round 2 M1: "Google's AI app", L67, L69) and reorder the end (round 3 S1); the claim check ruled two of its words narrower (claims.md rows 2, 3: Google says "rolling out free", and gives the feature no other kind word); and the draft voice timed the 20-word line 1 at 8.17 s (over 7.5 s, L46). So "free" moved to line 2 with "rolling out" and line 1 was cut to 17 words. Every variant that kept the gate's "Google's AI app" scored 54-64 (`$RUNNER_TEMP/gemini-tasks-free/hooks*.txt`); the gate's must-fix, the claim check and the 7.5 s cap outrank the score, a check at 72, not a target (L16). Open: a judge should-fix.
3-second test: someone who knows no AI tech hears "Tasks in Gemini, Google's AI app, does the steps for me, and it stops for my yes before it pays". The topic is the first words; no architecture word; it ends on the outcome, not "but how?" (L31); "built to" carries Google's "designed to" (row 7).
Panels: title card; the Gemini app's toggle flipping from CHAT to TASK, "GOOGLE'S AI APP", the robot starting work; a checkout, the BUY button with an amber pause badge "WAITS"; the mascot tapping YES on his phone.

### 2 (runner-up) 64 WORKABLE
A 20-word variant with "Google's app" and "free ... in 6 countries" in line 1 (`$RUNNER_TEMP/gemini-tasks-free/hooks*.txt`).
Why 1 over 2: 2 drops "AI" from the kind word the gate asked for, says "free" without "rolling out" (claims.md row 2) and runs 20 words (the draft's 20-word line 1 ran 8.17 s).

## Shots (one per `viewer.md` item; 2-3 s each at the draft voice's pace, none over 5 s; PLACE letters: a new letter after every cut, L47)
Times are from the draft voice (`$RUNNER_TEMP/gemini-tasks-free/draftvoice`, before the claim fixes) and are estimates; the renderer cuts on the real `vo_lines.json`.
| # | time (est.) | spoken line (span) | ON SCREEN | purpose | place |
|---|---|---|---|---|---|
| 1 | 0.0-1.4 | "Tasks in Gemini," | Full-screen title card from frame 0: small "LEARN", huge amber "TASKS IN GEMINI", red tilted sticker "IN 60 SECONDS"; cut on the measured pause after "Gemini" inside line 1 (L16, L36) | hook | A |
| 2 | 1.4-3.6 | "Google's AI app, does the steps," | A big phone, the Gemini app: toggle "CHAT · TASK" slides to TASK (teal cross-fade 0.6 s); label "GOOGLE'S AI APP"; the robot (teal screen head) starts working beside it | hook | B |
| 3 | 3.6-4.8 | "built to stop" | A checkout page; the robot reaches for the BUY button; an amber pause badge "WAITS" sits on BUY | hook | C |
| 4 | 4.8-6.8 | "for your yes before paying." | The mascot (amber cap) holds a phone with a teal "YES" button; he taps it; a tick | hook | D |
| 5 | 7.3-8.5 | "Once paid-only," | The toggle's TASK side with a small amber padlock; label "ONCE: PAID SUBSCRIBERS ONLY" | hook (what changed) | E |
| 6 | 8.5-10.6 | "it's rolling out free in six countries." | The padlock opens and drops away; label "ROLLING OUT FREE IN 6 COUNTRIES" and, smaller, "U.S. · JAPAN · KOREA · CANADA · AUSTRALIA · INDIA" (two lines, one entrance) | hook (what changed) | F |
| 7 | 10.6-12.4 | "Here's how, with a car repair." | A grey car on an amber garage lift; the mascot beside it holding a wrench; slow push to 1.1 | turn | G |
| 8 | 13.8-15.2 | "A repair manual lists steps;" | Yellow tab "BEFORE"; an open manual "REPAIR MANUAL" with three step rows drawn as diagrams and lines (no digits) | beat (before, story) | H |
| 9 | 15.2-16.4 | "you do them." | The mascot under the car with the wrench, the manual open beside him; label "YOU DO EVERY STEP" | beat (before, story) | I |
| 10 | 16.9-18.5 | "Chat is that manual:" | The phone, toggle on "CHAT"; a chat bubble with lines (an answer); label "CHAT: GEMINI ANSWERS" | beat (before) | J |
| 11 | 18.5-19.9 | "for our example charger," | Label "OUR EXAMPLE: 1 CHARGER" over a USB-C charger drawing; the strip of three grey chips "COMPARE", "CHECK OUT", "PAY" and the meter "YOUR STEPS 0" with "OUR EXAMPLE" under it (one entrance) | beat (before) | K |
| 12 | 19.9-22.0 | "you compare, check out, pay." | The mascot taps each in turn; each chip cross-fades (0.5 s) to coral "YOU" as its word is said; the meter ticks 1, 2, 3 with each chip; "OUR EXAMPLE" stays under the meter | beat (before) | L |
| 13 | 23.4-25.6 | "A California garage does the work," | Yellow tab "NOW" with a small "IN CALIFORNIA"; a mechanic (stick figure in teal overalls) works under the car on the lift; the mascot sits in the waiting room | beat (now, story) | M |
| 14 | 25.6-28.0 | "but must contact you before extra costs." | The mascot's phone rings: card "GARAGE: EXTRA WORK, MORE COST. OK?"; his bubble "O.K., GO AHEAD"; label "MUST CONTACT YOU FIRST" | beat (now, story) | N |
| 15 | 28.5-29.7 | "Flip to Task:" | The phone's toggle slides from CHAT to TASK (teal cross-fade 0.6 s) | beat (now) | O |
| 16 | 29.7-32.0 | "it compares, gets the checkout ready." | The same strip "OUR EXAMPLE: 1 CHARGER": the robot works; "COMPARE" then "CHECK OUT" cross-fade to teal "GEMINI" as each is said; small "GOOGLE PAY CHECKOUT: U.S. FOR NOW" under CHECK OUT; the meter "YOUR STEPS" stays 0, "OUR EXAMPLE" under it | beat (now) | P |
| 17 | 32.5-34.2 | "You'd think it decides to pay;" | A thought bubble over the mascot: the robot pressing BUY alone, crossed out in amber | beat (misconception) | Q |
| 18 | 34.2-35.8 | "Google says it's built to stop" | "PAY" cross-fades to amber "BUILT TO STOP FOR YOUR YES OR PRE-APPROVAL"; the robot stops at BUY; small "GOOGLE SAYS" under the chip (one entrance) | beat (now) | R |
| 19 | 35.8-37.8 | "for your yes, or pre-approval." | The mascot taps the teal "YES" on his phone; "PAY" cross-fades to teal "YOUR YES", and under it, smaller, "PRE-APPROVAL = YOUR YES, GIVEN AHEAD" (gate round 2 S1); the meter ticks to 1, "OUR EXAMPLE" under it | beat (now) | S |
| 20 | 39.2-41.0 | "So, what we learned:" | Card "WHAT WE LEARNED" with two mini panels: "CHAT = MANUAL" with the three coral "YOU" chips and "YOUR STEPS 3"; "TASK = GARAGE" with "GEMINI", "GEMINI", "YOUR YES" and "YOUR STEPS 1"; "OUR EXAMPLE" under both meters (the same states and labels as shots 12 and 19, L38); the card grows slowly from its first frame (L23) | payoff | T |
| 21 | 41.0-43.4 | "Chat's the manual, our charger's three steps yours;" | Takeaway line one off-white "CHAT: THE MANUAL, 3 STEPS YOURS", small "OUR EXAMPLE" under it (one entrance) | payoff | U |
| 22 | 43.4-44.6 | "Task's the garage," | Line two in amber "TASK: THE GARAGE" | payoff | V |
| 23 | 44.6-47.6 | "built for one yes before paying, Google says." | Line three in amber "BUILT FOR 1 YES BEFORE PAYING", small "OUR EXAMPLE · GOOGLE SAYS" under it (one entrance) | payoff | W |
| 24 | 49.0-52.0 | "Want more? Subscribe, and comment what we should explain next." | Red "SUBSCRIBE" button and a comment button beside it; nothing under them (L24) | close | X |

## The parts, in one line each
- Toggle: the Gemini app's home-screen toggle from Chat to Task (row 3); "Chat" and "Task" are Google's own words for its two sides (claims.md row 8).
- Manual: Chat, where Gemini answers (row 10: before Tasks, "an assistant that simply answers your questions"); you do the steps.
- Strip and meter: our example's 3 steps for a charger (the steps of Google's own example, row 5, plus paying, rows 7, 8), counted as YOUR STEPS.
- Garage: a California garage that does the work and must contact you before extra costs (S2, S3).
- BUILT TO STOP FOR YOUR YES OR PRE-APPROVAL: Google says Gemini is designed to ask for your confirmation or pre-approval before clicking "Buy" (row 7).
- Padlock: Tasks was only for paid subscribers (row 11); now rolling out free in six countries (rows 1, 1b).
