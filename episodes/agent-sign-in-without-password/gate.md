gate: pass (2 should-fix)

Critic, round 3 (re-gate, the last allowed: every round-2 fail and every changed line re-checked; G1, G2, G3, G10 run in full). Word budget: style A, 120-125 spoken words; `wc -w film/script.txt` = 122, no spoken word changed since round 2. Both fixes below are 0 spoken words; line 1 (21 words, at its 7.5 s limit) gains none.

## Student (round 3)

### 1. Main idea
1Password can sign your AI into a website for you after you approve it on your phone, and the AI never gets to see your password.

### 2. Ideas I learned
**Idea A: The AI used to get stuck at logins.** Before, when ChatGPT hit an airline login it stopped and waited for me. I either typed the password myself, or I pasted it into the chat. Pasting means the AI may see it. The video showed a meter, "your password in the AI's chat", going to "YES".

**Idea B: Dog walker comparison.** A dog walker shows up at your locked door. You can run home from work, or you can hand him your key. Handing over the key is like pasting the password to the AI: now he holds your key.

**Idea C: The doorman.** Now the doorman keeps your key. When the walker arrives, the doorman phones you ("Let the walker in?"). You tap yes and the doorman unlocks the door. The walker goes in and never holds the key. For the AI, 1Password is the doorman: I approve on my phone, 1Password fills in the email and password out of the AI's view, and the AI only sees "SIGNED IN". The meter stays at "NO".

**Idea D: How long my yes lasts.** One approval covers this one login (the airline) for up to 30 days. Signing in again in that time needs no new yes. The video said the doorman is different here, because he asks every visit.

### 3. Things I can't explain, took on faith, or would scroll away from
- "Up to thirty days": why "up to"? What ends it early? Not explained.
- "OpenAI says ChatGPT never sees it": I have to take OpenAI's word for it. The video doesn't say how the hiding works. The line "out of the AI's view" is shown as a screen, but not explained.
- "Never before your yes" / "after your yes": is the yes on my phone, in the app, or somewhere else? The phone shows it, but I'm not sure.
- "Learn ChatGPT's" on the title card: does this only work with ChatGPT, or other AIs too? Unclear.
- "A tenth of what?" type gaps: none with numbers, but "30 days" is only about this one login. I'm not sure what happens with other sites.
- "Your AI" vs "ChatGPT": the opening says "your AI" and the cards say ChatGPT. I wasn't sure whether they are the same thing.
- Quote: "So, what we learned: like the doorman, 1Password lets the AI in after your yes, keeping your password." Slightly confusing: whose password is kept, and kept where?
- Where I'd scroll away: the dog walker part ("A dog walker comes: you run home, or hand him a key.") took a while before getting to the point. The small "UNLIKE THE DOORMAN" card, with two rows of text, is a lot to read at the same time as the scene. The closing "Want more? Subscribe, and comment what we should explain next."

### 4. From memory
**Q1. How did your AI get past a login before, and how is that like a dog walker at your door?**
It didn't get past on its own. It stopped and waited. I either typed my password in myself, like running home to open the door for the walker. Or I pasted the password into the chat where the AI may see it, like handing the walker my key, so now he holds it.

**Q2. How does your AI sign in now without your password, and what does the doorman do in the story?**
The AI asks to sign in, 1Password sends a prompt to my phone ("ChatGPT wants to sign in"), and I tap Approve. Then 1Password fills in the login behind a screen, out of the AI's view. The AI only sees "signed in". The doorman holds the key, phones me when the walker arrives, and unlocks the door only after I say yes. The walker never holds the key.

**Q3. What does your yes decide, and for how long?**
My yes lets the AI use that one login (the airline one) through 1Password. It lasts up to 30 days, with no new yes needed for the same login in that time.

## Critic (round 3)

G0: pass. `viewer.md` holds only spoken lines and plain picture descriptions; its spoken lines match `film/script.txt` once "One Password", "A I", "Chat G P T" are mapped back (`diff`: no difference).

| # | Check | Grade | Note |
|---|---|---|---|
| G1 | Main idea is an insight | pass (full run) | "Your AI can sign in without needing your password: after your yes, 1Password fills the login out of the AI's view." 21 words by `wc -w`, matching lesson.md's stated count. It says what the viewer will think differently, not a headline or a bare mechanism. No absolute or superlative word. Named for 1Password only (rows 3b, 7). |
| G2 | Deepest true idea | pass (full run) | Re-read every row. Row 13 (typing into ChatGPT's secure form was already hidden from the model) is respected: line 4 puts "may see it" on pasting only, and the student read it that way. Row 9 (one yes, up to 30 days, per login) is in line 1. Rows 10, 11 and 16 are limits that go in the description. No row supports a deeper idea that fits 60 s. |
| G3 | The student got it | pass (full run) | The student's main idea ("sign your AI into a website for you after you approve it ... the AI never gets to see your password") matches lesson.md's. Every key part re-ticked against the current script: Q1 quotes line 4 "Before, your AI stopped at logins; you typed it, or pasted it where the AI may see it" and line 3 "A dog walker comes: you run home, or hand him a key." Q2 quotes line 6 "After your yes, 1Password fills the login out of the AI's view", line 2 "OpenAI says ChatGPT never sees it" and line 5 "Now a doorman keeps your key, opens after your yes." Q3 quotes line 1 "use a login up to thirty days, but never before your yes." All are spoken verbatim. Q1 is full, with both story parts mapped. Q2 is full: approve, fills out of view, only "signed in", and the doorman holds the key and opens after the yes. Q3 is full: that one login, up to 30 days, no new yes. The student's "take OpenAI's word" and "how the hiding works" flags come after a correct repeat of the spoken reason ("out of the AI's view"), so the wish rule wins. "Why up to?" and "what about other sites?" are wishes past the length; row 9 itself says "up to". Round-2 must-fix 2 (Q3's key "without a new yes", unspoken) is fixed: the key is now only the line-1 quote, and `grep -i "without a new yes"` hits only lesson.md's grep list and mistakes.md. |
| G4 | Questions worth asking | pass | Q1 and Q2 are how-questions, and each asks for its story part. Q3 is a what-changes question with no story part in its key. |
| G5 | Shown, not asserted | pass | Q1 and Q2: meter YES -> NO (items 12, 17), and the walker holding your key (item 9) vs empty hands (item 14). Q3: item 3's second sign-in with no new prompt, and item 4's robot waiting until "APPROVE". |
| G6 | Why it matters | pass | lesson.md's Why it matters copies lines 4, 6 and 2 word for word (L72, re-read against the current lines). |
| G7 | Misconception | pass | "You'd think it needs your password; OpenAI says ChatGPT never sees it." Said and corrected, and worded as the step (L89). |
| G8 | No faith steps | pass | "Never sees" is credited to OpenAI, with its reason "out of the AI's view" spoken (L64, L69). |
| G9 | Every line serves | pass, 1 should-fix (should-fix 2) | Round-2 should-fix (item 6's card "THE AI MODEL") is fixed: the card is now "OPENAI SAYS: CHATGPT NEVER SEES YOUR PASSWORD", the line's own words, and beats.md shot 5 matches. New: the student "wasn't sure whether" "your AI" and "ChatGPT" "are the same thing". No line ties them together, and on screen only the robot's bare "CHATGPT" label does (should-fix 2). This is not an L67/L76 break: the stand-in is shown as the product on the first picture under "your AI" (item 2). The student's "whose password is kept, and kept where?" on the takeaway is answered by its own Q2 answer (the doorman holds the key = 1Password keeps the password), so no fail. Body scroll-aways: the dog-walker line and the item 14 card. That is 2, not more than 2, and the close is exempt. The card's reading load is pacing, which the judge owns. |
| G10 | True main idea | pass (full run) | Main idea: rows 4-8 (yes, fills, out of view, no password shared). Line 1: row 9 ("may continue to use 1Password to sign in to the website with it for up to 30 days") and row 5 ("can't approve its own sign-in requests"). Takeaway: "like the doorman, 1Password lets the AI in after your yes, keeping your password." It keeps "after your yes" and "keeping your password" (row 3b, 1Password's own words), spoken and on the card (items 19-20). It states only 1Password's part, so "OpenAI says" is not needed there. "Your AI" is no wider than [A]'s "supported agents" with "can". Picture unit (days) matches line 1. |
| G11 | Carry-over limits | pass | Round-2 must-fix 3 (L101) is fixed. Item 14's card, headed "UNLIKE THE DOORMAN:" with "HE ASKS EACH VISIT" and "1PASSWORD: ONE YES, UP TO 30 DAYS", now reads as a difference: "The video said the doorman is different here, because he asks every visit." research.md stop row 1 quotes the same card and line 1's current words. Rows 2-4 hold: "OPENAI SAYS" on item 6, the walker going in on item 14, and the robot and phone tap on items 4 and 15. No speed or cost win, so L93 is n/a. |
| G12 | Lessons | pass, 1 should-fix (should-fix 1) | Round-2 must-fix 1 is fixed in substance. research.md "Where the analogy stops" row 1 now quotes the "UNLIKE THE DOORMAN:" card and line 1's current words. The cut-word grep runs with `-i` across the whole folder, research.md included, and names every hit file (beats, brief, package, research, lesson, mistakes). My rerun finds no live stale quote: the beats.md hits are round notes and rejected hooks, the "shown to the AI model" hits are OpenAI's quoted source words, and lesson.md:19 describes the stop row. The pasted block is still a hand-condensed summary, not the output (should-fix 1). Every Lesson check and Misconception entry re-quoted against the current `film/script.txt` and `viewer.md` holds: L3, L58 (21 by `wc -w`), L60 (the three key quotes), L61-L72, L76, L77, L89, L95-L98, L100-L103, L108. The Picture lines of Q1-Q3 match viewer.md items 3, 4, 6, 7-17 and their current labels. |
| G13 | A story everyone knows | pass | The dog walker carries the before ("you run home, or hand him a key"), the doorman carries the now ("keeps your key, opens after your yes"), rows S1-S2, and the takeaway names him ("like the doorman"). |

## Fails

### Should-fix 1: the "pasted" grep output is a hand-condensed summary with stale line numbers (G12/L74)
- **What** (should-fix): lesson.md's Lesson check says "output pasted", but the block is a reformatted summary, and its line numbers don't match a rerun of its own command. It says "lesson.md:36, 57: Picture a doorman", but the hits are lesson.md:46 and 67, because inserting the block shifted them. It says "mistakes.md:6,7", but the hits are mistakes.md:6, 7, 11, 12, 13. It also leaves out the hits on lines 27-33 inside the block itself. No live stale quote is hidden, and the L74 must-fix conditions hold (`-i`, whole folder, research.md included, `wc -w` count pasted), so this is should-fix. It is the same habit L74 names, though.
- **Fix** (0 spoken words; lesson.md only): rerun the same `grep -rinoE ... . | grep -v gate` after writing the block, and paste its raw lines verbatim inside the fence. Annotate after the fence (history, source quote, this list), not by merging lines.
- **Rule**: none (L74 covers it: paste the grep's output, never a summary of it, and rerun it after the paste moves the lines).

### Should-fix 2: "your AI" and "ChatGPT" are never tied together (G9, new)
- **What** (should-fix): lines 1, 4, 6 and the takeaway say "your AI"/"the AI", while line 2 and the cards say "ChatGPT". The student: "'Your AI' vs 'ChatGPT': the opening says 'your AI' and the cards say ChatGPT. I wasn't sure whether they are the same thing."
- **Fix** (0 spoken words; viewer.md item 2, beats.md shot 2): the robot's label "CHATGPT" becomes "YOUR AI: CHATGPT", shown under line 1's "lets your AI use a login". If a spoken fix is preferred, line 2 "OpenAI says ChatGPT never sees it" becomes "OpenAI says its ChatGPT never sees it" (+1, 123 words), but the label alone is enough and costs nothing.
- **Rule**: When the voice uses a generic stand-in ("your AI") and the cards use the product's name, the first picture under the stand-in labels both ("YOUR AI: CHATGPT").
