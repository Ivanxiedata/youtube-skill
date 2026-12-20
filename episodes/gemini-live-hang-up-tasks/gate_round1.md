gate: fail (9 must-fix, 1 should-fix)

## Student (round 1)

### 1. Main idea
Gemini Live, Google's assistant, can now keep working on your tasks after you end the call, instead of making you wait on the line while it does them one by one.

### 2. Ideas, explained to a friend
- Waiting room vs. dropping the car off. At a car shop you can sit in the waiting room for hours, or leave the car and get a text when it's ready. The video uses this to say that waiting around is the old way and being told later is the better way.
- The old way with an assistant. Google says asking an assistant to do something used to mean waiting in silence, one job after another (the video showed bars filling one at a time, with a counter going 1, 2, 3). It was like sitting in that waiting room.
- The new way. You might expect hanging up to cancel everything, but Google says it doesn't. The three jobs keep going together, and Gemini Live notifies you when they're ready or when one needs you. For example, an email reply was drafted but you still had to press send.
- Google's example. Three jobs at once: find a dinner spot, reply to an email, set a reminder. The shop handles one car on one lift, while Gemini Live handles 3 jobs at once.

### 3. Confusions, leaps of faith, scroll-away moments
Words, labels and numbers I can't explain:
- "Gemini Live", "Google's agent". I'm not sure how that differs from the normal Gemini chatbot.
- "Rolling out free". Free to whom, where, and when?
- "Hanging up". Is this a voice call or a typed chat? It's unclear what "call" means here.
- "Three jobs": the video says "Google's example", so I don't know whether three is a limit or just an example.
- "Waiting in silence: 3". 3 what? Seconds, jobs, minutes? The counter has no unit.
- "Hours" in the waiting room is the car shop's wait, not the assistant's, so I can't tell how long the assistant really takes.

Claims taken on faith:
- "Google says it doesn't [cancel]". The video never shows how it works or why, and doesn't say where the jobs run if my phone call is over.
- "it tells you when they're ready or need you". I'm not told how: a notification, a text, or something else.
- That the old assistants really made you wait in silence. It's only "Google says".
- The video never says which assistants or tasks do this now, or whether it works on my phone.

Scroll-away moments:
- "You can wait hours in its waiting room." The car shop section runs long before it reaches the point.
- "It's Google's agent, rolling out free." It's a quick tag line with no explanation of what an agent is.
- "So, what we learned: like a waiting room, you once waited in silence; like a dropped-off car..." It repeats what I just heard.

### The 3 questions

Q1: Why was asking an assistant to act like sitting in a car shop's waiting room?
Answer: Because, according to Google, you used to ask an assistant to do something and then had to wait with nothing happening, one job at a time, just like sitting in the waiting room until your car is done.

Q2: What changes for your jobs when you hang up on Gemini Live, and how do you find out about them?
Answer: Nothing is cancelled. The jobs keep running after you hang up. You get a notification when they're ready, or when one needs you, such as a drafted email you still have to send.

Q3: How does Gemini Live work through the three jobs in Google's example, and what are they?
Answer: It works on them all at once, together, instead of one after another. The three jobs are a dinner spot, an email reply and a reminder.

## Critic (round 1)

G0: `viewer.md` holds only spoken lines and plain picture descriptions (no notes, ids, rows or shot numbers); its "Spoken" section is byte-identical to `film/script.txt` (diff empty). Style A. Graded.
Word budget: style A, 120-125, at most 5% over (131). `wc -w film/script.txt` = 125. The fixes below net +6, to 131 (checked by `wc -w` on the fixed draft); "you" in line 1, "Gemini Live" as the first words, "So, what we learned:" and the close are untouched.

| # | Check | Result | Notes |
|---|---|---|---|
| G0 | viewer.md clean, matches script | pass | |
| G1 | Main idea is an insight | **must-fix** (M1) | 22 words, a belief, no absolute word; but its subject is the category ("asking an assistant to act"), with Gemini Live only in a "With ..." phrase (L68). |
| G2 | Deepest true idea | pass | Rows 11/12 ("designed to first ask for your permission") are already carried as "or need you"; rows 2/3 (parallel) carried by Q3. No deeper idea fits 60 s. |
| G3 | The student got it | pass (re-tick after fixes) | Student's main idea matches the core claim; Q1, Q2, Q3 answered. Every key part has a spoken line today. Keys quoting line 1 and line 3 must be re-pasted after M2/M4. |
| G4 | Questions worth asking | **must-fix** (M8) | Q2's key holds the story part ("like 'Or drop your car off; the shop texts you when it's ready.'") but Q2 never asks for it; the student gave no story part (L60). |
| G5 | Shown, not asserted | pass | Q1: item 6 and items 9-11; Q2: item 12 against 13-14 and 7-8; Q3: item 16 against item 10. |
| G6 | Why it matters | pass (re-quote after fixes) | Every sentence is a quoted spoken line; it opens with one. After M2 its line 1 quote is stale and must be re-pasted. |
| G7 | Misconception | **must-fix** (M3) | Belief said and corrected, but the correction's subject is a pronoun: "Google says it doesn't; it tells you ..."; the two "it"s point at different things (hanging up, then Gemini Live), and the second reads as "hanging up tells you" (L120, L117). The Lesson check's L120 entry ("'it' = hanging up") is wrong for the second "it". |
| G8 | No faith steps | **must-fix** (M4); should-fix (S1) | M4: the before line says the old way made you wait but not what you waited for; row 1's cause, "for one step to finish", is drawn (item 10, one bar at a time) and never said (L64 2026-12-13; L60 2026-12-02: a cost only on the picture). S1: "they keep running" never says where, though row 4 gives it; the student asked "where the jobs run if my phone call is over". |
| G9 | Every line serves | **must-fix** (M2, M6) | M2: line 1 has no maker and no kind word ("Gemini Live: you hang up ..."); "It's Google's agent" waits for line 2 and opens with a pronoun; the student could not tell Gemini Live from the chatbot, nor whether "hanging up" is a call (row 17: a voice session) (L67, L14). M6: the counter "WAITING IN SILENCE · GOOGLE'S EXAMPLE" ticks 1, 2, 3 with no unit (items 10, 18); the student: "3 what? Seconds, jobs, minutes?" (L67 2026-12-13: a meter states its base or is cut). |
| G10 | True main idea | **must-fix** (M5) | The takeaway drops the product and the before product: "you once waited in silence; ... three jobs keep running after you hang up" never says on what (Gemini Live) or with what (asking an assistant); shorter than the now line it restates (L66, L100 2026-12-10). The Lesson check's L66 entry ticks it anyway. |
| G11 | Carry-over limits | **must-fix** (M7) | X1 is drawn as two parallel labels, "THE SHOP: 1 CAR" and "GEMINI LIVE: 3 JOBS AT ONCE" (item 16), not a difference under "UNLIKE THE SHOP:" (L101 2026-12-06, 2026-12-11), and its "1" is never said (L71). X2 is ticked by item 14 "against item 8", two shots apart: no story picture beside the tech's (L101 2026-12-17). `research.md` X1/X2 and the narrowing list still describe "AT THE SAME TIME" and "ASKS YOU FIRST", which `viewer.md` no longer draws (L101 2026-12-09). |
| G12 | Lessons | **must-fix** (M9) | Lesson-check entries broken by M3, M5, M7 are counted there. Own root cause: the sweep's cut list drops the old file's punctuation: "waiting room for hours Or" (draft: "hours. Or"), "says no it" (draft: "says no:"), so those greps cannot match what the old file wrote (L74 2026-12-17). |
| G13 | A story everyone knows | pass | The car shop (S1-S4) carries the before ("wait hours in its waiting room") and the now ("drop your car off; the shop texts you"), and returns in line 5 and the takeaway. |

Scroll-away moments in the body: 2 ("You can wait hours ...", "It's Google's agent ..."); not over the G9 limit, and M2 removes the second.
Student wishes not graded as fails (60 s rule; `lesson.md` leaves them out on purpose): who can use it and where ("free to whom"), whether three is a limit (card 2 says "GOOGLE'S EXAMPLE" from the first shot, and line 7 says "Google's example"), how the notification arrives.

### Must-fix

**M1 (G1, L68)**
- **What:** `lesson.md` main idea: "With Gemini Live, asking an assistant to act isn't a wait in silence anymore: your jobs keep running after you hang up." Its subject is the category, with the product in a prepositional phrase. Must-fix.
- **Fix:** replace the main idea with "Gemini Live doesn't make you wait in silence while it acts: your jobs keep running after you hang up." (19 words by `wc -w`; rows 1, 2, 3, 8). No spoken words change (net 0). Re-run `sed -n 's/^Main idea: //p' lesson.md | wc -w` in the sweep record.
- **Rule:** The main idea's grammatical subject is the product by name; a "With <product>," opener in front of a category subject does not count.

**M2 (G9, L67, L14)**
- **What:** line 1 "Gemini Live: you hang up before your three jobs finish, but they keep running." has no maker and no kind word; line 2 "It's Google's agent, rolling out free." gives them a sentence late, behind a pronoun, and "agent" alone does not say it is a voice call you hang up (row 17). Must-fix.
- **Fix:** replace line 1 and the first sentence of line 2 ("It's Google's agent, rolling out free.") with: "Gemini Live, Google's voice agent rolling out free: you hang up, but your three jobs keep running." Cut: "before", "finish,", "they", "It's", "Google's agent,", "rolling out free." (line 2's copy); added: "Google's voice agent rolling out free" in apposition, "your three jobs" moved after "but". Old 14 + 6 = 20 words, new 17: **net -3**. 17 words, one sentence (L117). Same edit: card 4 reads "GEMINI LIVE · GOOGLE'S VOICE AGENT" with the chip "ROLLING OUT FREE"; card 2's words "YOU HANG UP" stay; re-paste Q2's key and Why it matters' first quote ("you hang up, but your three jobs keep running."); update `brief.json` line 1 text, `beats.md`, `script.md`; the Lesson check's L67, L69, L115 and L59 entries re-quote "Google's voice agent". Row 14 ("an agent") and row 17 ("a voice session") support "voice agent"; never "voice assistant" (the before's word, and Google Assistant).
- **Rule:** The kind word and maker sit in apposition right after the product's name in the first spoken sentence, and the kind word says the mode the script's verbs need ("voice" when the viewer "hangs up").

**M3 (G7, L120, L117)**
- **What:** line 6, second sentence, "Google says it doesn't; it tells you when they're ready or need you." The correction's subject is "it", and the second "it" (Gemini Live) follows the first "it" (hanging up). Must-fix.
- **Fix:** replace with "Google says hanging up doesn't. Gemini Live tells you when they're ready or need you." Cut: "it" (twice), ";"; added: "hanging up", "Gemini Live", a full stop. 13 -> 15 words: **net +2** (5 and 10 words). Same edit: item 13's words "GOOGLE SAYS: HANGING UP DOESN'T"; re-paste the Misconception, Why it matters, Q2's key and the L63, L69, L120, L121 entries.
- **Rule:** A correction names the believed subject as a noun, and the sentence after it names its own doer; never two "it"s for two things.

**M4 (G8, L64, L60)**
- **What:** line 5 "Google says asking an assistant to act once meant waiting in silence, like that room." says the old way made you wait but never what you waited for; row 1's cause ("waiting in silence for one step to finish") is only drawn (item 10). Must-fix.
- **Fix:** replace line 5 with "Google says asking an assistant to act once meant waiting in silence for one step to finish, like that room." Added: "for one step to finish" (**+5**; 20 words, inside L117). Pay with the turn: cut line 2's "A car shop shows how." (-5) and change line 3 "You can wait hours in its waiting room." to "You can wait hours in a car shop's waiting room." (cut "its", add "a car shop's", +2): **net +2 for M4**. Same edit: cut card 5's words ("A CAR SHOP SHOWS HOW"; the car on the lift can open item 6); item 10's words become "ONCE MEANT WAITING IN SILENCE FOR ONE STEP TO FINISH"; re-paste Q1's key (both lines), Why it matters, and the L3, L61, L77, L100, L116, L123 entries; `lesson.md` notes that "step" is Google's word (row 1) and each bar in item 10 is one step finishing.
- **Rule:** A before line that says the old way made you wait says, in the same sentence and in the source's words, what you were waiting for.

**M5 (G10, L66, L100)**
- **What:** the takeaway "like a waiting room, you once waited in silence; like a dropped-off car, three jobs keep running after you hang up." names neither the before (asking an assistant) nor the product (Gemini Live); a viewer can take it as true of any assistant. Must-fix.
- **Fix:** replace with "So, what we learned: like a waiting room, asking an assistant once meant waiting in silence; like a dropped-off car, Gemini Live keeps three jobs running after you hang up." Cut: "you", "waited"; added: "asking an assistant", "meant", "waiting"; cut "keep" (as "three jobs keep"), added "Gemini Live keeps". 25 -> 30 words: **net +5** (the takeaway has no 20-word cap, L129). "once" stays (L100), "after you hang up" stays right after its claim (L98), story words first. Same edit: card 19 reads "LIKE A WAITING ROOM, ASKING AN ASSISTANT ONCE MEANT WAITING IN SILENCE" / "LIKE A DROPPED-OFF CAR, GEMINI LIVE KEEPS 3 JOBS RUNNING AFTER YOU HANG UP"; re-tick the L66, L98, L100, L95, L76 entries and the takeaway condition list against both clauses.
- **Rule:** The takeaway names the before and the product on their own sides, even when every earlier line already named them.

**M6 (G9, L67)**
- **What:** items 10 and 18: the counter "WAITING IN SILENCE · GOOGLE'S EXAMPLE" ticks 1, 2, 3 (and "WAITING IN SILENCE: 3") with no unit; the student could not say 3 of what. Must-fix.
- **Fix:** cut the counter from items 10 and 18; the bars filling one at a time and M4's card ("FOR ONE STEP TO FINISH") show the same. 0 spoken words (**net 0**). Same edit: the L71 entry drops "the counter's 1, 2, 3".
- **Rule:** A counter on screen states what it counts in the voice's words, or is cut when the picture already shows it.

**M7 (G11, L101, L71)**
- **What:** X1 is two parallel labels, "THE SHOP: 1 CAR" and "GEMINI LIVE: 3 JOBS AT ONCE" (item 16), with an unspoken "1"; X2 is ticked by item 14 "against item 8", with no shop picture beside the email card; `research.md` X1/X2 and its narrowing list describe cards `viewer.md` does not draw ("AT THE SAME TIME", "ASKS YOU FIRST"). Must-fix.
- **Fix:** item 16: one heading "UNLIKE THE CAR SHOP: 3 JOBS, ALL AT ONCE" over the shop with its one car on its one lift beside the three moving bars (no "1" printed). Item 14: beside the email card, small, the shop's text bubble "YOUR CAR IS READY", under "UNLIKE THE SHOP'S TEXT: READY OR NEEDS YOU". 0 spoken words (**net 0**). Same edit: `research.md` X1/X2 "How it is drawn" and the narrowing list's email card ("NEEDS YOU") match `viewer.md`; `beats.md` shots 14 and 16; the Lesson check's L71, L101 and L102 entries quote items 14 and 16 as drawn.
- **Rule:** Each analogy stop is one card that opens "UNLIKE <story thing>:" over the story's thing drawn beside the tech's, in one shot, with no number the voice doesn't say.

**M8 (G4, L60)**
- **What:** Q2's key holds the story part ("Or drop your car off; the shop texts you when it's ready.") but Q2, "What changes for your jobs when you hang up on Gemini Live, and how do you find out about them?", never asks for it. Must-fix.
- **Fix:** reword Q2 to "What changes for your jobs when you hang up on Gemini Live, how do you find out, and how is that like dropping your car off?" (`lesson.md` only; net 0 spoken). Re-paste its key after M2 and M3.
- **Rule:** A key that holds the story's part has a question that asks for the story's part.

**M9 (G12, L74)**
- **What:** the sweep record's cut list strips the old file's punctuation ("waiting room for hours Or" for "hours. Or"; "says no it" for "says no:"), so those greps cannot hit a copy of the old words. Must-fix.
- **Fix:** rebuild `sweep.py`'s cut list from a diff that keeps each span exactly as the old file wrote it, punctuation included, over every file this round edits (`film/script.txt`, `viewer.md`, `lesson.md`, `research.md`, `beats.md`, `script.md`, `brief.json`); grep each span with `-i` (one-word spans with `-w`, e.g. "its", "finish"); paste the run whole. Cut the old record first. Net 0.
- **Rule:** none (L74 already says it).

### Should-fix

**S1 (G8)**
- **What:** line 1 "but your three jobs keep running." (after M2) never says where they run; row 4: "Gemini finishes the work across your connected Google apps ... and the web". The student asked where the jobs run once the call is over. Should-fix.
- **Fix:** shortest form: "keep running in your apps." (+3 words; the narrowing list's own wording). Paired cut tried: the takeaway's "asking an assistant" -> "assistants" (-1) still leaves the script at 133, over the 131 cap (125 + 5%, the cap that binds). Make it only if the writer finds 3 body words; otherwise record the drop with this count in `lesson.md`.
- **Rule:** When a line says work goes on after the viewer leaves, say where it runs in a word or two, with its row.

### Fixed draft (all must-fixes; `wc -w` = 131)
```
Gemini Live, Google's voice agent rolling out free: you hang up, but your three jobs keep running.

You can wait hours in a car shop's waiting room.
Or drop your car off; the shop texts you when it's ready.

Google says asking an assistant to act once meant waiting in silence for one step to finish, like that room.
You'd think hanging up cancels your jobs. Google says hanging up doesn't. Gemini Live tells you when they're ready or need you.

Google's example: dinner spot, email reply, reminder, all at once.

So, what we learned: like a waiting room, asking an assistant once meant waiting in silence; like a dropped-off car, Gemini Live keeps three jobs running after you hang up.

Want more? Subscribe, and comment what we should explain next.
```
Sentence counts (split at . ? !): 17, 10, 12, 20, 7, 5, 10, 10, 30 (the takeaway), 2, 8.
