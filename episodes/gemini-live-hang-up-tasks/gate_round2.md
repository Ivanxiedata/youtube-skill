gate: fail (3 must-fix, 3 should-fix)

## Student (round 2)

### 1. Main idea
Gemini Live, Google's voice assistant, now keeps working on your tasks after you hang up and tells you when they're done or need you, instead of making you wait on the call.

### 2. Ideas explained to a friend
- Old way of asking an assistant: Google says you used to ask once and then wait in silence while it did one step at a time. It's like sitting in a car shop's waiting room for hours, watching the clock, while your car is on the lift.
- New way: when you hang up on Gemini Live, your jobs don't cancel, they keep running. It's like dropping your car off and the shop texting you when it's ready. You can go sit on a park bench.
- How you find out: Gemini Live notifies you when a job is ready or needs you. In the example, two jobs were ready and the third was a drafted email reply waiting for you to press send.
- Google's example: three jobs at once, a dinner spot, an email reply and a reminder. Unlike the car shop (one car, one lift), these run all at the same time.

### 3. Things I can't explain, took on faith, or would scroll away from
Can't explain / unclear:
- "Voice agent": how is it different from an ordinary assistant? Never said.
- "Rolling out free": free for whom, where, and when? No detail.
- "Three jobs": what the dinner spot job actually does (find? book?) and what the reminder is. Just names.
- "One step to finish": which steps? Unclear what the "steps" were.
- "NEEDS YOU": the video only hints (in the picture) that it's the email send. Not said aloud.

Taken on faith:
- "Google says hanging up doesn't cancel": no reason or demo of how it works, and no word on how long jobs keep running.
- "Asking an assistant once meant waiting in silence": which assistants? Was that Gemini itself? Not said.
- That it really does all three at once and reliably.

Would scroll away:
- "Your car shows how." (a bit of a tease before the point)
- "You can wait hours in the shop's waiting room." (the analogy gets stretched long)
- "So, what we learned: like a waiting room... like a dropped-off car..." (just repeats what I heard)
- "Want more? Subscribe, and comment what we should explain next."

### The 3 questions
Q1: Because before, asking an assistant meant you asked once and then waited in silence while it finished one step at a time. Like the waiting room, you sit there, can't leave, and watch the time pass until it's done.

Q2: Hanging up doesn't cancel your jobs. They keep running after you hang up. You find out because Gemini Live tells you when they're ready or when they need you (for example, an email draft waiting for you to send). It's like dropping your car off and the shop texting you "your car is ready", so you don't have to wait around.

Q3: It runs them all at once, not one after another. The three jobs in Google's example are a dinner spot, an email reply and a reminder.

## Critic (round 2, re-gate)

G0: `viewer.md` holds only the spoken lines and plain picture descriptions; its "Spoken" section matches `film/script.txt` line for line (the only diff is one trailing blank line before "## On screen"). Style A. Graded.
Word budget: style A, 120-125, at most 5% over (131). `wc -w film/script.txt` = 131. The fixes below net 0 together (fixed draft at the bottom: `wc -w` = 131). "you" in line 1, "Gemini Live" as the first words, the turn "Your car shows how." (L128), "So, what we learned:" and the close are untouched.

Round 1 fails, re-checked:
| Round 1 | Now | Notes |
|---|---|---|
| M1 (G1, L68) | fixed | "Gemini Live doesn't make you wait in silence while it acts: your jobs keep running after you hang up." 19 words (`wc -w`), product as subject, no absolute word. |
| M2 (G9, L67, L14) | fixed | Line 1: "Gemini Live, Google's voice agent rolling out free:" in apposition; card 2 matches. |
| M3 (G7, L120, L117) | fixed | "You'd think hanging up cancels your jobs. Google says hanging up doesn't. Gemini Live tells you when they're ready or need you." Card 13 matches. |
| M4 (G8, L64) | fixed, but its payment broke G10 | "for one step to finish" is spoken. The writer paid for it by cutting "to act" from line 5 (Gate history), which drops row 1's condition. See new M1. |
| M5 (G10, L66, L100) | partly fixed | The takeaway names the before and the product now. Its before side, "asking an assistant once meant waiting in silence", lacks row 1's "to take action". See new M1. |
| M6 (G9, L67) | fixed | Items 10 and 18 show bars only, with no counter. |
| M7 (G11, L101) | fixed | Item 16 has one "UNLIKE" heading over the shop's car beside the three bars; item 14 has the shop's bubble beside the email card in one shot; `research.md` X1/X2 match. Card 16's "CAR SHOP" is now unspoken (new M2). |
| M8 (G4, L60) | fixed | Q2 now asks "how is that like dropping your car off?" |
| M9 (G12, L74) | partly fixed | Spans keep the old punctuation now. But `cutlist.py` pads every span with one neighbour word on each side (`ow[max(a1-1,0):a2+1]`), so no removed word is ever grepped alone. A stale line survived (new M3). |
| S1 (G8, where the jobs run) | still open, budget | It was dropped with a record that names the cap (131) and the cut tried (`lesson.md` "What we leave out", L92). The student again took "hanging up doesn't" on faith. Kept as S3. |

| # | Check | Result | Notes |
|---|---|---|---|
| G0 | viewer.md clean, matches script | pass | |
| G1 | Main idea is an insight | pass | 19 words; subject "Gemini Live" (L68); a belief, not a headline; "while it acts" keeps row 1's condition. |
| G2 | Deepest true idea | pass | Rows 11/12 (designed to ask first) are carried as "or need you" and item 14. Rows 2/3 (parallel) are carried by line 7 and item 16. Row 4 (where it runs) is S3. Nothing deeper fits 60 s. |
| G3 | The student got it | pass (re-tick after M1) | The main idea matches `lesson.md`'s. Q1, Q2 (story part included) and Q3 are answered in full, and every key part has a spoken line today. The student heard "asking an assistant once meant" as "you asked once", but the meaning still matched row 1, so this is not a fail. "No reason or demo" for "hanging up doesn't" asks how it works inside (the wish rule); item 13 draws it working. Where the work runs is S3. "Voice agent vs assistant" is a wish, and M1's "to act" sharpens that contrast. After M1, re-paste Q1's and Q2's keys. |
| G4 | Questions worth asking | pass (reword Q1 in M1) | Q1 is a why question, Q2 asks for every part including the story's, and Q3 is how plus what. M1 adds "to act" to Q1's key, so Q1's wording takes it in the same edit (L60 2026-12-18). |
| G5 | Shown, not asserted | pass | Q1: items 6, 9-11; Q2: items 4, 13-14 against 7-8; Q3: item 16 against item 10. |
| G6 | Why it matters | pass (re-quote after M1) | Every sentence quotes a spoken line, and it opens with line 5. M1 changes line 5, so the quote is re-pasted. |
| G7 | Misconception | pass | The believed subject is a noun ("hanging up"), and the correction names its own doer. |
| G8 | No faith steps | should-fix (S3) | M4 holds. "like" + 6 words: "like that room."; "like a waiting room, asking an assistant ... waiting" (waiting is shared); "like a dropped-off car, Gemini Live keeps three jobs running" (work goes on after you leave, shared). OK. |
| G9 | Every line serves | **must-fix** (M2); should-fix (S1) | M2: cards not re-read after round 1's word payment: card 7 "DROP YOUR CAR OFF" (the voice says "drop it off") and card 16 "UNLIKE THE CAR SHOP" (the voice never says "car shop" since the turn became "Your car shows how."). Card 6 "THE WAITING ROOM: FOR HOURS" ("for" is unspoken) is fixed by M1's card edit. S1: line 4's "it" follows "the shop's waiting room"; only the picture ties it to the car. |
| G10 | True main idea | **must-fix** (M1) | The takeaway's before side drops row 1's condition: see M1. The now side keeps "Gemini Live" and "after you hang up" right after its claim (L98), and "once" is the before's time word (L100). "rolling out free" is availability, not a word without which "keeps three jobs running after you hang up" is false; it stays in line 1 and card 2 and the description gives the conditions (rows 9, 10). But `research.md`'s narrowing list still says the takeaway card carries it (S2). |
| G11 | Carry-over limits | pass | X1 and X2 are each drawn as a difference in one shot (items 16, 14), and both sides differ there (L101 2026-12-19). |
| G12 | Lessons | **must-fix** (M3) | Lesson-check entries broken by M1 and M2 are counted there. Own root cause: the sweep never greps a removed word or span alone (L74 2026-12-12, 2026-12-14, 2026-12-17). A live stale line survived: `beats.md:35` still says "the kind word ("Google's agent", row 14) and the condition ("rolling out free") go to line 2 so "you" lands in the first 6". The padded span "Google's agent, rolling" could not match it. |
| G13 | A story everyone knows | pass | The car shop carries the before ("wait hours in the waiting room") and the now ("drop it off; the shop texts ..."), and returns in line 5 and the takeaway. |

Scroll-away moments in the body: 2 ("Your car shows how." is the turn; "You can wait hours ..."). This is not over the G9 limit. The takeaway and the close are exempt.

### Must-fix

**M1 (G10, L66; also G3/G9, L76)**
- **What:** row 1's before is "asking an assistant **to take action** meant ... waiting in silence for one step to finish". Round 1's payment cut "to act" from line 5, and the takeaway never had it. So line 5, "Google says asking an assistant once meant waiting in silence for one step to finish, like that room.", and the takeaway's before side, "like a waiting room, asking an assistant once meant waiting in silence;", both say that asking an assistant anything meant waiting in silence. Row 14 says the old assistant "answers questions"; only taking action waited for steps. The takeaway claims more than its row (must-fix). The student's "'One step to finish': which steps?" is the same gap. The main idea keeps the condition ("while it acts"), so the takeaway no longer restates it.
- **Fix:** one rewrite of the before's name in both places, with row 1's condition:
  - Line 5: "Google says asking an assistant once meant" -> "Google says asking an assistant to act once meant". Added "to act": **+2** (20 words, inside L117).
  - Takeaway: "like a waiting room, asking an assistant once meant waiting in silence;" -> "like a waiting room, asking an assistant to act once meant waiting in silence;". Added "to act": **+2**. "once" stays (L100). The takeaway is 32 words with no 20-word cap (L129).
  - Payment, line 3: "You can wait hours in the shop's waiting room." -> "Wait hours in the waiting room." Cut "You can" and "shop's": **-3**. It stays in the present, the story's own words, with "hours" kept (S2's cost).
  - Payment, line 4: "Or drop it off; the shop texts you when it's ready." -> "Or drop it off; the shop texts when it's ready." Cut "you": **-1**.
  - **Net 0** (131). None of the cut words is line 1, the turn or a kind word (L108, L128).
  - Same edit: card 6 "WAIT HOURS IN THE WAITING ROOM"; card 8 "THE SHOP TEXTS"; card 9 "GOOGLE SAYS: ASKING AN ASSISTANT TO ACT"; card 19 "LIKE A WAITING ROOM, ASKING AN ASSISTANT TO ACT ONCE MEANT WAITING IN SILENCE". Q1 reads "Why was asking an assistant to act like sitting in a car shop's waiting room?", and its key re-pastes lines 3 and 5. Q2's key re-pastes line 4. Why it matters re-pastes line 5. Re-tick the takeaway condition list and the L3, L64, L66, L67, L96, L98, L100, L115, L116 entries against both takeaway clauses. Update `brief.json` (lines 40, 61, 100), `script.md`, the `beats.md` word table (pasted `awk` output) and shots 6-10, and `research.md`'s "How the story carries" and narrowing-list line "The before is 'asking an assistant'".
  - Read for second meaning (L98): "to act once" can be heard as "one act", which still matches row 1 ("for one step to finish"). "used to mean" (+1 more each) would remove it but does not fit.
- **Rule:** A word payment never cuts the condition the before's name carries from its row ("to act"); the before is named with that condition in every line and card that names it, the takeaway included.

**M2 (G9, L76 2026-12-08, 2026-12-10)**
- **What:** after round 1's word payment changed line 2 ("A car shop shows how." -> "Your car shows how.") and line 4 ("drop your car off" -> "drop it off"), the cards were not re-read against the voice. Card 7 reads "DROP YOUR CAR OFF" where the voice says "drop it off". Card 16 opens "UNLIKE THE CAR SHOP:", but the voice no longer says "car shop" anywhere (only "the shop", line 4). Card 6's "FOR HOURS" ("for" unspoken) is replaced by M1. Must-fix (open lesson).
- **Fix:** card 7 becomes "DROP IT OFF", with the car on the lift drawn behind the counter as the fob is handed over so "it" is seen. Card 16 becomes "UNLIKE THE SHOP: 3 JOBS, ALL AT ONCE", which matches X2's "UNLIKE THE SHOP'S TEXT". 0 spoken words (**net 0**). Same edit: `research.md` X1's "How it is drawn", `beats.md` shots 7 and 16 and its flow bullet, `lesson.md` Q3's Picture, and the L101 entry.
- **Rule:** After any word payment, the critic's or the writer's, every card is re-read against the current voice; a card keeps only words the voice still says.

**M3 (G12, L74)**
- **What:** `cutlist.py` builds each span as `ow[max(a1-1, 0):a2+1]`, the removed words plus one neighbour on each side. So no removed word or span is grepped alone, one-word cuts ("its", "before", "they") are never grepped with `-w`, and short cuts ("to act") never alone. L74 says "every removed span goes in whole and every removed word alone" (2026-12-14) and "never inside a longer phrase" (2026-12-12). The miss is live: `beats.md:35` still says the kind word "Google's agent" and "rolling out free" "go to line 2 so 'you' lands in the first 6". The padded span "Google's agent, rolling" cannot match it, and the sweep printed "(no output)". Must-fix.
- **Fix:** change `cutlist.py` to emit the removed span exactly (`ow[a1:a2]`, punctuation kept) and also each removed word alone. Grep multi-word spans with `grep -rinF` and one-word spans with `grep -rinwF`, over the whole folder, pasted as run. Rewrite `beats.md:35` to the current line 1 ("the kind word 'Google's voice agent' and 'rolling out free' sit in line 1's apposition, so 'you' is word 8", as line 40 already says). Delete the old record before the run. Net 0.
- **Rule:** none (L74 already says it).

### Should-fix

**S1 (G9, L117 spirit; pronoun after a new noun)**
- **What:** line 4 "Or drop it off;" comes right after "the waiting room" (after M1), so "it" can only be read as "your car" from line 2 and the picture.
- **Fix:** shortest form: "drop it off" -> "drop your car off" (+1), with card 7 back to "DROP YOUR CAR OFF". Cuts tried:
  - line 1 "but" (-1): it removes the hook's only curiosity word, and `hookscore.py` re-scores the hook.
  - line 7 "all at once" -> "at once" (-1): "at once" is heard as "immediately", and it renames X1's card.
  - The cap that binds is 131 (125 + 5%). Take it if the writer finds one body word; otherwise record the drop in `lesson.md` with this count (L92).
- **Rule:** A word payment that turns a noun into "it" checks what noun the line just before now ends on.

**S2 (G10 bookkeeping, L74)**
- **What:** `research.md`'s narrowing list says "line 1 and the takeaway card say 'free' and 'rolling out'", but card 19 and the spoken takeaway say neither (as in round 1).
- **Fix:** reword that item to "line 1 and card 2 say 'rolling out free'; the description gives the date, platforms and conditions (rows 7-10)". 0 words.
- **Rule:** When the takeaway is rewritten, re-read `research.md`'s narrowing list against the takeaway card in the same edit.

**S3 (G8, round 1 S1 carried)**
- **What:** "but your three jobs keep running." and "Google says hanging up doesn't." never say where the work goes on once the call ends (row 4: "across your connected Google apps ... and the web"). The round-2 student again took it on faith ("no reason or demo of how it works").
- **Fix:** shortest form: "keep running in your apps." (+3). With M1 at net 0 and the script at the 131 cap, it does not fit. Keep `lesson.md`'s drop record, updated to round 2 and naming M1's net-0 payment as the cut that was spent. If a third round runs, L92 says a should-fix open three rounds is paid for by any line outside the brand's fixed words.
- **Rule:** When a line says work goes on after the viewer leaves, say where it runs in a word or two, with its row.

### Fixed draft (M1 and M2; `wc -w` = 131)
```
Gemini Live, Google's voice agent rolling out free: you hang up, but your three jobs keep running.
Your car shows how.

Wait hours in the waiting room.
Or drop it off; the shop texts when it's ready.

Google says asking an assistant to act once meant waiting in silence for one step to finish, like that room.
You'd think hanging up cancels your jobs. Google says hanging up doesn't. Gemini Live tells you when they're ready or need you.

Google's example: dinner spot, email reply, reminder, all at once.

So, what we learned: like a waiting room, asking an assistant to act once meant waiting in silence; like a dropped-off car, Gemini Live keeps three jobs running after you hang up.

Want more? Subscribe, and comment what we should explain next.
```
`awk 'NF{print NF}'`: 17 4 6 10 20 22 10 32 10. Sentence counts (split at . ? !): 17, 4, 6, 10, 20, 7, 5, 10, 10, 32 (the takeaway, L129), 2, 8.
