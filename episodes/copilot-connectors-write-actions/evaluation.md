ready to publish

# Evaluation: copilot-connectors-write-actions (judge, round 2: re-judge after the fix round)

Fresh evaluator, 2026-12-02, following `docs/roles/evaluator.md` and its "Re-judge (after a fix round)" section. I did not make this episode and have not seen the conversation that made it or the round-1 judging.
Round 1 (`evaluation_round1.md`) found 2 must-fix (M1, M2) and 6 should-fix (S1-S6).
Scratch folder: `$RUNNER_TEMP/rejudge-copilot-connectors-write-actions/`. It holds a copy of `video.mp4`, ffmpeg stills (the first frame of every shot, plus shot 16 at 34.30, 34.9, 35.3, 35.8, 36.0, 36.3, 36.6 and 36.7 s) and the thumbnail at 160 px.
Tools run: `title.py`, `hookscore.py`, `earshot measure / describe / timeline`, `ffprobe`, `cmp`. I also ran a per-line rate and tail check on `film/vo.wav` and a speech-onset check of every cut against `vo.wav`, measured `len(description.encode())`, and grep-swept the folder for every ruled-out or cut phrase.
Timing: film time = `vo_lines.json` time + 0.3 s (`audio_mix.py`). Cuts come from `film/film.json` (30 fps).

## Must fix

None.

Both round-1 must-fix rows are met:
- **M1 (row 7, L14):** met. `film/script.txt` line 1 opens with "Copilot connectors let Copilot, Microsoft's A I, ...". `align.json` puts "copilot" at 0.00-0.57 s and "connectors" at 0.57-1.12 s, so the topic's name is the first spoken words. The kind word "A I" comes right after the second "Copilot" (L67).
- **M2 (rows 13 and 15, L34):** met. In `film.js` shot 16, the caption `meter(x,1230,0,fin(t,T+1.5,.6))` and the chip cross-fade `sh=fin(t,T+1.5,.5)` start on the same frame. The stills confirm it:
  - 34.30, 34.9, 35.3 and 35.8 s: "NOTHING SENT YET" shows and the meter has no caption. ALLOW ONCE is tapped at about 35.0 s and the dot reaches the tracker at 35.8 s.
  - 36.0 s: "CUSTOMER CALLED BACK" and "NO SWITCH: DONE IN CHAT" fade in together.
  - 36.3 and 36.6 s: both are fully shown.

## Should fix

| # | Row | Result | Evidence | Fix |
|---|---|---|---|---|
| S1 | 5: "`hookscore.py --hook "<first spoken sentence>"`: should-fix below 72" | 56 WORKABLE (round 1: 63) | `hookscore.py --hook "Copilot connectors let Copilot, Microsoft's AI, change some apps as you, never before your yes, by default."` scores SPECIFICITY 52, ADDRESS 66, STAKES 74, CURIOSITY 41 and BREVITY 100, for a total of 56. `beats.md` records why: M1's topic-first words plus the 7.5 s cap (L46) forced "but" out. The must-fix rules outrank the 72 check. | Accept it for this episode. A future line 1 could try to win CURIOSITY back within the 7.5 s and 20-word caps. |
| S2 | 11 (L32): "a 'So, what we learned:' conclusion restating the before -> after on the counted example" | partly (carried, unchanged) | "So, what we learned: like a cheque, Copilot changes only as you, after your yes, by default." The spoken recap states only the now side. The before (Copilot only read; you switched apps) and the ticket appear only on the WHAT WE LEARNED card. The conclusion and the ask are both present. | Next episode: put the before and the example into the spoken recap. |
| S3 | 13b / 9: `viewer.md` item 18 (gate-passed) | changed in the make (carried, unchanged) | `viewer.md` item 18 says the recap's "BEFORE" panel shows "Copilot only reading the ticket, the stick figure typing in the tracker". The film's recap panels (still at 40.9 s) hold labels and mini meters only, with no small drawings. They are stacked, not side by side. The gate-passed answers are still spoken. (Round 1's "grey cardigan" note is fixed: `viewer.md` item 5 and `beats.md` now say "grey-violet coat".) | Draw the two mini scenes, or make `viewer.md` item 18 match the film. |
| S4 | 20 (L88, repeated 2026-11-30): "every colour in `film.js` is a palette value" | partly (carried, unchanged) | No red-ish colour is new. `film.js` still defines derived shades that are not palette values: TEALD `#187E86`, PANEL2 `#3B2F5C`, GREYP `#5A4E78`, GREYL `#B9AFC9`, and in the robot `#7A70A0`, `#5C5384`, `#6FE0DB`, `#1B1430`, among others. | The owner decides whether derived shades count. If they do, add them to `docs/brand.md` or map them to palette values. |
| S7 | 12 / 13b (support files match the final words; L74-style re-grep) | new in the fix round | After the M1 fix, several support files still quote an older line 1:<br>- `viewer.md` item 3: "but never before your yes, by default."<br>- `beats.md` shot 3 row: "but never before your yes, by default."<br>- `lesson.md` L68 entry: "but never before your yes, by default".<br>- `lesson.md` line 28: lists "Copilot connectors let" and "change apps as you" as cut in round 2, but line 1 now says "Copilot connectors let".<br>- `gate.md`'s writer note: gives line 1 as "Copilot, Microsoft's A I, changes apps through some connectors as you, but never ...".<br>The film, `script.md`, `viewer.md` "Spoken", `captions.srt` and `vo_lines.json` all say "never before your yes" with no "but". No claim is affected, since "but" was never a ruled-out word. | Drop "but" from those three quotes. Add a line to `gate.md`'s note and `lesson.md` line 28 giving the judge-round-1 line 1. |
| S8 | 9 / 20 (L22, text boxes sized to their text) | new in the fix round | In the M2 fix, the meter panel grows (`h=154+84*note`) while its caption fades in at `top+190`. Until the fade is about 75% done, "NO SWITCH: DONE IN CHAT" sits partly below the panel's bottom edge. The still at 36.0 s shows the faded caption overlapping the panel border, for about 0.3 s. The text is 44 px, at scale 1.0 and inside the safe area, so no must-fix rule applies. | Give the panel its full height from the shot's start, or grow it before the caption starts to fade in. Re-render cut index 15 only. |

Round-1 should-fix rows that are met:
- **S5:** the description has no "- - " left (`description.count('- - ')` is 0). It is 3994 bytes (L83).
- **S6:** `film/build.log` is in the episode and ends "ISSUES 0". Its output `film/film.mp4` is byte-identical to `video.mp4` (`cmp`).

## Passed

| Row | Result | Evidence |
|---|---|---|
| 1 Title | pass | `title.py --title "Copilot Connectors 2026: Changes Wait for a Yes by Default" --thumb "LEARN MICROSOFT'S COPILOT CONNECTORS IN 60 SECONDS"`: 58 characters, 66/100. The subject is in the first 18 characters. The duplicate and thumb-length flags come from the brand card. `upload.json`'s title matches `package.md`. |
| 2 One promise | pass | Thumbnail words: LEARN, MICROSOFT'S, COPILOT, CONNECTORS, IN, 60, SECONDS, plus the picture's label "YOUR ACCOUNT". Besides the topic's name, the title repeats none of them. |
| 3 Thumbnail at 160 px | pass | At 160 px wide, "LEARN MICROSOFT'S / COPILOT CONNECTORS / IN 60 SECONDS" reads, and so does the cheque's "YOUR ACCOUNT". It is the brand template, with the mascot at bottom left. `thumbnail.png` was not changed in the fix round. |
| 4 Searches | pass | Description lines 1-2 are unchanged. "copilot connectors write actions": "Copilot Connectors" is in the title; "Copilot connectors" and "write actions" are in line 1. "microsoft 365 copilot connectors approval": "Microsoft 365 Copilot connectors" is in line 1 and "approval" in line 2. "copilot connectors always allow": "Always allow" is in line 2. `package.md`'s table quotes lines 1-2 correctly. |
| 5 Hook, 3-second test | pass (the score is S1) | "Copilot connectors let Copilot, Microsoft's A I, change some apps as you, never before your yes, by default." It names the topic and says what it does for you (it changes your apps as you, and nothing happens before your yes). It has no architecture terms, no numbers, and no "but how?" ending. |
| 6 First seconds | pass | The title's promise "Changes Wait for a Yes by Default" is confirmed by "never before your yes, by default" and shot 3's card (ADD COMMENT / ALLOW ONCE / CANCEL, tag BY DEFAULT). The question is opened by "Here's how: a cheque." |
| 7 Topic first | pass (M1 met) | The title card runs from frame 0 to the cut at 4.033 s. That is inside the measured pause after "Microsoft's A I," (vo.wav silence 3.835-4.240 s in film time; L16, L36). The topic's name is the first words, and the name and the hook are one sentence (L14, L16). |
| 8 Turn | pass | Line 1 runs 7.456 s (at most 7.5) with 18 spoken words ("A I" counts as 2; at most 20; L46). The turn "Here's how: a cheque." starts at 7.956 s in `vo_lines.json` (8.26 s in the film), with no news line before it. |
| 9 Beats and shots | pass (see S8) | 23 shots in 54.27 s, average 2.36 s. Shot lengths run 1.50-4.47 s; the longest are the closing shot (4.47 s, one voice line) and the title card (4.03 s). By `align.json`, no shot spans two clauses: every cut sits on a measured pause or a word onset. L44: no `globalAlpha` on figures, and the figures are solid in the first-frame still of every shot. There is something to look at on every beat. |
| 10 Payoff | pass | "Nothing's sent before your yes, unless you say don't ask again for that kind of change." Shot 16 shows the paused dot, the tap and the comment landing. Shots 17-18 show "DON'T ASK AGAIN: ALWAYS ALLOW: ADD COMMENT", then "FOR THIS KIND OF CHANGE ONLY". |
| 11 Close | pass (see S2) | "So, what we learned: ..." then "Want more? Subscribe, and comment what we should explain next." On screen: WHAT WE LEARNED, the takeaway card, then Subscribe and COMMENT. |
| 12 Claims | pass (see S7) | `claims.md`: 51 hold, 2 narrower, both noted FIXED. A judge note (line 63) records the new line 1 and that "some apps" carries row 2's condition. Row 53's wording is in `upload.json` line 2. Grep sweep:<br>- "through connectors" and "stop the asking" appear only in `claims.md`, `mistakes.md`, `gate*.md` and `beats.md`'s round notes. `lesson.md` "What we leave out" scopes "stop the asking" to "for the rest of one chat".<br>- The gate-cut words ("Until now", "you changed it.", "A I connectors", "can change apps", "with a cheque", "FOR THIS ACTION ONLY", "Now Copilot fills") appear only in `lesson.md`'s cut-word list and `beats.md`'s history notes.<br>- "ALLOW FOR CONVERSATION" appears only in the description, `research.md`, `brief.json` and `package.md` (sourced), never on screen.<br>No numbers are on screen. The ticket is labelled "OUR EXAMPLE" in its first frame. |
| 13 Before -> after | pass (M2 met) | The before scene first (shots 5-9: the helper "ONLY READS", the meter fills one icon). Then the same ticket, now: the card, "SIGNED IN AS YOU", "YOU CAN CHANGE IT" next to the locked ticket, ALLOW ONCE, and the comment landing. The meter's unit "APPS YOU SWITCH TO" is the same before and now. The chip and the meter caption change on the same frame as the landing (L34). The recap keeps the meter's labels (L38). |
| 13b Lesson | pass (see S3, S7) | The main idea is said in line 8. Q1 is answered in lines 3-4 and shots 5-9; Q2 in lines 5-6 and shots 10-15; Q3 in line 7 and shots 12 and 16-18. The only spoken change since the gate is line 1 (the judge's M1 fix), which answers no question differently. |
| 14 Brand | pass | Format 1080x1920, 54.27 s, one technology, one story (a cheque). Corner tag "Copilot Connectors · 60s" on every shot's first frame, inside the safe area (L79). Opening title card. Structure in order. Takeaway card. Call to action. Mascot in the coral hoodie, with a pen as the costume. The AI is a robot with a screen head. Voice: Kokoro `am_michael`. Music: "Blue Sky", CC0, credited in the description. |
| 15 Lessons (`check: evaluate`, open) | pass | Followed: L1, L2, L7, L9, L11, L12, L14 (M1 met), L16, L17, L25, L26, L31, L34 (M2 met), L36, L37, L44, L46, L47, L48, L54, L79, L83 (3994 bytes), L90, L91, L94. L32 is followed in part (S2) and L88 in part (S4). L57 is n/a (no copied style). No lesson marked `Repeated:` is broken again. |
| 16 Loudness | pass | `earshot measure`: -17.0 LUFS, true peak -4.0 dBTP, LRA 2.9 LU. |
| 17 Noise | pass | `earshot describe`: no noise or hum tag. Voice-over narration is clear (+3.4; AudioSet Speech 0.86). Music is present (AudioSet Music 0.79). Noise floor -43.5 dBFS. |
| 18 Cuts | pass | `earshot timeline`, 22 cuts: 86% have an onset within 1 frame, 100% within 100 ms, median 14 ms. Cuts within 200 ms of a voice-line start use the louder `cutL` brush: 27.867 s (31 ms before line 6) and 49.800 s (130 ms before "Subscribe"). Every soft `cut` brush is at least 210 ms before speech resumes in `vo.wav` (the closest are 36.633 s at 210 ms and 42.433 s at 225 ms), so none sits in the last 200 ms of a pause. The `cut2` brush is not used. |
| 19 Audit and length | pass | `film/build.log` ends "ISSUES 0", "max hand step 28.1". Video 54.27 s; the voice ends at 52.53 s in `vo_lines.json`. 123 spoken words. Per-line rates are 2.41-3.10 words a second. Beat-change pauses are 1.40 s each. The last 50 ms of every line sits at -43.1 to -55.5 dB. First-frame stills show no hand without its arm raised (shots 3, 12, 16, 22, 23). |
| 20 Format | pass (see S4) | `ffprobe`: 1080x1920. `upload.json` has no chapters. Description 3994 bytes. `txt()` and `lab()` clamp text to 44 px or more, and text is drawn at scale 1.0. Red is used only on the sticker and Subscribe. The new meter caption sits at y about 1420, inside the safe area. |

## Not evaluated
- Pronunciation and the splice: earshot does not transcribe words. "A I", "cheque" and "Copilot", and whether line 1 (voiced alone, spliced, atempo 1.04) sounds the same speed and tone as the rest, are for the owner's ears.
- Retention and click-through: they need the published video.

## Rows re-checked this round
All of them: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 13b, 14, 15 (every open `check: evaluate` lesson), 16, 17, 18, 19 and 20.
Words, picture, sound, `upload.json` and `captions.srt` all changed in the fix round, so no row was carried over unchecked.
