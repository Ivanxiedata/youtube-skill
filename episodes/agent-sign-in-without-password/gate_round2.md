gate: fail (3 must-fix, 1 should-fix)

Critic, round 2 (re-gate: every round-1 fail and every changed line re-checked; G1, G2, G3, G10 run in full). Word budget: style A, 120-125 spoken words; `wc -w film/script.txt` = 122 now. Every fix below is 0 spoken words, so the script stays at 122. Line 1 (21 words, at its 7.5 s limit) gains no word.

## Student (round 2)

### 1. Main idea
1Password can now sign your AI into a website for you after you tap yes on your phone, and the AI never gets to see your password.

### 2. Ideas I learned
**Before: the AI stopped at logins.** When your AI hit a login page (the video used an airline login), it just waited. You had two choices: type the password yourself, or paste it into the chat, where the AI can see it. The video compared this to a dog walker at your locked door: you either run home from work, or you hand him your key, and then he holds your key.

**Now: a doorman holds the key.** The doorman keeps your key and, when the dog walker arrives, phones you ("let the walker in?"). You say yes, he unlocks the door, and the walker goes in without ever holding the key. That is 1Password with the AI: the AI asks, your phone shows "ChatGPT wants to sign in, airline login", you tap approve, and 1Password fills in the email and password itself, behind a screen the AI can't look through. The AI only sees "signed in".

**How long the yes lasts.** One yes covers that one login for up to 30 days. Within those days the AI can sign in again with no new prompt. It never signs in before your first yes.

### 3. Things I can't explain, took on faith, or would scroll away from
- "Up to thirty days": why "up to"? What ends it early? Not explained.
- "OpenAI says ChatGPT never sees it": I had to take OpenAI's word. The video doesn't show how the password is hidden, only a teal screen picture.
- "Your password isn't shown to the AI model": what is "the AI model" versus ChatGPT the product? Unclear.
- The doorman story says "a doorman asks each visit", but 1Password is "one yes, up to 30 days". Those seem to contradict each other, and I'm not sure which one is the analogy and where it breaks.
- Does this work with any website, or only some? Not said. Does it only work in ChatGPT?
- What if my phone isn't with me, or I tap deny? Not covered.
- "1Password fills the login out of the AI's view": how, technically? Taken on faith.
- The meter "your password in the AI's chat" going to YES/NO: fine, but "meter" wasn't needed.
- The opening line, "1Password, a password manager, lets your AI use a login up to thirty days, but never before your yes", is dense. I'd nearly scroll away because it packs four ideas into one sentence.
- "Before, your AI stopped at logins; you typed it, or pasted it where the AI may see it": slightly confusing, because it is not clear whether typing it myself is safe (it is, but then the AI is stuck).
- The ending "Want more? Subscribe, and comment..." is a standard ending, and I'd scroll away.

### 4. From memory
**Q1. How did your AI get past a login before, and how is that like a dog walker at your door?**
Before, the AI stopped at the login and waited. I either typed the password myself, or pasted it into the chat, where the AI might see it. It's like the dog walker at my locked door: I either run home to let him in, or I hand him my key, and then he holds it.

**Q2. How does your AI sign in now without your password, and what does the doorman do in the story?**
Now the AI asks 1Password to sign in. My phone shows a prompt, I tap approve, and 1Password fills in the login out of the AI's view, so the AI only sees that it's signed in. The doorman is 1Password: he keeps the key himself, phones me when the dog walker waits, and after my yes he unlocks the door. The walker never holds the key.

**Q3. What does your yes decide, and for how long?**
My yes decides that the AI may use that one login (the airline login in the example), and it lasts up to thirty days. During that time the AI can sign in again without another yes.

## Critic (round 2)

G0: pass. `viewer.md` holds only spoken lines and plain picture descriptions; its spoken lines match `film/script.txt` exactly once "One Password", "A I" and "Chat G P T" are mapped back (checked with `diff`: no difference).

| # | Check | Grade | Note |
|---|---|---|---|
| G1 | Main idea is an insight | pass (full run) | "Your AI can sign in without needing your password: after your yes, 1Password fills the login out of the AI's view." 21 words (`wc -w`), matches the stated count. What the viewer thinks differently, not a headline or a bare mechanism; no absolute word; round 1's "your password manager" is now "1Password" (rows 3b, 7). Round-1 must-fix 1: fixed. |
| G2 | Deepest true idea | pass (full run) | Re-read every row: row 13 (typing in ChatGPT's secure form was already hidden from the model) is respected: line 4 hangs "where the AI may see it" on pasting only, and the student read typing as safe. Row 9 (one yes, up to 30 days) is now in line 1; rows 10-11 are limits in the description. No row supports a deeper idea that fits 60 s. |
| G3 | The student got it | **must-fix** (must-fix 2) | Main idea matches `lesson.md`'s (sign in after your yes, password out of the AI's view). Q1 full, Q2 full (the "how, technically?" flag on "out of the AI's view" follows a correct repeat of the spoken reason: the wish rule wins), Q3 now full: "that one login ... up to thirty days. During that time the AI can sign in again without another yes." Round-1 must-fix 3 (Q1's key) fixed: every Q1 and Q2 key part is quoted from lines 2-6. Re-tick of Q3's key: "without a new yes" is spoken nowhere (line 1 says "lets your AI use a login up to thirty days, but never before your yes"; "NO NEW YES" is on screen only). L60: must-fix 2. |
| G4 | Questions worth asking | pass | Q1, Q2 how-questions, each asks for its story part; Q3 what-changes, no story part in its key. |
| G5 | Shown, not asserted | pass | Round-1 fail re-checked: item 3 now shows the yes working, a second sign-in on a later day with no new prompt, "SAME LOGIN: NO NEW YES". Q1/Q2: meter YES -> NO, key held vs empty hands. |
| G6 | Why it matters | pass | `lesson.md`'s Why it matters copies lines 4, 6 and 2 word for word (re-read against the current lines, L72). |
| G7 | Misconception | pass | "You'd think it needs your password; OpenAI says ChatGPT never sees it." Unchanged, said and corrected, worded as the step (L89). |
| G8 | No faith steps | pass | "Never sees it" credited to OpenAI with its reason "out of the AI's view" spoken (L64, L69). |
| G9 | Every line serves | pass, 1 should-fix (should-fix 1) | Round-1 fail re-checked: line 1's thirty days now say what they are of ("use a login up to thirty days"); "Picture a doorman." is cut and line 5 "Now a doorman keeps your key" introduces him; the student no longer flags either. Changed line 1 read for a second meaning (L98): "never before your yes" follows the claim it limits; the student read it right. The student again calls line 1 dense; it is the hook and at its time limit (hook craft is the judge's). New, elsewhere: item 6's card "YOUR PASSWORD ISN'T SHOWN TO THE AI MODEL" brings in "the AI model", a term no line says, and the student asked "what is 'the AI model' versus ChatGPT the product?" (should-fix 1). Body scroll-aways: none beyond the hook and the exempt close. |
| G10 | True main idea | pass (full run) | Main idea: rows 4-7 (yes, fills, out of view), named for 1Password only. Line 1: row 9 ("use 1Password to sign in to the website with it for up to 30 days"), row 5 ("can't approve its own sign-in requests"). Takeaway "like the doorman, 1Password lets the AI in after your yes, keeping your password" keeps "after your yes" and "keeping your password" (row 3b, 1Password's own words), spoken and on the card (items 19-20). The 30-day condition limits how long, not how the AI signs in, so the takeaway needs no "thirty days". Picture unit (days) matches line 1. |
| G11 | Carry-over limits | **must-fix** (must-fix 3) | Round-1 fail re-checked (row 1 of "where the analogy stops", folded into round-1 must-fix 2): not fixed. Item 14 sets "A DOORMAN ASKS EACH VISIT" beside "1PASSWORD: ONE YES, UP TO 30 DAYS" with nothing saying it is where the story stops, and the student again reads it as a contradiction: "Those seem to contradict each other, and I'm not sure which one is the analogy and where it breaks." L101 (repeated 2026-12-03: a stop label read as a match) is the open lesson broken. Rows 2-4 hold ("OpenAI says", the walker going in, robot and phone tap). No speed or cost win (L93 n/a). |
| G12 | Lessons | **must-fix** (must-fixes 1, 2, 3) | L74 (repeated 2026-12-03: the cut-word grep "missed ... research.md's old label"): `research.md` "Where the analogy stops" 1 still says "said in line 1, 'then up to thirty days'" and quotes the label "YES: THIS LOGIN, UP TO 30 DAYS", and `lesson.md`'s Lesson check claims the `-i` grep for "then up to thirty days" hit only gate files, the list, the L65/L108 entries and `beats.md`; `grep -rli` also hits `research.md` (must-fix 1). L60: must-fix 2. L101: must-fix 3. Re-quoted every other Lesson check and Misconception entry against the current `film/script.txt` and `viewer.md`: L3, L58 (21, matches `wc -w`), L59, L61-L72, L76, L77, L89, L95-L98, L100, L102, L103, L108 hold as quoted; Picture lines of Q1-Q3 match `viewer.md`'s current items and labels. |
| G13 | A story everyone knows | pass | The dog walker carries the before ("you run home, or hand him a key"), the doorman the now ("keeps your key, opens after your yes"), rows S1-S2, and the takeaway ("like the doorman"). |

## Fails

### Must-fix 1: the cut-word grep missed `research.md` (G12/L74)
- **What** (must-fix): `research.md`, "Where the analogy stops", item 1: "... beside the 1Password prompt "YES: THIS LOGIN, UP TO 30 DAYS"; said in line 1, "then up to thirty days"." Line 1 no longer says it and item 14's label is "1PASSWORD: ONE YES, UP TO 30 DAYS". `lesson.md`'s Lesson check says the `-i` grep for the round-1 cut words hit only history files, its own list, the L65/L108 entries and `beats.md`: false (`grep -rli "then up to thirty days" .` lists `research.md`). The same case as L74's 2026-12-03 repeat (gemini-4-live: research.md's old label).
- **Fix** (0 spoken words; `research.md` and `lesson.md` only): `research.md` item 1's last sentence becomes: "Drawn in the doorman scene (item 14): "A DOORMAN ASKS EACH VISIT" beside "1PASSWORD: ONE YES, UP TO 30 DAYS" under the heading of must-fix 3; said in line 1, "use a login up to thirty days, but never before your yes"." Then rerun `grep -rni` over the whole folder for every round-1 and round-2 cut phrase ("then up to thirty days", "THEN UP TO 30 DAYS", "Picture a doorman", "Now the doorman", "sign in, but never", "your password manager fills", "22 words", "without a new yes"; and, if should-fix 1 is applied, "ISN'T SHOWN TO THE AI MODEL" outside `research.md`'s quoted rows) and paste the hit list into the Lesson check as output, naming each hit file, `mistakes.md` included, instead of a hand-written summary.
- **Rule**: none (L74 covers it: paste the `-i` grep's output for the whole folder, `research.md` included, never a summary of it).

### Must-fix 2: Q3's key holds "without a new yes", never spoken (G3/L60)
- **What** (must-fix): `lesson.md` Q3: "A (quoted from line 1): your AI uses a login "never before your yes"; then it may "use a login up to thirty days" without a new yes." The tail "without a new yes" is outside the quotes and in no spoken line; it lives only on screen ("SAME LOGIN: NO NEW YES", item 3). The student got it from the card, but every key part must have a spoken line (L60, repeated 2026-12-02: a scope only on a card).
- **Fix** (0 spoken words; `lesson.md` only): Q3's answer becomes: "A (quoted from line 1): your yes lets your AI "use a login up to thirty days, but never before your yes"." Keep item 3's "SAME LOGIN: NO NEW YES" as the picture showing it working. Re-tick Q1-Q3 against the script afterwards, and update the L60 entry to the same quote.
- **Rule**: none (L60 covers it: a key holds only quoted spoken words; what a card adds stays in the Picture part).

### Must-fix 3: the doorman's "asks each visit" still reads as a contradiction, not where the story stops (G11/L101, round-1 re-check)
- **What** (must-fix): `viewer.md` item 14: "A small note by the doorman's phone: "A DOORMAN ASKS EACH VISIT", and beside it "1PASSWORD: ONE YES, UP TO 30 DAYS"." Two labels side by side with nothing saying they differ; the student, for the second round running, reads them as contradicting and can't tell "which one is the analogy and where it breaks". The round-1 fix put the stop in the picture but not as a stop (L101, repeated 2026-12-03: the stop label read as a match).
- **Fix** (0 spoken words; `viewer.md` item 14, then `lesson.md` Q3 Picture, the story paragraph and the L101 entry, `beats.md` shot 14, `research.md` per must-fix 1): replace the note with a small two-row card by the doorman's phone headed "UNLIKE THE DOORMAN:", rows "HE ASKS EACH VISIT" and "1PASSWORD: ONE YES, UP TO 30 DAYS" (the "30 DAYS" is said in line 1, L71; no new condition). The heading makes the second row the difference, not a second rule for the same door.
- **Rule**: A "where the analogy stops" label is headed as a difference ("UNLIKE THE DOORMAN:"), never set beside the story's label without one.

### Should-fix 1: "THE AI MODEL" on item 6's card, a term no line says (G9/L76, new)
- **What** (should-fix): item 6's card "OPENAI SAYS: YOUR PASSWORD ISN'T SHOWN TO THE AI MODEL" sits under the line "OpenAI says ChatGPT never sees it." and adds a third name ("the AI model") beside "your AI" and "ChatGPT"; the student: "what is 'the AI model' versus ChatGPT the product? Unclear."
- **Fix** (0 spoken words; `viewer.md` item 6, `lesson.md` Q2 Picture and L101 entry's "OPENAI SAYS" quote, `beats.md` shot 6): the card becomes "OPENAI SAYS: CHATGPT NEVER SEES YOUR PASSWORD", the line's own words (row 3, credited per narrowing 1).
- **Rule**: A card under a credited line uses the line's words for the thing it names, not the source's other term for it.
