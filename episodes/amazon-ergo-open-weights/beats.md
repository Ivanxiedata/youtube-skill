# Beats: amazon-ergo-open-weights (workflow step 3)

Written 2026-12-08 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"Amazon Ergo (Dec 2026): Who Tests an AI You Run Yourself?"** + thumbnail **"LEARN AMAZON ERGO IN 60 SECONDS"**. The hook sells the viewer's moment (a coding AI you download free and run yourself) and opens its question (who tests it?); the how (Ergo, ready to run on your servers; your prompts stay; testing and guardrails, Ergo's limits, are yours) comes after. Every claim traces to `research.md` / `brief.json`.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. The renderer times every cut from the real `vo_lines.json` and the measured pauses; the film ends at 60.0 s at most.

**The story everyone knows (lesson L3, gate G13): a restaurant, and its recipe cooked at home** (`research.md` S1-S5). At a restaurant the kitchen cooks your order (our scene; inspectors check restaurant kitchens, S2, S3); now the restaurant shares its recipe (S1) and you cook at home, where cooking it safely is your job (S4, S5).
The mascot is the diner and home cook (coral hoodie; costume: a white chef's hat in off-white `#F8E9CC`). The restaurant's chef is a stick figure in an amber apron (a person, story only). Ergo is a robot with a teal screen for a head (visibly AI, brand casting); the closed AI is the same robot shape with a grey screen, behind a padlocked door. Who gives orders never maps to skin tone: all faces cream.
Where it stops (`research.md`): a recipe is instructions, Ergo is ready to run (said "but ready to run" and drawn "UNLIKE A RECIPE: READY TO RUN", shot 10); Amazon tested Ergo before release (said and drawn, shot 13); your tests act on your own work (drawn: your test list acts on our example's code, shot 14).

The flow the owner chose (lesson L25): **one counted example, our example: ten prompts holding our code** (ten small prompt cards, "OUR EXAMPLE: OUR CODE" on them each time they are drawn), from shot 7 to the close;
a **meter "OUR PROMPTS THAT GO TO CLOSED AI"** (said as "go to its servers"): it fills one tick per card as each card lands in the closed servers (shot 7, 10 of 10), and stays at 0 when the ten cards land in "YOUR SERVERS" (shot 11), with the chip "THEY STAY" entering on the last card's landing (L34);
**the how on one picture that grows**: the recipe -> the box "ERGO" ("UNLIKE A RECIPE: READY TO RUN") -> your server rack -> your test list and guardrail fence, with a highlight on what the voice names;
the proof is **Amazon's own words** (rows 4-7).

Colours (`docs/brand.md`, lesson L88): ground dusk purple `#120C22` -> `#2A1C46`; panels `#2A1C46` with off-white `#F8E9CC` frames; text off-white `#F8E9CC` outlined `#120A1C`; Ergo's screen, "YOUR SERVERS", ticks, the guardrail fence teal `#2DB2AE`; tabs, prompt cards' edges, the recipe card's title, the chef's apron amber `#FFC66E`; the closed robot's screen, padlock and "ITS SERVERS" in a grey made from the ground by alpha (`#F8E9CC` at 0.35 over `#2A1C46`, L88); red `#E4493F` only on the sticker and Subscribe. The caught test row uses the amber `#FFC66E` cross, not red.

## Word table (per beat, written before the body, L21; 125 spoken words after gate round 2, `wc -w film/script.txt`)
| Beat | Line(s) | Budget | Spoken words (`wc -w`) |
|---|---|---|---|
| hook | line 1 (name + hook) | 18 | 18 ("A I" 2) |
| turn | line 2 | 4 | 4 |
| before (story, tech) | lines 3-4 | 22 | 8 + 12 = 20 (round 1: a word cut from line 4, -1; round 2: "Closed A I's", -1) |
| now (story, tech) | lines 5-6 | 27 | 12 + 14 = 26 (round 1: "and" cut, -1; line 6 reworded to "but ready to run", +0) |
| misconception and the job | line 7 | 24 | 23 (round 1 M1: the reason "but our code can look right and fail" +7 and the gloss +2, two words paid, -2; round 2: "pre-release", -1; "Ergo's limits", 0) |
| takeaway | line 8 | 24 | 24 (round 1 M3: the condition after its claim, -1; round 2 M1: "as before, our ten prompts go to closed A I", +5; "with" cut, -1) |
| close | line 9 | 10 | 10 |
| total | | 129 | 125 (round 0: 119; round 1: 123) |

## Hooks
Written against `.claude/skills/yt-script/hooks.json` after reading `hookscore.py`'s word lists (lesson L33): "you", a stakes word ("before"), a curiosity word ("but", "who" is not on the list; "before" counts for both). The digit: none can be spoken as a digit (the voice says numbers in words), so the score below is the sentence as spoken (L33).
Every draft opens with the topic's name (L14) in one sentence with the hook (L16), the kind word right after the name ("a coding A I", L67), at most 18 spoken words with "A I" as 2 (L46).

### 1 (chosen) 60 WORKABLE (formula: Open Question)
"Amazon Ergo, a coding A I you download free and run yourself, but who tests it before use?" (18 spoken words; scored alone with `--hook` as spoken).
Why below 72: the scorer's SPECIFICITY needs a digit, and every number here would be spoken in words; the drafts with "$0" scored 73 on paper and 52-60 as spoken. "checks the risk" (65) was dropped for "tests it": Amazon's word is "testing the model" (row 6), and "risk" is not in its sentence (L89: read the hook against the narrowing list before choosing by score).
3-second test: someone who knows no AI tech hears "Amazon has a coding AI I can download for free and run myself, and the video will tell me who tests it". The topic is the first words; no architecture word ("weights" is never in line 1); it ends on a real question, not "but how?" (L31); "free" sits on "download" (narrowing 1), and "run yourself" is one way, not the only one (narrowing 3).
Panels: title card; the download arrow "FREE DOWNLOAD" into a rack "YOUR SERVERS" with Ergo on it; the mascot beside it, the chip "WHO TESTS IT?".

### 2 (runner-up) 65 WORKABLE
"Amazon Ergo, a free coding A I you can run yourself, but who checks the risk before use?" (18 spoken words; "free" without "download" reads as free to run, narrowing 1; "risk" is not Amazon's word.)

## Shots (one per `viewer.md` item; every shot 1.5-3.5 s at about 3 words a second, none over 5 s; PLACE letters: a new letter after every cut, L47)
| # | time (est.) | spoken line (span) | ON SCREEN | purpose | place |
|---|---|---|---|---|---|
| 1 | 0.0-2.0 | "Amazon Ergo, a coding A I" | Full-screen title card from frame 0: small "LEARN", huge amber "AMAZON ERGO", red tilted sticker "IN 60 SECONDS"; cut on the measured pause inside line 1 (L16) | hook | A |
| 2 | 2.0-4.2 | "you download free and run yourself," | A cloud tile with a download icon, no words, at the top; a teal arrow "FREE DOWNLOAD" runs down to a server rack "YOUR SERVERS"; the Ergo robot (teal screen head) stands on the rack; slow linear push to 1.1 | hook | B |
| 3 | 4.2-6.4 | "but who tests it before use?" | The mascot (chef's hat) beside the rack, hand on chin; a chip "WHO TESTS IT?" eases in above the robot | hook | C |
| 4 | 6.9-8.3 | "A recipe answers that." | The mascot holds up a large recipe card: amber title "RECIPE", three short lines; push to 1.1 | turn | D |
| 5 | 9.7-12.3 | "At a restaurant, the kitchen cooks your order." | Tab "BEFORE"; a restaurant counter; the mascot hands an order slip through the hatch; the chef (amber apron) cooks behind it; label "THEIR KITCHEN" | beat (before, story) | E |
| 6 | 12.3-14.1 | "Closed A I's like that:" | Tab "BEFORE"; a building "ITS SERVERS" with a padlocked door; inside, through a window, the closed robot (grey screen); label "CLOSED AI" | beat (before) | F |
| 7 | 14.1-16.6 | "our ten prompts go to its servers." | The mascot at a laptop; ten small prompt cards ("OUR EXAMPLE: OUR CODE") fly one by one into "ITS SERVERS"; meter "OUR PROMPTS THAT GO TO CLOSED AI" ticks once per card as it lands, 10 of 10 | beat (before) | G |
| 8 | 18.0-20.2 | "Now the restaurant shares its recipe:" | Tab "NOW"; the chef hands the recipe card over the counter to the mascot; label "SHARED RECIPE" | beat (now, story) | H |
| 9 | 20.2-22.4 | "cook at home, food safety's yours." | On a cut: the mascot at a home stove, a pot with a thermometer in it; label "AT HOME: FOOD SAFETY'S YOURS" | beat (now, story) | I |
| 10 | 22.4-24.4 | "Ergo's that recipe, but ready to run:" | Tab "NOW"; the recipe card cross-fades (0.7 s) into a box "ERGO" with the robot's teal screen on its front; beside it "UNLIKE A RECIPE: READY TO RUN" (one entrance with the box) | beat (now) | J |
| 11 | 24.4-27.0 | "on your servers, our prompts stay." | The rack "YOUR SERVERS" with Ergo on it; the ten prompt cards ("OUR EXAMPLE: OUR CODE") fly from the laptop into the rack; the meter "OUR PROMPTS THAT GO TO CLOSED AI" stays at 0; the chip "THEY STAY" enters when the last card lands | beat (now) | K |
| 12 | 28.4-30.0 | "You'd think Amazon tests it." | A building "AMAZON" far left, a dashed line to your rack with a grey "?" on it; label "AMAZON TESTS IT?" | beat (misconception) | L |
| 13 | 30.0-31.6 | "It did, pre-release," | Amazon's building with a clipboard "TESTED PRE-RELEASE" and a teal tick; the dashed line to your rack fades out (0.7 s) | beat (correction) | M |
| 14 | 31.6-34.0 | "but our code can look right and fail;" | Your rack "YOUR SERVERS"; the mascot holds a clipboard "YOUR TESTS · OUR EXAMPLE"; row 1 ticks teal "LOOKS RIGHT"; then row 2 gets an amber cross "RUN IT: FAILS" (row 6e) | beat (why) | N |
| 15 | 34.0-36.8 | "there, testing and guardrails, Ergo's limits, are yours." | The clipboard stays; a teal fence "YOUR GUARDRAILS: ERGO'S LIMITS" rises around the rack (scale 0.5 s); label "ON YOUR SERVERS: YOURS" | beat (now) | O |
| 16 | 38.2-40.0 | "So, what we learned:" | Card "WHAT WE LEARNED" with two mini panels drawn from shots 7 and 11/15: "BEFORE · CLOSED AI": the ten "OUR EXAMPLE: OUR CODE" cards in the padlocked "ITS SERVERS", the meter at 10; "NOW": the ten cards in "YOUR SERVERS" with Ergo, the meter at 0 with "THEY STAY", the clipboard "YOUR TESTS · OUR EXAMPLE" and the fence "YOUR GUARDRAILS: ERGO'S LIMITS"; push to 1.05 | close (takeaway) | P |
| 17 | 40.0-41.8 | "as before, our ten prompts go to closed A I;" | The "BEFORE · CLOSED AI" mini panel highlighted (amber frame) | close (takeaway) | Q |
| 18 | 41.8-43.8 | "Ergo keeps them on your servers," | Takeaway card line one in off-white: "ERGO KEEPS OUR 10 PROMPTS ON YOUR SERVERS" with the small rack beside it; push to 1.05 | close (takeaway) | R |
| 19 | 43.8-45.6 | "testing and guardrails yours." | Line two in amber: "TESTING AND GUARDRAILS: YOURS" | close (takeaway) | S |
| 20 | 47.0-50.5 | "Want more? Subscribe, and comment what we should explain next." | A red "SUBSCRIBE" button and a comment button beside it; nothing under them (L24) | close (ask) | T |

## The parts, in one line each
- Title card -> the free download into your servers -> who tests it?
- Restaurant: the kitchen cooks your order -> closed AI: our ten prompts go to its servers (meter 10).
- The recipe shared -> cook at home, food safety's yours -> Ergo's that recipe, but ready to run -> our ten prompts stay (meter 0).
- You'd think Amazon tests it -> it did, pre-release -> but code can look right and fail -> there, testing and guardrails, Ergo's limits, are yours.
- What we learned: our ten prompts go to closed AI, as before; Ergo keeps them on your servers, testing and guardrails yours. Subscribe.
