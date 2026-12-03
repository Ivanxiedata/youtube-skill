gate: fail (1 must-fix, 2 should-fix)

# Content gate, round 3 (re-gate, the last round): gemini-4-live

Critic: a fresh strong agent that did not write the episode. This is a re-gate. Inputs: `gate_round2.md` and `gate_round1.md`; the voice draft `$RUNNER_TEMP/gemini-4-live/draft.txt` (125 words by `wc -w`) diffed against `draft_r2.txt`; `viewer.md`, `lesson.md`, `research.md`, `beats.md`, `script.md`; the open `check: gate` lessons in `docs/lessons.md`; and the round-3 student's notes (`/tmp/claude-gate/gemini-4-live/student3.md`).
Spoken lines changed since round 2:
- line 3: "slow play" became "dawdling"
- line 5: "So" was cut
- line 7: "like moving a booking" became "Google says that's more reliable"
- line 8: "not over one" became "not three point eight's over one", and "like chess," was cut

The changed `viewer.md` items are 6, 9, 13, 14, 15, 16 and 17.
Word budget: style A, at most 125 spoken words. Every fix below is net 0 words, so the total stays at **125** by `wc -w`. Line 1 is unchanged: 18 spoken words, still starting "Gemini four Live, Google's voice A I,", with "to you" kept.
The writer kept "to you" and paid for round 2's M2 another way, with "So" (-1), "slow play" -> "dawdling" (-1), "like moving a booking" (-4) and "like chess," (-2). That payment is judged sound:
- None of the cuts took the noun of a counted thing (L95). The counted thing is the wait, and "starts speaking" keeps it. "Hard, multi-step requests" (line 4) still says in words what a hard request is, and the booking stays drawn as "OUR EXAMPLE".
- The chess before -> now still stands: line 3, then line 5.
- The takeaway still uses the story's words ("think long when hard").

## Student (round 3, verbatim)

## Student (round 3)

### Main idea
Google says its new voice AI, Gemini 4 Live, answers in under half a second yet can still think longer on hard requests, much like a chess player who moves fast on easy moves and slows down on hard ones.

### Ideas explained
1. Speed. Talking to a voice AI used to mean a wait before it spoke. Google says Gemini 4 Live starts speaking within half a second, where the older Gemini 3.8 took over one second. The video showed a clock starting after a caller asked "Are you open Friday?" and stopping under half a second when the robot said "Yes".
2. The old trade-off. Fast voice AIs struggled on multi-step requests, like "move my booking to Friday" (find it, check Friday, change it), and answered with "?". Smart ones made you wait in silence. In chess terms, rushing means blunders and dawdling over a simple move wastes clock time.
3. The new behaviour. A simple question gets a quick answer, like a simple chess move played at once with the clock barely moving. A hard request gets longer thinking, like a crowded position where the player pauses.
4. Who sets it. A "thinking" dial goes from low to high, and the app builder turns it, not the AI. That differs from chess, where the player decides. With it high, the booking example got "Let me check...", steps ticked off, then "Moved to Friday". Google says that is more reliable.

### Can't explain / taken on faith / scroll away
- "Within half a second" of what? I guessed from when I stop talking, and the clock animation suggested that, but the narration never said so.
- Does "think longer" make the first sound slower again? It said "Let me check..." right away, but that was only on screen, not explained.
- "Turn its thinking up": I don't know what that actually does inside, or what it costs (money? time?).
- "More reliable" is a bare claim: no number, no test, only "Google says".
- Who are "app builders"? I assumed developers who build apps on top of it.
- "Gemini 3.8 took over one" was spoken without a unit. I inferred seconds from the screen.
- Whether "fast" and "smart" robots are real older products or just illustrations.
- Is the chess clock comparison accurate? A chess clock counts down your total time, but a voice call has no total budget.
- Scroll-away moments: "Here's how: a chess clock." (an odd leap), "Players move fast when simple, think long when hard." (abstract, spoken before I see the board), and the recap, "So, what we learned...", which repeats the same line.

### Answers
Q1. A fast voice AI answered quickly but stumbled on hard, multi-step requests (answering "?" to "move my booking to Friday"). A smart one handled them but left you waiting in silence. That's like chess: rushing a move brings mistakes, and dawdling over a simple move wastes clock time. You were stuck picking one.

Q2. A simple question like "Are you open Friday?" now gets a spoken answer within half a second, Google says, against over one second for Gemini 3.8. That's like a chess player making an obvious move at once, with the clock barely moving.

Q3. A hard request gets more thinking because the thinking dial is turned from low to high. The app builder sets it, not Gemini, unlike chess where the player decides. Google says this gets you a more reliable result (the booking moved to Friday after the steps were checked). That's like a hard chess position, where the player thinks long with the clock running.

## Round-2 fails, re-checked

| Round 2 | Now | Evidence |
|---|---|---|
| M1 (the takeaway's "not over one" had no base) | **met** | The writer took round 2's second route and kept the number. Line 8 now reads "Google says it starts speaking within half a second, not 3.8's over one, and can think long when hard." "3.8's" points back to line 6's "Gemini 3.8", which names the version with its number (L67). The student wrote "against over one second for Gemini 3.8". Card 16 now has "GEMINI 3.8 LIVE: OVER 1 SECOND · GOOGLE'S NUMBERS", and item 15's BEFORE bar has "GEMINI 3.8 LIVE". "over one" still has no spoken unit; that is S1. |
| M2 (the speed win never said the result was as good or better) | **met** | Line 7 now reads "App builders can turn its thinking up for hard requests; Google says that's more reliable." The claim is credited (L69) and uses row 3's own word ("more reliable task completion"). Item 14 adds the tag "MORE RELIABLE · GOOGLE", which is said aloud. Q3 is widened ("what does Google say that gets you"), and its key has the line. The student answered it: "Google says this gets you a more reliable result". The student also wrote "'More reliable' is a bare claim: no number, no test". That repeats the spoken claim correctly and then wishes for the proof. The 79.6% vs 65.1% Tau Voice v2 line needs about 15 words, and the script is at the cap, so the wish rule applies. The speed line itself (line 6) makes no quality claim, and no row says quality at the fast setting, so L93 is met on the thinking line. |
| M3 (stale L77 quote; inaccurate grep note) | **met, but see S2** | The L77 entry now quotes "struggles on hard, multi-step requests", "keep you waiting" and "Gemini 3.8 took over one", all spoken. Every spoken quote in the Lesson check is now in the current lines: I checked each one against `viewer.md` by script. The rewritten grep note is still incomplete; that is S2. |
| S1 (the analogy's limit read as a likeness) | **met** | Item 13 now reads "UNLIKE CHESS: THE APP SETS IT, NOT GEMINI", with a chess player's hand on his own clock, crossed through. The student read it as a limit: "the app builder turns it, not the AI. That differs from chess, where the player decides." The label's wording is not round 2's word for word, but it says the same thing. Its only claim the voice doesn't speak is the round-2 fix's own "not Gemini". `research.md`'s first "where it stops" row still quotes the old label; see S2. |

Round 1's fails all stay met (see `gate_round2.md`). The student again wrote "'Within half a second' of what?" but answered it correctly from items 2 and 11 ("I guessed from when I stop talking"), so round 1's S1 stays met.

## G0-G13

| # | Result | Evidence |
|---|---|---|
| G0 | pass | `viewer.md` holds only the spoken script, then the on-screen words and pictures. I applied the voice spellings ("four", "A I", "three point eight") to its 9 spoken lines and diffed them against `draft.txt`: no difference. `script.md` matches too. The draft is 125 words by `wc -w`, and line 1 is 18 words. |
| G1 | pass | Main idea: "A voice AI needn't pick quick or smart: simple turns can start within half a second, and hard ones can get more thinking." It is **23** words by `wc -w`, not the 22 that `lesson.md` states (M1). It is an insight (the forced choice ends), not a headline or a mechanism. It has no absolute word or superlative, and "can" carries the optional, app-set level (rows 3-5). |
| G2 | pass | Rows 4, 6 and 8 support the deepest idea that fits: speed and smarts stop being a choice of model and become a setting per kind of turn. "needn't pick quick or smart" says it. The "done, but not yet" gap (high thinking is optional and set by the app, rows 3-5) is the main idea's "can". |
| G3 | pass (should-fix S1) | **Main idea:** the student's "answers in under half a second yet can still think longer on hard requests" matches. Elsewhere it says "starts speaking within half a second".<br>**Keys:** I re-ticked every key part against the current spoken lines.<br>Q1: "struggles on hard, multi-step requests" (line 4), "smart ones keep you waiting" (line 4), "Rushing brings mistakes" (line 3), "dawdling on simple moves wastes time" (line 3). The student gave all four.<br>Q2: "starts speaking within half a second; Gemini 3.8 took over one" (line 6), "Players move fast when simple" (line 5). The student gave both.<br>Q3: "App builders can turn its thinking up for hard requests; Google says that's more reliable" (line 7), "think long when hard" (line 5). The student gave all of it: who sets it, what it gets you, the hard position.<br>**Faith marks:** the student marks no key part as taken on faith. "More reliable is a bare claim" and "what it does inside / what it costs" are wishes (see M2 above).<br>**Should-fix:** "Gemini 3.8 took over one" with no spoken unit (the student inferred seconds from the screen) is a number without its unit: S1. |
| G4 | pass | Q1 asks why, plus the chess part (rushing or dawdling). Q2 asks what changes, plus the simple move. Q3 asks how, who sets it, what Google says it gets you, and the hard position. Each asks for every part of its key. |
| G5 | pass | Every question has a contrast that works. Q1: "RUSHED: MISTAKE" and "TIME WASTED" against "SIMPLE: FAST" (items 5, 6, 9), and the FAST robot's "?" against "MOVED TO FRIDAY" (items 7, 14). Q2: the two bars, "OVER 1 SECOND" against "UNDER HALF A SECOND" (item 12). Q3: the dial turned from low to high, then the three steps ticked and "MORE RELIABLE · GOOGLE" (items 13-14). |
| G6 | pass | Why it matters quotes lines 4, 6 and 7 word for word, with their rows; I checked each against the current lines. Every part is spoken and says what changes. |
| G7 | pass | The wrong belief is said aloud: "smart ones keep you waiting" (line 4). It is corrected by "starts speaking within half a second" and "turn its thinking up for hard requests". It is worded as the wait, the step the main idea changes (L89). |
| G8 | pass | **Line 7** now gives what turning the thinking up gets you ("Google says that's more reliable"), credited.<br>**Line 5** lost its "So", but the reasons for "move fast when simple, think long when hard" are still spoken in the story's before (line 3), and the student linked them ("rushing means blunders and dawdling over a simple move wastes clock time"). The Lesson check's L64 entry misdescribes where that reason sits (S2).<br>**Credit:** every maker's result line says "Google says", the takeaway included. |
| G9 | pass | **Changed lines:** "dawdling" is a plain word, and "simple" stays the one word for the simple move or turn. "more reliable" has its other side in the same sentence (thinking turned up, against not). Every number on screen is said. Line 1 is unchanged, with the kind word and maker as an apposition.<br>**Takeaway** (25 words, not over the cap): it compares the two models' first-word waits in one "X, not Y's Z" phrase. That is one measure with two sides, not the L81 case (three or more numbers in one breath). The student followed it.<br>**Scroll-away moments in the body:** two (line 5 and the recap; "Here's how: a chess clock." is the turn, which is exempt). That is not more than 2. |
| G10 | pass | **Takeaway:** "Google says it starts speaking within half a second, not 3.8's over one, and can think long when hard." It credits the maker (L66, L69). It keeps "starts speaking", the first-words condition (narrowing 1). It names both sides' bases ("it" = Gemini 4 Live, "3.8's"). It keeps "can", the optional, app-set level (narrowing 3-4).<br>**Unit:** the unit, seconds, is said in the same phrase ("half a second ... over one"). Spoken without its unit, "over one" is S1, not a G10 fail.<br>**Cards:** card 16 ("STARTS SPEAKING WITHIN HALF A SECOND", "GEMINI 3.8 LIVE: OVER 1 SECOND · GOOGLE'S NUMBERS") and card 17 ("CAN THINK LONG WHEN HARD") match it.<br>**Main idea:** it claims no more than rows 2-5. |
| G11 | pass | Item 13's limit now reads as a limit (see S1 above). The other "where it stops" rows are drawn: the single clock face starting from zero after each turn (items 2, 11), seconds on the bars (item 12), "LET ME CHECK..." at once (item 14), and the robot. The student's "a voice call has no total budget" shows it saw the limit, not a false carry-over. |
| G12 | **fail (must-fix M1)** | **L74 (repeated, 2026-11-27 and 2026-12-01):** "every count of one sentence (the main idea's note, the Lesson check's L58 entry) states one number by `wc -w`". `lesson.md` says "(22 words by `wc -w`)" under the main idea, and its L58 entry says "22 words by `wc -w`". `wc -w` gives **23** (M1).<br>**Spoken quotes:** every spoken quote in the Lesson check, the keys, Why it matters and the Misconception is in the current lines.<br>**Should-fix S2:** the grep note, the L64 entry's position claim and `research.md`'s stale label.<br>**Other open lessons:** L93 is met (line 7). L95 is met (no counted noun cut). L101 is met. L46 is met (line 1 has 18 words). L14 and L67 are met (line 1 unchanged). |
| G13 | pass | The chess clock is a story everyone knows (S1-S5), and its mechanism (time per move matched to difficulty) matches the tech's (row 4). The before is in the story's words (line 3), and the now is line 5. The takeaway keeps the story's words ("think long when hard"), and card 16 keeps the small chess clock. Dropping "like chess," leaves no story word first said in the takeaway. |

## Fails

### M1 (must-fix): the main idea's word count is wrong (G12, L74 repeated)
- **What:** `lesson.md` states the main idea is "22 words by `wc -w`" twice: in the note under it, and in the Lesson check's L58 entry ("L58 (belief, at most 25 words, no who/when/how many): 22 words by `wc -w`"). `echo "A voice AI needn't pick quick or smart: simple turns can start within half a second, and hard ones can get more thinking." | wc -w` gives **23**. L74's 2026-12-01 repeat (claude-data-certified-queries, whose round 3 failed on bookkeeping alone) names exactly this case. Round 2's critic repeated the wrong count, which is how it survived.
- **Fix (0 spoken words, `lesson.md` only):** Change "(22 words by `wc -w`)" to "(23 words by `wc -w`)" under the main idea, and change the L58 entry to "23 words by `wc -w`". The main idea's wording stays as it is (23 is within the 25 cap). Before handing on, run `wc -w` on every "(N words)" and "N + N = N" in `lesson.md` and `beats.md` again. I checked `beats.md`'s word table (18, 5, 9 + 16, 9 + 18 + 15, 25, 10 = 125), and it is right.
- **Rule:** none (L74 already says it: recount every stated count with `wc -w` after every round, and never copy a count from an earlier round's notes, including the critic's).

### S1 (should-fix): "over one" is never said with its unit (G3, G9)
- **What:** Line 6 says "Gemini 3.8 took over one." The takeaway says "not 3.8's over one". The voice never says "second" after "one". The student: "'Gemini 3.8 took over one' was spoken without a unit. I inferred seconds from the screen." Google's own words are "from over a second" (row 2).
- **Fix (net 0):** Replace line 6's second clause "Gemini 3.8 took over one." (7 spoken words) with "Gemini 3.8, over a second." (7 spoken words, Google's own "over a second"). Line 6 stays 18 words, and the takeaway's "not 3.8's over one" then has its unit from line 6. In the same edit, re-quote line 6 everywhere `lesson.md` quotes it: Why it matters, Q2's key, the counted example, L60, L62, L66's base note, L71, L77 and L100 (with "took" gone, L100's past-tense note changes). Do the same in `beats.md` shot 12 and its word table, and in `script.md`. Re-time line 6 in a draft voicing.
  - The other way, if the verb should stay: "Gemini 3.8 took over a second." (+1). Pay for it with line 2: "Here's how: a chess clock." becomes "Picture a chess clock." (-1). Two students read "Here's how" as promising a mechanism. Hook craft is the judge's, so this is only an option.
- **Rule:** When a before -> after pair elides the unit on one side ("half a second ... over one"), say the unit on that side once, in the maker's own words ("over a second").

### S2 (should-fix): bookkeeping left behind by the round-2 fixes (G12, L74; G11 carry-over)
- **What:** Three places are out of step with the current files.
  - (a) The Lesson check's grep note says "the only hits" for the cut words are `beats.md` lines 23-25 and the new label "UNLIKE CHESS". A case-insensitive grep finds two more:
    - `beats.md` line 7, "so players move fast when it's simple" (round 2's cut "So players")
    - `lesson.md` line 13, Q1's key "in chess, rushing brings mistakes" (round 1's cut "In chess, rushing"; the key part itself, "Rushing brings mistakes", is spoken, so this is a framing word, not a stale key part)
  - (b) The L64 entry says "line 3 'Rushing brings mistakes' right before line 5". Line 4 sits between them, and line 5 no longer opens with "So".
  - (c) `research.md`'s first "Where the analogy stops" row still says the picture is "A PLAYER SETS HIS OWN TIME". Round 2's S1 fix named `research.md` too, and item 13 now reads "UNLIKE CHESS: THE APP SETS IT, NOT GEMINI".
- **Fix (0 spoken words):**
  - (a) In `beats.md` line 7, change "; so players move fast when it's simple and think long when it's hard" to "; players move fast when it's simple and think long when it's hard". In `lesson.md`'s Q1 answer, change "in chess, rushing brings mistakes and dawdling ..." to "and in the chess clock story, rushing brings mistakes and dawdling ...". Then rerun the grep with `-i` and name each remaining hit by file, line and phrase.
  - (b) Rewrite the L64 entry: "why think long when hard: the story's before, line 3 'Rushing brings mistakes; dawdling on simple moves wastes time.', two lines before line 5's 'Players move fast when simple, think long when hard.'"
  - (c) In `research.md`, replace "A PLAYER SETS HIS OWN TIME" with "UNLIKE CHESS: THE APP SETS IT, NOT GEMINI" (a chess player's hand on his own clock, crossed through).
- **Rule:** none (L74 already says it: grep case-insensitively, and re-quote every file a fix names, `research.md` included).

Round 3 is the last allowed round, so the owner decides. The script and `viewer.md` teach: the student got the main idea and every part of every key, and no spoken line needs a must-fix change. The one must-fix is a 0-word count correction in `lesson.md`.
