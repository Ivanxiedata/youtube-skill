gate: fail (3 must-fix, 2 should-fix)

Critic, round 1, 2026-12-01. G0 passes: `viewer.md` holds only spoken lines and on-screen descriptions, and its spoken lines match `film/script.txt` word for word. Word budget: style A, 124 words now; all five fixes together come to 127 (net +3), inside 125 + 5%.

## Student (round 1)

### Part 1. Main idea
Two AI-made revenue charts can show different numbers because each is built on its own query, but if your data team certifies one official query and Claude reuses it, a badge shows which charts use it.

### Part 2. Ideas, as I'd explain them to a friend
1. Charts can disagree. Without a certified query, Claude writes a new query for each chart. A query is code that says what to count. The video's example had two "REVENUE" charts with different bars, because the last line of code differed between query A and query B.
   The comparison is that, before, units differed from town to town. Two traders in two towns held up sticks for the "same" unit, and one stick was shorter.
2. A certified query is the fix. Your data team (the person with the "DATA TEAM" lanyard) stamps one revenue query "CERTIFIED". It is in beta, so it's an early version. Claude can then reuse that same query under both charts, and both charts show the same bars.
   The comparison is that France set one official meter and put marble copies around Paris.
3. You can spot and check it. Charts built on the certified query get a round teal "CERTIFIED" badge. You click the revenue number and a side panel, "CHECK THE NUMBER", shows the code. The takeaway: the badge marks a chart built on your data team's query.

### Part 3. What I can't explain, took on faith, or would scroll away from
- "Claude Data": is it a product, a mode, or a feature? It's never explained. Line 4: "Claude Data certified queries... Anthropic's A I dashboards".
- "you risk two revenue numbers": odd wording. I only got it later, from "our example's two revenue charts disagree".
- "Here's how, with the meter." The meter is introduced before I know why. The first minute goes by with the hat and the stick before the analogy makes sense.
- "Beta": explained on screen as "early version", but I can't tell whether I can use it or how to get it.
- "Query": defined as "code saying what it counts", but I never saw what the real difference between the two queries was. The video says "the last line differs" and doesn't say how. Why would Claude write two different queries for the same question? I take that on faith.
- "Certify": what does it involve? Who does it, where, and how? Only a stamp is shown. I don't know whether Claude actually always picks the certified query, or only when it's available.
- "Claude can reuse it": does it do this automatically, or do I have to ask?
- "Click the number to check": I'm told I can check, but not what I'm checking against. A few lines of code in a panel mean nothing to me if I don't read code.
- "Marble copies around Paris": why marble, and why does it matter? It's decoration, a bit of history I took on faith. "MÈTRE" is French and no spoken line explains it.
- "Meter" vs "metre": the unit of length and a "meter" on screen that reads "2" or "SAME QUERY" are confusing. The "REVENUE NUMBERS" meter reading "2" is odd.
- The "Before / Then / Now" structure mixes two tracks (towns and France, then the dashboard), which is hard to keep straight.
- No real numbers, which is fine, but I can't picture how large the gap between the charts is.
- Scroll-away moments: the opening title card (line 4) is a dense, jargon-laden sentence. The "Before, units could differ town to town" stretch, because the point isn't yet clear. The closing "Subscribe" line.

### Part 4. Answers from memory
Q1. Two AI charts of your revenue can disagree because, without a certified query, Claude writes a separate query for each chart, and the code can differ slightly, for instance in the last line. It's like measures before the metre, when the same unit differed from town to town, so the same thing gave different numbers depending on which stick you used.

Q2. When your data team certifies a query, it becomes the one official query, and Claude can reuse it for the charts, so they show the same number. It's in beta. It's like France setting one official meter, with marble copies around Paris, so everyone measures the same way.

Q3. You look for the round teal "CERTIFIED" badge on the chart: it marks a revenue chart built on your data team's query. To check its number, you click the revenue total on the chart, and a side panel, "CHECK THE NUMBER", opens and shows the code and the badge.

## Critic (round 1)

| # | Check | Result | Evidence |
|---|---|---|---|
| G0 | viewer.md clean, lines = script.txt | pass | Its 10 spoken lines are identical to `film/script.txt`. There are no notes, rows or lesson ids in it. |
| G1 | Main idea is an insight | pass | It has 24 words and says what the viewer will think differently: two AI charts of one metric can disagree, and the badge marks the approved one. It names no who or when, and it uses no absolute word. |
| G2 | Deepest true idea | pass | The "done, but not yet" gaps ("in beta", row 3; "can reuse", row 5) are in line 7. The deeper point, that seeing a chart's query (rows 4, 11) doesn't tell you it is the official one, is already the main idea's second half and line 1's "which is your data team's?". |
| G3 | The student got it | **fail (M2, M3)** | The main idea matches, and Q1 is answered in full. Every key part is spoken: "Before, units could differ town to town." / "Claude writes each chart's query: code saying what it counts." / "So our example's two revenue charts disagree."; "Then France set one official meter, with marble copies around Paris." / "Now, in beta, ... Claude can reuse it." / "Charts on it carry a badge: click the number to check." But the student marked two parts of answers as taken on faith. Q2's "marble copies around Paris" ("It's decoration, a bit of history I took on faith"). Q3's "click the number to check" ("I'm told I can check, but not what I'm checking against"). |
| G4 | Questions worth asking | pass | Q1 is why plus the story, Q2 is what changes plus the story, Q3 is how. Each asks for every part of its key, and Q3's key holds no story part. (After M2, Q3 must ask for its new part; see M2.) |
| G5 | Shown, not asserted | **fail (M2)** | Q1: items 5 and 7-9 show the contrast (different sticks, QUERY A vs B, the bars differ, "2"). Q2: items 12-14 show the certified card reused and the bars matching. Q3 ("how do you tell which chart") has no chart without the badge on screen: item 14 badges every chart, so the picture never shows telling one from another. |
| G6 | Why it matters | pass | It says what changes: Claude can reuse the official query, and charts on it carry a badge (rows 4, 5). Every part is spoken today. After M2, cut "and you click the number to check" from `lesson.md` (L72). |
| G7 | Misconception | pass | "Same metric, same number?" is said aloud and corrected by lines 4-5. It is worded as a belief about counting, no wider than its correction. |
| G8 | No faith steps | **fail (M3); should-fix S2** | M3: the marble copies are the story half the takeaway leans on ("like the marble meter"), and no reason for them is spoken. The source gives one (S4c: placed "to help people adopt the metre"). S2: "So ... disagree" follows from "Claude writes each chart's query", but nothing says each query is written on its own. The student asked "why would Claude write two different queries for the same question?" |
| G9 | Every line serves | **fail (M1); should-fix S1** | M1: line 1 never says what Claude Data is. "in Anthropic's A I dashboards" reads as a place where you risk numbers, not as the product's kind word. Student: "'Claude Data': is it a product, a mode, or a feature? It's never explained." S1: `viewer.md` calls the on-screen gauge a "meter" in a story about the meter, and its "now" reading "SAME QUERY" switches unit from its label "REVENUE NUMBERS". The student: "'Meter' vs 'metre' ... confusing. The 'REVENUE NUMBERS' meter reading '2' is odd." The engraved "MÈTRE" (items 11, 17) is unglossed (folded into M3). The body has one scroll-away moment ("Before, units ..."), not more than 2. |
| G10 | True main idea | pass | The main idea and the takeaway stay within rows 4-6. The takeaway keeps "built on" and "your data team's" (row 5), and it closes on the badge card (item 18), the same unit. No maker's result is stated, so no credit is needed. |
| G11 | Carry-over limits | pass | The analogy doesn't claim the metre's force of law, and no advice is given. After M2, "only charts built on it" also carries `research.md`'s "where the analogy stops" (reuse is a choice). |
| G12 | Lessons | **fail (M1, M2)** | L67 is broken twice. The product's kind word is not attached to the product in line 1 (repeated 2026-11-30: "met only when both are in line 1"; here both are in line 1 but not about Claude Data). And the hedge "Claude can reuse it" (line 7) has no other case (repeated 2026-11-30: "A hedge keeps its other case even when words are tight"). L61 (contrast) is broken for Q3 (see G5). The rest are met as quoted in `lesson.md`'s Lesson check: L71 ("two revenue numbers", "one official meter"), L74 (the quotes match the current script), L76 (spoken "meter" always means the metre), L84 (the "OUR EXAMPLE" label), L89, L98, L100. |
| G13 | A story everyone knows | pass (touched by M3) | The metre, France: the before is said in the story's words ("units could differ town to town", S1), then "one official meter" (S3, S4). The story runs from line 3 to the takeaway, and its picture details have rows (S1, S2, S4b). The marble copies' role is unspoken (M3). |

## Fixes

### M1 (must-fix; G9, G12/L67): line 1 never says what Claude Data is
- **What**: "Claude Data certified queries: you risk two revenue numbers in Anthropic's A I dashboards, but which is your data team's?" The kind word and the maker are in line 1, but they describe where you risk numbers, not the product. The student couldn't tell whether Claude Data is a product, a mode or a feature. Must-fix (open lesson L67).
- **Fix**: Replace line 1 with "Claude Data, Anthropic's A I dashboards, has certified queries: you risk two revenue numbers, but which is your data team's?" (20 words, net 0; still at most 20 words, L46; keeps "you" and the stakes word "risk"). Rows 1 and 2 already quote both facts. Re-score this sentence with `hookscore.py`. In `viewer.md` item 2, re-split the spoken words over items 1-3.
- **Rule**: Put the product's kind word and maker right after its name, as an apposition ("Claude Data, Anthropic's A I dashboards,"), never in another phrase of the line where it can read as a place or an object.

### M2 (must-fix; G3, G5, G9, G12/L67, L61): line 8 checks against nothing, and "can reuse" has no other case
- **What**: Line 7's "Claude can reuse it" is a hedge with no other case: nothing says what a chart looks like when Claude doesn't reuse the certified query. So Q3's "how do you tell which chart" has nothing to tell apart, and every chart on screen is badged (item 14). Line 8's "click the number to check" never says what you check against, and the student took it on faith. Clicking a number to see its query also isn't new: Claude Dashboards already did it (row 11), so it doesn't belong in the "Now" block. Must-fix.
- **Fix**: Replace line 8, "Charts on it carry a badge: click the number to check." (11 words), with "Only charts built on it carry a badge." (8 words, net -3). This rests on row 5 ("Claude can reuse them", "Charts built on certified queries carry a badge") and row 7c ("your version won't have the certified badge"). In the same edit:
  - `viewer.md`: item 14 becomes "Only charts built on it carry a badge.": the two charts get the teal "CERTIFIED" badge and their bars match. A third "REVENUE" chart slides in beside them with a robot-written card "QUERY C" and no badge, under a label "NO BADGE: NOT BUILT ON IT". Cut item 15 (the click and "CHECK THE NUMBER" panel).
  - `lesson.md`: change Q3 to "How do you tell which revenue chart is built on your data team's query, and why can't you assume every chart is?". Its answer becomes "It carries a badge; Claude can reuse the certified query, and only charts built on it carry a badge." Its picture becomes item 14, the badged pair beside the unbadged "QUERY C" chart. Cut "and you click the number to check (row 5)" from Why it matters (L72). Re-quote the L60, L62 and L72 Lesson check entries, and the L67 entry, which now says the hedge's other case is "Only charts built on it". Move "click a number to check it" (row 5) to "What we leave out" (description).
- **Rule**: A "can" in a now line has its other case spoken and drawn (the chart without the badge), and a "check" says what you check against or is cut.

### M3 (must-fix; G3, G8, G13): line 6's marble copies have no reason
- **What**: "Then France set one official meter, with marble copies around Paris." The marble copies carry the story's half of the takeaway ("like the marble meter"), but nothing says why they were put up, and "MÈTRE" on the shelf is never glossed. The student called them "decoration, a bit of history I took on faith". The source gives the reason (S4c: "Afin de faciliter l'adoption du mètre, 16 mètres en marbre furent placés", i.e. placed to help people adopt the metre). Must-fix (G3: part of Q2's key taken on faith).
- **Fix**: Replace line 6 with "Then France set one official meter, with marble copies around Paris to help people adopt it." (16 words, net +5; row S4c). Don't add "so people could check": `research.md`'s "where the analogy stops" forbids it. In `viewer.md` items 11 and 17, add a small gloss under the engraving: "MÈTRE: FRENCH FOR METER" (S4b). Add "to help people adopt it" to Q2's key and to the L60 Lesson check quote.
- **Rule**: Every story detail the takeaway leans on gets its purpose spoken in the line that introduces it, from its `research.md` row.

### S1 (should-fix; G9, L76): the gauge is called a "meter" in a story about the meter, and its end reading changes unit
- **What**: `viewer.md` items 9, 14 and 16 call the on-screen gauge a "meter", the same word the voice uses for the metre. It counts "REVENUE NUMBERS" ("2"), then reads "SAME QUERY", a different unit. `research.md`'s "Our example" says it reads "1", but a "1" would be an unsaid number (L71). Should-fix.
- **Fix**: 0 spoken words. In `viewer.md`, `lesson.md` and the film, call the gauge a "counter". Keep its label "REVENUE NUMBERS": "2" before (said as "two revenue numbers" in line 1), and "MATCH" with a tick now (items 14 and 16's NOW panel), instead of "SAME QUERY". Align `research.md`'s "Our example" line ("REVENUE NUMBERS: 1") to the same words.
- **Rule**: Never call an on-screen gauge by the story's own word, and a counter's end state reads in the same unit as its label.

### S2 (should-fix; G8): line 4 doesn't say each chart gets its own query
- **What**: "Without a certified query, Claude writes each chart's query: code saying what it counts." This leads to "So ... two revenue charts disagree", but nothing says each query is written on its own. The student asked "Why would Claude write two different queries for the same question?" The video also never ties the query to the story's traders' "own measuring devices" (S2). Should-fix.
- **Fix**: Replace line 4's "Claude writes each chart's query" with "Claude writes each chart's own query" (19 words, net +1; rows 4 and S2). Update the quotes of line 4 in `lesson.md` (Misconception, L60, L64 Lesson check entries).
- **Rule**: none.

## Word budget
124 now. M1 adds 0, M2 takes away 3, M3 adds 5, S2 adds 1 and S1 adds 0, so 127 with all five, inside 125 + 5% (131). Line 1 stays at 20 words. Recount with `wc -w film/script.txt` after the edit.
