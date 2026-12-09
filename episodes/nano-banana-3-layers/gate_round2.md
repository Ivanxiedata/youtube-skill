gate: fail (4 must-fix, 1 should-fix)

# Gate round 2 (re-gate): critic (strong)

## Student
The student's notes and answers (round 2, Sonnet) are verbatim in `gate_student2.md` (same folder); not re-pasted here.
In short: main idea matches `lesson.md`'s ("can split a finished picture into separate layers when you ask, so you can fix just the headline text without redrawing the rest"); Q1, Q2, Q3 answered fully, Q3 with its reason ("each part sits on its own clear layer").
Marked as taken on faith: "SVG file: never explained what it is or why it holds layers. Took it on faith." (a Q3 key part, M-A); line 11 "the split is clean and the text is really editable text, not a picture of letters" (the reason is repeated correctly in Q3, so the wish rule covers the "how clean" part; the "really text" part is M-A's).
Puzzled by line 5 ("says 'you'd think' but then seems to say it is true", S1) and the takeaway's "as before" ("before what?": the L66/L98 wording, kept; see G10).
Wishes (out of scope by the wish rule): how a normal person uses an API, whether they can get Flow, what version 2 did, how you ask, prices and limits.
Scroll-away: the cartoon story (kept: L3/G13 require it), line 5 (S1), the outro (exempt).

## G0
Pass. `viewer.md` holds only spoken lines and plain picture descriptions; its Spoken block equals `film/script.txt` (diff of the non-empty lines: empty). Style A.
```
$ wc -w film/script.txt
129 film/script.txt
```
Budget: about 120-125, at most 131. The fixes below bring it to 131 (pasted at the end); S1 does not fit without a payment.

## G1-G13 (round-1 fails re-checked)
| # | Check | Result | Fix |
|---|---|---|---|
| G1 | Main idea is an insight | pass (full): "A Nano Banana 3 picture needn't stay one flat sheet: on request it splits into layers, so a fix changes one layer, not everything." Insight (what the viewer thinks differently about a finished picture), not headline or mechanism; `wc -w` 24; subject is the product the sources name (M5 met); "not everything" negates, it is not an absolute claim | - |
| G2 | Deepest true idea | pass (full). Considered row 9 ("without another model call") and the row-10 vs row-9 gap (the split's text layer is a picture layer; retypable text is the SVG's): both are the narrowing line 9 already carries, not a deeper idea; M-A makes the gap spoken | - |
| G3 | The student got it | **must-fix** (full re-tick done: Q1 = lines 4-5, Q2 = lines 7-8, Q3 = lines 9, 11, every key part spoken, `lesson.md` keys pasted from the current lines). M1 re-check: Q1 no longer taken on faith (met). M2 re-check: Q3's reason given back (met). New: the student marks Q3's key part "In an S V G file" as taken on faith: nothing spoken says why the headline can be retyped there | M-A |
| G4 | Questions worth asking | pass; after M-A, Q3's key gains "live text", so Q3 asks for it in the same edit (L60 repeated 2026-12-07) | M-A |
| G5 | Shown, not asserted | pass: meter all three lit (item 8) vs only HEADLINE (item 16); retraced backgrounds (item 6) vs one background under a swapped sheet (item 10) | - |
| G6 | Why it matters | pass: every part copies the current spoken lines word for word (lines 5, 8, 9, 11); re-copy after M-A and M-B (L72) | - |
| G7 | Misconception | M1 re-check: met (the belief is now that the poster stays flat, the step the main idea changes, L89; corrected by lines 7-8). Should-fix: the colon clause is true for a flat sheet, so the student read the whole line as true | S1 |
| G8 | No faith steps | M2 re-check: met ("stay on their layers" is the reason in the same breath). New, under open L64: line 9's condition "In an S V G file" has no reason (why there and not in the picture); the sources give one (rows 6, 9 "live editable text") | M-A |
| G9 | Every line serves | M3 re-check: met ("the developer A P I", "Google Flow app": each a kind word; "how a normal person uses it" and "whether I can get it" are wishes). Changed line 1 fails the second-meaning rule (L98): "lets you fix your headline, but never what's around it" borrows "fix", so it reads "never lets you fix what's around it". Cards re-read against the voice: every card word voiced (OUR EXAMPLE is the L114 card); after M-A item 14's card gains "LIVE TEXT" | M-B |
| G10 | True main idea | M4 re-check: met ("not, as before, our whole poster": the before word opens the before side and names whose). M5 re-check: met. Full run: the takeaway's claim ("layers on request change our headline") is supported by rows 3, 5, 10 without the SVG condition; "on request" sits right after "layers". **Must-fix**: `lesson.md`'s takeaway condition list holds an item that limits nothing (the before side) and excuses a condition by an earlier line (L66, L98 repeated 2026-12-07) | M-C |
| G11 | Carry-over limits | M6 re-check: met (item 13: the sand where the bottle stood is whole, teal shimmer, no label; item 10: background stays). All four "where it stops" rows drawn or said. L93: "beach and bottle stay on their layers" | - |
| G12 | Lessons | M7 re-check: counts now pasted (`24 /tmp/mi.txt`, `129 film/script.txt`), L76 entry rewritten (met). **Must-fix** (L74 repeated 2026-12-02/06): `research.md`'s "where the analogy stops" rows quote lines the voice never says ("Said and drawn: 'splits a finished picture into layers, when you ask'", "Said: 'Ask for an S V G file in the A P I or Google Flow, and you retype the headline'") and say the filled-in sand is "left to the description (not spoken)" though item 13 now draws it; the sweep excludes the whole of `lesson.md` (an exemption wider than the one phrase it allows). Plus the open-lesson cases above (L64 -> M-A, L98 -> M-B, L66/L98 -> M-C) | M-D |
| G13 | A story everyone knows | pass: Gertie and cels (S1-S3) carry the before (line 4), the now (line 7) and the takeaway ("like clear sheets"); the student's "cartoon detour" is the story L3 requires | - |

## Fails

### M-A (must-fix; G3 Q3, G8; L64, L67)
**What:** line 9 "In an S V G file, from the developer A P I or Google Flow app, you retype the headline." gives the SVG as the place you retype, with no reason it works there; the student: "SVG file: never explained what it is or why it holds layers. Took it on faith", and "the text is really editable text, not a picture of letters". The sources give the reason: the SVG's text is live (row 6 "upgrade from static layers into live editable text"; row 9 "SVG with live editable text ... alter copy ... without another model call").
**Fix:** replace line 9 with "In a live text S V G file, from the developer A P I or Google Flow app, you retype the headline." (20 -> 22 words, **net +2**; rows 6, 9). `viewer.md` item 14's card: "LIVE TEXT SVG FILE" (voiced words only); `beats.md` rows 14 and its source line; `script.md` line 14. Reword Q3 in the same edit: "How do you fix our poster's typo now, where, why you can retype it there, what happens to the rest of the poster, and why?"; Q3's key pastes the new line. Re-copy Why it matters (L72) and the L59, L60, L67, L101 entries from it.
**Rule:** When a line says where a step works ("in an SVG file"), the same line says what that place has that makes the step work ("live text").

### M-B (must-fix; G9 second meaning, L98; changed line)
**What:** line 1 "Nano Banana three, Google's image A I, lets you fix your headline, but never what's around it." (round 2's payment for M3 dropped "risk"): the elided verb is borrowed from "fix", so it reads "never lets you fix what's around it", the opposite of the hook (`beats.md` 3-second test: "without messing up the rest"). It also keeps the absolute "never".
**Fix:** replace line 1 with "Nano Banana three, Google's image A I, lets you fix your headline without changing what's around it." (17 -> 17 words, **net 0**; rows 5 "without disturbing the others", 8 "without breaking the layout", 12 "completely untouched"; "changing" is the one word for a part changing, L76, the meter "CHANGES"; "you" and the topic's name kept, L108). Same edit: `viewer.md` Spoken, `script.md` line 4, `beats.md` lines 33 and 47, `research.md` narrowing line 64, `lesson.md` L68 entry (no absolute word left in line 1).
**Rule:** A word payment that drops a verb leaves the clause borrowing the line's first verb; re-read the paid line as if that verb were repeated.

### M-C (must-fix; G10; L66, L98 repeated 2026-12-07)
**What:** `lesson.md`'s last line, "For the takeaway, the conditions the main idea rests on: "on request" (row 10), and the before side "as before, our whole poster" (row 3); the retype condition "In an S V G file, ..." is on line 9, ...": the before side limits nothing (it is the contrast, not a condition), and the SVG clause excuses a condition by an earlier line, which the rule forbids.
**Fix:** `lesson.md` only (0 spoken words): "For the takeaway, the one condition the main idea rests on: "on request" (row 10), ticked in the takeaway "layers on request change our headline", right after "layers". Not a condition: the SVG's live text (line 9) limits only retyping, and the takeaway says "change", which rows 3, 5 and 10 support for a layer without the SVG."
**Rule:** none (L66/L98 repeated 2026-12-07 already say it).

### M-D (must-fix; G12; L74 repeated 2026-12-02, 2026-12-06)
**What:** `research.md` "Where the analogy stops": row 1 quotes "Said and drawn: 'splits a finished picture into layers, when you ask'" (the voice says "on request"); row 2 quotes "Said: 'Ask for an S V G file in the A P I or Google Flow, and you retype the headline'" (never spoken); row 3 says "left to the description (not spoken)" while `viewer.md` item 13 draws it (and "Left out, and why" says "description only"). `lesson.md`'s sweep runs with `--exclude=lesson.md`, an exemption covering the whole file instead of the one block it allows.
**Fix:** 0 spoken words. In `research.md`, re-quote the three rows from the current (post-fix) lines: row 1 "Said and drawn: 'splits a finished picture into layers, on request' (items 11-12)"; row 2 "Said: the new line 9 (items 14-15)"; row 3 "Drawn, not said: the whole sand where the bottle stood (item 13)"; and the "Left out" bullet for row 5: "drawn (item 13), not spoken; the description says it, credited to Google". In `lesson.md`, run the sweep over the whole folder with only the history files excluded (`gate_round1.md`, `gate_student1.md`, `mistakes.md`, and this `gate.md`), one pattern per removed phrase, round 2's included ("never what's around", "In an S V G file," from M-A/M-B), and paste command and output; any hit in `lesson.md`'s own sweep block is named as the one allowed line, not excused by excluding the file.
**Rule:** none (L74 already says the analogy-stop rows are in the sweep and an exemption covers one phrase).

### S1 (should-fix; G7; L63, L89)
**What:** line 5 "You'd think our A I poster stays one flat sheet: one typo fix changes it all." The colon clause is Google's own true before for a flat sheet (row 3), and the poster does start flat (line 8 splits it "on request"), so the student read the whole line as true: "says 'you'd think' but then seems to say it is true". The wrong part is that it must stay flat.
**Fix:** "You'd think our A I poster must stay one flat sheet: one typo fix changes it all." (15 -> 16, **net +1**; rows 4, 10). Does not fit after M-A (131 = cap): apply only with a 1-word payment from a body filler; I found none that does not cut a reason ("on their layers"), a kind word ("developer", "app", "file"), the takeaway's L66 wording, or a brand word (L108). If no payment is found, leave it.
**Rule:** When the before is true by default, the wrong belief carries "must" or "only": it is the impossibility that is wrong, not the default.

## Proposed script after M-A and M-B (131 words, cap 131)
```
$ wc -w new.txt
131 new.txt
```
Nano Banana three, Google's image A I, lets you fix your headline without changing what's around it. (17)
Here's how.

Early cartoons drew everything on one sheet, background retraced each time.
You'd think our A I poster stays one flat sheet: one typo fix changes it all.

Later, characters went on clear sheets over one background.
Nano Banana three splits a finished picture into layers, on request: background, objects, text.
In a live text S V G file, from the developer A P I or Google Flow app, you retype the headline. (22)

Only the headline changes; beach and bottle stay on their layers.

So, what we learned: like clear sheets, layers on request change our headline, not, as before, our whole poster.

Want more? Subscribe, and comment what we should explain next.
