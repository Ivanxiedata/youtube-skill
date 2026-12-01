# Lesson: claude-data-certified-queries

Main idea (one sentence, at most about 25 words: what the viewer will think differently; not the headline, not the mechanism):
Two AI charts of one metric can disagree, since each query says what it counts; a badge marks charts built on your data team's query. (25 words, `wc -w`; round 2 M1)

Why it matters (to the viewer or the field, with the research.md row; every part spoken, L72; re-read after round 3's last edit; it matches the spoken lines):
Without a certified query, Claude writes each chart's own query, code saying what it counts (row 4), so our example's two revenue charts disagree (row 6, our example). Now, in beta, your data team certifies the official query and Claude can reuse it (rows 3, 5); only charts built on it carry a badge (row 5).

Misconception it corrects:
"Same metric, same number": two AI charts of one metric count it the same way. Said aloud as a question in line 4 ("Same metric, same number?"), corrected in the same breath ("Without a certified query, Claude writes each chart's own query: code saying what it counts.") and the next line ("So our example's two revenue charts disagree."). Worded as the step the main idea changes (which chart's number to use), not an end state (the number is right) (L89).

The 3 questions a viewer can answer afterwards (how / why / what changes, never "what happened"), each with its full answer and the picture that shows it working:
1. Q: Why can two AI charts of your revenue disagree, and how is that like measures before the metre? / A: Before, units could differ town to town; likewise, without a certified query, Claude writes each chart's own query, code saying what it counts, so our example's two revenue charts disagree. / Picture: viewer.md item 5, two stalls whose sticks for the same unit differ, "DIFFERS TOWN TO TOWN"; items 7-8, the robot writing "QUERY A" and "QUERY B", their last lines differing; item 9, the two charts' bars at different heights, the counter "REVENUE NUMBERS" at "2". [rows S1, 4, 6]
2. Q: What changes when your data team certifies a query, and how is that like France's official metre and its marble copies? / A: France set one official meter, with marble copies around Paris to help people adopt it; now, in beta, your data team certifies the official query, and Claude can reuse it. / Picture: items 10-11, "1 OFFICIAL METER" and the marble shelves "MARBLE COPIES · TO HELP PEOPLE ADOPT IT" with "MÈTRE: FRENCH FOR METER"; items 12-13, the stamp "CERTIFIED" on "REVENUE QUERY", the robot placing it under both charts ("CAN REUSE"). [rows S3, S4, S4c, S5, 3, 5]; item 11 also shows one trader still holding his own shorter stick (S5, round 2 S1)
3. Q: How do you tell which revenue chart is built on your data team's query, and why can't you assume every chart is? / A: Only charts built on it carry a badge; Claude can reuse it ("can", spoken), so a chart without the badge isn't built on it. / Picture: item 14, the two charts with teal "CERTIFIED" badges and matching bars, the counter "MATCH", and the third chart with its own "QUERY C": "NO BADGE: NOT BUILT ON IT". [row 5]

The counted example: our example, one metric (revenue) on two charts, from the hook ("you risk two revenue numbers") to the takeaway ("the badge marks revenue charts built on your data team's query"); the counter "REVENUE NUMBERS" reads "2" before (item 9) and "MATCH" now (item 14).

The story (rows S1-S5): the metre. Before = units could differ town to town; many traders used their own measuring devices (S1, S2). Then = France set one official metre (S3), with marble copies placed all over Paris to help people adopt it (S4, S4c). The trader's own stick stands for the query Claude writes for one chart; the official metre for the certified query; the marble copies for the badge. Where it stops (`research.md`): the metre became law, a certified query is reused only when Claude can (row 5); no source says Parisians checked their sticks on the marble; a metre is a length, a revenue query is your data team's choice of what to count.

What we leave out on purpose (and why):
- Clicking a number (or the data sidebar) to check it (row 5): seeing a number's query existed before (row 11); in the description (gate round 1, M2).
- Who else can certify (anyone with write access to a Data artifact), dbt, Looker and Cube definitions: how, not what changes; in the description.
- Plans and defaults (paid plans; on by default on Team, off by default on Enterprise), the data connector: in the description.
- Live sharing, data stories, caching, tracked changes: other features.

Lesson check (before every student run; quoted from the current `film/script.txt` and `viewer.md`, round 4 (after round 3's fixes; the gate allows 3 rounds, so the owner decides); words cut in round 1, grepped in this file: "can certify", "click the number to check", "Charts on it", "a chart built", "in Anthropic's A I dashboards," as a place; in round 2: "marble meter"; in round 3: "to help adoption" (now "to help people adopt it")): each open `check: gate` lesson, then the line that meets it, or "n/a" and why.
- L3 / G13 (a story everyone knows, carrying before -> now): before: "Before, units could differ town to town."; now: "Then France set one official meter, with marble copies around Paris to help people adopt it."; takeaway: "like the marble copies". Facts: rows S1, S3, S4, S4c.
- L58 (at most 25 words, no who/when/how many): 25 words (`wc -w`); no name or date.
- L59 (a "done, but not yet" gap): "in beta" (row 3) and "can reuse" (row 5): line 7 ("Now, in beta, ... Claude can reuse it"); line 8 says only charts built on it carry a badge.
- L60 (how/why/what-changes questions, each key part spoken): Q1: "Before, units could differ town to town." / "Without a certified query, Claude writes each chart's own query: code saying what it counts." / "So our example's two revenue charts disagree."; Q2: "Then France set one official meter, with marble copies around Paris to help people adopt it." / "Now, in beta, your data team certifies the official query; Claude can reuse it."; Q3: "Only charts built on it carry a badge." / "Claude can reuse it."
- L61 (contrast): the same two charts before (different bars, counter "2") and now (badges, matching bars, "MATCH"), and the unbadged "QUERY C" chart beside them.
- L62 (why it matters names what changes): "Claude can reuse it", "Only charts built on it carry a badge."
- L63 (misconception said, then corrected): "Same metric, same number?" -> "So our example's two revenue charts disagree."
- L64 (reason in the same breath): why charts disagree: "Claude writes each chart's own query: code saying what it counts."; why the marble copies: "to help people adopt it"; why the badge counts: "built on your data team's query".
- L65: every body line serves Q1, Q2 or Q3.
- L66 (takeaway keeps every condition): "built on your data team's query" (row 5); "revenue charts", not every chart; line 8's "Only".
- L67 (say what a label is): Claude Data = "Anthropic's A I dashboards" (line 1, round 1 M1); query = "code saying what it counts" (line 4); certify = "the official query" (line 7); "BETA: EARLY VERSION" and "MÈTRE: FRENCH FOR METER" on screen; the badge = "CERTIFIED" with a tick.
- L68 (absolute words): "Only charts built on it" is row 5's "Charts built on certified queries carry a badge" plus row 7c ("your version won't have the certified badge"); no "every", "always".
- L69 (whose claim): every product fact is Anthropic's docs; no surprising result or test is stated.
- L70 (what slips through without the check): items 7-9, the two queries counting differently and the charts disagreeing; item 14's unbadged chart.
- L71 (every number on screen said): "2 REVENUE NUMBERS" ("two revenue numbers"), counter "2" ("two revenue charts"), "1 OFFICIAL METER" ("one official meter"); "60s", "IN 60 SECONDS" brand.
- L72: every part of "Why it matters" is quoted from lines 4, 5, 7, 8.
- L74: quotes re-taken from `film/script.txt` after round 2; round label updated to round 3; the main idea recounted with `wc -w` (25).
- L76 (one word for one thing): "query" always the code behind one chart; "chart" always one chart; "dashboards" only as the product's kind word in line 1; "badge" always the certified badge; "data team" always the approvers; "meter" always the metre; "marble copies" always the shelves, line 6 and the takeaway (round 2 M2); the gauge is a "counter" (round 1 S1).
- L77 (say what the before withheld): line 1: "but which is your data team's?".
- L78, L81, L92, L93: n/a (no safeguard number, no proof line with numbers, no advice, no cost or speed win).
- L82: viewer.md and script.txt frozen between student and critic.
- L84 (count in the maker's unit): the counter counts revenue numbers on charts; Anthropic's unit is dashboards with conflicting data (row 6).
- L89 (misconception as the step): which chart's number to use, not "the number is right".
- L95: "revenue charts" keeps its noun everywhere.
- L96, L97: n/a. L98: the takeaway puts the story's words first ("like the marble copies"), then the claim.
- L100 (present tense for what still exists): "Claude writes each chart's own query" (still true without a certified query); the story in the past.

For the takeaway, the conditions the main idea rests on: "built on" (only charts built on certified queries carry the badge, row 5); "your data team's" (the official queries your data team has approved, row 5); "in beta" is in line 7.
