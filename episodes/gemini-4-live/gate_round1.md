gate: fail (6 must-fix, 2 should-fix)

# Content gate, round 1: gemini-4-live

Critic: fresh strong agent (did not write the episode). Inputs: `lesson.md`, `viewer.md`, `research.md`, `beats.md`, `package.md`, the open `check: gate` lessons in `docs/lessons.md`, the round-1 student's notes (`/tmp/claude-gate/gemini-4-live/student1.md`), and the voice draft `$RUNNER_TEMP/gemini-4-live/draft.txt` (123 words by `wc -w`; `film/script.txt` is not scaffolded yet).
Word budget: style A, 120-125 spoken words. All fixes below together come to **125** (checked with `wc -w` on the draft with every spoken fix applied): M1 +1, M2 +1, M4 +2 paid for by cutting "In chess," (-2), M3 0, M5 0, M6 0, S1 0, S2 0.

## Student (round 1)

### Main idea
Google's new voice AI, Gemini 4 Live, starts talking in under half a second but can still think longer on hard requests, like a chess player who moves fast on easy moves and slows down on hard ones.

### Ideas explained
1. Speed: Gemini 4 Live is a voice AI that starts speaking within half a second of you finishing. The older version, 3.8, took over a second. The video showed two bars: 3.8 filled past "over 1 second", 4 filled only to "under half a second". The example was asking "Are you open Friday?" and getting "Yes, ..." quickly.

2. The old trade-off: Google says fast voice AIs struggle with hard requests, while smart ones make you wait. Example: "Move my booking to Friday". The fast robot answered with just "?", the smart one sat on an empty "..." while the person waited with the phone at his ear. It is like chess: rushing makes you lose a piece, but pondering an easy move wastes clock time.

3. What changes now: simple questions get answered fast, like a chess player taking back a piece at once while the clock barely moves.

4. Hard requests: app builders (the developers who build apps on it) can turn a "thinking" dial up, so a hard request like moving a booking gets more thinking and ends with "Moved to Friday". It is like a player thinking long in a crowded position.

### Can't explain / taken on faith / scroll away
- "Within half a second" of what? Of me finishing talking? Of the first word? Never said. The bar says "wait before it speaks", which is vague.
- "3.8 took over one": the video gives no source other than "Google says"; I take Google's number on faith. Also unclear whether 3.8 is the previous version of Gemini Live (I assumed so).
- "Thinking" dial: what does more thinking actually mean (more computing time? a bigger model?). Not explained, and it never says whether the extra thinking delays the reply, which would undo the speed claim. Taken on faith that hard requests are then handled well.
- "Set by the app": by whom exactly, the app builder, not me. As a user, I can't turn it. Not clear if it adjusts automatically per question or is set once.
- "Fast voice AI struggles on hard requests": why? Taken on faith, no reason given.
- Why is a chess clock the analogy? The opening line "Here's how: a chess clock" promises an explanation of how, but the chess clock only shows the idea; it doesn't explain the mechanism of how the AI does it.
- Is the "?" bubble a real behaviour or an illustration? Unclear.
- "Pawn badge", amber/teal colours: decoration, meaningless to me.
- Scroll-away moments: lines 6-8 on screen (slow, chess clock setup before the point comes) and "So, what we learned: within half a second, not over one, and..." which repeats what I just heard. The subscribe line at the end.

### Answers
Q1. Before, a voice AI forced a choice. A fast one answered quickly but struggled on hard requests (the "?" bubble on "move my booking to Friday"); a smart one handled hard things but left you waiting (the "..." bubble). In chess, rushing is the fast AI: you slap the clock and lose a piece (a mistake). Slow play on easy moves is the smart AI: you waste clock time pondering a simple move.

Q2. A simple question now gets an answer fast, within half a second ("Are you open Friday?" gets "Yes, ..."), where 3.8 took over a second. Like a chess player making a simple move: he takes back a piece at once and his clock barely moves.

Q3. For a hard request, the thinking is turned up using a dial. The app builders set it ("set by the app"), not the user. Example: moving a booking to Friday, with gears turning, ending at "Moved to Friday". Like a hard chess position: a crowded board where the player puts his hand on his chin and lets his clock run to think long.

## G0-G13

| # | Result | Evidence |
|---|---|---|
| G0 | pass | `viewer.md` holds only the spoken script, then the on-screen words and pictures in order. It has no notes, lesson ids, rows or shot numbers. Its 9 spoken lines match `draft.txt` line for line, with only the allowed spellings ("4" = "four", "AI" = "A I", "3.8" = "three point eight"). |
| G1 | pass | "A voice AI needn't pick quick or smart: simple turns can start within half a second, and hard ones can get more thinking." It is 22 words and an insight (no forced pick, one wait per kind of turn), not a headline or a mechanism. It has no absolute word or superlative. "can" covers the optional, app-set level (rows 3-5). |
| G2 | pass | Row 8 (before: two separate models, one fast and one Extended Thinking) is the fact under "needn't pick", and the main idea already says it in the viewer's terms. Row 6 ("without slowing down the conversation", at high thinking) would go deeper on the hard turn. But it needs about 8 more words, and it pulls against the story's "think long when hard", so it doesn't fit the length (see S2 for a no-word way to cover the student's worry). |
| G3 | **fail (must-fix, under M1, M2; should-fix S1, S2)** | Main idea: the student's "starts talking in under half a second but can still think longer on hard requests, like a chess player" matches. Every key part is spoken. Q1: "Google says fast voice AI struggles on hard requests; smart ones keep you waiting." / "In chess, rushing brings mistakes; slow play on easy moves wastes time." Q2: "Google says Gemini 4 Live starts speaking within half a second; 3.8 took over one." / "So players move fast when simple". Q3: "App builders can turn its thinking up for hard requests, like moving a booking." / "think long when hard". All 3 answers are right. But the student marks parts of answers as taken on faith or unclear. Q1: "Fast voice AI struggles on hard requests: why? Taken on faith, no reason given" (M1). Q2: "unclear whether 3.8 is the previous version" (M2) and "'Within half a second' of what?" (S1). Q3: "never says whether the extra thinking delays the reply, which would undo the speed claim" (S2). "What does more thinking actually mean (more computing time? a bigger model?)" is a wish for how it works inside, not a fail. |
| G4 | pass | Q1 asks why and how it is like chess. Q2 asks what changes and how it is like a simple move. Q3 asks how, who sets it, and how it is like a hard position. Each asks for its story part and every part of its key. After M1, Q1's key gains "many-step", which its "why" already asks for. |
| G5 | pass | Every question has a contrast that works. Q1: "RUSHED: MISTAKE" against "SIMPLE: FAST" (items 5, 9), and the FAST robot's "?" against "MOVED TO FRIDAY" (items 7, 14). Q2: the two bars "OVER 1 SECOND" against "UNDER HALF A SECOND" (item 12). Q3: the dial turned from low to high, then the booking done (items 13-14). |
| G6 | **fail (must-fix M6)** | Why it matters names what changes (rows 1, 2, 4), but it isn't word for word the spoken lines. It says "now Gemini 4 Live starts speaking within half a second, where 3.8 took over one". No line says "now" or "where", and that part drops the spoken "Google says" (L72, repeated 2026-12-02: "Now" dropped from the line stays dropped there). |
| G7 | pass | The wrong belief is said aloud: "smart ones keep you waiting" (line 4). The next lines correct it: "starts speaking within half a second" and "App builders can turn its thinking up for hard requests". It is worded as the step the main idea changes, the wait (L89). See S2 for the hard turn's wait. |
| G8 | **fail (must-fix M1)** | "Google says fast voice AI struggles on hard requests" is a "couldn't" in a before line with no spoken reason (L64, repeated). The sources give one: Google's examples of hard requests have several steps ("look up an order, check a policy, or coordinate a booking", row 1b), and the high thinking level "improves multi-step reasoning" (rows 3, 5). `research.md`'s own example spells out the steps (look up the booking, check Friday, change it). The student asked "why?". The chess line ("rushing brings mistakes") is the analogy, not the tech's reason. The maker's claims are credited ("Google says" in lines 4 and 6). |
| G9 | **fail (must-fix M2, M3)** | M2: "3.8 took over one". A bare version number is never said to be the last Gemini voice model (L67, open). The student: "unclear whether 3.8 is the previous version". M3: one kind of move has two words, "easy moves" in line 3 (and "EASY MOVE", item 6) and "simple" in line 5 (and "SIMPLE: FAST", item 9, the simple turn) (L76, open). `lesson.md`'s L76 entry records the split rather than fixing it. Otherwise it passes. Line 1 is "Gemini 4 Live, Google's voice AI," with the full name first, then the kind word and the maker as an apposition (L14, L67), at 18 words. Every number on screen is said. "SET BY THE APP" is said as "App builders can". The dial shows only low and high (L102). There are 2 body scroll-away moments (items 6-8 and the recap), which is not more than 2. |
| G10 | **fail (must-fix M4)** | The takeaway, "within half a second, not over one, and like a chess player, it can think long when hard", is shorter than the now line it restates and drops its condition. It never says it is the wait before it *starts speaking* (narrowing 1: the first words, not the full answer). It also drops the credit: "Google says" is in line 6 but not here (L66, repeated 2026-11-28). The card "WITHIN HALF A SECOND, NOT OVER 1" (item 16) has the same gap. The main idea itself claims no more than rows 2-5 support. |
| G11 | **fail (should-fix S2)** | The chess player who thinks long leaves his opponent waiting in silence. The student read the hard turn the same way ("never says whether the extra thinking delays the reply"). Google says that at high thinking it finishes hard tasks "without slowing down the conversation" (row 6), and that it acknowledges the user right away while it does the work in parallel (row 7). This limit of the analogy is neither drawn nor said. |
| G12 | **fail (must-fix M5; repeats under M1-M4, M6)** | L101 (open): `research.md` lists four "where the analogy stops" rows, and two are not in the story's own scene. (a) "A chess player picks the time for each move himself; ... the app's builders set the thinking level" is drawn only in the tech scenes (items 3, 13), never against the player. (b) "A chess clock caps the whole game's time; Gemini has no game clock: the 'clock' in our picture is only the wait before it speaks" is not drawn or said anywhere. `lesson.md`'s L101 entry leaves (b) out and ticks the lesson anyway. Repeats of open lessons are also broken: L64 (M1), L67 (M2), L76 (M3), L66 (M4), L72 (M6). The other Lesson check entries quote current spoken lines. |
| G13 | pass | The story is a chess clock, which everyone knows (S1-S5). Its mechanism (time per move matched to difficulty) matches the tech (thinking per turn matched to difficulty, row 4). The before is in the story's own words ("rushing brings mistakes; slow play on easy moves wastes time"), the now is "move fast when simple, think long when hard", and the takeaway carries the story. Every drawn story detail has an S row. After M4, line 3 loses "In chess,", but it still follows "Here's how: a chess clock." over the chess board, so the before stays in chess words. |

## Fails

### M1 (must-fix): no reason for "fast voice AI struggles on hard requests" (G8, G3 Q1, G12 L64)
- **What:** Line 4, "Google says fast voice AI struggles on hard requests;". The before's "couldn't" has no reason spoken, though rows 1b, 3 and 5 give one (hard requests take several steps, and more thinking "improves multi-step reasoning"). The student marked it "taken on faith, no reason given".
- **Fix:** Replace line 4 with "Google says fast voice AI struggles on hard, many-step requests; smart ones keep you waiting." (+1 word, 16 spoken). Gloss "many-step" in the same round on screen: in item 7, under "OUR EXAMPLE: MOVE MY BOOKING TO FRIDAY", draw three small steps "FIND BOOKING · CHECK FRIDAY · CHANGE IT", with the FAST robot's "?" stuck after the first step. In item 14, tick the same three steps as the gears turn, then "MOVED TO FRIDAY". Add "hard requests take many steps" to Q1's key and the L64 entry.
- **Rule:** When a before line says a thing struggles or can't, say in the same breath what makes the task hard (its steps), from the maker's own examples.

### M2 (must-fix): "3.8" never said to be the last Gemini voice model (G9, G3 Q2, G12 L67)
- **What:** Line 6, "3.8 took over one". A bare version number. The student: "unclear whether 3.8 is the previous version of Gemini Live".
- **Fix:** Replace line 6 with "Google says Gemini 4 Live starts speaking within half a second; Gemini 3.8 took over one." (+1 word, 18 spoken; the voice reads "Gemini three point eight"). Item 12's bar already says "GEMINI 3.8 LIVE". Update Q2's key and the L71 entry ("Gemini 3.8").
- **Rule:** An older version is said with its product name and number ("Gemini 3.8"), never a bare number.

### M3 (must-fix): "easy" and "simple" name one kind of move (G9, G12 L76)
- **What:** Line 3 says "slow play on easy moves" and item 6 is labelled "EASY MOVE", while line 5 says "move fast when simple" and item 9 is labelled "SIMPLE: FAST". These are the same kind of move with two words.
- **Fix:** In line 3, replace "easy" with "simple": "slow play on simple moves wastes time" (0 words). Change item 6's label to "SIMPLE MOVE". Change Q1's key and Picture line, and rewrite `lesson.md`'s L76 entry (drop the "easy" vs "simple" exemption).
- **Rule:** none (L76 already says it: one word for one thing, the story's word too).

### M4 (must-fix): the takeaway drops "starts speaking" and Google's credit (G10, G12 L66)
- **What:** Line 8, "within half a second, not over one, and like a chess player, it can think long when hard". It is shorter than line 6, the now line it restates. It drops the condition that the half second is the wait before it starts speaking (narrowing 1), and it drops "Google says". "like a chess player, it can think" also leans toward "it picks its own time", which narrowing 3 rules out. Card item 16 has the same gap.
- **Fix:** Replace line 8 with "So, what we learned: Google says it starts speaking within half a second, not over one, and, like chess, can think long when hard." (+2 words, 24 spoken). Pay for it by cutting "In chess," from line 3: "Rushing brings mistakes; slow play on simple moves wastes time." (-2, 10 spoken; with M3's word). In the same edit, change the card. Item 16 becomes "STARTS SPEAKING WITHIN HALF A SECOND, NOT OVER 1" with the small tag "GOOGLE'S NUMBER". Item 17 becomes "CAN THINK LONG WHEN HARD" with small "LIKE CHESS". Update the L66 and L98 entries and the takeaway conditions in `lesson.md`.
- **Rule:** The takeaway restates the now line's unit ("starts speaking") and its credit ("Google says"), not only its numbers.

### M5 (must-fix): two "where the analogy stops" rows are not in the story's scene (G12 L101, G11)
- **What:** (a) The player picks his own time, but app builders set Gemini's thinking. This is drawn only in tech scenes (items 3, 13), never against the player. (b) "The 'clock' in our picture is only the wait before it speaks" (no game clock) is not drawn or said anywhere. `lesson.md`'s L101 entry omits (b) but ticks the lesson.
- **Fix (0 words, `viewer.md`):** (a) In item 13, put the small chess clock from item 10 on the left, with the player's own hand on his own button. On the right, show the dial "THINKING" turned by a hand from outside the phone, with "SET BY THE APP". The mascot holds the phone and never touches the dial. (b) In items 2 and 11, draw the meter "WAIT BEFORE IT SPEAKS" as one face of the same chess clock (the teal running face). It starts from zero on the caller's turn and stops at the robot's first word, so the only clock on the phone is that wait. Then quote both items in `lesson.md`'s L101 entry and its "Where it stops" paragraph.
- **Rule:** none (L101 already says it: every "where it stops" row is drawn in the story's own scene, and the lesson check quotes each one).

### M6 (must-fix): Why it matters isn't the spoken words (G6, G12 L72)
- **What:** `lesson.md`'s Why it matters says "now Gemini 4 Live starts speaking within half a second, where 3.8 took over one". No line says "now" or "where", and that part leaves out the spoken "Google says".
- **Fix (0 words, `lesson.md`):** After M1-M4 are applied, rewrite it from the final lines, word for word. "Google says fast voice AI struggles on hard, many-step requests; smart ones keep you waiting (rows 1, 1b, 3). Google says Gemini 4 Live starts speaking within half a second; Gemini 3.8 took over one (row 2). App builders can turn its thinking up for hard requests, like moving a booking (rows 1b, 4)." Then grep `lesson.md`, `beats.md` and `script.md` for "easy", "In chess", "3.8 took" and the old takeaway, and recount every "(N words)" with `wc -w` (L74).
- **Rule:** none (L72 already says it: write Why it matters from the spoken lines, word for word, after the round's last cut).

### S1 (should-fix): "within half a second" has no visible base (G3 Q2 partly, G9)
- **What:** Line 6 and item 11. The student: "'Within half a second' of what? Of me finishing talking? ... 'wait before it speaks' is vague." The student guessed right ("of you finishing"), so this is a number whose base is only half shown.
- **Fix (0 words, `viewer.md`):** In items 2 and 11, show the caller's own bubble ("ARE YOU OPEN FRIDAY?") finish first. The meter starts at that moment and stops at the robot's first word "YES, ...". This shares the drawing with M5(b).
- **Rule:** A wait shown on a meter starts on screen at the moment it is counted from (the caller's last word).

### S2 (should-fix): the hard turn's wait is never shown (G11, G3 Q3)
- **What:** Lines 7-8 say it "can think long when hard". The chess opponent waits in silence while the player thinks, so the student asked whether "the extra thinking delays the reply, which would undo the speed claim". Google's answer (row 7: it "acknowledges the user right away ... while completing the work in parallel"; row 6: "without slowing down the conversation") is neither said nor drawn. It is also not listed under "Where the analogy stops".
- **Fix (0 words):** In item 14, the robot first shows a short bubble at once ("LET ME CHECK..."), then its gears turn and the three steps tick (M1), then "MOVED TO FRIDAY". Don't label the bubble as new: row 8b says Gemini 3.8 Live had this cue too. Add a "Where the analogy stops" row to `research.md` with row 7's quote ("the chess opponent waits in silence; Gemini acknowledges at once and works in parallel"), and quote item 14 in `lesson.md`'s L101 entry.
- **Rule:** When the story's slow step leaves someone waiting and the tech doesn't, draw what the tech does meanwhile, from its row.
