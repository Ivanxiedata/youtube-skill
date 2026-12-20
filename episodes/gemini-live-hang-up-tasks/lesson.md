# Lesson: gemini-live-hang-up-tasks

Main idea: Gemini Live doesn't make you wait in silence while it acts: your jobs keep running after you hang up.

Why it matters (to the viewer or the field, with the research.md row):
"Google says asking an assistant to act once meant waiting in silence for one step to finish, like that room." (row 1) "Gemini Live, Google's voice agent rolling out free: you hang up, but your three jobs keep running." (rows 2, 7, 8, 14, 17) "Gemini Live tells you when they're ready or need you." (rows 4, 8)

Misconception it corrects:
That hanging up on Gemini Live cancels the jobs you gave it. Said out loud: "You'd think hanging up cancels your jobs.", corrected in the next sentence with the believed subject kept as a noun: "Google says hanging up doesn't." (row 5: "Ending a Live session does not cancel in-progress or scheduled tasks."), then its own doer: "Gemini Live tells you when they're ready or need you."

The 3 questions a viewer can answer afterwards (how / why / what changes, never "what happened"), each with its full answer and the picture that shows it working:
1. Q: Why was asking an assistant to act like sitting in the shop's waiting room? / A: "Google says asking an assistant to act once meant waiting in silence for one step to finish, like that room." / "Wait hours in the waiting room." / Picture: viewer.md items 6 (the waiting room, the clock sweeping), 9-11 (the call; each bar fills only after the one before it, one step finishing at a time; the waiting room beside the call). [rows 1, S1, S2]
2. Q: What changes for your jobs when you hang up on Gemini Live, how do you find out, and how is that like dropping your car off? / A: "you hang up, but your three jobs keep running." / "Google says hanging up doesn't." / "Gemini Live tells you when they're ready or need you." / "Or drop it off; the shop texts when it's ready." / Picture: viewer.md items 3-4 and 13 (the call ended, the bars keep moving), 14 (the notification: two cards "READY", the email draft "NEEDS YOU" with its send button unpressed, beside the shop's "YOUR CAR IS READY"), 7-8 (the key fob handed over; "YOUR CAR IS READY"). [rows 2, 4, 5, 8, 11, S3, S4]
3. Q: How does Gemini Live work through the three jobs in Google's example, and what are they? / A: "Google's example: dinner spot, email reply, reminder, all at once." / Picture: viewer.md items 15-16 (the three cards named; "UNLIKE THE SHOP: 3 JOBS, ALL AT ONCE" over the shop's one car beside the three bars filling together) against item 10 (one bar at a time). [rows 2, 3, 6]

The counted example (Google's example, labelled "GOOGLE'S EXAMPLE" on every card that prints 3): three jobs, a dinner spot, an email reply, a reminder (row 6). Before: one step finishing at a time while you wait in silence (row 1); now: all at once, still running after you hang up (rows 2, 8).
"Step" is Google's word (row 1); each bar in item 10 is one step finishing.

What we leave out on purpose (and why):
- Camera and screen sharing into Docs and Sheets, Memory across sessions, scheduled tasks: second ideas; in the description or out (research.md "Left out").
- Who can use it (18+, a personal Google Account, History on) and where (not the EEA, Nigeria, Switzerland, the UK), 70+ languages: availability, not the idea; in the description, word for word.
- "Designed to first ask for your permission" before sending an email (row 11): spoken only as "or need you" and drawn on the email card (item 14); the full sentence is in the description.
- The Activity panel's step trail (row 13): in the description.
- Where the jobs run after you hang up ("across your connected Google apps ... and the web", row 4; gate round 1 should-fix S1, round 2 S3, +3 words "in your apps"): not taken. The script is at 131, the cap (125 + 5%); the shortest form, +3, would make 134; the cuts tried are in the Gate history (round 2). In the description.

Gate history
- Round 1 (9 must-fix, 1 should-fix): every must-fix applied from its **Fix:** text, with one change: M4 paid for "for one step to finish" (+5) by cutting the turn "A car shop shows how." (-5); the turn is evaluator row 8's sentence (L128), so it stays as "Your car shows how." (4 words) and the payment is "to act" cut from line 5 (-2) and "its" -> "the shop's" in line 3 (+1); "drop your car off" -> "drop it off" (-1; "it" is "your car" from the turn). The script is 131 words, the cap.
- Round 2 (3 must-fix, 3 should-fix): M1, M2, M3 and S2 applied from their **Fix:** text word for word (line 5 and the takeaway "to act", +4; line 3 "You can" and "shop's" cut, -3; line 4 "you" cut, -1; cards 6, 7, 8, 9, 16, 19; the cut list now emits each removed span exactly and each removed word alone). The script stays at 131.
  S1 ("drop it off" -> "drop your car off", +1) not taken: the 131 cap (125 + 5%) binds; cuts tried: line 1 "but" (-1, the hook's curiosity word, L128) and "your" (-1, line 1, L128), line 7 "all at once" -> "at once" (-1, heard as "immediately"; it renames the X1 card); card 7's car on the lift behind the counter shows what "it" is.
  S3 ("keep running in your apps", +3; open since round 1) not taken: the 131 cap binds; cuts tried: line 1 "rolling out" (-2, the condition row 8 and the narrowing list require), line 5 "like that room" (-3, the story link L98 requires right after the before), line 7 "spot" and "reply" (-2, each job's kind word, L67), the turn (L128). In the description: "across your connected Google apps (like Gmail, Calendar, Drive, Docs, and Sheets) and the web" (row 4).

Lesson check (before student round 3; every quote copied from `film/script.txt` and checked by `$RUNNER_TEMP/gemini-live-hang-up-tasks/sweep.py`, record below): each open `check: gate` lesson, then the line that meets it, or "n/a" and why.
- L3 (a story everyone knows carries before -> now): a car shop (S1-S4): before "Wait hours in the waiting room."; now "Or drop it off; the shop texts when it's ready."; the tech through it: "once meant waiting in silence for one step to finish, like that room."; recap "like a waiting room, asking an assistant to act once meant waiting in silence; like a dropped-off car, Gemini Live keeps three jobs running after you hang up."
- L58 (main idea a belief, at most 25 words, no who/when/how many): the record prints its `wc -w`; no date, no count, no maker.
- L59 ("done but not yet" gap): the sources' "not yet" is availability ("rolling out", row 7); spoken: "Google's voice agent rolling out free:".
- L60 (questions ask how/why/what changes and for every part; keys pasted from the script): Q1 why; Q2 what changes + how you find out + how it is like the car (its key holds the story's line); Q3 how + what they are; every key is clauses of `film/script.txt`; no key holds the takeaway line.
- L61 (draw the contrast): "once meant waiting in silence for one step to finish," with item 10 (one bar at a time) against "all at once." with item 16 (three bars together); "cancels your jobs." with item 12 against "but your three jobs keep running." with items 4 and 13.
- L62 (why it matters names what changes): "but your three jobs keep running." against "once meant waiting in silence for one step to finish,".
- L63 (misconception said, then corrected): "You'd think hanging up cancels your jobs. Google says hanging up doesn't."
- L64 (reason in the same breath; each step of the story's before says what it's for): why you can leave the shop: "the shop texts when it's ready."; why you can hang up: "Gemini Live tells you when they're ready or need you."; what you waited for: "for one step to finish,".
- L65 (every line serves a question): line 1 hook (Q2); line 2 turn; line 3 Q1; line 4 Q2; line 5 Q1; line 6 Q2; line 7 Q3; line 8 recap of Q1 and Q2; line 9 close.
- L66 (takeaway keeps every condition; names the before and the product): "asking an assistant to act once meant waiting in silence;" (the before, its time word "once"); "Gemini Live keeps three jobs running after you hang up." (the product, "after you hang up", row 8); "rolling out free" is line 1's and card 2's; the takeaway card is the spoken takeaway word for word, "3" as a digit.
- L67 (kind words; what a plain-word stand-in is; hedges): "Gemini Live, Google's voice agent rolling out free:" (row 14: "an agent that gets things done for you"; row 17: "a voice session"); "asking an assistant to act" (row 1: "asking an assistant to take action"); the counted thing: "Google's example: dinner spot, email reply, reminder,"; no hedge; no counter without its unit (items 10, 18 show bars only).
- L68 (absolute words need a row): none in the main idea.
- L69 (who a claim is from): "Google's voice agent"; "Google says asking an assistant to act"; "Google says hanging up doesn't."; "Google's example:"; the story's facts: Boca Auto Fix (S1-S4).
- L70 (show what slips through without the check): n/a, no check.
- L71 (every number on screen said): "three jobs" (3, spoken in line 1 and line 8; printed on cards 3, 16, 18, 19); no other number is printed; "60s" and "IN 60 SECONDS" are brand.
- L72 (every part of why it matters spoken): Why it matters quotes line 5, line 1 and the third sentence of line 6 whole.
- L74 (re-quote after each fix round): every quote here is checked against `film/script.txt` by sweep.py in the record below; its cut list is built from a diff of every file this round edited, spans kept as the old files wrote them.
- L76 (one word for one thing): "jobs" for the tasks in every line and card ("three jobs", "cancels your jobs", "3 JOBS"); "waiting in silence" for the before in line 5, card 10 and the takeaway; "asking an assistant to act" in line 5, card 9 and the takeaway; "hang up" / "hanging up" for ending the call (lines 1, 6, 8; cards 3, 12, 13); "keep running" / "keeps ... running" in line 1, the takeaway and its card.
- L77 (say what the before withheld): "once meant waiting in silence for one step to finish," (nothing else could happen meanwhile).
- L78 (a safeguard that stops less): n/a.
- L81 (3+ numbers in one line): n/a, one number per line ("three").
- L84 (maker's unit): "jobs" counts Google's own example's three requests (row 6; row 4 "Once you give Gemini a job"); "step" is row 1's word; no unit conversion.
- L89 (misconception as the step, not an end state): "You'd think hanging up cancels your jobs." (hanging up is the step that changes).
- L92 (viewer measures on own work): n/a, no test result.
- L93 (a speed or cost win says the result is as good): n/a, no speed or cost number.
- L95 (keep the counted thing's noun): "Gemini Live keeps three jobs running after you hang up."
- L96 (the before carries the tech's own risk, no thief): "Wait hours in the waiting room." (lost time, the before's only cost).
- L97 (check board): n/a.
- L98 (recap: story words first, each condition right after its claim): "like a waiting room, asking an assistant to act once meant waiting in silence; like a dropped-off car, Gemini Live keeps three jobs running after you hang up."
- L100 (before in the present for what still exists; past with its time word): the only past: "asking an assistant to act once meant waiting in silence" (line 5 and the takeaway; row 1's "Previously"); the shop in the present: "Wait hours in the waiting room."
- L101 (every stop drawn in the story's scene, as a difference): X1 (one car; three jobs at once): "all at once." with item 16 ("UNLIKE THE SHOP: 3 JOBS, ALL AT ONCE" over the shop's one car beside the three bars); X2 (the shop's text says ready; Gemini can also need you): "Gemini Live tells you when they're ready or need you." with item 14 ("UNLIKE THE SHOP'S TEXT: READY OR NEEDS YOU" over the shop's "YOUR CAR IS READY" beside the email draft "NEEDS YOU").
- L102 (option list shows only the options the voice names): item 14 shows "READY" and "NEEDS YOU", the two the voice names.
- L103 (a plain word for a source's unit shown on the example's label): "jobs" on "GOOGLE'S EXAMPLE: 3 JOBS" (item 3) and the named cards (item 15).
- L108 (a fix never cuts brand-fixed words): round 1's cuts are the record's cut list below; "you" in line 1, the topic's name, the turn ("Your car shows how.") and the close are kept (Gate history above).
- L114 (the counted example's first card names what one item holds): "GOOGLE'S EXAMPLE: 3 JOBS" (item 3), then each named (item 15) as the voice names them: "dinner spot, email reply, reminder,".
- L115 (two parts, two kind words): "asking an assistant to act" (the before, generic, with row 1's condition) and "Google's voice agent" (Gemini Live).
- L116 (draw the effort the before costs): "Wait hours in the waiting room." with item 6 (the narrator sitting as the clock sweeps); "once meant waiting in silence for one step to finish," with item 10 (the narrator on the call, the silent bubble, each bar in turn).
- L117 (no sentence over 20 words; a split opens with its noun): the record prints every clause's count (split at . ? ! ; :); the takeaway is one sentence by the brand's close (L32), two clauses after "So, what we learned:" (the record prints them).
- L118 ("it stays the same" questions): n/a, no answer is "it stays".
- L120 (the correction keeps the believed subject): "You'd think hanging up cancels your jobs. Google says hanging up doesn't."
- L121 (a limit line says what goes wrong and when): "Gemini Live tells you when they're ready or need you." (when a job needs you, it waits on you: the email draft, item 14).
- L123 (before drawn as the sources word it): "once meant waiting in silence for one step to finish," drawn as row 1 words it: the silent call, each bar filling only after the one before.
- L124 (every kind of work named gets a concrete example): "your three jobs" with item 15 (dinner spot, email reply, reminder).
- L125 (two settings a request picks between): n/a, the before is an older way, not a setting.
- L130 (the now is only what the sources say changed): "but your three jobs keep running." and "all at once." (rows 2, 8); nothing the sources say "remains" is set against the before.

Sweep record: printed by `$RUNNER_TEMP/gemini-live-hang-up-tasks/sweep.py`, unedited, over the whole episode folder (no file excluded); the old record was cut from lesson.md before it ran.
```
$ sed -n 's/^Main idea: //p' lesson.md | wc -w
19
$ awk 'NF{print NF}' film/script.txt
17
4
6
10
20
22
10
32
10
$ wc -w film/script.txt
131 film/script.txt
# clause counts (split at . ? ! ; :)
  8  Gemini Live, Google's voice agent rolling out free:
  9  you hang up, but your three jobs keep running.
  4  Your car shows how.
  6  Wait hours in the waiting room.
  4  Or drop it off;
  6  the shop texts when it's ready.
 20  Google says asking an assistant to act once meant waiting in silence for one step to finish, like that room.
  7  You'd think hanging up cancels your jobs.
  5  Google says hanging up doesn't.
 10  Gemini Live tells you when they're ready or need you.
  2  Google's example:
  8  dinner spot, email reply, reminder, all at once.
  4  So, what we learned:
 14  like a waiting room, asking an assistant to act once meant waiting in silence;
 14  like a dropped-off car, Gemini Live keeps three jobs running after you hang up.
  2  Want more?
  8  Subscribe, and comment what we should explain next.
$ python3 /home/runner/work/_temp/gemini-live-hang-up-tasks/cutlist.py /home/runner/work/_temp/gemini-live-hang-up-tasks/base_r2 . film/script.txt viewer.md lesson.md research.md beats.md script.md brief.json package.md
[["film/script.txt", "You can wait"], ["film/script.txt", "can"], ["film/script.txt", "shop's"], ["viewer.md", "You can wait"], ["viewer.md", "can"], ["viewer.md", "car shop's"], ["viewer.md", "room:"], ["viewer.md", "ROOM:"], ["viewer.md", "HOURS\"."], ["lesson.md", "\"You can wait"], ["lesson.md", "Round 1's must-fixes brought the"], ["lesson.md", "critic tried (the takeaway's \"asking an assistant\" -> \"assistants\", -1) still leaves 133."], ["beats.md", "You can wait"], ["beats.md", "\"You can wait"], ["beats.md", "ROOM: FOR HOURS\""], ["script.md", "You can wait"], ["brief.json", "\"You can wait"], ["package.md", "shop's waiting room for hours (S1, S2)."]]
$ grep -rinF -- 'You can wait' . || true
(no output)
$ grep -rinwF -- can . || true
./package.md:16:| 6 | Gemini Live Finishes Your 3 Jobs After You Hang Up | 94 | mobile; "finishes" an email reply can wait on your OK (row 11) |
./beats.md:42:Why below 72: the gate's must-fix asks for the kind word and condition right after the name in the first sentence; with them, "you" cannot land in the first 6 words, and adding "before ... finish" (+2) makes line 1 19 words against the 17-word line-1 cap (L46). "never stop" (63 in the draft round) is an absolute no row says (a task can be stopped in the Activity panel, H). Kept for truth and the 3-second test: after the first sentence a viewer can say what they get (hang up, the jobs keep running).
./beats.md:46:"Gemini Live: why can you hang up before your three jobs finish, and lose nothing?" (15 words)
./research.md:7:- BA = Boca Auto Fix (a car repair shop in Boca Raton, FL), "Can I Wait With My Vehicle?", Doug DeLucca: https://bocaautofix.com/?p=1858 (the story)
./research.md:21:| 4 | After you hang up: finishes, then a notification | "Once you give Gemini a job, you can hang up, lock your phone, or jump into something else. Gemini finishes the work across your connected Google apps (like Gmail, Calendar, Drive, Docs, and Sheets) and the web, then sends a notification when it's ready." | B |
./research.md:26:| 9 | Who can use it | "To use background tasks and proactive help in Gemini Live, you need to: Be 18 or over. Sign in to a personal Google Account. Have History on." | H |
./research.md:30:| 13 | You can watch the steps | "Tapping on the activity manager at the top of the screen lets you see Gemini's step-by-step progress in real time." | B |
./research.md:41:| S2 | Waiting there can take hours | "Having a drop-off system allows us to wait for parts without keeping you stuck in our waiting room for hours." | BA |
./research.md:53:| X2 | The shop's text says only that the car is ready; Gemini can also need you: it is designed to ask you first before it sends an email. | 8, 11, 12 | In the notification shot: the heading "UNLIKE THE SHOP'S TEXT: READY OR NEEDS YOU" over the shop's "YOUR CAR IS READY" bubble beside the email draft with its send button unpressed and the chip "NEEDS YOU". |
./lesson.md:11:The 3 questions a viewer can answer afterwards (how / why / what changes, never "what happened"), each with its full answer and the picture that shows it working:
./lesson.md:21:- Who can use it (18+, a personal Google Account, History on) and where (not the EEA, Nigeria, Switzerland, the UK), 70+ languages: availability, not the idea; in the description, word for word.
./lesson.md:28:- Round 2 (3 must-fix, 3 should-fix): M1, M2, M3 and S2 applied from their **Fix:** text word for word (line 5 and the takeaway "to act", +4; line 3 "You can" and "shop's" cut, -3; line 4 "you" cut, -1; cards 6, 7, 8, 9, 16, 19; the cut list now emits each removed span exactly and each removed word alone). The script stays at 131.
./lesson.md:40:- L64 (reason in the same breath; each step of the story's before says what it's for): why you can leave the shop: "the shop texts when it's ready."; why you can hang up: "Gemini Live tells you when they're ready or need you."; what you waited for: "for one step to finish,".
./lesson.md:63:- L101 (every stop drawn in the story's scene, as a difference): X1 (one car; three jobs at once): "all at once." with item 16 ("UNLIKE THE SHOP: 3 JOBS, ALL AT ONCE" over the shop's one car beside the three bars); X2 (the shop's text says ready; Gemini can also need you): "Gemini Live tells you when they're ready or need you." with item 14 ("UNLIKE THE SHOP'S TEXT: READY OR NEEDS YOU" over the shop's "YOUR CAR IS READY" beside the email draft "NEEDS YOU").
$ grep -rinwF -- 'shop'"'"'s' . || true
./viewer.md:34:14. A notification slides onto the phone. Two cards get a teal "READY" tick. The third card shows a drafted email reply with its send button not yet pressed, and a chip "NEEDS YOU". Beside the email card, small, the shop's text bubble "YOUR CAR IS READY", under the heading "UNLIKE THE SHOP'S TEXT: READY OR NEEDS YOU".
./beats.md:28:- **Where the story stops** (`research.md` X1, X2): shot 16, one heading "UNLIKE THE SHOP: 3 JOBS, ALL AT ONCE" over the shop's one car on its one lift beside the three bars filling together; shot 14, "UNLIKE THE SHOP'S TEXT: READY OR NEEDS YOU" over the shop's "YOUR CAR IS READY" bubble beside the email draft "NEEDS YOU" with its send button unpressed.
./beats.md:31:- **Cast:** the shop's mechanic is a stickman with the same cream tone as the mascot; the assistant and Gemini Live are drawn as visibly AI (a phone screen with a glowing orb), never as a person.
./beats.md:66:| 14 | "Gemini Live tells you when they're ready or need you." (6) | A notification slides onto the phone: dinner spot and reminder cards get "READY" ticks; the email reply card, a draft with an unpressed send button, gets the chip "NEEDS YOU". Beside it, small, the shop's text bubble "YOUR CAR IS READY" under "UNLIKE THE SHOP'S TEXT: READY OR NEEDS YOU" | now + stop X2 |
./beats.md:68:| 16 | "all at once." (7) | One heading "UNLIKE THE SHOP: 3 JOBS, ALL AT ONCE" over the shop's one car on its one lift beside the three bars filling together | how + stop X1 |
./research.md:52:| X1 | The shop fixes one car; Gemini Live runs several jobs at the same time (in parallel). | 2, 3 | One card in the "all at once." shot: the heading "UNLIKE THE SHOP: 3 JOBS, ALL AT ONCE" over the shop's one car on its one lift beside the three job bars filling together. |
./research.md:53:| X2 | The shop's text says only that the car is ready; Gemini can also need you: it is designed to ask you first before it sends an email. | 8, 11, 12 | In the notification shot: the heading "UNLIKE THE SHOP'S TEXT: READY OR NEEDS YOU" over the shop's "YOUR CAR IS READY" bubble beside the email draft with its send button unpressed and the chip "NEEDS YOU". |
./research.md:76:- The shop's same-day numbers (BA, "49% of our clients' vehicles are completed the same day"): one shop's numbers, not the story's mechanism; out.
./lesson.md:12:1. Q: Why was asking an assistant to act like sitting in the shop's waiting room? / A: "Google says asking an assistant to act once meant waiting in silence for one step to finish, like that room." / "Wait hours in the waiting room." / Picture: viewer.md items 6 (the waiting room, the clock sweeping), 9-11 (the call; each bar fills only after the one before it, one step finishing at a time; the waiting room beside the call). [rows 1, S1, S2]
./lesson.md:13:2. Q: What changes for your jobs when you hang up on Gemini Live, how do you find out, and how is that like dropping your car off? / A: "you hang up, but your three jobs keep running." / "Google says hanging up doesn't." / "Gemini Live tells you when they're ready or need you." / "Or drop it off; the shop texts when it's ready." / Picture: viewer.md items 3-4 and 13 (the call ended, the bars keep moving), 14 (the notification: two cards "READY", the email draft "NEEDS YOU" with its send button unpressed, beside the shop's "YOUR CAR IS READY"), 7-8 (the key fob handed over; "YOUR CAR IS READY"). [rows 2, 4, 5, 8, 11, S3, S4]
./lesson.md:14:3. Q: How does Gemini Live work through the three jobs in Google's example, and what are they? / A: "Google's example: dinner spot, email reply, reminder, all at once." / Picture: viewer.md items 15-16 (the three cards named; "UNLIKE THE SHOP: 3 JOBS, ALL AT ONCE" over the shop's one car beside the three bars filling together) against item 10 (one bar at a time). [rows 2, 3, 6]
./lesson.md:27:- Round 1 (9 must-fix, 1 should-fix): every must-fix applied from its **Fix:** text, with one change: M4 paid for "for one step to finish" (+5) by cutting the turn "A car shop shows how." (-5); the turn is evaluator row 8's sentence (L128), so it stays as "Your car shows how." (4 words) and the payment is "to act" cut from line 5 (-2) and "its" -> "the shop's" in line 3 (+1); "drop your car off" -> "drop it off" (-1; "it" is "your car" from the turn). The script is 131 words, the cap.
./lesson.md:28:- Round 2 (3 must-fix, 3 should-fix): M1, M2, M3 and S2 applied from their **Fix:** text word for word (line 5 and the takeaway "to act", +4; line 3 "You can" and "shop's" cut, -3; line 4 "you" cut, -1; cards 6, 7, 8, 9, 16, 19; the cut list now emits each removed span exactly and each removed word alone). The script stays at 131.
./lesson.md:63:- L101 (every stop drawn in the story's scene, as a difference): X1 (one car; three jobs at once): "all at once." with item 16 ("UNLIKE THE SHOP: 3 JOBS, ALL AT ONCE" over the shop's one car beside the three bars); X2 (the shop's text says ready; Gemini can also need you): "Gemini Live tells you when they're ready or need you." with item 14 ("UNLIKE THE SHOP'S TEXT: READY OR NEEDS YOU" over the shop's "YOUR CAR IS READY" beside the email draft "NEEDS YOU").
$ grep -rinF -- 'car shop'"'"'s' . || true
(no output)
$ grep -rinwF -- room: . || true
./beats.md:12:| 3 | story before (hours in the waiting room: S1, S2) | 8 | 6 |
./beats.md:58:| 6 | "Wait hours in the waiting room." (3) | A waiting room: the mascot on a chair, an amber wall clock whose hands sweep round; through a window the car on a lift. Words: "WAIT HOURS IN THE WAITING ROOM" | story before |
$ grep -rinwF -- ROOM: . || true
./beats.md:12:| 3 | story before (hours in the waiting room: S1, S2) | 8 | 6 |
./beats.md:58:| 6 | "Wait hours in the waiting room." (3) | A waiting room: the mascot on a chair, an amber wall clock whose hands sweep round; through a window the car on a lift. Words: "WAIT HOURS IN THE WAITING ROOM" | story before |
$ grep -rinwF -- 'HOURS".' . || true
(no output)
$ grep -rinF -- '"You can wait' . || true
(no output)
$ grep -rinF -- 'Round 1'"'"'s must-fixes brought the' . || true
(no output)
$ grep -rinF -- 'critic tried (the takeaway'"'"'s "asking an assistant" -> "assistants", -1) still leaves 133.' . || true
(no output)
$ grep -rinF -- 'ROOM: FOR HOURS"' . || true
(no output)
$ grep -rinF -- 'shop'"'"'s waiting room for hours (S1, S2).' . || true
(no output)
# Allowed hits (path:line, reason)
- ./package.md:16: title 6's issue note says an email reply 'can wait on your OK' (row 11); a note on a title, not the cut 'You can'
- ./beats.md:42: the hook's 'why below 72' note ('you' cannot land in the first 6 words); a note about line 1, not line 3's cut 'can'
- ./beats.md:46: hook candidate 2 ('why can you hang up') is a scored, unused hook draft kept by workflow step 3
- ./research.md:7: the story source's own page title, 'Can I Wait With My Vehicle?', copied as published
- ./research.md:21: row 4 is Google's quoted sentence 'you can hang up, lock your phone'
- ./research.md:26: row 9's label 'Who can use it' names the help page's eligibility list
- ./research.md:30: row 13's label 'You can watch the steps' sums up Google's activity-manager sentence
- ./research.md:41: row S2's label 'Waiting there can take hours' sums up Boca Auto Fix's 'stuck in our waiting room for hours'
- ./research.md:53: stop X2 ('The shop's text says only ...; Gemini can also need you') describes the drawn difference, not line 3
- ./lesson.md:11: the template heading 'a viewer can answer afterwards' from docs/roles/content-gate.md
- ./lesson.md:21: the left-out note 'Who can use it' (eligibility, row 9)
- ./lesson.md:28: the round-2 Gate history line names the cut words 'You can' and 'shop's' to record M1's payment
- ./lesson.md:40: the L64 tick's own words 'why you can leave the shop', before its quote of line 4
- ./lesson.md:63: the L101 tick names card 16's drawn shop ('the shop's one car') and X2's 'Gemini can also need you'
- ./viewer.md:34: item 14's picture description of the shop's text bubble; its card words 'UNLIKE THE SHOP'S TEXT' match the voice's 'the shop texts'
- ./beats.md:28: the stops bullet describes card 16's drawing ('the shop's one car'); the card words are 'UNLIKE THE SHOP'
- ./beats.md:31: the cast bullet names the shop's mechanic, a drawn figure
- ./beats.md:66: shot 14's row describes the shop's text bubble drawn beside the email card
- ./beats.md:68: shot 16's row describes the shop's one car drawn under the heading
- ./research.md:52: stop X1's 'How it is drawn' names the shop's one car under card 16
- ./research.md:53: stop X2 ('The shop's text says only ...; Gemini can also need you') describes the drawn difference, not line 3
- ./research.md:76: the left-out note on the shop's same-day numbers (BA)
- ./lesson.md:12: Q1 reads 'the shop's waiting room' (the voice says 'the shop' in line 4 and 'the waiting room' in line 3)
- ./lesson.md:13: Q2's picture note names the shop's 'YOUR CAR IS READY' bubble in item 14
- ./lesson.md:14: Q3's picture note names the shop's one car in item 16
- ./lesson.md:27: the round-1 Gate history line records the old payment 'its' -> 'the shop's' in line 3
- ./lesson.md:28: the round-2 Gate history line names the cut words 'You can' and 'shop's' to record M1's payment
- ./lesson.md:63: the L101 tick names card 16's drawn shop ('the shop's one car') and X2's 'Gemini can also need you'
- ./beats.md:12: the word table's row 3 beat note 'hours in the waiting room: S1, S2' (a colon before its rows), not card 6
- ./beats.md:58: shot 6's picture note 'A waiting room:' before its description; card 6 reads 'WAIT HOURS IN THE WAITING ROOM'
- ./beats.md:12: the word table's row 3 beat note 'hours in the waiting room: S1, S2' (a colon before its rows), not card 6
- ./beats.md:58: shot 6's picture note 'A waiting room:' before its description; card 6 reads 'WAIT HOURS IN THE WAITING ROOM'
# quote check: every quoted span in lesson.md's Lesson check: ok = in film/script.txt; row = a research.md quote; MISS = neither (a lesson name, a cut span or a note)
MISS n/a
ok   Wait hours in the waiting room.
ok   Or drop it off; the shop texts when it's ready.
ok   once meant waiting in silence for one step to finish, like that room.
ok   like a waiting room, asking an assistant to act once meant waiting in silence; like a dropped-off car, Gemini Live keeps three jobs running after you hang up.
MISS done but not yet
MISS not yet
ok   rolling out
ok   Google's voice agent rolling out free:
ok   once meant waiting in silence for one step to finish,
ok   all at once.
ok   cancels your jobs.
ok   but your three jobs keep running.
ok   but your three jobs keep running.
ok   once meant waiting in silence for one step to finish,
ok   You'd think hanging up cancels your jobs. Google says hanging up doesn't.
ok   the shop texts when it's ready.
ok   Gemini Live tells you when they're ready or need you.
ok   for one step to finish,
ok   asking an assistant to act once meant waiting in silence;
ok   once
ok   Gemini Live keeps three jobs running after you hang up.
ok   after you hang up
ok   rolling out free
row  3
ok   Gemini Live, Google's voice agent rolling out free:
row  an agent that gets things done for you
row  a voice session
ok   asking an assistant to act
row  asking an assistant to take action
ok   Google's example: dinner spot, email reply, reminder,
ok   Google's voice agent
ok   Google says asking an assistant to act
ok   Google says hanging up doesn't.
ok   Google's example:
ok   three jobs
MISS 60s
ok   jobs
ok   three jobs
ok   cancels your jobs
ok   waiting in silence
ok   asking an assistant to act
ok   hang up
ok   hanging up
ok   keep running
MISS keeps ... running
ok   once meant waiting in silence for one step to finish,
ok   three
ok   jobs
row  Once you give Gemini a job
ok   step
ok   You'd think hanging up cancels your jobs.
ok   Gemini Live keeps three jobs running after you hang up.
ok   Wait hours in the waiting room.
ok   like a waiting room, asking an assistant to act once meant waiting in silence; like a dropped-off car, Gemini Live keeps three jobs running after you hang up.
ok   asking an assistant to act once meant waiting in silence
row  Previously
ok   Wait hours in the waiting room.
ok   all at once.
ok   Gemini Live tells you when they're ready or need you.
ok   jobs
ok   you
ok   Your car shows how.
ok   dinner spot, email reply, reminder,
ok   asking an assistant to act
ok   Google's voice agent
ok   Wait hours in the waiting room.
ok   once meant waiting in silence for one step to finish,
ok   So, what we learned:
MISS it stays the same
MISS it stays
ok   You'd think hanging up cancels your jobs. Google says hanging up doesn't.
ok   Gemini Live tells you when they're ready or need you.
ok   once meant waiting in silence for one step to finish,
ok   your three jobs
ok   but your three jobs keep running.
ok   all at once.
MISS remains
```
