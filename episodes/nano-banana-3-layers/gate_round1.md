gate: fail (7 must-fix, 0 should-fix)

# Gate round 1: critic (strong)

## Student
The student's notes and answers (round 1, Sonnet) are verbatim in `gate_student1.md` (same folder); not re-pasted here.
In short: main idea matches `lesson.md`'s; Q1, Q2, Q3 answered fully from memory; marked as taken on faith:
line 4 ("the video never says that actually happens; it only says 'you'd think'") and line 10 ("not shown why the rest wouldn't change ... a normal AI editor could do this too");
could not explain "S V G file", "the A P I" ("what using it means for me"), "Google Flow" ("no explanation of what it is");
wishes (out of scope by the wish rule): how the split works, how well, version 2 vs 3, "on request where? a prompt? a button?" (item 12's chat bubble shows it);
scroll-away: line 3 (cartoon history), the takeaway ("clumsy"), the outro (exempt).

## G0
Pass. `viewer.md` holds only spoken lines and plain picture descriptions; its Spoken block equals `film/script.txt` line for line (diff empty). Style A; 124 words:
```
$ wc -w film/script.txt
124 film/script.txt
```
Budget: about 120-125, at most 131 (5% over 125). The fixes below together bring the script to 131 (pasted `wc -w` of the proposed full script at the end).

## G1-G13
| # | Check | Result | Fix |
|---|---|---|---|
| G1 | Main idea is an insight | pass (insight, not headline or mechanism; 23 words; no absolute word). Its scope is wrong: see G10 | M5 |
| G2 | Deepest true idea | pass. Considered row 9 ("without another model call"): it is the SVG route's detail of the same idea and line 9 already says "you retype"; not a deeper idea that fits | - |
| G3 | The student got it | **must-fix** x2: the student marked a part of Q1's key (line 4) and of Q3's key (line 10) as taken on faith. Every key part is spoken (ticked: Q1 lines 3-4, Q2 lines 7-8, Q3 lines 9-10) | M1, M2 |
| G4 | Questions worth asking | pass now; after M2 and M3 the Q3 key gains parts, so Q3 must be reworded in the same edit (L60 repeated 2026-12-07) | M2, M3 |
| G5 | Shown, not asserted | pass: meter all three lit (item 8) vs only HEADLINE (item 16); retraced background (item 6) vs one background under a swapped sheet (item 10) | - |
| G6 | Why it matters | pass (says what changes: "Only the headline is redone; beach and bottle stay."). Rewrite it from the fixed lines after this round (L72) | - |
| G7 | Misconception | **must-fix**: the belief said out loud ("works the same: one typo, it's all redone") is Google's own before for a flat picture (row 3 "instead of starting over", row 6 "flat images"), so it is true, and the correction never says what was wrong in it; the student: "the video never says that actually happens". The wrong belief is that the picture *stays* flat; the correction ("splits a finished picture into layers, on request") answers exactly that | M1 |
| G8 | No faith steps | **must-fix**: line 10 "Only the headline is redone; beach and bottle stay." has no reason in the same breath; the sources give one (row 5 "work on one layer without disturbing the others"; row 12) (L64) | M2 |
| G9 | Every line serves | **must-fix** (L67, open lesson, G12): line 9 names "the A P I" and "Google Flow", the products the feature lives in, with no kind word; the student could not explain either | M3 |
| G10 | True main idea | **must-fix** x2: (a) takeaway puts "as before" last, after the before side, and never says whose before ("not the whole poster as before"); L66/L98 repeated 2026-12-08: the before word opens the before side and names whose. (b) `lesson.md`'s main idea says "An AI picture ... on request it comes in layers": widens the one product the sources name (Nano Banana 3) to every AI picture (L68 repeated 2026-12-06) | M4, M5 |
| G11 | Carry-over limits | fail, promoted to **must-fix** by G12 (L101 open): `research.md`'s "where the analogy stops" row "The cel background never changed; in Nano Banana 3 Google says it fills in what was hidden behind each piece" (row 5) is neither drawn nor said; `lesson.md`'s "Where it stops" list skips it. The other three rows are said/drawn (items 11-12, 14-15, the robot). L93: no speed/cost win; "beach and bottle stay" is the as-good result | M6 |
| G12 | Lessons | **must-fix**: L74 (repeated 2026-12-03/06/08): `lesson.md` states word counts as summaries ("(`wc -w`: 23)", "23 words by `wc -w`"), never pasted command and output; the L76 entry is wrong ("'redone'/'redo' always the AI remaking a part": line 10's headline is redone by your retyping, with no model call, row 9). Plus the cases above that open lessons cover (L64 -> M2, L67 -> M3, L66/L98 -> M4, L68 -> M5, L101 -> M6, L89/L63 -> M1) | M7 |
| G13 | A story everyone knows | pass: Gertie and cels (S1-S3) carry the before ("everything on one sheet, background retraced each time"), the now ("clear sheets over one background") and the takeaway ("like clear sheets"); mechanism matches (the part that changes is redrawn, the still part stays) | - |

## Fails

### M1 (must-fix; G3 Q1, G7; L63, L89)
**What:** line 4 "You'd think our A I poster works the same: one typo, it's all redone." frames as a wrong belief what Google itself says is the case for a flat picture (row 3 "instead of starting over", row 6 "flat images"); the student took it on faith ("the video never says that actually happens"). The belief the main idea corrects is that the poster stays flat.
**Fix:** replace line 4 with "You'd think our A I poster stays one flat sheet: one typo, it's all redone." (14 -> 15 words, **net +1**; rows 4 "Prompt a flat image into separate layers", 6 "flat images", 3). Item 7's thought bubble "ONE SHEET" may stay (the voice says "one flat sheet"); if changed, "ONE FLAT SHEET". Rewrite `lesson.md`'s Misconception, Why it matters, Q1 key, L63/L64/L89/L100 entries from the new line.
**Rule:** When the before is the maker's own description of the old way, the wrong belief is that it can't change ("stays flat"), never the before itself, which is true.

### M2 (must-fix; G3 Q3, G8; L64)
**What:** line 10 "Only the headline is redone; beach and bottle stay." states the result with no reason in the same breath; the student: "not shown why the rest wouldn't change".
**Fix:** replace line 10 with "Only the headline is redone; beach and bottle stay on their layers." (9 -> 12, **net +3**; row 5 "so you can work on one layer without disturbing the others", row 12). Item 17: "STAY" may stay; optionally "STAY ON THEIR LAYERS" (voiced). Q3's key gains "on their layers", so reword Q3 in the same edit to ask why: "... and what happens to the rest of the poster, and why?" (L60 repeated 2026-12-07).
**Rule:** A result line ("the rest stays") carries its cause in the same sentence (its own layer), not two lines earlier.

### M3 (must-fix; G9, G12 L67)
**What:** line 9 "In an S V G file, from the A P I or Google Flow, you retype the headline." names the two products the editable text lives in with no kind word; the student: "what using it means for me", "no explanation of what it is".
**Fix:** replace line 9 with "In an S V G file, from the A P I for developers or Google Flow for designers, you retype the headline." (18 -> 22, **net +4**; row 9 "lets developers alter copy", row 10 "allowing developers", row 18 "For creatives and designers: Try it in Google Flow"). Keep both names (research narrowing). Item 14's tags may read "API: FOR DEVELOPERS" and "GOOGLE FLOW: FOR DESIGNERS" (only voiced words). Q3 asks "where"; reword to "where, and who each place is for" if the key pastes the whole line (G4).
**Payment** (budget: 124 +1 +3 +4 = 132, one over 131): line 1 "lets you fix your headline, but never risk what's around it" -> "lets you fix your headline without risking what's around it" (18 -> 17, **net -1**; keeps "you" and the topic's name, L108; drops the absolute "never", rows 5, 8, 12 still support it). Grep `beats.md`, `script.md`, `package.md` and `lesson.md` (L68 entry) for "never risk".
**Rule:** none (L67 already says it: the product a feature lives in gets its kind word the first time).

### M4 (must-fix; G10; L66, L98)
**What:** takeaway "So, what we learned: like clear sheets, layers on request redo our headline, not the whole poster as before." puts "as before" after the before side and never says whose poster; the student found it clumsy.
**Fix:** replace with "So, what we learned: like clear sheets, layers on request redo our headline, not, as before, our whole poster." (19 -> 19, **net 0**). Same edit on item 20's card: "NOT, AS BEFORE, OUR WHOLE POSTER", item 18 if it restates, and `beats.md` row 20.
**Rule:** none (L66/L98 repeated 2026-12-08 already cover it).

### M5 (must-fix; G10, G1 scope; L68)
**What:** `lesson.md` main idea "An AI picture needn't be one flat sheet: on request it comes in layers, so a fix redoes one layer, not the whole picture." claims it for every AI picture; the sources speak of Nano Banana 3 only (rows 4, 10).
**Fix:** `lesson.md` only (0 spoken words): "A Nano Banana 3 picture needn't stay one flat sheet: on request it splits into layers, so a fix redoes one layer, not everything." (24 words; the plain "Nano Banana 3 picture needn't be ... not the whole picture" is 26, over 25). Paste the `wc -w` command and output under it.
**Rule:** The main idea's subject is the product the sources name, never "an AI X".

### M6 (must-fix; G11 promoted by G12, L101)
**What:** the "where the analogy stops" row "The cel background never changed; in Nano Banana 3 Google says it fills in what was hidden behind each piece" (row 5) is in no `viewer.md` item; `lesson.md`'s "Where it stops" omits it.
**Fix:** picture only (0 spoken words, no card words): in item 13, when the BACKGROUND layer (the beach) slides out from under the bottle, the sand where the bottle stood is shown filled in with a soft teal shimmer, no label; in item 10, the painted background is already whole under the dinosaur (painted once, by hand). Quote item 13 in `lesson.md`'s Where it stops and L101 entry. Do not add a card (G9: no card word the voice doesn't say).
**Rule:** none (L101 says every row; add a check that the count of "where it stops" rows equals the count quoted in `lesson.md`).

### M7 (must-fix; G12, L74, L76)
**What:** `lesson.md` states counts as summaries ("(`wc -w`: 23)", L58 "23 words by `wc -w`"), not pasted command and output (L74 repeated 2026-12-03/06/08); its L76 entry claims "'redone'/'redo' always the AI remaking a part", false for line 10 (you retype the headline; row 9 "without another model call").
**Fix:** after M1-M6, rewrite `lesson.md`: paste `wc -w` command and output for the main idea and the script; L76 entry: "'redone'/'redo': a part of our poster made again, by the AI before (line 4), by your retyping now (lines 9-10); the meter counts it"; re-quote every Lesson check, key, Why it matters and Misconception entry from the new `film/script.txt`; grep with `grep -rinE` over the whole folder, one pattern per removed phrase ("works the same", "never risk", "as before", "the whole poster"), and paste command and output.
**Rule:** none (L74).

## Proposed script after M1-M4 (131 words)
```
$ wc -w new.txt
131 new.txt
```
Nano Banana three, Google's image A I, lets you fix your headline without risking what's around it. (17)
Here's how. (2)
Early cartoons drew everything on one sheet, background retraced each time. (11)
You'd think our A I poster stays one flat sheet: one typo, it's all redone. (15)
Later, characters went on clear sheets over one background. (9)
Nano Banana three splits a finished picture into layers, on request: background, objects, text. (14)
In an S V G file, from the A P I for developers or Google Flow for designers, you retype the headline. (22)
Only the headline is redone; beach and bottle stay on their layers. (12)
So, what we learned: like clear sheets, layers on request redo our headline, not, as before, our whole poster. (19)
Want more? Subscribe, and comment what we should explain next. (10)

Note for the re-gate: "stays" (line 4, the poster stays flat) and "stay" (line 10, beach and bottle stay) both mean "remain as it is"; one sense, not two things (L76), but re-check it.
