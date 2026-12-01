gate: fail (2 must-fix, 1 should-fix)

Critic, round 2 (re-gate), 2026-12-01. G0 passes: `viewer.md` holds only spoken lines and on-screen descriptions, and its 10 spoken lines are identical to `film/script.txt` (checked with `diff`). Word budget: style A, 120-125; `wc -w film/script.txt` = 123. The fixes below add 0 spoken words, so it stays 123.

## Student (round 2)

### Part 1. Main idea
Claude Data can let your data team stamp one official query for a number like revenue, so charts built on it get a badge and agree, much like France's official meter ended town-to-town differences.

### Part 2. What I learned, explained to a friend
1. Two charts can show different revenue. Without a certified query, Claude writes a separate query (code saying what it counts) for each chart, and the last line of the code differs. In the video, the two REVENUE charts had different bar heights, and the counter read "2" revenue numbers.
2. The meter story is the comparison. Before, units differed from town to town: the stick in town B was shorter than the one in town A. Then France set one official meter and put marble copies around Paris so people would adopt it.
3. The fix is a certified query, in beta. The data team stamps the revenue query "CERTIFIED", and Claude can reuse it under both charts. Both then show a teal badge, their bars match, and the counter reads "MATCH".
4. A badge only means the chart is built on that query. A third, smaller chart had its own "QUERY C" and got no badge, labelled "NO BADGE: NOT BUILT ON IT". So the badge is how you tell, like the marble meter is the reference you check against.

### Part 3. Things I can't explain, took on faith, or would scroll away from
- "Claude Data, Anthropic's A I dashboards": I don't know what it is or where I'd find it. I took it on faith.
- "Certified queries" and "beta": "beta" is explained on screen as "early version", but I don't know who can use it or how the data team certifies a query.
- "Query": explained as "code saying what it counts". I still don't see why Claude's code would count revenue differently each time (refunds? dates?). The video never says what differed on the last line. Taken on faith.
- "Claude can reuse it": it isn't clear whether Claude always reuses it or only sometimes. The ending says "only charts built on it" get the badge, so reuse must not be automatic. The video doesn't explain why.
- "Marble copies around Paris to help adoption": I couldn't tell how the copies are like the certified query. Are they the copies Claude places under each chart? The mapping is vague. The "MÈTRE: French for meter" labels are fine.
- "Two-cornered hat with an amber badge" on the stick figure: decoration I can't explain.
- The "$" with grey blocks and no digits: I never see the actual numbers, so "disagree" is shown only by bar heights.
- The "60s" tag: no problem.
- Where I'd scroll: the "Before, units could differ town to town" stretch, because it's abstract before I know why it matters. Also the long meter and marble section (lines 6, 9 and 11), where I wanted to get back to my own charts.

### Answers from memory
Q1. Without a certified query, Claude writes a separate query for each chart, and each query is code saying what it counts. The two codes can differ, so the same "revenue" gives two numbers. This is like measures before the metre: the same unit was a different length in town A and town B, so the same thing measured differently.

Q2. Your data team stamps one official revenue query as "CERTIFIED" (in beta), and Claude can reuse it, so charts built on it match and carry a badge. This is like France setting one official meter and putting marble copies around Paris, so everyone could check against and adopt the same standard.

Q3. Look for the round teal "CERTIFIED" badge with a tick. Only charts built on the certified query have it. You can't assume every chart has it because Claude may still write its own query for a chart. The video's example was a third chart with "QUERY C" and no badge: not built on the certified query, so it may not match.

## Critic (round 2)

### What I re-checked
- Every round-1 fail: M1 (line 1's kind word), M2 (line 8's "click to check", the hedge "can reuse" with no other case, no unbadged chart), M3 (the marble copies' purpose, "MÈTRE"), S1 (the gauge called "meter"; "SAME QUERY"), S2 ("each chart's own query").
- Every changed line: line 1 (hook), line 4 ("Same metric, same number? ... each chart's own query: ..."), line 6 ("... marble copies around Paris to help adoption."), line 7 ("Now, in beta, your data team certifies the official query; Claude can reuse it."), line 8 ("Only charts built on it carry a badge."), line 9 (the takeaway). I also re-checked the changed `viewer.md` items (1, 2, 7, 9, 11, 12, 14-17) and the rewritten `lesson.md`.
- I ran G1, G2, G3 and G10 in full, and re-quoted `lesson.md`'s Lesson check, keys, Misconception and Picture lines against the current script and `viewer.md` (G12/L74).

Round-1 fixes, verified:
- M1 is met. Line 1 reads "Claude Data, Anthropic's A I dashboards, has certified queries: ...", so the kind word and the maker sit in apposition to the product (L67). The student's "where I'd find it" asks for plans and connectors (rows 3b, 8), which belong in the description. That is a wish, not a fail.
- M2 is met. "Only charts built on it carry a badge." plus item 14's unbadged "QUERY C" chart give the hedge "can reuse" its other case, spoken and drawn. The student answered Q3 in full: "You can't assume every chart has it because Claude may still write its own query for a chart." The click and "CHECK THE NUMBER" are gone from the script, `viewer.md` and `lesson.md` (now under "leave out").
- M3 is met. "to help adoption" (row S4c) is spoken, and the student repeated it: "so people would adopt it". "MÈTRE: FRENCH FOR METER" is on screen, and the student said "the labels are fine".
- S1 is met. The gauge is a "counter" in `viewer.md` and `lesson.md`, and it reads "2", then "MATCH", under "REVENUE NUMBERS".
- S2 is met. Line 4 says "each chart's own query".

| # | Check | Result | Evidence |
|---|---|---|---|
| G0 | viewer.md clean, lines = script.txt | pass | `diff` of the spoken lines is empty. There are no notes, ids, rows or shot numbers. |
| G1 | Main idea is an insight | **fail (M1)** | "Two AI charts of one metric can disagree, because each query says what it counts; a certified badge marks the one your data team approved." It is an insight, not a headline, and has no absolute word. But `wc -w` gives 25, while `lesson.md` says "(24 words)" (stale count, L74). Its second half also misplaces the approval (see G10). |
| G2 | Deepest true idea | pass | The "done, but not yet" gaps are spoken: "in beta" (row 3) and "can reuse" (row 5), with "Only charts built on it" drawn as the unbadged chart. Rows 7b-7d (a check runs first, edits without permission or a removed certification lose the badge) make the same point (the badge follows the data team's query) and add no deeper idea that fits 123 words. |
| G3 | The student got it | pass (note under M2) | Main idea: the student's version is "charts built on it get a badge and agree", which holds the lesson's core (charts disagree unless built on the data team's query, and the badge tells you which). Q1 is full, with the town-to-town sticks and each chart's own query. Q2 is full: certified, beta, can reuse, "one official meter", "marble copies around Paris ... adopt". Q3 is full, including why you can't assume. Every key part, re-ticked against the spoken words: Q1: "Before, units could differ town to town." / "Claude writes each chart's own query: code saying what it counts." / "So our example's two revenue charts disagree." Q2: "Then France set one official meter, with marble copies around Paris to help adoption." / "Now, in beta, your data team certifies the official query; Claude can reuse it." Q3: "Only charts built on it carry a badge." / "Claude can reuse it." I grepped `lesson.md` for round 1's removed words ("click the number to check", "Charts on it", "a chart built", "can certify", "to help people adopt it" in a key): none is left in a key. The student's "why would Claude's code count revenue differently (refunds? dates?)" comes after it repeated the spoken reason correctly, so the wish rule applies. So does "why reuse isn't automatic": no source says why. Neither is a fail. But the student added two beliefs no line says, "so everyone could check against" the marble copies and the meter "ended town-to-town differences". These go under M2 and S1. |
| G4 | Questions worth asking | pass | Q1 asks why plus the story, Q2 asks what changes plus the story, Q3 asks how and why. Each asks for every part of its key. Q3's key holds no story part. |
| G5 | Shown, not asserted | pass | Q1: items 5 and 7-9 (sticks differ, QUERY A vs B, bars differ, counter "2"). Q2: items 12-14 (stamp, reused card, bars match, "MATCH"). Q3: item 14, the badged pair beside the unbadged "QUERY C" chart, "NO BADGE: NOT BUILT ON IT". |
| G6 | Why it matters | pass | `lesson.md`'s reason is what changes (Claude can reuse the official query; only charts built on it carry a badge, rows 3 and 5). Every part is spoken in lines 4, 5, 7 and 8. |
| G7 | Misconception | pass | "Same metric, same number?" is said aloud, then corrected in the same breath and the next line. It is worded as a belief about counting, no wider than its correction (L89). |
| G8 | No faith steps | pass | Why the charts disagree: "each chart's own query: code saying what it counts". Why the marble copies: "to help adoption" (S4c). Why the badge counts: "built on your data team's query". No maker's surprising claim is stated. |
| G9 | Every line serves | **fail (M2)** | One thing gets two names: line 6 calls the marble shelves "marble copies", and the takeaway calls them "the marble meter". After line 6's "one official meter", "the marble meter" can also be heard as the official meter itself. The student: "I couldn't tell how the copies are like the certified query ... The mapping is vague", and then "the marble meter is the reference you check against". Scroll-away moments in the body: 2 ("Before, units ..."; the meter and marble stretch), which is not more than 2. The hat is visual style, out of scope. |
| G10 | True main idea | **fail (M1)** | The takeaway is true: "the badge marks revenue charts built on your data team's query" keeps "built on" and "your data team's" (row 5) and closes on the badge card (item 17), the same unit. But the main idea's "a certified badge marks the one your data team approved" drops "built on" and says the data team approved a chart ("the one", after "two AI charts"). Row 5 says the data team approves queries, and the badge is on "Charts built on certified queries", any number of them, not "the one". |
| G11 | Carry-over limits | **should-fix (S1)** | The student took the metre as having "ended town-to-town differences". `research.md`'s "Where the analogy stops" says the opposite: "Despite the law, the populace continued to use the old measures" (S5). The script doesn't say "ended", but the picture shows only the official bar and the marble copies after "Then", so nothing stops the inference. ("Check against" is folded into M2.) |
| G12 | Lessons | **fail (M1, M2)** | L74: `lesson.md` says "(24 words)" for a 25-word main idea ("recount every '(N words)' with wc -w after any rewrite"). L76: "marble copies" and then "the marble meter" for one thing ("Use one word for one thing"). `lesson.md`'s L76 entry, "'meter' always the metre", is false for the takeaway. Re-quoted and met: L3, L59, L60, L61, L62, L63, L64, L66, L67 (kind word and maker in apposition; hedge's other case "Only charts built on it"), L68, L70, L71, L72, L84, L89, L95, L96, L98, L100. The Picture lines match `viewer.md` items 5, 7-9, 10-14. |
| G13 | A story everyone knows | pass | The before is in the story's words ("units could differ town to town", S1). "one official meter" (S3) and the marble copies (S4, S4b, S4c) carry the then. The story runs to the takeaway. Drawn details have rows. |

## Fixes

### M1 (must-fix; G1, G10, G12/L74): the main idea gives the badge to "the one" chart the data team approved, and its word count is stale
- **What**: `lesson.md`'s main idea ends "a certified badge marks the one your data team approved". After "Two AI charts", "the one" reads as one chart that the data team approved. It drops the condition "built on", which the takeaway and row 5 keep: the data team approves queries, and the badge is on any chart built on one. The line also counts 25 words, not the "(24 words)" it states. Must-fix (G10, and L74 open).
- **Fix**: 0 spoken words (lesson.md only). Replace the main idea with "Two AI charts of one metric can disagree, since each query says what it counts; a badge marks charts built on your data team's query. (25 words)" (rows 4, 5). It now matches the takeaway's "the badge marks revenue charts built on your data team's query". Recount with `wc -w`.
- **Rule**: The main idea keeps the takeaway's condition word for word ("built on"), and says what the approval is of (a query, not a chart); recount its "(N words)" with `wc -w` every round.

### M2 (must-fix; G9, G12/L76, G3 note): the marble shelves are "marble copies" in line 6 and "the marble meter" in the takeaway
- **What**: Line 6, "with marble copies around Paris to help adoption", names them copies. Line 9, "like the marble meter, the badge marks ...", renames them. Right after "one official meter", that can be heard as the official meter itself. The student couldn't map them ("Are they the copies Claude places under each chart? The mapping is vague") and filled the gap with "the reference you check against". `research.md`'s "Where the analogy stops" forbids that: "No source says Parisians held their rulers up to the marble metres". Must-fix (open L76).
- **Fix**: Replace line 9's "like the marble meter," (4 words) with "like the marble copies," (4 words, net 0; rows S4, S4c). The takeaway becomes "So, what we learned: like the marble copies, the badge marks revenue charts built on your data team's query." (19 words). In the same edit:
  - `viewer.md`: update the spoken line and item 16's quote ("like the marble copies,"), and add under the shelf on the takeaway card the label "MARBLE COPIES" (the words item 11 already shows).
  - `beats.md` row 17's quote.
  - `lesson.md`: L3 entry ("takeaway: 'like the marble copies'"), L98 entry, and the L76 entry, which becomes "'meter' always the metre; the marble shelves always 'marble copies'".
  - Script total stays 123.
- **Rule**: A story object keeps the name the line that introduced it gave it, in the recap too; never give it a name that is also the story's main thing ("marble meter" after "official meter").

### S1 (should-fix; G11): nothing shows that people kept their own measures after the official meter
- **What**: The student concluded that France's meter "ended town-to-town differences". S5 says "Despite the law, the populace continued to use the old measures", and `research.md` maps that to the unbadged chart ("a dashboard can still use its own query"). Should-fix.
- **Fix**: 0 spoken words. In `viewer.md` item 11 (and the film), draw one trader in the background still holding his own shorter stick, the stick from item 5. Add no label, so no new unspoken words (L71). This gives the "then" the same picture as item 14's unbadged "QUERY C" chart. Add S5 to Q2's Picture rows in `lesson.md`.
- **Rule**: none (`research.md`'s "where the analogy stops" already says it; draw its first limit when the tech has the same limit on screen).

## Word budget
123 now. M1 adds 0 (lesson.md only), M2 adds 0 ("meter" becomes "copies"), S1 adds 0 (picture only), so 123 after all three, inside 120-125. Recount with `wc -w film/script.txt` after the edit.
