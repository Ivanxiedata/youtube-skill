# Beats: nano-banana-3-layers (workflow step 3)

Written 2026-12-09 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"Nano Banana 3 Layers: Edit Text in an AI Image"** + thumbnail **"LEARN GOOGLE'S NANO BANANA 3 IN 60 SECONDS"**. The hook sells the viewer's moment (fix the headline, and the rest of the picture stays); the how (layers on request; a live text SVG file from the developer API or Google Flow app) comes after. Every claim traces to `research.md` / `brief.json`.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. The renderer times every cut from the real `vo_lines.json` and the measured pauses; the film ends at 60.0 s at most.

**The story everyone knows (lesson L3, gate G13): old cartoons, then clear sheets** (`research.md` S1-S3). Early cartoons drew everything on one sheet, the background retraced each time (S1, Gertie the Dinosaur, 1914); later, characters went on clear sheets (cels) over one painted background (S2, S3).
The mascot is the cartoonist and the poster's maker (coral hoodie, costume: an amber beret). The AI is a robot with a teal screen for a head, labelled "NANO BANANA 3" (visibly AI, brand casting). The dinosaur is a small cartoon dinosaur (teal), the background hills and a tree.
Where it stops (`research.md`): cels were drawn apart from the start, Nano Banana 3 splits "a finished picture", "on request"; the cartoonist redrew a sheet by hand, here you retype the headline in a live text SVG file from the developer API or Google Flow app.

The flow the owner chose (lesson L25): **one counted example, our example: our sale poster** (beach, bottle, headline "SUMER SALE" with a typo), from the hook to the close;
a **meter "CHANGES (OUR EXAMPLE)"** with three chips BEACH / BOTTLE / HEADLINE, no digits: all three lit when the poster is redrawn (shot 8), only HEADLINE when it is retyped (shot 16), each chip lit on the frame the picture changes that part (L34);
**the how on one poster that grows** (whole -> request -> three layers -> labels -> the SVG file -> the cursor) with a highlight on what the voice names;
the proof is **Google's own words** (rows 4-9).

Colours (`docs/brand.md`, lesson L88; only palette values, shades by alpha over them): ground dusk purple `#120C22` -> `#2A1C46`; the poster: sky `#2A1C46`, sea teal `#2DB2AE`, sun and sand amber `#FFC66E`, bottle off-white `#F8E9CC` with a `#120A1C` outline, headline band off-white with dark `#120A1C` text; paper sheets off-white; clear sheets off-white at alpha 0.25 with an off-white edge; the robot's screen, ticks, "STAY" and the clear-sheet glow teal; tabs, the beret, the lit meter chips and the takeaway punchline amber; unlit chips off-white at alpha 0.3; red `#E4493F` only on the sticker and Subscribe.

## Word table (per beat, written before the body, L21; round 1: 124; after gate rounds 1-2's fixes 131, inside the gate's 5% over 125)
| Beat | Line(s) | Budget | Spoken words (`wc -w`), round 3 |
|---|---|---|---|
| hook + turn | lines 1-2 | 20 | 17 + 2 = 19 (gate round 1 M3 payment: "risk" cut; round 2 M-B: "but never" -> "without changing", net 0) |
| before (story, tech) | lines 4-5 | 26 | 11 + 16 = 27 (gate M1: "stays one flat sheet") |
| now (story, tech, how) | lines 7-9 | 41 | 9 + 14 + 22 = 45 (gate round 1 M3: "developer", "app"; round 2 M-A: "live text") |
| why (the example) | line 11 | 9 | 11 (gate M2: "on their layers") |
| takeaway | line 13 | 19 | 19 (gate M4, net 0) |
| close | line 15 | 10 | 10 |
| total | | 125 | 131 (`wc -w film/script.txt` -> `131 film/script.txt`, the gate's cap 125 + 5%; per line, `awk 'NF{print NF}' film/script.txt`: 17 2 11 16 9 14 22 11 19 10) |

## Hooks
Written against `.claude/skills/yt-script/hooks.json` after reading `hookscore.py`'s word lists (lesson L33): you, a digit ("3"), a stakes word ("never", "risk"), a curiosity word ("but", "what's"). Every draft opens with the topic's name (L14) in one sentence with the hook (L16), at most 18 spoken words ("A I" is 2).

### 1 (chosen) 52 WEAK (formula: The Warning)
"Nano Banana 3, Google's image AI, lets you fix your headline without changing what's around it." (17 spoken words; scored alone with `--hook`, the digit as written "3").
Why below 72 (the reason, L33): gate round 1 M3 paid one word here ("risk" cut, 70 -> 66), and gate round 2 M-B ruled "but never what's around it" a second meaning ("never lets you fix what's around it", the opposite of the hook, L98), so "but never" became "without changing" (66 -> 52: no stakes or curiosity word left). Clarity and the gate's must-fix outrank the 72 check; every stakes word that fits 17 words ("never", "risk") either reads two ways or was paid for the kind words of line 9.
Why below 72 for the round-1 hook too: ADDRESS is capped at 66 because the topic's name and its kind word take the first 7 spoken words (L14, L67), so "you" can't sit in the first 6; adding a third curiosity word put line 1 over 18 words (L46).
3-second test: someone who knows no AI tech hears "Google's image AI lets me fix the headline on my picture without messing up the rest". No architecture word ("layers" is kept out of line 1); it ends on the outcome, not "but how?" (L31). "without changing what's around it" is Google's claim (rows 5, 8, 12), and line 1 names Google.
Panels: title card; the robot "NANO BANANA 3" and our poster with the typo; the glow around the beach and bottle that stay.

### 2 (runner-up) 68 WORKABLE
The round-1 runner-up began "Nano Banana 3, Google's image AI, splits your picture so you fix 1 word" (20 spoken words: over 18; "splits your picture" also drops "on request").

## Shots (one per `viewer.md` item; every shot about 1.5-3.5 s; PLACE letters: a new letter after every cut, L47)
Times are the draft voicing's (`$RUNNER_TEMP/nano-banana-3-layers/draft1/vo_lines.json`, before the beat-gap pass); the make re-times from the real voice.
| # | time (est.) | spoken line (span) | ON SCREEN | purpose | place |
|---|---|---|---|---|---|
| 1 | 0.0-2.6 | "Nano Banana three, Google's image A I," | Full-screen title card from frame 0: small "LEARN GOOGLE'S", huge amber "NANO BANANA 3", red tilted sticker "IN 60 SECONDS"; corner tag "Nano Banana 3 · 60s" on every frame; cut on the measured pause inside line 1 (L16) | hook | A |
| 2 | 2.6-4.3 | "lets you fix your headline," | The robot (teal screen head) labelled "NANO BANANA 3" beside our poster: beach (teal sea, amber sun and sand), bottle, headline band "SUMER SALE"; the robot's cursor on the headline; slow linear push to 1.1 | hook | B |
| 3 | 4.3-6.6 | "without changing what's around it." | Close on the poster; a soft teal glow traces the beach and the bottle (eases in over 0.6 s), they don't move; push to 1.1 | hook | C |
| 4 | 6.6-9.0 | "Here's how." | The mascot in an amber beret at an old drawing desk, a stack of paper sheets; push | turn | D |
| 5 | 9.3-11.0 | "Early cartoons drew everything on one sheet," | Tab "BEFORE"; the mascot draws a small teal dinosaur and the hills and tree behind it on one off-white sheet (hand drawn only once the arm is up, L52) | beat (before, story) | E |
| 6 | 11.0-12.9 | "background retraced each time." | On a cut: the sheets fan out, each with the dinosaur in a new pose and the same hills and tree drawn again; label "BACKGROUND RETRACED EACH TIME" | beat (before, story) | F |
| 7 | 13.2-15.4 | "You'd think our A I poster stays one flat sheet:" | Our poster as one sheet; card "OUR EXAMPLE: OUR POSTER" with chips "BEACH", "BOTTLE", "HEADLINE" under it (one entrance with the card); the mascot's thought bubble "ONE FLAT SHEET" (no figure inside it, L44) | beat (before) | G |
| 8 | 15.4-18.0 | "one typo fix changes it all." | The typo "SUMER" circled; a wipe crosses the poster edge to edge and draws all of it again; meter "CHANGES (OUR EXAMPLE)": BEACH, BOTTLE, HEADLINE light amber as the wipe passes each (L34) | beat (before) | H |
| 9 | 18.9-20.9 | "Later, characters went on clear sheets" | Tab "NOW"; the mascot lays a clear sheet with the dinosaur over a painted background of hills and a tree | beat (now, story) | I |
| 10 | 20.9-23.0 | "over one background." | The dinosaur sheet slides out on a cut-change, a new one with the dinosaur in a new pose lies in; the background stays; label "ONE BACKGROUND" | beat (now, story) | J |
| 11 | 23.4-25.6 | "Nano Banana three splits a finished picture" | The robot "NANO BANANA 3" and our finished poster, whole; label "A FINISHED PICTURE" | beat (now) | K |
| 12 | 25.6-27.4 | "into layers, on request:" | The mascot's chat bubble to the robot "SPLIT INTO LAYERS" and label "ON REQUEST" (one entrance); then the poster comes apart into three stacked, fanned clear layers (0.7 s ease) | beat (now) | L |
| 13 | 27.4-29.7 | "background, objects, text." | The three layers get labels as the voice names each: "BACKGROUND" (beach), "OBJECTS" (bottle), "TEXT" (headline); the named layer glows teal; on the background layer the sand where the bottle stood is whole, with a short teal shimmer (gate round 1 M6, row 5, no label) | how | M |
| 14 | 30.2-32.6 | "In a live text S V G file, from the developer A P I or Google Flow app," | On a cut: a file card "LIVE TEXT SVG FILE" holding the text layer; two tags above it "DEVELOPER API" and "GOOGLE FLOW APP" (one entrance with the card) | how | N |
| 15 | 32.6-35.4 | "you retype the headline." | A cursor in the headline: "SUMER SALE" becomes "SUMMER SALE" letter by letter; label "YOU RETYPE THE HEADLINE" | how | O |
| 16 | 36.4-37.9 | "Only the headline changes;" | Meter "CHANGES (OUR EXAMPLE)": only HEADLINE lights amber (0.5 s cross-fade), BEACH and BOTTLE unlit | why | P |
| 17 | 37.9-39.8 | "beach and bottle stay on their layers." | BEACH and BOTTLE get a teal tick and "STAY ON THEIR LAYERS"; the fixed poster "SUMMER SALE", beach and bottle where they were; push | why | Q |
| 18 | 40.8-42.5 | "So, what we learned:" | Card "WHAT WE LEARNED", two mini panels: "BEFORE": our poster as one sheet, meter all three lit (shot 8's drawing); "NOW": the three layers, meter only HEADLINE lit, BEACH and BOTTLE ticked "STAY ON THEIR LAYERS" (shots 12 and 17's drawings, L38); grows slowly from its first frame | payoff | R |
| 19 | 42.5-45.0 | "like clear sheets, layers on request change our headline," | Takeaway card, line one off-white "LIKE CLEAR SHEETS: LAYERS, ON REQUEST, CHANGE OUR HEADLINE", a small clear sheet beside it; push from its first frame (L23) | payoff | S |
| 20 | 45.0-47.7 | "not, as before, our whole poster." | Line two amber "NOT, AS BEFORE, OUR WHOLE POSTER" (one entrance) | payoff | T |
| 21 | 48.6-52.6 | "Want more? Subscribe, and comment what we should explain next." | Red "SUBSCRIBE" button and a comment button; nothing under them (L24) | close | U |

## The parts, in one line each
- The robot: Nano Banana 3, Google's image model (row 1).
- The poster's three layers: "Prompt a flat image into separate layers: the background, the objects, and the text." (row 4), asked for in the prompt (row 10).
- "LIVE TEXT SVG FILE", "DEVELOPER API", "GOOGLE FLOW APP": "Request SVG outputs in the API or Google Flow ... live editable text" (row 6).
- The cursor: "Rewrite, restyle, or reposition copy directly inside the vector file" (row 7), "without another model call" (row 9).
- "STAY ON THEIR LAYERS": "work on one layer without disturbing the others" (row 5), "keeping the rest of the scene completely untouched" (row 12).
- The cartoons: S1 (background retraced), S2-S3 (clear sheets over a static background).
