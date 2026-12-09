gate: fail (1 must-fix, 1 should-fix)

# Gate round 3 (re-gate, last round): critic (strong)

## Student
The student's notes and answers for round 3 (Sonnet) are verbatim in `gate_student3.md` in this folder. They are not pasted again here.
In short: the student's main idea matches `lesson.md`'s ("can split a finished picture into separate layers when you ask, so you can fix one thing ... without redrawing everything else"). Q1, Q2 and Q3 are answered in full from memory, and Q3 includes both reasons: "because the text ... is live text, not baked into the picture" and "They stay on their own layers".
Marked as taken on faith, with each one judged:
- Line 5, "not why a typo fix would redraw the whole poster in an AI tool". In Q1 the student repeats the spoken reason ("because the poster is also one flat finished picture") and then asks how it works inside. The wish rule applies, so this is not a G3 fail.
- Line 11, "why the text edit can't disturb them". Q3 repeats "they stay on their own layers". The wish rule applies.
- "Why does the text layer allow this". Q3 repeats "is live text, not baked into the picture". The wish rule applies, and M-A is met.
- The filled sand under the bottle is drawn but not said. Research's analogy-stop row allows "drawn, not said" (L101), so this is not a fail.
Couldn't explain: "SVG" ("file" is the kind word and "live text" says what it holds, which passes L67), "developer A P I", "Google Flow app" (each has its kind word, met in round 2), the version name, what counts as "objects", and the meter. These are wishes or already passed in round 2.
Scroll-away moments: the cartoon story (kept because L3/G13 require it), line 9 ("jargon-dense") and the takeaway ("clunky", the L66/L98 wording, kept). The outro is exempt. That makes 2 in the body, inside G9's limit.

## G0
Pass. `viewer.md` holds only spoken lines and plain picture descriptions. Its Spoken block equals `film/script.txt`: the diff of the non-empty lines is empty. Style A.
```
$ wc -w film/script.txt
131 film/script.txt
```
Per-line `awk '{print NF}'`: 17, 2, 11, 16, 9, 14, 22, 11, 19, 10. The budget is about 120-125 with a cap of 131, so the script is at the cap. Every fix below is 0 spoken words.

## G1-G13 (round-2 fails re-checked; G1, G2, G3, G10 run in full)
| # | Check | Result | Fix |
|---|---|---|---|
| G1 | Main idea is an insight | **pass (full).** The main idea: "A Nano Banana 3 picture needn't stay one flat sheet: on request it splits into layers, so a fix changes one layer, not everything." `wc -w`: 24. It is an insight (how the viewer sees a finished picture), not a headline and not a mechanism. Its subject is the one product the sources name (L68). "not everything" negates Google's own before (row 3, "starting over"), so it is not an absolute claim | - |
| G2 | Deepest true idea | **pass (full).** I tested row 6 ("layered, customizable files instead of flat images") and row 9 ("without another model call"), i.e. the picture becoming a file you edit yourself. That is the SVG route of the same idea, and line 9 already says "you retype". Row 10 vs row 9 (a picture layer vs retypable text) is the narrowing that line 9's "live text" now speaks. No deeper idea fits the cap | - |
| G3 | The student got it | **pass (full re-tick, every key quoted from the current lines).** Q1: line 4 "Early cartoons drew everything on one sheet, background retraced each time." and line 5 "You'd think our A I poster stays one flat sheet: one typo fix changes it all." Q2: line 7 "Later, characters went on clear sheets over one background." and line 8 "... splits a finished picture into layers, on request: background, objects, text." Q3: line 9 "In a live text S V G file, from the developer A P I or Google Flow app, you retype the headline." and line 11 "Only the headline changes; beach and bottle stay on their layers." Every key part is spoken, and the student gave every part back. Re-check of round 2's M-A (the SVG taken on faith): **met**, Q3 gives "live text" as the reason. The faith notes repeat the spoken reason and then ask how it works inside, so the wish rule wins | - |
| G4 | Questions worth asking | pass. Q3 was reworded in the same edit as M-A ("why you can retype it there"). Q1 and Q2 ask for their story parts, and Q3's key has no story part. Every key is pasted from spoken lines | - |
| G5 | Shown, not asserted | pass (unchanged): the meter has all three parts lit (item 8) vs only HEADLINE (item 16), and the background is retraced (item 6) vs kept under a swapped sheet (item 10) | - |
| G6 | Why it matters | pass. Why it matters copies lines 5, 8, 9 and 11 word for word, and line 9 now includes "live text" (L72) | - |
| G7 | Misconception | Round 2's S1 is still open as a should-fix: the colon clause is Google's true before. Student 3 did not flag it this time ("The video suggests fixing the typo would change the whole poster") | S1 |
| G8 | No faith steps | Re-check of M-A: **met** ("live text" is the reason, in the same line as "retype"). Re-check of M2 (round 1): still met ("on their layers") | - |
| G9 | Every line serves | Re-check of M-B: **met**. Line 1 "lets you fix your headline without changing what's around it" has one reading, and the absolute "never" is gone (rows 5, 8, 12). Changed line 9 was read for a second meaning and has none. Every card was re-read against the voice after this round's swaps: "LIVE TEXT SVG FILE", "DEVELOPER API", "GOOGLE FLOW APP", "YOU RETYPE THE HEADLINE", "STAY ON THEIR LAYERS", "SPLIT INTO LAYERS", "ON REQUEST", "A FINISHED PICTURE", "ONE FLAT SHEET", "ONE BACKGROUND", "BACKGROUND RETRACED EACH TIME" and the takeaway cards all use words the voice says. "OUR EXAMPLE" is the L114 card. Note for the make (not counted): Kokoro must say "live" as in "a live show", not "to live". Listen to line 9's draft voicing | - |
| G10 | True main idea | **pass (full).** Re-check of M-C: **met**. `lesson.md`'s condition list holds one condition, "on request" (row 10), and ticks it in the takeaway right after "layers". It notes that the SVG limits only retyping, while the takeaway says "change" (rows 4, 5, 10). The takeaway is "So, what we learned: like clear sheets, layers on request change our headline, not, as before, our whole poster." It is supported by rows 4, 5 and 10. "as before" opens the before side and says whose ("our whole poster"). It uses the picture's unit (the meter "CHANGES"), and the card "LIKE CLEAR SHEETS: LAYERS, ON REQUEST, CHANGE OUR HEADLINE" / "NOT, AS BEFORE, OUR WHOLE POSTER" matches it | - |
| G11 | Carry-over limits | pass. All four analogy-stop rows are drawn or said (items 11-12, 14-15, 13, the robot). L93: "beach and bottle stay on their layers" | - |
| G12 | Lessons | **must-fix.** Re-check of M-D: **partly met.** The three analogy-stop rows are re-quoted correctly, and the sweep now includes `lesson.md`. Not met: (a) `research.md:71` still says "Fills in what was hidden (row 5): true and nice, but it costs words; description only." although item 13 draws it, and round 2's fix named this bullet. (b) The sweep breaks L74 (repeated 2026-12-08). The cut word "risk" is grepped only inside the longer phrase "never risk", and the round-1 cut "Flow," has no pattern at all, so neither is swept. New, the same root cause (L74: every count pasted from `wc -w`): (c) `beats.md`'s word table, headed "Spoken words (`wc -w`), round 3", says line 5 is 15 and the takeaway 20. `wc -w` says 16 and 19, so the numbers were counted by hand and only the total of 131 happens to be right | M-D |
| G13 | A story everyone knows | pass (unchanged): Gertie and the cels carry the before (line 4), the now (line 7) and the takeaway ("like clear sheets") | - |

## Fails

### M-D (must-fix, re-opened; G12; L74 repeated 2026-12-02, 2026-12-06, 2026-12-08)
**What:** Round 2's bookkeeping fix was only partly applied, and one count is still done by hand:
- `research.md` line 71, under "Left out, and why", still reads "- Fills in what was hidden (row 5): true and nice, but it costs words; description only." `viewer.md` item 13 now draws it, and its own analogy-stop row says "drawn, not said".
- In `lesson.md`'s sweep, the cut word "risk" appears only inside the longer pattern "never risk", and the cut word "Flow," has no pattern. Each cut word must be its own pattern.
- `beats.md`'s word table claims `wc -w` numbers but has 15 for line 5 (really 16) and 20 for the takeaway (really 19).

**Fix (0 spoken words; no line of `film/script.txt` or `viewer.md` changes):**
1. In `research.md`, replace line 71 with: "- Fills in what was hidden (row 5): drawn (viewer.md item 13: the sand where the bottle stood is whole), not spoken, since it costs words; the description says it, credited to Google."
2. In `lesson.md`, rerun the sweep with one pattern per cut word, each word on its own. It covers the whole folder with `-i`, excluding only the history files (`gate.md`, `gate_round1.md`, `gate_round2.md`, `gate_student1.md`, `gate_student2.md`, `gate_student3.md`, `mistakes.md`):
   `grep -rinE "risk|works the same|all redone|is redone|\bredo\b|Flow,|not the whole poster|but never|never what|In an S V G|In an SVG" episodes/nano-banana-3-layers --exclude=...`
   Paste the command and its output. Name each hit as allowed one by one:
   - `beats.md:21`, `:30` and `:34`: hook-score and round history.
   - `lesson.md`'s L96 line: "risk" means the tech's risk, not the cut word.
   - `lesson.md`'s L108 line and the sweep block itself.
   - `brief.json` and `research.md:58`: Google's own "in the API or Google Flow".
   - `package.md:30`, if hit.
   Any hit in a spoken line, card or `viewer.md` item is a fail.
3. In `beats.md`'s word table, paste the per-line counts from `awk 'NF{print NF}' film/script.txt` (17, 2, 11, 16, 9, 14, 22, 11, 19, 10). The before row becomes "11 + 16 = 27", the now row stays 45, and the takeaway row becomes 19. The total of 131 is unchanged.

**Rule:** none. L74 already says it: each cut word is its own grep pattern, and every word count is pasted `wc -w` output.

### S1 (should-fix, carried from round 2; G7; L63, L89)
**What:** Line 5, "You'd think our A I poster stays one flat sheet: one typo fix changes it all." The wrong belief is that the poster *must* stay flat. Said as "stays", it is Google's true default for a flat picture (row 3), so the "you'd think" can read as true. Round 2's student flagged it. Round 3's student did not.
**Fix (net 0, replaces line 5, rows 3, 4, 10, S1):** "You'd think our A I poster must stay one sheet: one typo fix changes it all." This is 16 -> 16 words. "must" is paid for by "flat", and "one sheet" now repeats line 4's "on one sheet".
Make these changes in the same edit:
- `viewer.md`: the Spoken block, and item 7's bubble becomes "MUST STAY ONE SHEET".
- Item 18's "BEFORE" panel: "one flat sheet" becomes "one sheet".
- `script.md`.
- `beats.md`'s line-5 span.
- `lesson.md`: the Misconception, the Q1 key, Why it matters, and the L63, L64, L89, L100 entries.
- The main idea, if it quotes the line.
This is the last round, so it can't be re-gated. Apply it only if the owner agrees; leaving it does not block.
**Rule:** When the before is true by default, the wrong belief carries "must" or "only": the impossibility is what's wrong, not the default.
