gate: fail (1 must-fix, 1 should-fix)

Critic, round 3 (re-gate, the last allowed round), 2026-12-01. G0 passes. `viewer.md` holds only spoken lines and plain descriptions of the screen. Its 10 spoken lines are identical to the non-blank lines of `film/script.txt` (checked with `diff`). Word budget: style A, 120-125 words. `wc -w film/script.txt` gives 123. With the fixes below it comes to 125, which is inside the budget.

The one must-fix is bookkeeping in `lesson.md` and `beats.md`. It changes no spoken word and no picture. Every viewer-facing check passes.

## Student (round 3, verbatim from `gate_student3.md`)

### Part 1. Main idea
Claude Data can now let your data team certify one official revenue query, so charts built on it get a badge and match, instead of each chart having its own possibly different number.

### Part 2. Ideas, as I'd tell a friend
1. Two AI charts of the same metric can disagree. Without a certified query, Claude writes a separate query (code saying what it counts) for each chart. In the example, the two revenue charts had different bar heights, so there were 2 revenue numbers. The video compared this to the time when units differed from town to town, with one trader's measuring stick shorter than another's.
2. Certifying a query gives one official version. In beta, the data team stamps a "REVENUE QUERY" card as certified, and Claude can reuse it under the charts. Both charts then show the same bars and the counter says MATCH. The video compared this to France setting one official meter and putting marble copies (engraved "MÈTRE") around Paris so people would adopt it.
3. The badge tells you which charts use it. Only charts built on the certified query get the round teal CERTIFIED badge. A third, smaller chart with its own "QUERY C" got no badge, because it wasn't built on the certified query.

### Part 3. Gaps
Words, labels and numbers I can't fully explain:
- "Claude Data" (line 1): is it a product I can use today? Who has access?
- "Beta" (line 10): explained on screen as "early version", but not who gets it or when.
- "Query" (line 7): "code saying what it counts" is vague. I don't know what language or what it counts.
- "Marble copies... to help adoption" (line 9): I don't know why marble, or who adopted what.
- "Meter" and the "measures before the metre" story: I didn't see how France's change relates to units differing town to town beyond the analogy.
- The "60s" tag and "2" in the counter: "2" is just the number of revenue numbers.

Claims taken on faith:
- "Claude can reuse it" (line 10). It doesn't say whether Claude always does, or whether I have to ask.
- Why the two queries differ. The last line differs, but I don't know why Claude would write them differently.
- That the badge means the number is correct. It only means the chart is built on the team's query.
- That the data team's query is the right one.

Moments I'd scroll away:
- The title card with "IN 60 SECONDS" sticker (line 4), because it's slow to the point.
- The hat and ruler scene ("Here's how, with the meter"), where the figure suddenly wears a purple two-cornered hat. It's confusing.
- The "Before, units could differ town to town" stalls, before I see the link to revenue.
- The ending "Want more? Subscribe".

### Part 4. Answers from memory
Q1. Two AI charts can disagree because Claude writes a separate query for each chart, and each query may count revenue slightly differently (the last line of the code differs). It's like measures before the metre, when a unit could be a different length from town to town, so the same unit gave different answers.

Q2. When the data team certifies a query, it becomes the official one that Claude can reuse for the charts. The charts then match and carry a CERTIFIED badge. It's like France setting one official metre and placing marble copies around Paris so people could see and adopt the standard.

Q3. Look for the round teal CERTIFIED badge with a tick. Only charts built on the certified query have it. You can't assume every chart is, because Claude may still write its own query for a chart (the third chart with QUERY C had no badge), so it can differ.

## Critic (round 3)

### What I re-checked
- **Every round-2 fail:**
  - M1 (the main idea and its word count)
  - M2 ("marble meter" vs "marble copies")
  - S1 (draw a trader still holding his own stick)
- **Every round-1 fail again:** M1, M2, M3, S1 and S2. All of them are still met.
- **Every changed line or item:**
  - spoken line 9 (the takeaway)
  - `viewer.md` items 11 and 16
  - `lesson.md`'s main idea, Q2's picture rows and the Lesson check
- **Ran in full:** G1, G2, G3 and G10.
- **G12/L74:**
  - I re-quoted every key, the Why it matters, the Misconception and every Lesson check entry against the current script.
  - I re-ticked every Picture line against `viewer.md`'s current items and labels.
  - I grepped `lesson.md`, `beats.md`, `script.md` and `viewer.md` for round 2's removed words ("marble meter") and for every "(N words)" or "N words" count.

### Round-2 fixes, verified
- **M1 (main idea):** met in substance. The main idea now reads "Two AI charts of one metric can disagree, since each query says what it counts; a badge marks charts built on your data team's query." `wc -w` gives 25, and the annotation says "(25 words, `wc -w`; round 2 M1)". It keeps "built on", and the approval is of a query. But the Lesson check's L58 entry still says "24 words". That is the new M1 below.
- **M2 ("marble copies"):**
  - Met for the viewer. Line 9 reads "like the marble copies," and so does `viewer.md`.
  - Item 16's label is "MARBLE COPIES". `lesson.md`'s L3, L76 and L98 entries are updated.
  - The student no longer invents "check against". Their Q2 answer reads "placing marble copies around Paris so people could see and adopt the standard".
  - Not carried over: `beats.md` row 17 still quotes "like the marble meter,". Round 2's M2 fix listed this. It is folded into the new M1.
- **S1 (the trader):** met. Item 11 shows "in the background one trader still holds up his own shorter stick". Q2's Picture names S5. The student no longer says the metre "ended town-to-town differences".

### G1-G13

| # | Check | Result | Evidence |
|---|---|---|---|
| G0 | viewer.md clean, lines = script.txt | pass | The `diff` is empty. "(no label)" in item 11 describes what the screen shows, not a drawing note. |
| G1 | Main idea is an insight | pass | "Two AI charts of one metric can disagree, since each query says what it counts; a badge marks charts built on your data team's query." It has 25 words by `wc -w`, so it is at the limit, not over. It says what the viewer will think differently: one metric can give two numbers, and the badge tells you which chart rests on the data team's query. There is no who or when, no absolute word and no superlative. |
| G2 | Deepest true idea | pass | Two "done, but not yet" gaps are spoken: "in beta" (row 3) and "can reuse" (row 5). The second has its other case in "Only charts built on it carry a badge" and the unbadged "QUERY C" chart. Rows 7b-7d (a check before certification; no badge without permission; removing a certification removes the badge) say the same thing: the badge follows the data team's query. Row 11 (a query was already visible before) is covered by line 1's "which is your data team's?". No row supports a deeper idea that fits 125 words. |
| G3 | The student got it | pass (see S1) | **Main idea:** the student wrote "charts built on it get a badge and match, instead of each chart having its own possibly different number". That is the lesson's core: charts can disagree because each has its own query, and the badge marks those built on the data team's query.<br>**Q1:** full, with the story ("a unit could be a different length from town to town").<br>**Q2:** full. The student has certify, official, Claude can reuse, the official metre and the marble copies "so people could ... adopt". "In beta" is missing from the Q2 answer but is in their Part 2 ("In beta, the data team stamps ..."), and the whole notes are graded.<br>**Q3:** full, including why you can't assume it ("Claude may still write its own query ... QUERY C had no badge").<br>**Every key part, re-ticked against the spoken words:**<br>- Q1: "Before, units could differ town to town." / "Without a certified query, Claude writes each chart's own query: code saying what it counts." / "So our example's two revenue charts disagree."<br>- Q2: "Then France set one official meter, with marble copies around Paris to help adoption." / "Now, in beta, your data team certifies the official query; Claude can reuse it."<br>- Q3: "Only charts built on it carry a badge." / "Claude can reuse it."<br>**Grep:** no removed words ("marble meter", "click the number to check", "Charts on it", "a chart built", "can certify") are left in any key.<br>**Taken on faith:** "always reuses?" has no source. "Why would Claude write them differently" comes after the student repeated the spoken reason correctly in Q1. Both fall under the wish rule. "The badge means the number is correct" is a doubt the student correctly rejects themselves. Nothing in the script claims it. |
| G4 | Questions worth asking | pass | Q1 asks why, plus the story. Q2 asks what changes, plus the story, and names both the metre and the marble copies. Q3 asks how and why. Each asks for every part of its key. Q3's key has no story part. |
| G5 | Shown, not asserted | pass | Q1 is shown in items 5 and 7-9: the sticks differ, QUERY A vs B, the bars differ, the counter reads "2". Q2 is shown in items 10-14: one official meter, the marble copies with a trader still on his own stick, the stamp, the reused card, the bars matching, "MATCH". Q3 is shown in item 14: the badged pair beside the unbadged "QUERY C", with "NO BADGE: NOT BUILT ON IT". |
| G6 | Why it matters | pass | The reason is what changes: Claude can reuse the official query, and only charts built on it carry a badge (rows 3, 5). Every part is spoken word for word in lines 4, 5, 7 and 8. Round 2 changed only line 9, which Why it matters does not quote. |
| G7 | Misconception | pass | "Same metric, same number?" is said aloud. It is corrected in the same breath and in the next line ("So our example's two revenue charts disagree."). It is worded as a belief about counting, no wider than its correction (L89). |
| G8 | No faith steps | pass | Why the charts disagree: "each chart's own query: code saying what it counts". Why the marble copies: "to help adoption" (S4c). Why the badge matters: "built on your data team's query". No surprising maker's result is stated. |
| G9 | Every line serves | pass (see S1) | Every body line serves Q1, Q2 or Q3. The marble shelves have one name, "marble copies", in line 6, line 9, item 11 and item 16. "Meter" always means the metre, and the gauge is a "counter". Item 16's labels ("MARBLE COPIES", "FRENCH FOR METER") match the spoken words.<br>Scroll-away moments in the body: one ("Before, units could differ town to town" stalls). The title card is the opening, the hat scene is the hook's announcement and Subscribe is the closing ask; all three are exempt. The two-cornered hat (round 2 and round 3 students) is visual style, so it is left to the judge. "Help adoption" without its object is S1. |
| G10 | True main idea | pass | The takeaway, "like the marble copies, the badge marks revenue charts built on your data team's query", keeps "built on" and "your data team's" (row 5). It says "revenue charts", not every chart. It closes on the badge card (item 17), the same unit, and item 17's card repeats it word for word. The main idea uses the same condition words. The marble copies (public copies of the official metre, S4) mapped to the badge on charts built on the official query is within `research.md`'s mapping. No line says the copies were used to check. |
| G11 | Carry-over limits | pass | Round 2's S1 is met by the trader in item 11. No advice is given. "Where the analogy stops" is respected: no claim of law, and no checking against the marble. |
| G12 | Lessons | **fail (M1)** | **L74 is broken:** the Lesson check's L58 entry says "24 words", but the main idea counts 25 by `wc -w`. Its own L74 entry says "(25)", so `lesson.md` contradicts itself. `beats.md` row 17 still quotes the round-2 removed words "like the marble meter,".<br>**Re-quoted and met:** L3, L59, L60, L61, L62, L63, L64, L66, L67, L68, L69, L70, L71, L72, L76, L77, L84, L89, L95, L98 and L100, each quote checked against the current line. **n/a:** L78, L81, L92, L93, L96 and L97, as `lesson.md` says.<br>**Picture lines** match `viewer.md` items 5, 7-9, 10-14 and their labels. |
| G13 | A story everyone knows | pass | The before is in the story's words ("units could differ town to town", S1). "One official meter" (S3) and the marble copies (S4, S4c) carry the then. The story runs to the takeaway ("like the marble copies"). Every drawn detail has a row: the stalls and sticks (S1, S2), the marble shelf and "MÈTRE" (S4b), the trader still on his own stick (S5). |

## Fixes

### M1 (must-fix; G12/L74): `lesson.md`'s L58 entry gives a stale word count, and `beats.md` keeps round 2's removed words
- **What:**
  - In `lesson.md`'s Lesson check, the line "L58 (at most 25 words, no who/when/how many): 24 words" is wrong. The main idea is 25 words by `wc -w`, as the annotation on the main idea and the L74 entry both say.
  - `beats.md` row 17 still quotes "like the marble meter,". Round 2's M2 fix listed that row, but it was not updated.
  - Severity: must-fix. Open lesson L74 says to recount every word count with `wc -w` after any rewrite, and to grep for a changed line's old words.
- **Fix** (0 spoken words; `lesson.md` and `beats.md` only):
  - In `lesson.md`'s L58 entry, change "24 words" to "25 words (`wc -w`)".
  - In `beats.md` row 17, change "like the marble meter," to "like the marble copies,".
  - Also update "Why it matters"'s heading note: "rewritten after round 1's last cut" becomes "re-checked against the spoken lines after round 3". Its text already matches lines 4, 5, 7 and 8.
  - If S1 is applied, also update line 6's quotes in Q2's key and in the L3, L60 and L64 entries.
  - Then grep `lesson.md` and `beats.md` for "24 words", "marble meter" and "help adoption" (if S1 is applied).
- **Rule:** When a fix changes a word count or removes words, grep every file in the episode (`lesson.md`, `beats.md`, `script.md`), not only `lesson.md`. Every count of the same sentence must state one number.

### S1 (should-fix; G3/G9, re-check of round-1 M3): "to help adoption" never says who adopted what
- **What:**
  - Line 6 says "Then France set one official meter, with marble copies around Paris to help adoption." Round 1's M3 asked for "to help people adopt it". The writer shortened it to "to help adoption", which drops both the people and the thing adopted.
  - The student listed it as a gap: "I don't know why marble, or who adopted what". They still answered Q2 correctly ("so people could see and adopt the standard").
  - Severity: should-fix. It is new elsewhere, the answer was right, and it breaks no open lesson.
- **Fix:**
  - In line 6, replace "to help adoption" (3 words) with "to help people adopt it" (5 words). Net +2, from row S4c ("Afin de faciliter l'adoption du mètre": to help people adopt the metre).
  - Line 6 becomes "Then France set one official meter, with marble copies around Paris to help people adopt it." That is 16 words, and the script total becomes 125, inside 120-125.
  - In the same edit, update:
    - `viewer.md`'s spoken line 6
    - item 11's quote, and its label to "MARBLE COPIES · TO HELP PEOPLE ADOPT IT"
    - `beats.md`
    - `lesson.md`: Q2's key and Picture, and the L3, L60 and L64 Lesson check quotes
  - "Why marble" is a wish beyond the length, so it is not part of this fix.
- **Rule:** none. Round 1's M3 rule ("every story detail the takeaway leans on gets its purpose spoken") already covers it: the purpose names who does what.

## Word budget
- The script is 123 words now.
- M1 adds 0 words: it touches `lesson.md` and `beats.md` only.
- S1 adds 2 words ("to help adoption" becomes "to help people adopt it").
- The total is 125, at the top of 120-125, so no further words can be added. Recount with `wc -w film/script.txt` after the edit.

This is the third and last gate round, so the owner decides. The remaining must-fix is bookkeeping only: no spoken line, picture or claim fails.
