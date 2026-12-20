gate: fail (4 must-fix, 1 should-fix)

## Student (round 3)

### 1. Main idea
Gemini Live, Google's voice assistant, can keep working on several tasks after you hang up and then tell you when they're done, instead of making you wait on the call while it does one step at a time.

### 2. Ideas, explained to a friend
- Old way of asking an assistant to act: you had to stay on the line in silence while it finished one step, then the next. The video compared this to sitting in a car shop's waiting room for hours, watching the clock.
- New way with Gemini Live: you hang up and the jobs keep running. It tells you when they're ready or when one needs you. That's like dropping your car off and getting a text when it's ready.
- Google's example was three jobs at once: finding a dinner spot, replying to an email, and setting a reminder. The email reply was drafted but waiting for me to press send ("NEEDS YOU"). The car shop only handles one car on one lift, whereas these three jobs run together.

### 3. Confusions, faith claims, scroll-away moments
Can't explain / unclear:
- "Voice agent": how is it different from a regular voice assistant?
- "Rolling out free": free to whom, where, and when? Is there a catch?
- "A one step to finish": what counts as a "step"? The video doesn't say what the steps were.
- How does it "tell you"? A notification? A call back? Only the picture of a notification hints at it.
- "Ready or needs you": what does "needs you" cover beyond sending an email?

Taken on faith:
- "Google says hanging up doesn't [cancel your jobs]." I'm told, with no demo or reason for how it works when the phone is off the call.
- "Google says asking an assistant to act once meant waiting in silence": which assistants? Is this true of Google's own earlier version or of all of them?
- That all three jobs really finish in parallel and correctly.

Scroll-away moments:
- "Wait hours in the waiting room." Exaggerated, and the car analogy runs long before I know what the video is about.
- "So, what we learned: like a waiting room, asking an assistant to act once meant waiting in silence; like a dropped-off car, Gemini Live keeps three jobs running after you hang up." Repeats what I just heard, and it's long to say aloud.
- "Want more? Subscribe, and comment what we should explain next."

### The 3 questions
Q1: Why was asking an assistant to act like sitting in the shop's waiting room?
A: Because, per Google, asking an assistant to do something used to mean you waited in silence, stuck on the call, while it finished one step before it could move to the next. In the waiting room you just sit and watch the clock until your car is done, and you can't leave.

Q2: What changes for your jobs when you hang up on Gemini Live, how do you find out, and how is that like dropping your car off?
A: Nothing is cancelled. Your jobs keep running after you hang up. You find out when Gemini Live tells you that they're ready or that one needs you (a notification). It's like dropping your car off: you leave, go about your day, and the shop texts you when it's ready. The video added that, unlike the shop, which has one car on one lift, Gemini Live does several jobs at once.

Q3: How does Gemini Live work through the three jobs in Google's example, and what are they?
A: It works on all three at the same time rather than one after another. The jobs are a dinner spot, an email reply and a reminder.

## Critic (round 3, re-gate, the last round)

G0: `viewer.md` holds only the spoken lines and plain picture descriptions. Its "Spoken" section matches `film/script.txt` line for line (`diff` of the two with blank lines dropped prints nothing). Style A. Graded.
Word budget: style A, 120-125, at most 5% over (131). `wc -w film/script.txt` = 131. The fixes below net 0 together. The fixed draft at the bottom runs `wc -w` = 131. These stay untouched: "you" in line 1, "Gemini Live" as the first words, the turn "Your car shows how.", "So, what we learned:" and the close.

Round 2 fails, re-checked:
| Round 2 | Now | Notes |
|---|---|---|
| M1 (G10, L66: "to act") | fixed | Line 5: "Google says asking an assistant to act once meant waiting in silence for one step to finish, like that room." Takeaway: "asking an assistant to act once meant waiting in silence;". Cards 9 and 19 match. Q1 reads "Why was asking an assistant to act like sitting in the shop's waiting room?" The payments in lines 3 and 4 are applied as written. |
| M2 (G9, L76: cards after a payment) | fixed | Card 6 is "WAIT HOURS IN THE WAITING ROOM", card 7 "DROP IT OFF" (car on the lift behind the counter), card 8 "THE SHOP TEXTS", card 16 "UNLIKE THE SHOP: 3 JOBS, ALL AT ONCE". Every card now reads against the current voice. |
| M3 (G12, L74: cut list) | **not fixed** (new M3) | Spans are now exact. But `cutlist.py` added three filters: a removed word is dropped when it "still appears anywhere in the current file"; note files give no single words; note-file spans under 3 words are dropped. Because of the first filter, the removed "you" of line 4 ("texts you when") was never grepped, and two stale lines survived (see M3). |
| S1 (G9: "drop it off" after "the waiting room") | still open | Not taken, and the drop record names the cuts tried (`lesson.md` Gate history, round 2). The round-3 student did read "it" as the car ("dropping your car off"). Kept as S1. |
| S2 (G10 bookkeeping: narrowing list) | fixed | `research.md` narrowing item 1 now reads "line 1 and card 2 say 'rolling out free'". M1 below changes it again. |
| S3 (G8: where the jobs run; round 1 S1) | **open three rounds -> must-fix** (new M1) | This was dropped in round 1 and again in round 2. L92 says "a should-fix open three rounds is paid for by any line outside the brand's fixed words". The round-3 student took it on faith for the third time: "'Google says hanging up doesn't [cancel your jobs].' I'm told, with no demo or reason for how it works when the phone is off the call." |

| # | Check | Result | Notes |
|---|---|---|---|
| G0 | viewer.md clean, matches script | pass | |
| G1 | Main idea is an insight | pass | "Gemini Live doesn't make you wait in silence while it acts: your jobs keep running after you hang up." `wc -w` = 19. The subject is the product (L68). It states a belief, not a headline or a mechanism, and has no absolute word. No fix this round adds a word to it. |
| G2 | Deepest true idea | pass | Row 14 (from "an assistant that answers questions" to "an agent that gets things done") restates the same idea. Rows 11/12 (designed to ask first) come through "or need you" and item 14. Rows 2/3 (in parallel) come through line 7 and item 16. Row 4 (where the work runs) is not deeper, it is a reason (M1). "Rolling out" (rows 7, 8) is availability, not a "done, but not yet" insight. Nothing deeper fits 60 s. |
| G3 | The student got it | **must-fix** (M1) | The main idea matches `lesson.md`'s. Q1, Q2 (story part included) and Q3 are answered in full. Every key part has a spoken line today: re-ticked, see below. But the student marks Q2's "Google says hanging up doesn't" as taken on faith ("no ... reason for how it works when the phone is off the call"). The video speaks no reason, so the wish rule does not apply. Row 4 gives the reason, and it is the round-1/2 should-fix that L92 now makes a must-fix: M1. |
| G4 | Questions worth asking | **must-fix** (M2) | Q2 asks "What changes for your jobs when you hang up". Its answer is "nothing: hanging up doesn't [cancel], they keep running", and the student's first words are "Nothing is cancelled." That is L118's case (an "it stays" answer asked as "what changes"). Q1 is a why question that asks for the story part. Q3 asks how and what they are. |
| G5 | Shown, not asserted | pass | Q1: items 6, 9-11. Q2: items 3-4 and 13-14 against item 12. Q3: item 16 against item 10. After M1, item 4 must show the jobs in your apps (see M1). |
| G6 | Why it matters | pass (re-paste after M1) | Every sentence is a quoted spoken line, and it opens with line 5. M1 changes line 1, so its quote is re-pasted. |
| G7 | Misconception | pass | "You'd think hanging up cancels your jobs. Google says hanging up doesn't." The believed subject is a noun and is kept; the correction is no wider than row 5. |
| G8 | No faith steps | **must-fix** (M1) | `like` + 6 words: "like that room." ends line 5. "like a waiting room, asking an assistant to act once meant waiting" shares "waiting". "like a dropped-off car, Gemini Live keeps three jobs running" shares "goes on after you leave". These are OK. The gap is "hanging up doesn't" with no word on where the jobs run (row 4), open three rounds (L92). |
| G9 | Every line serves | **must-fix** (part of M1); should-fix (S1) | Students 2 and 3 both list "rolling out free: free for whom, where, when? Is there a catch?" "Rolling out" is a status said without what it means (L67, 2026-12-11: "a status ('in preview') is glossed where it is said"). A gloss does not fit, and package.md description line 1 already says it in full. M1's rewrite of line 1 moves it there. Two scroll-away moments in the body ("Wait hours ...", which is the story's before). The takeaway and the close are exempt. |
| G10 | True main idea | **must-fix** (M4) | The takeaway's before side, "asking an assistant to act once meant waiting in silence;", restates Google's claim about every assistant as plain fact. Line 5 credits it ("Google says"); the takeaway does not. L66 says "a takeaway restating the maker's result credits it", and L69 says "every line stating the maker's result names the maker ..., the takeaway too". `research.md` supports this sentence only as Google's claim (row 1), and the student asks "which assistants? ... all of them?" The now side keeps "Gemini Live", "after you hang up" right after its claim (L98), and "once" (L100). It is row 5's documented behaviour, so it needs no credit. Card 19 is the spoken takeaway word for word. |
| G11 | Carry-over limits | pass | X1 (item 16) and X2 (item 14) are each drawn as a difference in one shot, and both sides differ there (L101). "In your apps" (M1) adds no false carry-over: the shop works on your car in its own place too. |
| G12 | Lessons | **must-fix** (M3) | M1 (L92, L67), M2 (L118) and M4 (L66, L69) are counted in their own rows. Own root cause: the sweep (L74, L76). |
| G13 | A story everyone knows | pass | The car shop carries the before ("Wait hours in the waiting room.") and the now ("Or drop it off; the shop texts when it's ready."), and returns in line 5 ("like that room") and the takeaway. |

Key re-tick (every key of every question, quoted from `film/script.txt` as it is now):
- Q1: "Google says asking an assistant to act once meant waiting in silence for one step to finish, like that room." spoken (line 5). "Wait hours in the waiting room." spoken (line 3).
- Q2: "you hang up, but your three jobs keep running." spoken (line 1). "Google says hanging up doesn't." spoken (line 6). "Gemini Live tells you when they're ready or need you." spoken (line 6). "Or drop it off; the shop texts when it's ready." spoken (line 4). After M1, the first and last change (see M1).
- Q3: "Google's example: dinner spot, email reply, reminder, all at once." spoken (line 7).

Sweep record, judged against L74 (the brief asked): **it does not meet L74.** L74 says "every removed span goes in whole and every removed word alone" (2026-12-14). It also says: "feeds every span the diff prints whole into its cut list (never a hand-picked subset)" (2026-12-16), with "no `grep -v` filter" (2026-12-17). `cutlist.py` breaks this three ways:
- it drops any removed word "when that word no longer appears anywhere in the current file", the inverse of a `grep -v`;
- it emits single words only from `film/script.txt` and `viewer.md`;
- it drops note-file spans under 3 words.
The reason given ("30" and "-1" would hit the film's code) is noise, not an exemption. L74's answer to noise is a per-line allowed hit with its own reason (2026-12-19), and `grep -rinwF -- -1 .` gives 24 lines, `30` gives 27. The filter did real harm. The word "you" was cut from line 4 in round 2 and never grepped, and two live lines still quote the old line 4 (M3). Also, the record pastes the `cutlist.py` command but not the `sweep.py` command that ran it (L74, 2026-12-19: "`cutlist`/`sweep` commands are pasted as run").

### Must-fix

**M1 (G8, G3, G9; L92, L64, L67)**
- **What:** row 4 says where the jobs run once the call ends: "Gemini finishes the work across your connected Google apps (like Gmail, Calendar, Drive, Docs, and Sheets) and the web". No line says it, so "Google says hanging up doesn't" has no reason. Three students in a row took it on faith. It was a should-fix in rounds 1 and 2 and was dropped both times for the 131 cap, so L92 now makes it a must-fix: "a should-fix open three rounds is paid for by any line outside the brand's fixed words". A second problem sits in the same line. "Rolling out free" is a status with no gloss (L67, 2026-12-11), and students 2 and 3 both asked "free for whom, where, when?" The round-2 drop record says "rolling out" is kept because "row 8 and the narrowing list require" it. Row 8 is availability, which the round-2 critic already ruled is not a takeaway condition. The narrowing list is the episode's own note, and L92 says "a reason a lesson voids is no record". The description (package.md line 1) already says "rolling out free on Android and iOS since December 14, 2026".
- **Fix:** one rewrite of line 1.
  - Line 1: "Gemini Live, Google's voice agent rolling out free: you hang up, but your three jobs keep running." -> "Gemini Live, Google's voice agent: you hang up, but three jobs keep running in your apps."
  - Cut "rolling out free" (**-3**). Cut "your" before "three jobs" (**-1**), because "in your apps" now carries the owner and "your ... your" in one clause is avoided. Added "in your apps" (**+3**), the narrowing list's own form ("say 'your connected apps' or 'your apps'"). **Net -1.** Line 1 is 16 words, and "you" moves to word 6.
  - None of the cut words is "you", the topic's name, the kind word "Google's voice agent" (L67, L108) or the turn (L128).
  - Same edit, pictures: card 2 loses the chip "ROLLING OUT FREE". Item 4's words become "3 JOBS KEEP RUNNING IN YOUR APPS". Each job card's bar sits on its own app window, drawn with its contents but no app names: a map pin for the dinner spot, a mail window for the email reply, a calendar grid for the reminder. "Your apps" is then seen, not only labelled (L103, L124).
  - Same edit, bookkeeping:
    - `research.md` narrowing item 1 becomes: "'rolling out' from 2026-12-14, free, on Android and iOS (rows 7, 8): in the description only (gate round 3: a status with no gloss, L67)."
    - `lesson.md`: Q2's key re-pastes line 1. Why it matters re-pastes line 1 whole. The L59 entry becomes "n/a in the voice: availability ('rolling out', rows 7, 8) is in the description". Re-tick the L66, L67, L71, L76 and L114 entries against the new line 1. Rewrite "What we leave out" (the where-it-runs bullet goes; add a bullet for "rolling out free" in the description).
    - `beats.md` rows 1-2, the hooks section (line 35's "you is word 8", line 39) and shots 2 and 4. `brief.json` line 15. `script.md` line 6.
    - `hookscore.py` re-scores line 1 (workflow step 3).
- **Rule:** When a line says work goes on after the viewer leaves, say in a word or two where it runs, with its row, in the first draft. A status word ("rolling out") is glossed where it is said or moved to the description.

**M2 (G4, L118)**
- **What:** Q2 is "What changes for your jobs when you hang up on Gemini Live, how do you find out, and how is that like dropping your car off?" Its answer is that nothing changes for the jobs: hanging up doesn't cancel them, and they keep running. The student answered "Nothing is cancelled." L118 (2026-12-19): "a question whose answer is 'none', 'they don't count' or 'it stays' asks 'how much' or 'how well'; the critic reads the question's words, never the L118 tick." `lesson.md`'s L118 entry says "n/a, no answer is 'it stays'", which is wrong.
- **Fix:** Q2 becomes "How do your jobs keep running after you hang up on Gemini Live, how do you find out, and how is that like dropping your car off?" Its key, pasted from the fixed script:
  - "you hang up, but three jobs keep running in your apps."
  - "Google says hanging up doesn't."
  - "Gemini Live tells you when they're ready or need you."
  - "Or drop it off; the shop texts when ready."

  This pairs with M1's key edit in the same edit (L60, 2026-12-18), and the key holds no takeaway line (L60, 2026-12-12). The L118 entry quotes Q2's new words. 0 spoken words (**net 0**).
- **Rule:** none (L118 already says it).

**M3 (G12, L74, L76)**
- **What:** the cut list's filters (above) hid a round-2 cut, and two live lines still say the old line 4 "the shop texts you when it's ready":
  - `beats.md:60`, shot 8's voice column: `"the shop texts you when it's ready." (4)`, a quote of the voice that the voice no longer says;
  - `research.md:47`, "How the story carries": "the shop texts you when it's ready (S3, S4)". L76 (2026-12-19) says a word swap is grepped in `research.md` summaries in the same edit.

  The `sweep.py` command itself is not pasted in the record. Must-fix.
- **Fix:**
  - `cutlist.py`: delete the `span not in bset` and `w not in bwords` filters, the `spoken`-only rule for single words and the `>= 3` rule for note-file spans. For every edited file, emit every removed span exactly as the old file wrote it and every removed word alone.
  - `sweep.py`: print its own command line first. Grep multi-word spans with `grep -rinF` and single words with `grep -rinwF`, over the whole folder, pasted as run. Each allowed hit gets a reason written for that line; numbers in the film's code are allowed hits line by line.
  - Rewrite `beats.md:60` to `"the shop texts when ready." (4)` and `research.md:47` to "the shop texts when it's ready", both as M4's line-4 payment leaves them: "when ready" in the quote of the voice, the plain summary free to keep "it's".
  - The round-3 cut list must also cover these removed words, each alone: "rolling out free", "free", "rolling", "out", "your", "it's", "silence;", "ROLLING OUT FREE", "YOUR 3 JOBS KEEP RUNNING". Grep `lesson.md`, `beats.md`, `research.md`, `brief.json`, `script.md` and `package.md` for each.
  - Delete the old record before the run. Net 0.
- **Rule:** A cut list never drops a removed word because the word still appears elsewhere in the file; that is exactly where a stale quote hides.

**M4 (G10, L66, L69)**
- **What:** the takeaway's before side, "like a waiting room, asking an assistant to act once meant waiting in silence;", states Google's claim about all assistants as fact, while line 5 credits it ("Google says"). `research.md` row 1 supports it only as Google's words. L66 says "a takeaway restating the maker's result credits it", and L69 says "every line stating the maker's result names the maker ..., the takeaway too". The student's doubt ("which assistants? ... all of them?") lands on exactly this claim. Must-fix (G10 runs in full).
- **Fix:**
  - Takeaway: "asking an assistant to act once meant waiting in silence;" -> "asking an assistant to act once meant waiting in silence, Google says;". Added ", Google says" (**+2**) after the claim it credits, never at the front (L66, 2026-12-13). The takeaway is 34 words, with no 20-word cap (L129).
  - Payment, line 4 (body, L128): "Or drop it off; the shop texts when it's ready." -> "Or drop it off; the shop texts when ready." Cut "it's" (**-1**). The purpose clause "when ready" stays (L64, 2026-12-16), and card 8 "THE SHOP TEXTS" is unchanged.
  - With M1's net -1, the round nets **0** (131).
  - Same edit: card 19's first line becomes "LIKE A WAITING ROOM, ASKING AN ASSISTANT TO ACT ONCE MEANT WAITING IN SILENCE, GOOGLE SAYS" (L66, 2026-12-17: the card carries the credit in the same place).
  - Same edit, bookkeeping:
    - `beats.md` rows 4 and 8, shots 8, 18 and 19;
    - `brief.json` lines 40 and 100;
    - `script.md`;
    - `research.md` lines 37, 46 and 47;
    - `lesson.md` Q2's key, the L3, L64, L66, L69, L98 and L100 entries, and the takeaway condition list.
  - Read for second meaning (L98): "waiting in silence, Google says; like a dropped-off car" puts the credit right after its claim, and the story words still open the now side.
- **Rule:** The takeaway credits every maker's claim the body credits, on both sides, spoken and on its card.

### Should-fix

**S1 (G9, carried from round 2)**
- **What:** "Or drop it off;" follows "the waiting room", so "it" points back to "Your car" two sentences up, held only by the picture (item 7's car on the lift). The round-3 student got it right.
- **Fix:** shortest form: "drop it off" -> "drop your car off" (**+1**), with card 7 back to "DROP YOUR CAR OFF". Cuts tried for it this round:
  - line 1 "but" (-1): the line's only contrast word before "Google says hanging up doesn't";
  - takeaway "three" (-1): the counted example in the conclusion (L32, L129);
  - line 4 "Or" (-1): the two story ways would be heard as two steps.

  The cap that binds is 131 (125 + 5%), already spent by M1 and M4. The takeaway has no 20-word cap (L129), so the takeaway is not the reason. Open two rounds, so L92's three-round payment does not apply yet. Record the drop in `lesson.md` with this count.
- **Rule:** A word payment that turns a noun into "it" checks which noun the line just before now ends on.

### Fixed draft (M1, M4; `wc -w` = 131)
```
Gemini Live, Google's voice agent: you hang up, but three jobs keep running in your apps.
Your car shows how.

Wait hours in the waiting room.
Or drop it off; the shop texts when ready.

Google says asking an assistant to act once meant waiting in silence for one step to finish, like that room.
You'd think hanging up cancels your jobs. Google says hanging up doesn't. Gemini Live tells you when they're ready or need you.

Google's example: dinner spot, email reply, reminder, all at once.

So, what we learned: like a waiting room, asking an assistant to act once meant waiting in silence, Google says; like a dropped-off car, Gemini Live keeps three jobs running after you hang up.

Want more? Subscribe, and comment what we should explain next.
```
`awk 'NF{print NF}'`: 16 4 6 9 20 22 10 34 10. Sentence counts (split at . ? !): 16, 4, 6, 9, 20, 7, 5, 10, 10, 34 (the takeaway, L129), 2, 8.
Word diff against the current script: -"rolling" -"out" -"free:" (+"agent:"), -"your", +"in your apps.", -"it's", +", Google says;". Net 0.
