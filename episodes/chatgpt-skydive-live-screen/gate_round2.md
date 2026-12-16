gate: fail (1 must-fix, 2 should-fix)

# Content gate: chatgpt-skydive-live-screen (round 2, re-gate)

## Student notes and answers (round 2, verbatim from gate_student2.md)

# Student notes (round 2)

## 1. Main idea
Skydive is a ChatGPT Mac feature that watches your screen as live video, so you can correct it with words while it works. The older computer use had to stop, take a screenshot, and look again after every action.

## 2. Ideas, explained to a friend

**Skydive watches live, so you steer mid-task.** Skydive is a ChatGPT feature on the Mac. It sees your screen as continuous video, even in the middle of a click. Because of that, you can talk to it while it works. In the video, a slide had a chart, and the person said "legend on the right." The legend moved while the cursor was still working. It is like steering with a joystick, but you use words.

**The older computer use looped: act, screenshot, act.** It was an agent that did one action, then took a screenshot to see what had happened, then acted again. It stopped between steps to look. That is why the video asks whether Skydive must stop to look too. It doesn't.

**The Mars rover works the same way as the older tool.** NASA can't joystick its rover live because Mars is too far away, so signals are slow. The rover drives a short way and stops. Its camera takes a photo and sends it to Earth. NASA looks at the photo, draws the next short route, and sends it back. The older computer use does the same thing with screenshots.

**The speed claim.** OpenAI says a desktop test task took Skydive about 2 minutes and older computer use 11 minutes. OpenAI says accuracy was similar.

**Plans.** It is on ChatGPT Pro and Business Premium plans.

## 3. Things I can't explain, took on faith, or would scroll past

Can't explain:
- "Computer use" and "an agent". The video says "an agent" but never says what that is.
- "Skydive" as a name. Is it a product, a mode, or an app? It is only called "a ChatGPT Mac feature".
- "ChatGPT Business Premium". I've never heard of that plan, and the line "On ChatGPT Pro and Business Premium plans" is just a list.
- "Similar accuracy": similar to what, measured how, and what number? There is no figure.
- "A desktop test task": which task? Just one task? It sounds like a single example, but it is presented as a general result.
- "About 2" and "11": the units are minutes, but the video never says what the task was.
- "Live video, even mid-click". Does it really see video, or very fast screenshots? I can't tell the difference.
- The "small figure with a screen for a head". It is never explained. I guess it is the AI.

Taken on faith:
- "OpenAI says" appears often. All the numbers and the live-video claim come from OpenAI. There is no outside test.
- It says Skydive doesn't stop to look, but not how it manages that.
- "Like a joystick": you steer with words, but it doesn't say whether you type or speak.
- The rover comparison says older computer use "stops to look like the rover". It doesn't say whether Skydive really avoids the delay.
- Why live watching would be faster. It seems plausible but isn't shown.

Would scroll away:
- "On ChatGPT Pro and Business Premium plans." It is a quick plan list that doesn't help me understand anything.
- The Mars section ("NASA can't joystick its Mars rover: Mars is too far...") is long for an analogy. The distance and delay part is slow.
- "SKYDIVE MUST STOP TO LOOK?" is the awkward line "You'd think Skydive must stop to look...". It is confusing, because it sounds like a question and an answer at once.
- "So, what we learned..." is a repeat of what I just heard.
- "Want more? Subscribe, and comment..." is the standard ending.

## Answers to the 3 questions

**Q1.** You can steer Skydive mid-task because it watches your screen as live video, even in the middle of a click, so it doesn't need to stop and look. You steer with words, for example "legend on the right," and the chart's legend moves while it works. In the rover story it is like having a joystick. Normally NASA can't drive the rover live, but with Skydive you could steer in real time.

**Q2.** The older computer use is a loop: act, take a screenshot to see what happened, act again. So it stops between acts to look. NASA's rover does the same because Mars is too far away to joystick it live. The rover drives a short way and stops. It takes a photo and sends it to NASA. NASA looks at the photo, draws the next short route, and sends it back.

**Q3.** OpenAI says a desktop test task took Skydive about 2 minutes and older computer use 11 minutes. The accuracy was similar for both. I'm not sure how accuracy was measured.

## Critic: re-gate (round 2)

The critic is a fresh agent that did not write the episode. It read `film/script.txt`: 131 words (`wc -w`), per line `15 7 18 16 16 12 18 19 10`, per sentence `[15, 7, 10, 8, 16, 16, 12, 18, 13, 6, 2, 8]`, all at most 20 (L117). Style A, so the ceiling is 131. That is exactly round 1's proposed script, word for word.

**G0:** I diffed the Spoken section of `viewer.md` (blank lines dropped) against `film/script.txt`: identical (`diff` printed `SAME`). The on-screen list holds only words and plain pictures: no notes, ids, rows or shot numbers. Pass.

### Round-1 fixes re-checked

| Fix | Round 1 | Now | Met? |
|---|---|---|---|
| A. "Computer use" had no kind word (must) | line 4 "its older computer use looped" | "OpenAI says its older computer use, an agent, looped: act, then screenshot to see what happened." Item 8's tab reads "BEFORE: OLDER COMPUTER USE, AN AGENT". Row 10 quotes "An agent using a computer". `brief.json` predecessor and the L67/L115 entries are updated. | **met.** The student retells the before in its own words: "It was an agent that did one action, then took a screenshot to see what had happened, then acted again." It still asks what "an agent" is, which is the kind word's own meaning. Line 4 says what the agent does in the same breath, and the student repeated that correctly, so the wish rule applies. |
| B. One act, two verbs (must) | "watches" / "sees"; the main idea said "ChatGPT sees" | Lines 1, 5 and 8 all say "watches". Main idea: "Skydive, a ChatGPT Mac feature, watches your screen live, ..." (23 words, `wc -w`). Outside history, `sees` hits only `viewer.md`'s heading. | **met** |
| C. Rover photos had no spoken purpose; S2/S4 not drawn (must) | "It drives, then takes photos." | "It drives, then photos show NASA what happened." In item 7 the photo flies up, NASA draws the next route, and the route flies back down (S2, S3, S4). The item 7 label is the voice's words. | **met.** The student's Q2 answer: "It takes a photo and sends it to NASA. NASA looks at the photo, draws the next short route, and sends it back." |
| D. Q1 and Q2 didn't ask for their keys' reasons (must) | Q1 "How can you steer ..." | Q1: "Why can you steer Skydive mid-task, how do you do it, and what is it like in the rover story?" Q2: "... and why and how does NASA's Mars rover do the same?" | **met.** Q1: "because it watches your screen as live video, even in the middle of a click". Q2: "because Mars is too far away to joystick it live". |
| E. Plans had no owner (should) | "On Pro and Business Premium plans." | "On ChatGPT Pro and Business Premium plans." Line 1 paid with "can" (not brand-fixed, L108). Item 4's chip matches. | **met.** The student still flags line 2 as a dry list and has never heard of Business Premium. That is a wish and a scroll-away moment (see G9), not a fail. |
| F. "Not eleven" gave neither whose nor of what (must) | "Skydive took about two minutes a desktop test task, not eleven" | "OpenAI says a desktop test task took Skydive about two minutes, older computer use eleven, at similar accuracy." Line 6 paid with "it". Item 12's label is "LIKE A JOYSTICK: STEER MID-TASK". | **met.** Q3: "took Skydive about 2 minutes and older computer use 11 minutes. The accuracy was similar for both." |
| G. The sweep skipped `film/` (should) | `--exclude-dir=film` | `sweep.py` now greps `.` with only `gate*.md` and `mistakes.md` excluded. Its hits include `./film/script.txt`. I re-ran `sweep.py` with `cuts_r2.txt`: the output matches the pasted record exactly. | **met.** A new break in the same record is must-fix 1. |

### G1-G13

| # | Check | Result | Why |
|---|---|---|---|
| G1 | Main idea is an insight | pass | "Skydive, a ChatGPT Mac feature, watches your screen live, even mid-click, so you can steer it mid-task instead of it stopping to look." It is 23 words (pasted `wc -w`). It is a belief about what changes, not a headline or a mechanism. Its subject is the product (L68). "Even mid-click" is row 6's "including while actions are running". No absolute or superlative word. |
| G2 | Deepest true idea | pass | Re-run. Row 4's "designed for low latency, so you can interrupt and steer it during any action" is the main idea itself. Row 8's speed: OpenAI credits several "updates", so live video is not stated as the cause, and a "live video makes it 5x faster" idea would go beyond the rows. Row 12's "still has to wait for apps" is a limit. The "not yet" items (Windows, Pro in the EEA/UK/Switzerland) are availability. No deeper idea fits. |
| G3 | The student got it | pass | Main idea matches: "watches your screen as live video, so you can correct it with words while it works", with the before's loop. Q1, Q2 and Q3 are complete with their reasons. Every key part is in the script: Q1 "OpenAI says Skydive watches live video, even mid-click." (line 5) and line 6 whole; Q2 "looped: act, then screenshot to see what happened." (line 4) and line 3 whole; Q3 line 7 whole. The student took some things on faith but repeated each spoken reason correctly: "doesn't say how it manages that", "why live watching would be faster" (no line claims a cause), and "type or speak" ("with words" covers both, row 15). Those are the wish rule. Its doubts about which task and how accuracy was measured are the wishes the brief names; not fails. |
| G4 | Questions worth asking | pass | All three are why/how/how-well questions (Q3's "how well" follows L118). Each asks for every part of its key, including the rover parts. Each key is pasted from `film/script.txt`. No key holds the takeaway (line 8) or another question's answer. |
| G5 | Shown, not asserted | pass | Q1: the unbroken ribbon (item 11) against the loop's flying snapshots (item 9), then the legend sliding right (item 13). Q2: the crossed joystick cable (item 5), the long line (item 6), and item 7's photo up and route down. Q3: bars 2 and 11 with "SIMILAR ACCURACY" (items 14-15). No check board. |
| G6 | Why it matters | pass | It opens with a quoted spoken line and copies lines 6, 7 and 4 whole, word for word with the current script. It says what changes: you steer mid-task, and two minutes instead of eleven at similar accuracy. Rows are given. |
| G7 | Misconception | pass | Line 5 is unchanged except for the verb: "You'd think Skydive must stop to look, but OpenAI says Skydive watches live video, even mid-click." The belief carries "must", and the believed subject stays the noun "Skydive" (L89, L120). The correction is no wider than row 6: it never says "never stops", which row 12 would break. The student calls it "a question and an answer at once"; that is hook craft, out of scope. |
| G8 | No faith steps | pass | Each step now has its reason in the same breath. The rover can't be joysticked because "Mars is too far". The photos "show NASA what happened". The screenshot is there "to see what happened". You can steer because Skydive "watches live video, even mid-click". The speed line keeps "OpenAI says" and makes no "so it's faster" step. |
| G9 | Every line serves | should-fix 1 | The kind words are in place: "OpenAI's Skydive, a ChatGPT Mac feature" (maker's possessive first, L67 2026-12-15), "older computer use, an agent", "a desktop test task", "ChatGPT ... plans". Each number names its owner and unit. Every card I read uses the voice's words. Story rows S1-S4 are all drawn (L124 2026-12-15). Scroll-away moments in the body: line 2 and line 3, two, at the limit. Line 5's is hook craft and the recap and close are exempt, as in round 1. **New, should-fix 1:** the student cannot explain "the small figure with a screen for a head" (items 3, 9, 11) and guesses "it is the AI". It is the thing that watches, yet the voice's names never sit on it. |
| G10 | True main idea | pass | The main idea and the takeaway "So, what we learned: like the rover, older computer use stops to look. Skydive watches live, so you steer." claim no more than rows 4, 5, 6 and 10. The story's words come first (L98). The before is present tense for a product that still exists (row 10, L100). The condition list holds the product and "watches live" only, and both are in the takeaway. The plans are availability. The takeaway makes no speed claim. Line 7's "a desktop test task" is OpenAI's per-task average (row 8, "around 2 minutes per task"), and the meter says "MINUTES A DESKTOP TEST TASK". The student heard one example, but the line claims nothing beyond the row; the brief names which task as a wish. |
| G11 | Carry-over limits | pass | Stop 1 (with a joystick you drive; Skydive clicks and you steer with words) is said ("with words") and drawn in the story's scene (item 13). The speed win keeps "at similar accuracy" (L93, row 8). No limit line. |
| G12 | Lessons | **must-fix 1**; should-fix 2 | I re-quoted every Lesson check entry and found no stale quote. A fixed-string check of every quoted phrase in `lesson.md` against the script and `viewer.md` (L119) shows only cards, question text and source quotes as non-script hits. Picture lines match the current `viewer.md`. The record was printed by `sweep.py`, command for command (L74 2026-12-15, first half). **Must-fix 1 (L74, repeated 2026-12-14 and 2026-12-15):** the cut list is a hand-picked subset of `cutlist.py`'s diff output, so many spans removed from `lesson.md`, `beats.md`, `brief.json` and `research.md` were never grepped. **Should-fix 2 (L76):** `package.md`'s description calls the before "its existing computer use". |
| G13 | A story everyone knows | pass | NASA's Mars rover (S1-S4) carries the before in its own words, "NASA can't joystick its Mars rover: Mars is too far. It drives, then photos show NASA what happened.", and the now, "Like a joystick, you steer mid-task". The recap opens "like the rover". The mechanism matches: no live view, so act, then look. |

## Fixes (word budget: 131 now; every fix below is 0 spoken words, so the total stays 131)

### 1. The sweep's cut list is not every removed span (must-fix; G12, L74 repeated 2026-12-14 and 2026-12-15)
- **What:** The record says "Cut list: built from a word diff of every episode file ... each removed phrase alone". In fact the 12 patterns in `cuts_r2.txt` are a hand-picked subset of what `$RUNNER_TEMP/chatgpt-skydive-live-screen/cutlist.py snap_r1` prints. Some removed spans are grepped only in part: "Skydive took about two minutes" became "Skydive took about", and "rises from it toward" became "rises from it". These removed spans are never grepped:
  - `lesson.md`: "same way?", "(S1-S3):", "driving then sending a photo)", "it sees each result only in the next screenshot", "past with its time word", "own fact is", "count, no maker.", "\"about two minutes a", "\"not eleven, at", "no fixes yet.", "unedited;".
  - `beats.md`: "top (Earth);", "(plans)", "TAKES PHOTOS\"".
  - `brief.json`: "desktop to the model, so it sees the screen", "mid-click; like", "task, not".
  - `research.md`: "drive it takes", "four.".

  I grepped each of these with `grep -rinF` over the folder. Outside `gate*.md` and `mistakes.md` the only hits are current, intended text: the meter "MINUTES A DESKTOP TEST TASK"; title candidate 2 in `package.md` ("2 Minutes a Task, Not 11", a scored candidate, not chosen); and the L60 entry's own "the rover's part". So the episode is clean, and the fix is to the record alone.
- **Fix:** 0 spoken words.
  1. Cut the round-2 record block out of `lesson.md` (L122).
  2. Write the cut file from `cutlist.py snap_r1`'s output: every span whole, one per line, with no hand selection.
  3. In `sweep.py`, grep each span as a fixed string, printed from the same string that runs: `grep -rinF -e <shlex.quote(span)> . --exclude='gate*.md' --exclude=mistakes.md`. Use `-F`, because spans hold `(`, `?` and quotes that `-E` inside single quotes breaks on.
  4. For a one-word span that stays in current lines ("it", "use", "can", "and", "took", "not", "Mac", numbers), use `grep -rliwF`, which lists the files. That keeps the output short, and the filter is inside the pasted command (L74 2026-12-10).
  5. Re-run, then paste the output unedited. In the allowed-hits sentence, list title candidate 2 and the meter card by name.
- **Rule:** none new (L74 repeated 2026-12-14 and 2026-12-15: the cut list is every span `diff` removed from every edited file, bookkeeping files included, never a hand-picked subset).

### 2. The small figure that watches has no name on screen (should-fix; G9)
- **What:** Items 3, 9 and 11 draw "a small figure with a screen for a head" that receives the ribbon or the snapshots. The student: "The 'small figure with a screen for a head'. It is never explained. I guess it is the AI." The voice names the watcher in each scene (line 1 "Skydive ... watches", line 4 "older computer use, an agent"), but the figure carries neither name.
- **Fix:** 0 spoken words, `viewer.md` only (then `beats.md` shots 2, 8 and 10, and `lesson.md`'s Q1/Q2 Picture lines and L116 entry, which say "the small figure").
  - Item 3: "... flows from the screen to a small figure with a screen for a head beside it, tagged "SKYDIVE"."
  - Item 9: "... a white-edged snapshot that flies to a small amber figure with a screen for a head, tagged "OLDER COMPUTER USE"."
  - Item 11: "... flows without a break from the screen to the small "SKYDIVE" figure while the teal cursor clicks."

  These are two figures (amber for the before, teal for the now), so neither carries two names (L76). Both tags are the voice's own words, so no new card term is introduced (L76 2026-12-06).
- **Rule:** A figure that stands for the AI on screen carries the voice's name for it (its product name) the first time it appears in each scene.

### 3. The description names the before "its existing computer use" (should-fix; G12, L76)
- **What:** `package.md`'s description line 2 says "Skydive took about 2 minutes a task versus 11 for its existing computer use". The voice, every card and `brief.json` say "older computer use". That is one thing with two names across the script and the description (L76 2026-12-13: `package.md`'s description takes the script's words). The writer listed this line as an allowed hit, but did not reword it.
- **Fix:** 0 spoken words. In `package.md`'s description line 2, change "versus 11 for its existing computer use" to "versus 11 for its older computer use, an agent". Row 8's "existing" stays in `research.md` as the source's quote.
- **Rule:** none new (L76: the description uses the voice's name for each product).

### Not fails (recorded so round 3 doesn't reopen them)
- "Which task, how was accuracy measured, is it one task": the brief names these as wishes. Line 7 already says it is per task on OpenAI's test, and the card says "MINUTES A DESKTOP TEST TASK".
- "What is an agent": the kind word's own meaning. Line 4 says what the agent does, and the student retold it.
- "Does it really see video or fast screenshots", "how it manages that", "type or speak": how it works inside. The student repeated the spoken reason (wish rule).
- Line 5 "sounds like a question and an answer at once": hook craft, out of scope (the judge).
