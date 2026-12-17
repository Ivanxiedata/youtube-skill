gate: fail (2 must-fix, 2 should-fix)

Critic, round 3 (re-gate: every round-1 and round-2 fail and every changed line re-checked; G1, G2, G3, G10 run in full). G0 passes: `diff <(sed -n '4,10p' viewer.md) <(grep -v '^$' film/script.txt)` printed nothing; `viewer.md` holds no notes, lesson ids, rows or shot numbers.
Counts: `wc -w film/script.txt` = 125; `awk 'NF{print NF}'` = 16 14 15 12 29 29 10; per sentence (split on . ? ! only) = 16 10 4 15 12 10 19 16 13 2 8 (max 19); main idea = 22 (`sed -n 's/^Main idea: //p' lesson.md | wc -w`); line 5's new second sentence = 19 (`wc -w`).
Changes verified with `diff` against `$RUNNER_TEMP/chatgpt-voice-gpt-live/pre_r3/`: `film/script.txt` changed only in line 5, exactly as the writer's account says (net 0); `viewer.md` items 14-15 swapped; `beats.md` shots 13-14 swapped; `script.md` line 12; `lesson.md` Why it matters, Misconception, Q3 key and picture, stop 2, L63, L64, L69, L98, L101, L120, L124 re-quoted; `research.md` and `package.md` unchanged. `grep -rniF "talks, like a phone"` over the folder: hits only in history files (`gate*.md`, `gate_student*.md`, `mistakes.md`). All fixes below are 0 spoken words: the script stays 125, inside style A's 120-125.

## Student notes and answers (verbatim, `gate_student3.md`)

# Student notes, round 3

## 1. Main idea
OpenAI says ChatGPT's new voice model, GPT Live, listens while it talks, so it can wait through your pause instead of jumping in, unlike the older Advanced Voice, which treats silence as "your turn."

## 2. Ideas learned
**Walkie-talkie turns.** On a walkie-talkie only one person talks at a time. You say "over" to hand the turn to the other person. Two people each held a walkie-talkie, and the left one said "over" before the right one answered.

**Older Advanced Voice works in turns (per OpenAI).** It treats your silence as if you had said "over". When you stop talking, it starts answering. In the example you say "plan dinner" and pause to think. It starts answering before you can add "no nuts", so the answer has no nut check.

**GPT Live works like a phone call (per OpenAI).** Both sides can talk and listen at the same time. It listens while it talks, and its ear glows while it waits. In the example you say "plan dinner", pause, and it stays quiet. Then "no nuts" arrives and it answers with both in mind.

## 3. Unclear, taken on faith, scroll-away moments
- "OpenAI says" is repeated many times. I took the claims on faith and don't know how OpenAI knows or what it tested.
- It never explains how GPT Live decides a pause is thinking and not "over". The line "deciding to wait for 'no nuts'" doesn't say how it knew "no nuts" was coming.
- Line 8, "You'd think G P T Live takes silence as 'over.'" is confusing. I think it means the opposite of what the video says, and the "unlike a phone" label is hard to follow.
- Why can it talk and listen at once? Not explained.
- "Advanced Voice" and "GPT Live" are both named without saying whether I can use them now or where to find them.
- The walkie-talkie part is slow and I'd scroll there. The recap sentence in line 9 is repetitive. The example repeats on screen three times.
- No numbers are given. "60s" in the corner is just the video length.

## Answers to the 3 questions
1. Saying "over" tells the other person it is their turn. For Advanced Voice, your silence does that job. It works in turns: you talk, then it talks, never both at once.
2. With Advanced Voice, your pause after "plan dinner" can make it start answering before you say "no nuts", so the answer misses that. With GPT Live it keeps listening and waits, so the answer includes "no nuts".
3. Because it listens while it talks and doesn't treat silence as "over", it can tell you aren't finished. It's like a phone call. I don't remember a deeper reason given.

## G1-G13

| # | Check | Result (earlier fails' status) | Fix |
|---|---|---|---|
| G1 | Main idea is an insight | pass (run in full): "GPT-Live listens while it talks and decides to wait through your pause, OpenAI says, where older Advanced Voice takes silence as "over"." 22 words; says what the viewer can count on (pause and be waited for), not a headline or mechanism; no absolute word; subject is the product; credit after the claim. | - |
| G2 | Deepest true idea | round-1 M1 / round-2 M1 **fixed**: line 5 now reads "OpenAI says G P T Live, like a phone, listens while it talks, deciding to wait for "no nuts."" "Deciding" follows "it talks", so G P T Live is its only doer; row 9's decision is spoken with the right subject. The student no longer gives the deciding to the phone (round 2's "a phone doesn't decide anything" is gone). No deeper row-backed idea fits 60 s (rows 12, 13 stay in the description). | - |
| G3 | The student got it | pass (run in full): main idea matches ("listens while it talks, so it can wait through your pause instead of jumping in, unlike the older Advanced Voice, which treats silence as "your turn""). Q1: "Saying "over" tells the other person it is their turn. For Advanced Voice, your silence does that job. It works in turns". Q2: both sides ("start answering before you say "no nuts""; "it keeps listening and waits"). Q3: "listens while it talks", "it can tell you aren't finished" (the deciding), "like a phone call"; credit in its section 2 ("per OpenAI"). Its "how GPT Live decides", "why can it talk and listen at once" and "I don't remember a deeper reason" come after it repeated the spoken reason: the wish rule. Every key part re-ticked against `film/script.txt` (`grep -cF` = 1 or more each): "one person at a time. "Over" means "your turn."", "works in turns: silence is its "over."", "you pause: it can answer before "no nuts."", "deciding to wait for "no nuts."", "OpenAI says G P T Live", "like a phone", "listens while it talks", "deciding to wait". | - |
| G4 | Questions worth asking | pass: Q3's key was reordered, not widened; Q3 still asks why and for the device; no key holds a takeaway line or another question's clauses. | - |
| G5 | Shown, not asserted | round-1 M3 **still fixed**: item 12 draws "NO NUTS" arriving after the amber answer started, no tick, no grey (`grep -rniw grey` outside history files and the sweep record: none). Item 14 (phone line) now comes under "like a phone", item 15 (lit ear, waves both ways) under "listens while it talks": each picture sits on its words. | - |
| G6 | Why it matters | round-1 M4 **still fixed**; round-2's re-quote **done**: it opens with the quoted line 4, quotes the new line 5 whole and "so you can pause" (line 1); every quote is a spoken substring. | - |
| G7 | Misconception | round-1 M1 **still fixed**: "You'd think G P T Live takes silence as "over."" then "OpenAI says G P T Live, like a phone, ..." (same subject, L120). The student read the belief as the wrong one ("it means the opposite of what the video says"), which is what a stated wrong belief should do. | - |
| G8 | No faith steps | round-2 M1 **fixed**: the wait's cause "deciding" now has G P T Live as its doer. The student's "how it knew "no nuts" was coming" and "why can it talk and listen at once" are how-it-works wishes (row 9 says only that it decides). | - |
| G9 | Every line serves | round-1 M5 **still fixed** (S2 in "Left out"). Changed labels are the voice's words cut down ("OPENAI SAYS: LIKE A PHONE" under "OpenAI says G P T Live, like a phone"; "LISTENS WHILE IT TALKS"). Scroll-away moments in the body: 2 (the walkie-talkie part, the recap); the close is exempt. New: item 16's stop card, which the student found "hard to follow" (S1); `beats.md` shot 18 points at the pre-swap shots (S2). | S1, S2 |
| G10 | True main idea | **must-fix** (run in full; L66): the spoken takeaway carries "OpenAI says" after each claim and "older" on the before side, present tense (L98, L100 met), and the condition list ("OpenAI says") is ticked in both sentences. But the takeaway card (`viewer.md` item 19, `beats.md` shot 18), "OLDER ADVANCED VOICE TAKES SILENCE AS "OVER"" / "GPT-LIVE WAITS FOR "NO NUTS"", drops the credit: it states OpenAI's claim as fact. Rounds 1-2 passed this card; it is new, but it breaks G10 and open L66, so it is must-fix. | M2 |
| G11 | Carry-over limits | round-1 M1 (stop 2) and round-2 M1 **fixed in the voice**: "like a phone" sits on the shared act; the stop ("deciding") follows "it talks". Stop 1 drawn in item 10, stop 2 in items 14 and 16 (L101 entry quotes items 10, 14, 16: correct after the swap). The card in item 16 still reads hard (S1). | S1 |
| G12 | Lessons | round-2 M2 **partly fixed**: `cutlist2.py` now keeps spans exactly as the old files wrote them (135 spans; I re-checked: all 135 are substrings of their old file, and the record's 135 `grep -cF` lines print no 0), the record is printed by `sweep2.py` from the command strings it runs, no folder is filtered, and re-running `sweep2.py` now differs from the pasted record only by files written after it (the record itself, `gate_student3.md`, `mistakes.md`). Still broken (L74): the span grep runs case-sensitive and the one-word spans as substrings by file (M1). Takeaway card credit: L66 (M2). Every other Lesson check entry ticked against the current script: true (L3, L58, L60, L61, L62, L63, L64, L65, L67, L68, L69, L70, L71, L72, L76, L77, L84, L89, L95, L98, L100, L101, L103, L108, L114, L115, L116, L117 (max 19), L120, L123, L124; n/a ones hold). My own case-insensitive sweep of all 135 spans over the folder (history files and the record aside) found no stale copy: only current lines ("like a phone,", "Live listens" in the main idea, `research.md`'s map row and `package.md`). | M1, M2 |
| G13 | A story everyone knows | pass: walkie-talkie before in story words (line 2), phone in the now line (line 5), both in the takeaway; rows S1, S3, S4. | - |

## Must-fix

### M1. The sweep greps spans case-sensitively and one-word spans by file (G12: L74)
- **What** (must-fix; round-2 M2 only partly fixed): `$RUNNER_TEMP/chatgpt-voice-gpt-live/sweep2.py` line 20 runs `grep -rlF -- <span>` for every span: no `-i` (round-2 M2's fix named `grep -rniF`; L74, gemini-4-live: "the cut-word grep was case-sensitive and missed "so players""), and `-l` with no `-w`, so one-word spans ("talks", "Live", "TALKS", "grey", "15.") are listed by file as substrings and then excused by file category in the "Allowed hits" paragraph (L74, chatgpt-skydive-live-screen: "one-word spans were allowed by file"). Measured: with `-i`, 15 of the 135 spans list files the case-sensitive record never showed (e.g. "TALKS" in `film/script.txt`, ""listens" and "talks"" in `viewer.md`, ""LIKE" in `beats.md`); all are current lines or history files, so no stale copy exists today, but the record cannot show it.
- **Fix**: in `sweep2.py`, replace line 20 with `run(f'grep -rniF -- {q} {EP} | cut -c1-160')` for spans of two or more words and `run(f'grep -rniwF -- {q} {EP} | cut -c1-160')` for one-word spans (strip the span's edge punctuation for `-w`, as `cutlist2.py` does for words); keep line 19's `grep -cF` proof. Re-run, paste the new record in place of the old one (cut the old record first), and rewrite the "Allowed hits" paragraph to name allowed lines (each a current spoken line, label or lesson name), not whole file categories. 0 spoken words.
- **Rule**: Grep every removed span with `-i` and every one-word span with `-w`, printing lines, never file names; an allowed hit is a line, never a file.

### M2. The takeaway card drops "OpenAI says" (G10, G12: L66)
- **What** (must-fix): `viewer.md` item 19's card "OLDER ADVANCED VOICE TAKES SILENCE AS "OVER"" / "GPT-LIVE WAITS FOR "NO NUTS"" (and `beats.md` shot 18's "takeaway card") restates the takeaway without its one condition, "OpenAI says", which the voice says after both claims and `lesson.md`'s L66 entry lists as the condition. L66 (gemini-4-live): the credit is kept "on the spoken line, the card and the recall panel alike".
- **Fix**: card lines become "OLDER ADVANCED VOICE TAKES SILENCE AS "OVER," OPENAI SAYS" and amber "GPT-LIVE WAITS FOR "NO NUTS," OPENAI SAYS" (the voice's words, credit after the claim, L98), in `viewer.md` item 19 and `beats.md` shot 18 in the same edit; add "card: viewer.md item 19, credit after each claim" to `lesson.md`'s L66 entry. 0 spoken words.
- **Rule**: The takeaway card carries every condition and credit the spoken takeaway carries, in the same place in the sentence.

## Should-fix

### S1. Item 16's stop card reads as a puzzle (G9, G11)
- **What** (should-fix): the student: "the "unlike a phone" label is hard to follow." "UNLIKE A PHONE: GPT-LIVE, DECIDING TO WAIT FOR "NO NUTS"" comes one beat after "OPENAI SAYS: LIKE A PHONE", and nothing in the picture shows what the phone lacks, so "unlike" has nothing to point at.
- **Fix**: keep the card's words (the voice's own, L76) and change only item 16's picture: the phone line from item 14 stays small at the side, drawn plain, while the decision is drawn on the teal figure (its lit ear and a teal "WAIT" light over its head between the "PLAN DINNER" and "NO NUTS" chips); put "UNLIKE A PHONE:" over the plain line and "GPT-LIVE, DECIDING TO WAIT FOR "NO NUTS"" over the figure. `beats.md` shot 15 and `lesson.md`'s stop 2 and Q3 picture follow. 0 spoken words.
- **Rule**: A stop card points at a drawn difference: the story's thing beside the tech's, with the part only the tech has drawn on the tech.

### S2. `beats.md` shot 18 still names the pre-swap shots
- **What** (should-fix): shot 18 says the NOW panel reuses "(shots 14, 15's drawing)"; after the swap the phone line is shot 13 and the lit ear shot 14, so a builder copying shot 14 for the phone line gets the close-up.
- **Fix**: replace "(shots 14, 15's drawing)" with "(shots 13-15's drawing)" in `beats.md` shot 18. 0 spoken words.
- **Rule**: After swapping shots or items, grep every file for each swapped number ("shots? 1[3-5]", "items? 1[4-5]") and re-point it.

Wishes, not graded (how it works inside, or beyond 60 s): how GPT-Live knows more is coming and why it can talk and listen at once (row 9 says only that it decides; the student repeated the spoken reason first); whether OpenAI's claims were tested (row 13, description); whether and where the viewer can use GPT-Live (rows 1, 3, description); the repeated "OpenAI says" (L69 requires it); the walkie-talkie pace, the repeated example and the recap (judge and brand).
