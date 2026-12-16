gate: pass (2 should-fix)

# Content gate: chatgpt-skydive-live-screen (round 3, re-gate)

## Student notes and answers (round 3, verbatim from gate_student3.md)

# Student notes (round 3)

## 1. Main idea
Skydive is a ChatGPT Mac feature that watches your screen as live video, so you can correct it while it works. The older computer use had to stop, take a screenshot, and look again, like a Mars rover.

## 2. Ideas, explained to a friend
- **Skydive watches your screen live.** It's a ChatGPT feature on Mac. It sees what's on your screen as it happens, not in snapshots. The example was a slide with a bar chart and a legend. Skydive worked on the slide while it watched. It's on the Pro and Business Premium plans.
- **The Mars rover works in steps.** Mars is too far for NASA to drive the rover with a joystick, because the signal takes too long. So the rover drives a short way and stops. It takes a photo, and NASA sees the photo and sends the next short route.
- **Older computer use did the same thing.** OpenAI says it looped: act, take a screenshot, look, act again. It was like the rover, because it stopped between actions to look.
- **Skydive doesn't stop to look.** OpenAI says it watches live video, even in the middle of a click. So you can steer it like a joystick, but with words. In the example you say "legend on the right", and the legend slides over while it keeps working.
- **Speed.** In OpenAI's desktop test, Skydive took about 2 minutes and older computer use took 11. The video says accuracy was similar.

## 3. Things I couldn't explain, took on faith, or would scroll away from
- "Agent": the label says older computer use is "an agent". I'm not sure what that means here.
- "Computer use": what is it exactly, and is it a different product from Skydive?
- "ChatGPT Pro and Business Premium plans": what do they cost? I'd scroll away at this plain list of plan names (line 2).
- "Live video, even mid-click": I had to take this on faith. Is it really video of my screen? How does it work, and does it send my screen to OpenAI? Privacy isn't mentioned.
- "Mars is too far": too far for what? The video never says the delay is the problem, only the distance. I'd want a number, like minutes of delay.
- "About 2" versus "11": minutes of what? I don't know what the "desktop test task" was. I also don't know how many tasks were run, or who ran them.
- "Similar accuracy": similar to what, and what number? I took it on faith.
- "Legend": I guessed it means the key on a chart.
- The card "SKYDIVE MUST STOP TO LOOK?" is a bit confusing because it's phrased as a question and the answer comes right after. The line "You'd think Skydive must stop to look" is a bit abstract.
- Whether I can steer it by talking or by typing isn't clear. "With words" could mean either.
- Whether it works in apps other than slides isn't said.
- I'd scroll at the Mars distance scene (the dotted line with the crawling dot). It repeats the "too far" point.
- I'd scroll at the "What we learned" recap, since it repeats the earlier points.

## Answers to the 3 questions
**Q1.** You can steer Skydive mid-task because it watches your screen as live video, even mid-click, so it doesn't have to stop and look. You steer it by telling it in words, like a joystick but with speech. The example was "legend on the right". In the rover story it's like the rover being joystick-controlled in real time, which NASA can't do, so Skydive is the version where you can steer live.

**Q2.** Older computer use loops: act, take a screenshot to see what happened, then act again. It stops between acts because it needs the screenshot to see the result. NASA's rover does the same thing because Mars is too far to drive live. It drives a short way and stops, takes a photo, and sends it to Earth. NASA then draws the next short route and sends it back.

**Q3.** Skydive took about 2 minutes, and older computer use took 11 minutes. Both had similar accuracy.

## Critic: re-gate (round 3, the last round)

The critic is a fresh agent that did not write the episode. `film/script.txt` is 131 words (`wc -w`). Per line (`awk 'NF{print NF}'`): `15 7 18 16 16 12 18 19 10`. Per sentence: `[15, 7, 10, 8, 16, 16, 12, 18, 13, 6, 2, 8]`, all at most 20 (L117). The ceiling is 131 (5% over 125). The spoken lines are word for word the same as round 2's script, and no fix below adds a spoken word.

**G0:** I diffed `viewer.md`'s Spoken section (blank lines dropped) against `film/script.txt` and got `SAME`. The on-screen list holds only words and plain pictures: no notes, ids, rows or shot numbers. The new tags ("SKYDIVE", "OLDER COMPUTER USE") are on-screen words. Pass.

### Round-2 fixes re-checked

| Fix | Round 2 | Now | Met? |
|---|---|---|---|
| 1. The sweep's cut list was hand-picked (must, L74) | 12 patterns in `cuts_r2.txt`, some spans truncated ("Skydive took about") | `cuts_all.txt` holds 101 spans, written from `cutlist.py snap_r1` and `snap_r2`. `sweep.py` greps each span as fixed text (`-F`), printed from the same string it runs (`shlex.quote`). The old record was cut, and the round label is "round 3". I re-ran `cutlist.py` against both snapshots now and diffed its output with `cuts_all.txt`. The only spans not in the file are (a) the old round-2 record's own lines, (b) `trace.md`'s run log, which was rewritten after the sweep, and (c) `research.md`'s `use"`, which comes from the same premise-line edit that `'"its older computer use"'` already covers. I grepped every one of the (a) spans that has content (`ChatGPT sees`, `can steer`, `computer use looped`, `on Pro and`, `steer it mid-task`, `takes photos`, `toward Earth`, `Skydive took about`, `"PRO AND`, `existing computer use`) with `grep -rinF` over the folder. The only hits are current text: the main idea's and `brief.json` one_line's "can steer" (not spoken, allowed in round 2), line 1's own "steer it mid-task", and `package.md`'s fixed description line 2. All 19 spans round 2 listed are now in the record ("same way?", "(S1-S3):", "top (Earth);", "(plans)", "desktop to the model, so it sees the screen", "drive it takes", "four.", ...), each with no stale hit. | **met.** The one-word spans list files only, under a blanket allowance. That is should-fix 1 below (it follows round 2's own step 4, so it is not a must-fix). |
| 2. The small figure had no name on screen (should) | items 3, 9, 11: "a small figure with a screen for a head" | Item 3 adds "tagged "SKYDIVE" in teal". Item 9 adds "a second small figure ..., drawn in amber and tagged "OLDER COMPUTER USE"". Item 11 adds "the teal figure tagged "SKYDIVE"". `beats.md` shots 2, 8 and 10, `lesson.md`'s Q1/Q2 Picture lines and its L116 entry all match `viewer.md`. | **met.** Student 3 no longer asks what the figure is, and it retells "Older computer use did the same thing" as a separate thing from Skydive. |
| 3. `package.md` said "existing computer use" (should, L76) | "versus 11 for its existing computer use" | "versus 11 for its older computer use, an agent, at similar accuracy". "existing" now appears only in `research.md` rows 8 and 10, the premise line's quote, and `brief.json`'s row-8 quote, all of them source quotes. | **met** |
| `research.md` premise line (changed) | "The script names both "its older computer use"" | "The script names both "its older computer use, an agent"" | matches line 4 |
| `lesson.md` round label, L74 entry | "round 2", "after the round-1 fixes" | "round 3", "after the round-1 and round-2 fixes (round 2 changed no spoken word)" | true (the script is the same as round 2's) |

### G1-G13

| # | Check | Result | Why |
|---|---|---|---|
| G1 | Main idea is an insight | pass | Run in full. "Skydive, a ChatGPT Mac feature, watches your screen live, even mid-click, so you can steer it mid-task instead of it stopping to look." It is 23 words (`wc -w`, printed by the sweep). It states what the viewer will think differently (you steer while it works, instead of it stopping to look). It is not a headline or a bare mechanism. Its subject is the product (L68). It has no absolute or superlative word: "even mid-click" is row 6's "including while actions are running". |
| G2 | Deepest true idea | pass | Run in full. Row 4 ("designed for low latency, so you can interrupt and steer it during any action") is the main idea itself. Row 8 credits the speed to the product as a whole, not to live video alone, so "live video makes it 5x faster" would claim more than the rows. Row 12 (still waits on slow apps) is a limit. The "not yet" items (Windows; Pro in the EEA, UK and Switzerland) are availability. No deeper idea fits 60 s. |
| G3 | The student got it | pass | Run in full. The student's main idea ("watches your screen as live video, so you can correct it while it works. The older computer use had to stop, take a screenshot, and look again, like a Mars rover") matches the main idea and its before. I re-ticked every key part against `film/script.txt` and every part is spoken. Q1: line 5 "OpenAI says Skydive watches live video, even mid-click." and line 6 whole. Q2: line 4 "looped: act, then screenshot to see what happened." and line 3 whole. Q3: line 7 whole. The student answers Q1 with the reason, the how (words, "legend on the right") and the rover part. It answers Q2 with both reasons and the rover's photo-and-route cycle. It answers Q3 with both times and "similar accuracy" (the question names OpenAI's desktop test). Its faith items are covered by the wish rule: how live video works and privacy (it repeated the spoken reason first), how accuracy was measured, which task and how many, delay in minutes, plan prices, typing or talking, other apps. "Mars is too far: too far for what?" is the delay wish; in its own retelling the student supplies the reason ("because the signal takes too long"). |
| G4 | Questions worth asking | pass | The questions are unchanged since round 2 and still why/how/how-well. Each asks for every part of its key, the rover parts included. Each key is pasted from the script. No key holds the takeaway (line 8) or another question's answer. |
| G5 | Shown, not asserted | pass | Unchanged. Q1: the unbroken ribbon to the tagged "SKYDIVE" figure (item 11) set against the amber loop's flying snapshots (item 9), then the legend sliding (item 13). Q2: items 5-7. Q3: bars 2 and 11 with "SIMILAR ACCURACY" (items 14-15). |
| G6 | Why it matters | pass | It opens with a quoted spoken line and copies lines 6, 7 and 4 whole, the same as the current script (L72 2026-12-15). |
| G7 | Misconception | pass | "You'd think Skydive must stop to look, but OpenAI says Skydive watches live video, even mid-click." The belief carries "must", and the believed subject stays "Skydive" (L89, L120). The correction is no wider than row 6. The student calls card 10 "a question and the answer right after": that is hook craft, out of scope. |
| G8 | No faith steps | pass | Each step still has its reason in the same breath ("Mars is too far", "photos show NASA what happened", "screenshot to see what happened", "watches live video, even mid-click"). There is no unspoken "so it's faster" step. |
| G9 | Every line serves | should-fix 2 | The new tags carry the voice's names ("SKYDIVE", "OLDER COMPUTER USE"), so the figures no longer stand for an unnamed thing. Every tag and card I read uses the voice's words. Story rows S1-S4 and OpenAI's example result (the legend moving) are drawn (L124). Scroll-away moments in the body: line 2 (the plan list) and the Mars distance scene (item 6, line 3). That is two, at the limit; the recap and close are exempt, as in rounds 1-2. **New, should-fix 2:** "Legend" is the one word the student had to guess ("I guessed it means the key on a chart"). The voice says it in line 6, but no picture ties the word to the chart's key. |
| G10 | True main idea | pass | Run in full. The takeaway is "So, what we learned: like the rover, older computer use stops to look. Skydive watches live, so you steer." With the main idea, it claims no more than rows 4, 5, 6 and 10. The story's words come first (L98). The before is in the present tense for a product that still exists (row 10, L100). The condition list ("Skydive", "watches live") holds only now-side words, and both are in the takeaway (L66 2026-12-15). The takeaway makes no speed claim. The card on item 18 ("SKYDIVE WATCHES LIVE," / "SO YOU STEER") matches the spoken takeaway. |
| G11 | Carry-over limits | pass | Unchanged. Stop 1 is said ("with words") and drawn (item 13). The speed win keeps "at similar accuracy" (L93). |
| G12 | Lessons | pass; should-fix 1 | I re-ticked every Lesson check entry against the current script, and no quote is stale. The round label is current. The Picture lines match `viewer.md` (items 9, 11, 14-15). The sweep prints each command from the string it runs, its cut list is the diff of every edited file, and the old record was cut first (L74, L122). No open `check: gate` lesson (L3-L125) is broken. **Should-fix 1:** the one-word spans run `grep -rilF` under a blanket "one-word spans" allowance. That also covers distinctive words (see below). |
| G13 | A story everyone knows | pass | Unchanged. The Mars rover (S1-S4) carries the before in its own words, and the joystick carries the now. The recap opens "like the rover". |

## Fixes (word budget: 131 now; both fixes are 0 spoken words, so the total stays 131)

### 1. One-word spans are listed by file under a blanket allowance (should-fix; G12, L74)
- **What:** `sweep.py` sends every single-token span to `grep -rilF` and prints only file names. The record then allows "one-word spans (files listed only)" as a class. Round 2's step 4 allowed `-l` only for common words that stay in current lines ("it", "use", "can", "and", numbers), and it used `-w`. The writer applied it to distinctive words too: "existing" (round 2's should-fix 3 word), "sends", "takes", "sees", "small", `"not`, `"Pro`. The record cannot show whose lines those hits are. "existing" lists `research.md` and `brief.json` with no line or named allowance. I ran each of these with `grep -rnF` myself. Every hit is a source quote (rows 6, 8, 10, 11, S3 and their `brief.json` copies), `viewer.md`'s heading "hears and sees", the current item 3/9/11 tags, or current `lesson.md`/`beats.md` text. The episode is clean, so this is a should-fix on the record, not a must-fix.
- **Fix:** 0 spoken words. In `sweep.py`, keep `grep -rliwF` (note `-w`) only for a fixed list of common words: it, and, the, use, can, not, took, How, With, IT, Mac, work, and bare numbers. Grep every other single-token span with `-rinwF`. In the allowed-hits sentence, name each remaining hit by file and row (e.g. "existing: `research.md` rows 8, 10 and the premise quote; `brief.json` row-8 quote").
- **Rule:** none new (L74 2026-12-02: an allowance names the phrase it allows, never a whole class of greps).

### 2. "Legend" is spoken but never pointed at (should-fix; G9)
- **What:** Line 6's example is "legend on the right". Items 2, 12 and 13 draw "a bar chart and its legend", but no mark says which part is the legend. The student: ""Legend": I guessed it means the key on a chart."
- **Fix:** 0 spoken words, `viewer.md` item 2 (then `beats.md` shot 1 and `lesson.md`'s Q1 Picture line if they name the chart). Change "a slide with a bar chart and its legend below it" to "a slide with a bar chart and its key below it, a small pointer tagged "LEGEND" on the key". Item 13 then reads as the tagged key sliding right. The tag is the voice's own word (L76).
- **Rule:** A plain word the example acts on ('legend') is tagged on the picture the first time it is drawn, using the voice's word.

### Not fails (recorded for the owner)
- How live video works, privacy, plan prices, which task, how many tasks, how accuracy was measured, typing or talking, other apps: the wishes the brief names, or detail 131 words can't hold. The student repeated every spoken reason.
- "Mars is too far: too far for what?" The student gave the reason itself ("the signal takes too long"). Adding "for live signals" would take line 3 to 134 words, over the 131 ceiling, and the student needed no extra words to get it.
- Card 10 "SKYDIVE MUST STOP TO LOOK?" reading as a question answered at once: hook craft, out of scope (the judge).
