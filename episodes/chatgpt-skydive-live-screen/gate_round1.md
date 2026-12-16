gate: fail (5 must-fix, 2 should-fix)

# Content gate: chatgpt-skydive-live-screen (round 1)

## Student notes and answers (round 1, verbatim from gate_student1.md)


## 1. Main idea
Skydive, a ChatGPT Mac feature, watches your screen as live video instead of taking snapshots between actions, so you can tell it to change course while it works.

## 2. Ideas, as I'd explain them to a friend

**Skydive watches live.** OpenAI's new ChatGPT Mac feature, Skydive, sees your screen as it happens, even in the middle of a click. It's only on Pro and Business Premium plans. The video showed a chart on a slide, with a teal "LIVE" ribbon flowing from the screen to a little figure with a screen for a head.

**Older computer use works in a loop.** It does an action (act), then takes a screenshot to see what happened, then acts again. The video compared this to NASA's Mars rover. NASA can't drive the rover live with a joystick because Mars is too far away. So the rover drives a short way, stops, and takes photos to send home.

**You can steer Skydive mid-task, with words.** Because it sees live, you don't have to wait for it to finish. The video compared it to a joystick, but you use words. Example: while it works on the chart, you say "legend on the right", and the chart's legend moves to the right.

**It was faster in a test.** OpenAI says a desktop test task took Skydive about 2 minutes, against 11 minutes for older computer use, with similar accuracy.

## 3. Things I couldn't explain, took on faith, or would scroll away from

Words and numbers I can't explain:
- "Skydive": why is it called that? No idea.
- "Computer use": the video says "older computer use" but never says what it is. I'm guessing it's AI that clicks around on your computer for you.
- "Pro and Business Premium plans": what are they and what do they cost? Are these ChatGPT plans?
- "Desktop test": what test? Who ran it? What task? Run how many times?
- "About 2 minutes, not eleven": 2 minutes for what, exactly? Is it the same task for both?
- "Similar accuracy": similar to what, and measured how? What percentage?
- "Live video, even mid-click": how does it see live video? Does it stream my screen to OpenAI? What about privacy? Not said.
- "Business Premium": I've never heard of this plan.

Claims on faith:
- "OpenAI says" appears again and again. I have no way to check any of it, and every claim is from the company itself.
- "Skydive sees live video" is said, but not why that would make it faster.
- The 2 versus 11 minutes: it says nothing on why the loop was so slow, or how a live view makes it five times quicker.
- The rover comparison: Mars is too far for live control. It's not clear how that fits Skydive, which is live. It fits the old way, but then I'm not sure what the "joystick" for Skydive adds, since I steer with words.

Places I'd scroll away:
- The line "On Pro and Business Premium plans." comes right after the first sentence with no explanation, and it's a dry list.
- The Mars rover section (the "Mars is too far" line and the joystick part) feels long before I get to anything about my work.
- The "You'd think Skydive must stop to look" line is confusing. It sounds like a question, but the answer comes in the same breath.
- The ending ("what we learned") repeats what I just heard.

## Answers to the 3 questions

**Q1. How can you steer Skydive mid-task, and what is it like in the rover story?**
You steer it by talking to it, with words, while it's working. For example, you say "legend on the right" and it moves the chart legend. It's like a joystick, but with words. In the rover story, NASA can't joystick its Mars rover because Mars is too far away, so Skydive's mid-task steering is like the live joystick NASA doesn't get.

**Q2. Why does OpenAI's older computer use stop between acts, and how does NASA's Mars rover work the same way?**
Older computer use works in a loop: it acts, then takes a screenshot to see what happened, then acts again. It has to stop to look because it only sees snapshots. The Mars rover works the same way: it drives a short way, stops, and takes photos to send to Earth, because live control isn't possible over that distance.

**Q3. In OpenAI's desktop test, how long did a task take with Skydive and with older computer use, and how well did each do?**
Skydive took about 2 minutes, and older computer use took 11 minutes. OpenAI says accuracy was similar for both.

## Critic: G0-G13 (round 1)

Critic: a fresh agent that did not write the episode. Script read: `film/script.txt`, 125 words (`wc -w`), per line `16 6 15 14 16 13 16 19 10`, per sentence `[16, 6, 10, 5, 14, 16, 13, 16, 13, 6, 2, 8]` (all at most 20).
G0: the Spoken section of `viewer.md` `diff`ed against `film/script.txt` (blank lines dropped): identical. The on-screen list holds only words and plain pictures (no notes, ids, rows or shot numbers). Style A, so the budget is about 120-125 words, at most 5% over: 131.

| # | Check | Result | Why |
|---|---|---|---|
| G0 | viewer.md | pass | Spoken lines identical to `film/script.txt`; nothing the viewer wouldn't see. |
| G1 | Main idea is an insight | pass | "With Skydive, ChatGPT sees your Mac screen live, even mid-click, so you can steer it mid-task instead of it stopping to look." (22 words, sweep record): a belief about what changes (you steer mid-task), no who/when/count; "even mid-click" is row 6's "including while actions are running". Its subject and verb are root B's. |
| G2 | Deepest true idea | pass | Candidates checked: row 12 (still waits for slow apps) is a limit, not a deeper idea; the "not yet" (Windows, Pro in the EEA/UK/Switzerland) is availability; the page's "understanding of the passage of time" is not something the viewer can use. The live view that lets you steer mid-task is the core. |
| G3 | The student got it | must-fix (root D) | Main idea matches ("watches your screen as live video instead of taking snapshots ... so you can tell it to change course while it works"). Q2 and Q3 complete. Q1's key holds "OpenAI says Skydive sees live video, even mid-click." and the student's Q1 answer never gives it ("You steer it by talking to it, with words ... like the live joystick"): a missed key part, caused by Q1 never asking for it (G4). Every key part ticked against the script: Q1 line 5 and line 6, Q2 line 4 and line 3, Q3 line 7, all spoken word for word. |
| G4 | Questions worth asking | must-fix (root D) | Q1 asks "How can you steer ... and what is it like in the rover story?": "how" is answered by "with words"; the key's reason part ("sees live video, even mid-click") is never asked for. Q2's key holds the rover's reason ("Mars is too far") but Q2 asks only "how does NASA's Mars rover work the same way?". All three are how/why/how-well questions; no key holds a takeaway line. |
| G5 | Shown, not asserted | pass | Q1: the unbroken ribbon while the cursor clicks (item 11) against the loop's flying snapshots (item 9), then the legend sliding right (item 13). Q2: the crossed-out joystick cable (5), the long dotted line (6), the rover's stop and photo (7), the ACT/SCREENSHOT loop (9). Q3: bars 2 against 11 with SIMILAR ACCURACY (14-15). |
| G6 | Why it matters | pass | Opens with a quoted spoken line (line 6) and says what changes (you steer mid-task; 2 minutes, not 11), with rows. It quotes lines 4 and 7 whole, so roots A and F must re-copy it. |
| G7 | Misconception | pass | "You'd think Skydive must stop to look, but OpenAI says Skydive sees live video, even mid-click.": belief said, with "must", subject kept as the noun "Skydive" in both halves (L120, L89); the correction is row 6, not wider ("sees live video", never "never stops", which row 12 would break). |
| G8 | No faith steps | must-fix (root C) | Line 3 "It drives, then takes photos." The photos are drawn for the takeaway (item 17, "the rover's photo card beside the screen's snapshot") but their purpose and who uses them are never spoken; line 4 gives the screenshot its purpose ("to see what happened"), the rover's photos get none (L64 repeated 2026-12-01: every story detail drawn for the takeaway has its purpose spoken, naming who does what). The student filled in "to send home" but not why. Not a fail: the 2-vs-11 "why so slow" note; the student repeated the spoken cause (the act-then-screenshot loop) and asked how the live view works inside (wish rule); OpenAI credits the speed to its rebuild, live feed included ("These updates significantly improve speed"), and line 7 makes no "so it's faster" step. |
| G9 | Every line serves | must-fix (roots A, B, F); should-fix (root E) | A: "computer use" (lines 4, 7 card, 8) is never said to be what kind of thing it is; the student: "never says what it is. I'm guessing it's AI that clicks around" (L67, L115: the before part gets its own kind word; "its older" is an owner and an age, not a kind). B: Skydive's live view takes two verbs, "watches your screen live" (line 1), "sees live video" (line 5), "watches live" (line 8), and the main idea says "sees" (L76: one word for one thing). F: line 7 "not eleven" says neither whose eleven nor of what, and "at similar accuracy" never names its other side; the student: "2 minutes for what, exactly? Is it the same task for both?", "similar to what?" (L67 repeated 2026-12-03 and 2026-12-06: every number says what it is of; L67 2026-11-26: a comparison with its other side). E: "On Pro and Business Premium plans." has no owner; the student: "Are these ChatGPT plans?". Scroll-away moments in the body: line 2 and line 3 (2, at the limit); line 5's is hook craft and the ending is the brand close, out of scope. Every line serves a question; line 1 names maker, product and kind word in that order (L67 2026-12-15). |
| G10 | True main idea | pass | Main idea and takeaway claim no more than rows 4, 5, 6 and 10: the takeaway "like the rover, older computer use stops to look. Skydive watches live, so you steer." has its story words first (L98), the before side in the present for a product that still exists (row 10, L100), and no condition dropped: line 1 holds none, and the plans (line 2) are availability, not a limit on "watches live, so you steer". No speed claim in the main idea or the takeaway. Root B changes the main idea's subject from "ChatGPT" to "Skydive" (L68 repeated 2026-12-09: the subject is the product); re-tick it after the edit. |
| G11 | Carry-over limits | pass | Stop 1 (you drive a joystick; Skydive clicks and you steer with words) is said ("with words") and drawn in the story's scene (item 13, the joystick fading into the bubble). The speed win says what it keeps ("at similar accuracy", L93, row 8). No limit line. |
| G12 | Lessons | must-fix (the Lesson check entries broken by roots A-D and F); should-fix (root G) | Wrong entries: L115 and L67 ("its older computer use" called a kind word; root A); L76 ("live" for Skydive's view, while lines 1, 5, 8 use two verbs; root B); L64 and L124 (rover photos' purpose unspoken, `research.md` story rows S2 and S4 not drawn; root C); L60 ("every question asks for every part"; root D); L67, L81, L84 ("not eleven" without whose or what; root F). G: `sweep.py` greps cut words with `--exclude-dir=film`, so `film/film.js` (every card) is skipped in round 2 (L74 repeated 2026-12-07: `grep -rinE` over the whole episode folder). |
| G13 | A story everyone knows | pass | NASA's Mars rover (S1-S3): the before in story words ("NASA can't joystick its Mars rover: Mars is too far. It drives, then takes photos."), the now in the story's tool ("Like a joystick, you steer it mid-task"), the recap "like the rover". The mechanism matches: no live view, so act, then look. |

## Fixes (word budget: 125 now; all fixes below together 131, inside 131)

Final script with every fix (checked with `wc -w`: 131; per line `15 7 18 16 16 12 18 19 10`; per sentence `[15, 7, 10, 8, 16, 16, 12, 18, 13, 6, 2, 8]`, all at most 20):
```
OpenAI's Skydive, a ChatGPT Mac feature, watches your screen live, so you steer it mid-task.
On ChatGPT Pro and Business Premium plans.
NASA can't joystick its Mars rover: Mars is too far. It drives, then photos show NASA what happened.
OpenAI says its older computer use, an agent, looped: act, then screenshot to see what happened.
You'd think Skydive must stop to look, but OpenAI says Skydive watches live video, even mid-click.
Like a joystick, you steer mid-task, with words: "legend on the right."
OpenAI says a desktop test task took Skydive about two minutes, older computer use eleven, at similar accuracy.
So, what we learned: like the rover, older computer use stops to look. Skydive watches live, so you steer.
Want more? Subscribe, and comment what we should explain next.
```
Without root E the total is also 131 (E pays for itself). After the edit: re-copy every key, Why it matters, the Misconception and every Lesson check quote from the new `film/script.txt`; run the sweep with every removed word alone (`sees`, `takes photos`, `not eleven`, `can`, `steer it mid-task` where line 6 changed, `On Pro`) across the whole folder, `film/` included, and fix `beats.md`, `package.md`, `brief.json`, `research.md` and the `film.js` cards that carry them.

### A. "Computer use" has no kind word (must-fix; G9, G12 L67, L115)
- **What:** line 4 "OpenAI says its older computer use looped: act, then screenshot to see what happened." "Computer use" is the before's name in lines 4 and 8 and on four cards, and the voice never says what kind of thing it is; the student guessed. The L115 entry calls "its older computer use" a kind word.
- **Fix:** line 4 -> "OpenAI says its older computer use, an agent, looped: act, then screenshot to see what happened." (14 -> 16 words, +2; row 10: "An agent using a computer is not new, and is already available in the ChatGPT desktop app"; add that quote to the row 10 cell already there). Item 8's tab -> "BEFORE: OLDER COMPUTER USE, AN AGENT". Q2's key, Why it matters and the L67/L69/L115 entries take the new line 4.
- **Rule:** none new (L67, L115 already say it: the before product gets its own kind word in its first line, and an owner or age word like "its older" is not one).

### B. One act, two verbs: "watches" and "sees" (must-fix; G9, G10, G12 L76, L68)
- **What:** Skydive's live view is "watches your screen live" (line 1), "sees live video" (line 5), "watches live" (line 8); the main idea says "ChatGPT sees", with ChatGPT (the app) as its subject instead of the product.
- **Fix:** line 5 "but OpenAI says Skydive sees live video, even mid-click." -> "but OpenAI says Skydive watches live video, even mid-click." (0 net). Main idea -> "Skydive, a ChatGPT Mac feature, watches your screen live, even mid-click, so you can steer it mid-task instead of it stopping to look." (23 words by `wc -w`). Item 11's label keeps "OPENAI SAYS: LIVE VIDEO, EVEN MID-CLICK". The Misconception, Q1's key and the L63/L76/L120 entries take "watches"; `package.md`'s description ("sees a live video") and `brief.json`'s `one_line`/"now" text take "watches".
- **Rule:** none new (L76: one word for one thing; the main idea's verb is the voice's verb too).

### C. The rover's photos have no spoken purpose, and S2/S4 are not drawn (must-fix; G8, G9, G12 L64, L124)
- **What:** line 3's second sentence "It drives, then takes photos." The photo card is drawn twice (items 7, 17) but nobody is said to use it, while line 4 gives the screenshot "to see what happened". `research.md`'s story rows S2 (the plan is sent, the rover drives it) and S4 (the photos feed the next plan) are in the story table but not drawn.
- **Fix:** "It drives, then takes photos." -> "It drives, then photos show NASA what happened." (5 -> 8 words, +3; rows S3, S4); line 3 becomes 18 words, sentences 10 and 8. Item 7: the photo card reaches the Earth desk, the person draws the next short dotted route, and it flies back to the rover (0 words; draws S2 and S4). Item 7's label -> "IT DRIVES, THEN PHOTOS SHOW NASA WHAT HAPPENED". Q2's key, the L3/L64/L124 entries and `brief.json`'s "before" text take the new line.
- **Rule:** When the story's before and the tech's before do the same step (photos, screenshots), give both the same spoken purpose ("show NASA what happened", "to see what happened"), so the viewer hears the match instead of inferring it.

### D. Q1 and Q2 don't ask for their keys' reasons (must-fix; G3, G4, G12 L60)
- **What:** Q1's key holds "OpenAI says Skydive sees live video, even mid-click." but Q1 asks only "How can you steer ..."; the student answered "with words" and dropped the live video. Q2's key holds "Mars is too far" but Q2 asks only how the rover works the same way.
- **Fix:** `lesson.md` only (0 spoken words). Q1 -> "Why can you steer Skydive mid-task, how do you do it, and what is it like in the rover story?" with key "OpenAI says Skydive watches live video, even mid-click." / "Like a joystick, you steer mid-task, with words: "legend on the right."". Q2 -> "Why does OpenAI's older computer use stop between acts, and why and how does NASA's Mars rover do the same?" with key pasted from the new lines: "looped: act, then screenshot to see what happened." / "NASA can't joystick its Mars rover: Mars is too far. It drives, then photos show NASA what happened." (only the clauses Q2 asks for; "an agent" stays out).
- **Rule:** none new (L60: a question asks for every part of its key, the reason part included).

### F. "Not eleven" says neither whose nor of what (must-fix; G9, G12 L67, L81, L84)
- **What:** line 7 "OpenAI says Skydive took about two minutes a desktop test task, not eleven, at similar accuracy." The eleven's owner (older computer use) and the other side of "similar accuracy" are only on the bars; the student asked "Is it the same task for both?" and "similar to what?".
- **Fix:** line 7 -> "OpenAI says a desktop test task took Skydive about two minutes, older computer use eleven, at similar accuracy." (16 -> 18 words, +2; rows 7, 8: "compared to 11 minutes before", "similar to that of the same model ... in the existing ChatGPT computer use feature"). "Eleven" shares "took ... minutes" with "two" in the same clause and names its owner. Paid by line 6: "Like a joystick, you steer it mid-task, with words:" -> "Like a joystick, you steer mid-task, with words:" (-1; it now matches the takeaway's "so you steer"); item 12's label -> "LIKE A JOYSTICK: STEER MID-TASK". Q3's key, Why it matters and the L71/L81/L84/L93/L95 entries take the new line 7. Net for F with its payment: +1.
- **Rule:** In a before -> now number line, name the before's owner next to its number ("Skydive about two minutes, older computer use eleven"), never "not eleven" with the owner only on the bars.

### E. The plans have no owner (should-fix; G9)
- **What:** line 2 "On Pro and Business Premium plans."; the student: "Are these ChatGPT plans?", "I've never heard of this plan."
- **Fix:** -> "On ChatGPT Pro and Business Premium plans." (+1; row 11). Paid by line 1: "so you can steer it mid-task" -> "so you steer it mid-task" (-1; not a brand-fixed word, L108; `beats.md` and `package.md` hook text take it). Item 4's chip -> "CHATGPT PRO AND BUSINESS PREMIUM PLANS". Net 0. If the writer keeps line 1 unchanged, this fix is dropped with this record: shortest form +1, paired cut tried "can" in line 1; no body word is left after F's "it" without cutting a reason or a counted noun.
- **Rule:** A plan name says whose plan it is ("ChatGPT Pro"), the first time it is spoken.

### G. The sweep skips `film/` (should-fix; G12 L74)
- **What:** `$RUNNER_TEMP/chatgpt-skydive-live-screen/sweep.py` builds every cut-word grep with `--exclude-dir=film`, so round 2's sweep would never search `film/film.js`, where every card lives (roots A, C, E and F change cards).
- **Fix:** drop `--exclude-dir=film` from the grep (hits in `film/script.txt` are the script's own words and are read, not excluded); paste the command and output in round 2's record (0 spoken words).
- **Rule:** none new (L74: the cut-word sweep is `grep -rinE` over the whole episode folder, cards included).
