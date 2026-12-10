# Beats: gemini-agent-swappable-models (workflow step 3)

Written 2026-12-10 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"Gemini Agent Takes Claude 5.5: No Second App for Your Work"** + thumbnail **"LEARN GOOGLE'S GEMINI AGENT IN 60 SECONDS"**.
The hook sells the viewer's moment (give Claude one task step and never copy your work); the story is a camera and its lenses; every claim traces to `research.md` / `brief.json`.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. Times are estimates at about 2.8 words a second with 1.4 s beat pauses; the renderer re-times every cut to the real `vo_lines.json`.

## Word table (per beat; `awk 'NF{print NF}' film/script.txt` pasted, spelled "A I" = 2; gate round 1 fixes M1, M2, M4, M7 applied)
```
$ awk 'NF{print NF}' film/script.txt
20
10
11
20
14
22
23
10
$ wc -w film/script.txt
130 film/script.txt
```
| Beat | Line | Budget | Words |
|---|---|---|---|
| hook | 1 | 20 | 20 |
| turn | 2 | 10 | 10 |
| before (story) | 3 | 11 | 11 |
| before (tech) | 4 | 20 | 20 |
| now (story) | 5 | 14 | 14 |
| now (tech) | 6 | 22 | 22 |
| takeaway | 7 | 23 | 23 |
| close | 8 | 10 | 10 |
| total | | 130 | 130 |
130 is under the gate's cap of 131 (125 + 5%); the first draft was 123, round 1 added 7 (critic's fixes M1 +1, M2 +1, M4 +5, M7 0; the hook's stakes word kept with "never copy", +1, paid by "Here's why: a camera" -1).

## Hooks
Scored with `hookscore.py` (word lists read first, L33: "you" in the first 6 words, a digit, "never" for stakes, "but" and "why" for curiosity). Digits in the scored text; the voice says the words.
Every hook opens with the topic's name "Gemini agent" and its kind word (L14, L67); line 1 has no spelled letters after round 1, so its cap is 20 spoken words (L46).

### 1 (chosen, after gate round 1) 72 STRONG
"Gemini agent, Google's work agent, lets you give Claude 1 task step, but why do you never copy your work?"
As spoken: "Gemini agent, Google's work agent, lets you give Claude one task step, but why do you never copy your work?" (20 spoken words; score of the scored form 72).
Gate round 1: "Google's A I" -> "Google's work agent" (M1: one kind word per part), "one step" -> "one task step" (M2), "never move" -> not used (M3: overclaims row 6). The critic's "stay put" scored 56 (no stakes word), so "never copy" (row 7: "you should not have to ... copy drafts across apps") keeps the stakes word: 72.
3-second test: the topic, what you get (give another company's AI one task step) and the question the video answers (no copying your work). A why-question, not "but how?" (L31); the turn answers "Here's why: a camera."
Condition (your company's admin) in line 6 and the takeaway.
Panel: the title card, then the Gemini robot with the open folder "YOUR WORK" and the lit job card "OUR EXAMPLE: ONE TASK STEP"; the Claude robot takes the card; the folder stays.

### 2 (runner-up) 74 STRONG
"Gemini agent, Google's work agent, lets you give Claude 1 task step, but why don't you copy your work before?"
Why 1 over 2: "before" at the end is filler for the scorer.

### All hooks scored
| Score | Hook | Note |
|---|---|---|
| 82 | "Gemini agent, Google's AI, lets you give Claude 1 step, but why do you never lose your work?" | "lose" overclaims the before (copying, not losing) |
| 74 | "Gemini agent, Google's AI, lets you give Claude 1 step, but why does your work never move?" | round 1 hook; "A I" for both parts (M1), "never move" overclaims (M3) |
| 74 | "Gemini agent, Google's work agent, lets you give Claude 1 task step, but why don't you copy your work before?" | runner-up |
| **72** | **"Gemini agent, Google's work agent, lets you give Claude 1 task step, but why do you never copy your work?"** | chosen |
| 56 | "Gemini agent, Google's work agent, lets you give Claude 1 task step, but why does your work stay put?" | no stakes word |
| 56 | "Gemini agent, Google's work agent, lets you give Claude 1 task step without copying your work, but why?" | |
| 65 | "Gemini agent, Google's AI for work, can swap in Claude's models, but you never copy your work over." | |
| 57 | "Gemini agent, Google's AI for work: you can swap in 2 rival makers' models, but never copy your work over." | |

## Shots (about 2-3 s each; times estimated)
| # | Time | Spoken | ON SCREEN | Purpose |
|---|---|---|---|---|
| 0 | 0.0-2.0 | "Gemini agent, Google's work agent," | Title card: "LEARN GOOGLE'S", amber "GEMINI AGENT", red sticker "IN 60 SECONDS"; corner tag "Gemini agent · 60s" | hook: topic |
| 1 | 2.0-4.4 | "lets you give Claude one task step," | Teal-screen robot "GEMINI AGENT", open folder "YOUR WORK" (a page of files, a note card, a how-to card); three blank job cards, the middle lights amber, tag "OUR EXAMPLE: ONE TASK STEP" | hook: the moment |
| 2 | 4.4-6.8 | "but why do you never copy your work?" | Amber-screen robot "CLAUDE" takes the lit card; the folder stays by the Gemini robot | hook: the question |
| 3 | 6.8-8.6 | "Claude is Anthropic's A I model." | Label "CLAUDE: ANTHROPIC'S AI MODEL" | turn: kind word |
| 4 | 8.6-10.0 | "Here's why: a camera." | On a cut: a camera; "HERE'S WHY: A CAMERA" | turn |
| 5 | 11.4-13.2 | "A compact camera's lens is built in:" | Tab "BEFORE"; mascot with a camera strap holds a compact camera; "COMPACT CAMERA: LENS BUILT IN" | before: story |
| 6 | 13.2-15.4 | "new lens, second camera." | He twists, the lens won't come off; a second compact with a long lens appears; "NEW LENS, SECOND CAMERA" | before: story cost |
| 7 | 15.8-18.8 | "A one-maker app, with only its maker's A I, is that camera:" | Tab "BEFORE"; app window "ONE-MAKER APP: ONLY ITS MAKER'S AI", teal robot built in, open folder inside; meter "APPS WITH YOUR WORK" + "OUR EXAMPLE", one tile | before: tech |
| 8 | 18.8-20.6 | "Claude means a second app," | Second window "CLAUDE'S APP" with the amber robot | before: tech cost |
| 9 | 20.6-22.4 | "your work copied." | The mascot drags a copy of the folder across by hand, pages spilling; meter second tile; "YOUR WORK COPIED" | before: counted |
| 10 | 23.8-25.8 | "A system camera's lens comes off," | Tab "NOW"; mascot twists the lens off a bigger body; "SYSTEM CAMERA: LENS COMES OFF" | now: story |
| 11 | 25.8-27.2 | "even other makers';" | Lens stamped "OTHER MAKER" clicks on; "EVEN OTHER MAKERS' LENSES" | now: story |
| 12 | 27.2-29.0 | "photos stay in the body." | Memory card in the body glows; "PHOTOS STAY IN THE BODY" | now: story, what stays |
| 13 | 29.4-31.8 | "Gemini agent is that body, A I models its lenses:" | Tab "NOW"; body reads "GEMINI AGENT", open folder "YOUR WORK" inside; two lenses "AI MODELS"; "AI MODELS = ITS LENSES" | now: tech mapping |
| 14 | 31.8-34.4 | "once your company's admin allows Claude," | Shelf, amber lens "CLAUDE" behind a padlock; stick figure "YOUR COMPANY'S ADMIN" turns a key, lock opens teal; "YOUR COMPANY'S ADMIN ALLOWS CLAUDE"; card "UNLIKE A CAMERA: YOUR ADMIN ALLOWS THE LENS" | now: condition, stop 1 |
| 15 | 34.4-35.8 | "it plugs in;" | The Claude lens clicks onto the "GEMINI AGENT" body and lights amber; job card "ONE TASK STEP" fills with lines of writing, then turns teal | now: the step, stop 2 |
| 16 | 35.8-37.4 | "your work stays." | Open folder stays inside; meter one tile + "OUR EXAMPLE"; "YOUR WORK STAYS" | now: counted |
| 17 | 38.8-43.4 | "So, what we learned: as before, one-maker apps mean a second app for Claude;" | "WHAT WE LEARNED": AS BEFORE panel (the one-maker app and Claude's app, copied folder, meter two tiles, "OUR EXAMPLE") | close: conclusion |
| 18 | 43.4-46.4 | "now, a lens your admin allows on Gemini agent." | NOW panel (the body with the Claude lens, folder inside, meter one tile, "OUR EXAMPLE") | close: conclusion |
| 19 | 46.4-49.0 | (hold) | Takeaway card: "AS BEFORE: ONE-MAKER APPS MEAN A SECOND APP FOR CLAUDE" / amber "NOW: A LENS YOUR ADMIN ALLOWS ON GEMINI AGENT" | close: takeaway |
| 20 | 49.0-54.0 | "Want more? Subscribe, and comment what we should explain next." | Mascot waves; red Subscribe button and a comment button; nothing under them (L24) | close: the ask |

Colours (L88, `docs/brand.md`): ground dusk purple; Gemini robot screen teal `#2DB2AE`; Claude robot screen and lens amber `#FFC66E`; labels off-white `#F8E9CC` outlined `#120A1C`; red only on the sticker and Subscribe.
The mascot: cream face, coral hoodie, a camera strap (the story's costume).

## On-screen words and their sources
"GEMINI AGENT", "GOOGLE'S": rows 1, 2. "CLAUDE: ANTHROPIC'S AI MODEL": rows 3, 4. "OUR EXAMPLE: ONE TASK STEP", "ONE TASK STEP": our example (rows 6, 13). "YOUR WORK" (open folder: files, a note card, a how-to card): row 6 (context, skills), row 16 (memory).
"COMPACT CAMERA: LENS BUILT IN", "NEW LENS, SECOND CAMERA": S3. "SYSTEM CAMERA: LENS COMES OFF": S1, S2. "EVEN OTHER MAKERS' LENSES", "OTHER MAKER": S4. "PHOTOS STAY IN THE BODY": S5.
"ONE-MAKER APP: ONLY ITS MAKER'S AI", "CLAUDE'S APP", "YOUR WORK COPIED", "APPS WITH YOUR WORK": row 7 ("switch tools or copy drafts across apps") + our example.
"AI MODELS = ITS LENSES", "AI MODELS": rows 6, 9, 12. "YOUR COMPANY'S ADMIN", "YOUR COMPANY'S ADMIN ALLOWS CLAUDE", "UNLIKE A CAMERA: YOUR ADMIN ALLOWS THE LENS": rows 3, 5. "YOUR WORK STAYS": row 6.
"AS BEFORE: ONE-MAKER APPS MEAN A SECOND APP FOR CLAUDE", "NOW: A LENS YOUR ADMIN ALLOWS ON GEMINI AGENT": lines 4, 6, 7.
