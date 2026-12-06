gate: fail (3 must-fix, 0 should-fix)

Critic, round 1 (full grading G0-G13). Word budget: style A, 120-125 spoken words; `wc -w film/script.txt` = 125 now, and the fixes below net 0 (125 after).

## Student (round 1)

### 1. Main idea
1Password can let ChatGPT sign in to a site for you only after you approve it on your phone, and the AI never sees your password, just like a doorman who keeps the key and opens the door only after you say yes.

### 2. What I learned
**How the AI used to get past logins.** The AI would stop at a login page and wait. You either typed the password yourself, or you pasted it into the chat. Pasting means the AI may see it. The video compared this to a dog walker at your locked door. You either run home from work to let him in, or you hand him your key, and then he holds your key.

**How it works now.** 1Password, the password manager, holds your saved logins. When ChatGPT wants to sign in (the example was an airline login), your phone shows a prompt with Approve or Deny. If you tap Approve, 1Password fills in the email and password itself, and the form is sent. The AI only sees "signed in". In the story, the doorman keeps the key. The dog walker waits, the doorman phones you, you say yes, and he unlocks the door. The walker never holds the key.

**What your yes covers.** The video says you approve first, and the approval lasts "up to 30 days". It also says OpenAI states your password isn't shown to the AI model.

### 3. Things I can't explain, had to take on faith, or would scroll away from
**Can't explain / unclear**
- "Up to thirty days" / "THEN UP TO 30 DAYS": up to thirty days of what? One site? Every site? Every sign-in? Does the prompt come back each visit? The doorman note says "A DOORMAN ASKS EACH VISIT", which seems to contradict thirty days.
- "Your yes": I can't tell what exactly I'm agreeing to (this one login, this one time, or this AI on this site).
- "ChatGPT" as the agent: is it a browser agent or the chat app? Not explained.
- "Out of the AI's view": how does a teal screen stop it from seeing the page? I can't tell how that works.
- The "YOUR PASSWORD IN THE AI'S CHAT" meter showing "YES" and "NO": the video doesn't say what it measures.

**Taken on faith**
- "OpenAI says ChatGPT never sees it." This is a claim from the company, with no explanation of why or how it holds.
- "1Password fills the login out of the AI's view." The video says it but doesn't show the mechanism.
- That the AI never sees the password even though it is the one using the site afterward.

**Moments I'd scroll away**
- "1Password, a password manager, lets your AI sign in, but never before your yes, then up to thirty days." It's dense. It packs in the product, the yes and the thirty days in one breath.
- "Picture a doorman." The doorman appears before it's clear what he stands for.
- "Before, your AI stopped at logins; you typed it, or pasted it where the AI may see it." It repeats the dog-walker "before" story and the order is confusing.
- "Want more? Subscribe, and comment what we should explain next."

### 4. From memory
**Q1. How did your AI get past a login before, and how is that like a dog walker at your door?**
Before, the AI stopped at the login and waited for me. I either typed the password myself, or I pasted it into the chat where the AI might see it. The dog walker works the same way. Either I run home from work to open the door, or I hand him my key, and then he holds it. Pasting the password is like handing over the key.

**Q2. How does your AI sign in now without your password, and what does the doorman do in the story?**
Now the AI asks to sign in and 1Password sends a prompt to my phone. I tap Approve, and 1Password fills in the login itself, out of the AI's view. The AI only sees that it is signed in. The doorman keeps the key. When the dog walker waits at the door, the doorman phones me and I say yes. Then the doorman unlocks the door himself, and the walker goes in with empty hands.

**Q3. What does your yes decide, and for how long?**
My yes decides whether the AI can sign in to that login (the airline example) through 1Password. It comes first, before anything happens. It lasts up to thirty days. I'm not sure whether that means one site or all of them, or whether it asks again each time.

## Critic (round 1)

G0: pass. `viewer.md` holds only spoken lines and plain picture descriptions; its spoken lines match `film/script.txt` word for word once the voice respellings ("One Password", "A I", "Chat G P T") are mapped back (checked with `diff`).

| # | Check | Grade | Note |
|---|---|---|---|
| G1 | Main idea is an insight | pass | What the viewer thinks differently (your AI doesn't need your password), under 25 words, no absolute word. Its count and its "your password manager" are broken: see must-fix 1 (G10, G12). |
| G2 | Deepest true idea | pass | The "not yet" gap is the yes (row 5), already the hook. Row 11 (the AI may act in the account after sign-in) is drawn (the walker goes in, item 14) and in the description; it is a limit, not a deeper idea. |
| G3 | The student got it | **must-fix** (1 root: must-fix 2; plus must-fix 3) | Main idea matches. Q1, Q2 right. Q3 only partly: "I'm not sure whether that means one site or all of them, or whether it asks again each time" (a number without what it counts; must-fix 2). Q1's key holds "yourself" and "a dog walker at your door", never spoken (must-fix 3). The student's faith flags on "never sees it" and "out of the AI's view" ask how it works inside after repeating the spoken reason correctly in Q2: the wish rule wins, no fail. |
| G4 | Questions worth asking | pass | Q1 and Q2 are how-questions and ask for their story part; Q3 is what-changes and its key has no story part. |
| G5 | Shown, not asserted | **must-fix** (must-fix 2) | Q1, Q2: the meter YES -> NO and the key held vs empty hands. Q3: item 3 only illustrates the prompt and "THEN UP TO 30 DAYS"; nothing shows the yes working over the thirty days (a second sign-in with no new prompt). Same root as must-fix 2. |
| G6 | Why it matters | pass | `lesson.md`'s Why it matters copies lines 4, 6 and 2 word for word; it says what changes (typed or pasted -> filled out of the AI's view). |
| G7 | Misconception | pass | "You'd think it needs your password; OpenAI says ChatGPT never sees it." Said, corrected in the same line, worded as the step (needing the password), not an end state. |
| G8 | No faith steps | pass | "Never sees it" is credited to OpenAI (L69) and its reason, "1Password fills the login out of the AI's view", is spoken; the student repeated it, then asked how it works inside (wish rule). "Where the AI may see it" gives pasting's risk in the same line. |
| G9 | Every line serves | **must-fix** (must-fix 2) | "then up to thirty days" (line 1) never says what the thirty days are of: what one yes covers, and that it doesn't ask again inside them (L67 repeated 2026-12-03: every number carries what the count is of). The student also flagged line 1 as dense (one breath) and "Picture a doorman." as a scroll-away; both are fixed by must-fix 2. Kind words: "1Password, a password manager" in line 1; ChatGPT carries its maker and is tied to "your AI" by the robot's label. Scroll-aways in the body: 2 or fewer. |
| G10 | True main idea | **must-fix** (must-fix 1) | The main idea says "your password manager fills the login out of the AI's view": the sources say it of 1Password (rows 3b, 7); row 2 lists other managers with no "out of view" row. The takeaway keeps "after your yes" and "keeping your password", on the card too. |
| G11 | Carry-over limits | pass | Rows 2-4 of "where the analogy stops" are said or drawn ("OpenAI says", the walker going in, the robot and the phone tap). Row 1 (a doorman asks each visit; one yes lasts up to 30 days) is drawn but read as a contradiction; fixed with must-fix 2. No speed or cost win (L93 n/a). |
| G12 | Lessons | **must-fix** (must-fixes 1, 2, 3) | L74 (repeated 2026-12-03, gemini-4-live, the same case): `lesson.md` says the main idea is "22 words by `wc -w`" (twice: the main idea and the L58 entry); `wc -w` gives 23. L67 (2026-12-03): line 1's "thirty days" has no "of what" (must-fix 2). L60: Q1's key parts "yourself" and "at your door" have no spoken line (must-fix 3). Others checked against the current script: L3, L61-L66, L68-L72, L76, L77, L89, L95-L98, L100-L103, L108 hold as `lesson.md` quotes them. |
| G13 | A story everyone knows | pass | The doorman story carries the before ("you run home, or hand him a key") and the now ("the doorman keeps your key, opens after your yes") in its own words, with rows S1, S2; it reaches the takeaway. |

## Fails

### Must-fix 1: the main idea's count and its "your password manager" (G10, G12/L74, G1)
- **What** (must-fix): `lesson.md`'s main idea, "Your AI can sign in without needing your password: after your yes, your password manager fills the login out of the AI's view. (22 words by `wc -w`)": `wc -w` gives 23, so the count was typed by hand (L74 repeated 2026-12-03, the same case as gemini-4-live); the L58 entry repeats "22 words". And "your password manager" claims it for any manager, while rows 3b and 7 say it of 1Password only (row 2 lists ChatGPT Password Manager and phone managers, with no "out of view" row).
- **Fix** (`lesson.md` only, 0 spoken words): replace the main idea with "Your AI can sign in without needing your password: after your yes, 1Password fills the login out of the AI's view." and paste the count from `wc -w` output (21 now); paste the same number into the L58 entry. Then grep `-i` across the folder (`research.md` included) for "your password manager" and "22 words".
- **Rule**: Paste every word count from `wc -w` output, and name the product in the main idea when the sources say it of that product only.

### Must-fix 2: "then up to thirty days" never says what one yes covers (G9/L67, G3 Q3, G5, G11 row 1)
- **What** (must-fix): line 1, "1Password, a password manager, lets your AI sign in, but never before your yes, then up to thirty days." The thirty days carry no "of what": the student asked "up to thirty days of what? One site? Every site? ... Does the prompt come back each visit?", read "A DOORMAN ASKS EACH VISIT" as contradicting it, answered Q3 only partly, and called line 1 dense. Row 9: after you approve a login, the agent may use it to sign in to that website for up to 30 days, then must ask again. No picture shows the yes lasting (G5).
- **Fix** (net 0 words: line 1 +3, line 2 -3):
  - Line 1, 21 -> 24 words (`wc -w`, voice spelling): "1Password, a password manager, lets your AI sign in, never before your yes. A yes lasts up to thirty days per website." (two sentences: ends the one-breath density).
  - Pay with line 2's last sentence "Picture a doorman." (-3; a scroll-away the student named, not a brand word). Line 5 becomes "Now a doorman keeps your key, opens after your yes." (0 words); the lobby picture (item 6) moves under it (item 13).
  - `viewer.md` item 3: the label "THEN UP TO 30 DAYS" becomes "ONE YES: THIS WEBSITE, UP TO 30 DAYS", then show it working: the robot back at "AIRLINE LOGIN" a second time, signed in with no new prompt, "SAME WEBSITE: NO NEW YES" (no other digits on screen, L71). Item 14's note "A DOORMAN ASKS EACH VISIT" gets beside it "1PASSWORD: ONE YES, UP TO 30 DAYS" so the stop reads as a contrast (L101).
  - `lesson.md`: Q3's key becomes "Your AI signs in never before your yes; a yes lasts up to thirty days per website." with the new item 3 picture; re-quote the L3, L60, L67, L71 and L101 entries (L3 quotes "Now the doorman keeps your key"), the story paragraph and the Picture lines; grep `-i` the whole folder for "then up to thirty days", "THEN UP TO 30 DAYS", "Picture a doorman" and "Now the doorman".
- **Rule**: A duration says what it is a duration of (what one approval covers, and that it doesn't ask again inside it), in the line that says the number.

### Must-fix 3: Q1's key holds words never spoken (G3, G12/L60)
- **What** (must-fix): Q1's answer key, "you typed it (your password) yourself ... like a dog walker at your door": "yourself" and "at your door" are not in any spoken line (line 3 says "A dog walker comes:", line 4 "you typed it"; "YOUR DOOR" is on screen only).
- **Fix** (`lesson.md` only, 0 spoken words): rewrite Q1's key from the spoken words: "Before, your AI stopped at logins; you typed it, or pasted it where the AI may see it; a dog walker comes: you run home, or hand him a key." Re-tick Q2's and Q3's keys the same way after must-fix 2.
- **Rule**: none (L60 covers it: every key part is quoted from a spoken line).
