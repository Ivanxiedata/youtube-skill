# Lesson: agent-sign-in-without-password

Main idea (one sentence, at most about 25 words: what the viewer will think differently; not the headline, not the mechanism):
Your AI can sign in without needing your password: after your yes, 1Password fills the login out of the AI's view. (21 words, pasted from `wc -w` output)

Why it matters (to the viewer or the field, with the research.md row; every part spoken, L72):
Before, in AI apps, you typed it, or pasted it where the AI may see it (rows 12, 14, 15). After your yes, 1Password fills the login out of the AI's view (rows 4-7); OpenAI says its model never sees it (row 3).

Misconception it corrects:
"An AI that signs in for you needs your password." Said and corrected in one line: "You'd think it needs your password; OpenAI says its model never sees it." Worded as the step the main idea changes (whether the AI needs your password to sign in), not an end state (safe, can't leak) (L89).

The 3 questions a viewer can answer afterwards (how / why / what changes, never "what happened"), each with its full answer and the picture that shows it working:
1. Q: How did your AI get past a login before, and how is that like a dog walker at your door? / A (quoted from lines 3-4): "Before, in AI apps, you typed it, or pasted it where the AI may see it"; like when "a dog walker comes: you run home, or hand him a key." / Picture: viewer.md items 6-8, the walker at the padlocked "YOUR DOOR", the stick figure running from "WORK", the key handed over with "NOW HE HOLDS YOUR KEY"; items 9-11, "WAITING FOR YOU", the stick figure typing, "MY PASSWORD: ••••••••" in the chat with the robot's open eye, "THE AI MAY SEE IT", the meter "YOUR PASSWORD IN THE AI'S CHAT" at "YES". [rows 12, 14, 15, S2]
2. Q: How does your AI sign in now without your password, and what does the doorman do in the story? / A (quoted from lines 2, 5, 6): "After your yes, 1Password fills the login out of the AI's view"; "OpenAI says its model never sees it"; like how "a doorman keeps your key, opens after your yes." / Picture: items 12-13, the doorman holding "YOUR KEY", the phone "LET THE WALKER IN?" "YES", the walker going in with empty hands, "THE WALKER NEVER HOLDS YOUR KEY"; items 14-16, "APPROVE" tapped, the 1Password key icon filling the form, the teal screen "OUT OF THE AI'S VIEW", the meter at "NO"; item 5, "OPENAI SAYS: CHATGPT'S MODEL NEVER SEES YOUR PASSWORD". [rows 3, 4-7, S1, S2]
3. Q: What does your yes decide, and for how long? / A (quoted from lines 1 and 6): your AI is signed in "never before your yes"; then "1Password fills the login out of the AI's view, up to thirty days." / Picture: item 17, the 30-day strip with a second sign-in, "SAME LOGIN: NO NEW YES", "ONE YES: THIS LOGIN, UP TO 30 DAYS"; item 3, the prompt "CHATGPT WANTS TO SIGN IN", "AIRLINE LOGIN", the robot waiting until "APPROVE"; item 13, the card "UNLIKE THE DOORMAN:" with "HE ASKS EACH VISIT" and "1PASSWORD: ONE YES, UP TO 30 DAYS" (where the story stops). [rows 4, 5, 9]

The counted example: our example, your airline login (item 2, "OUR EXAMPLE: YOUR AIRLINE LOGIN"), from the hook to the takeaway; meter "YOUR PASSWORD IN THE AI'S CHAT": "YES" before (item 11, pasted), "NO" now (item 16).

The story (rows S1-S2): a doorman who keeps your key. The dog walker at your door (S2: the key "could also be used for ... the dog walker") = your AI at a login; before, you run home or hand him a key = you type it, or paste it where the AI may see it; now a doorman keeps your key and opens after your yes (S1: "opening doors and screening visitors") = after your yes, 1Password fills the login out of the AI's view. Where it stops (`research.md`): a doorman asks each visit, one 1Password yes covers that login for up to 30 days (item 13, the card "UNLIKE THE DOORMAN:" with "HE ASKS EACH VISIT" and "1PASSWORD: ONE YES, UP TO 30 DAYS"; item 17); "never sees" is OpenAI's claim about its service (item 5 "OPENAI SAYS"); once in, the walker is in your home and the AI in your account (item 13, the walker going in; in the description); the AI is drawn as a robot and the yes is a tap in the 1Password app (items 3, 14).

What we leave out on purpose (and why):
- Only personal 1Password.com accounts, Personal or Private vault, cloud browser only, the site may still ask for a code (row 16): in the description.
- After sign-in your AI may see and act in the account (row 11): in the description ("review the task before approving"); the picture shows the walker going in.
- ChatGPT Password Manager and phone password managers (row 2): another product; in the description.
- The encryption design (row 3c, [S]): the how inside, past 60 s.

Lesson check (before every student run; quoted from the current `film/script.txt` and `viewer.md`, round 3, after rounds 1 and 2's fixes). Cut words grepped with `grep -rinoE "picture a doorman|then up to thirty|sign in, but never|now the doorman|password manager fills|22 words|THEN UP TO 30|without a new yes|A DOORMAN ASKS EACH VISIT|for up to thirty|SHOWN TO THE AI MODEL"` across the whole folder (`research.md` included), output pasted (gate and student files left out, they quote old rounds):
```
./beats.md:20:sign in, but never
./beats.md:20:then up to 30
./beats.md:21:sign in, but never
./beats.md:22:sign in, but never
./beats.md:7:Picture a doorman
./brief.json:17:shown to the AI model
./brief.json:18:shown to the AI model
./brief.json:8:shown to the AI model
./lesson.md:19:a doorman asks each visit
./lesson.md:27:22 words
./lesson.md:27:A DOORMAN ASKS EACH VISIT
./lesson.md:27:SHOWN TO THE AI MODEL
./lesson.md:27:THEN UP TO 30
./lesson.md:27:for up to thirty
./lesson.md:27:now the doorman
./lesson.md:27:password manager fills
./lesson.md:27:picture a doorman
./lesson.md:27:sign in, but never
./lesson.md:27:then up to thirty
./lesson.md:27:without a new yes
./lesson.md:29:Picture a doorman
./lesson.md:29:sign in, but never
./lesson.md:29:then up to 30
./lesson.md:30:sign in, but never
./lesson.md:30:sign in, but never
./lesson.md:31:shown to the AI model
./lesson.md:32:a doorman asks each visit
./lesson.md:33:Picture a doorman
./lesson.md:46:Picture a doorman
./lesson.md:67:Picture a doorman
./mistakes.md:11:without a new yes
./mistakes.md:12:A DOORMAN ASKS EACH VISIT
./mistakes.md:13:SHOWN TO THE AI MODEL
./mistakes.md:6:22 words
./mistakes.md:7:A DOORMAN ASKS EACH VISIT
./mistakes.md:7:then up to thirty
./package.md:48:shown to the AI model
./package.md:8:shown to the AI model
./research.md:18:shown to the AI model
./research.md:26:shown to the AI model
./research.md:26:shown to the AI model
```
Every hit is history (beats.md round notes and rejected hooks, mistakes.md, the L65/L108 entries, this block), OpenAI's own quoted words ("shown to the AI model", row 3) or the story paragraph's prose about the stop row.
Each open `check: gate` lesson, then the line that meets it, or "n/a" and why.
- L3 / G13 (a story everyone knows, carrying before -> now): before: "A dog walker comes: you run home, or hand him a key."; now: "Now a doorman keeps your key, opens after your yes."; takeaway: "like the doorman". Facts: S1, S2.
- L58 (belief, at most 25 words, no who/when/how many): 21 words, pasted from `wc -w` output; no date or count.
- L59 (test a "done but not yet" gap): the yes is the gap: "never before your yes" (row 5); n/a otherwise (shipped, documented).
- L60 (how/why/what-changes questions; each asks for its story part; every key part spoken): Q1 "Before, in AI apps, you typed it, or pasted it where the AI may see it." / "A dog walker comes: you run home, or hand him a key."; Q2 "After your yes, 1Password fills the login out of the AI's view." / "OpenAI says its model never sees it." / "Now a doorman keeps your key, opens after your yes."; Q3 "never before your yes" / "fills the login out of the AI's view, up to thirty days".
- L61 (contrast or caught mistake): the meter "YES" before (item 11) vs "NO" now (item 16); the walker holding your key (item 8) vs empty hands (item 13); the robot waiting until "APPROVE" (item 3).
- L62 (why it matters names what changes): "you typed it, or pasted it where the AI may see it" -> "1Password fills the login out of the AI's view".
- L63 (misconception said, then corrected): "You'd think it needs your password; OpenAI says its model never sees it."
- L64 (reason in the same breath): why the AI doesn't need it: "1Password fills the login out of the AI's view"; why pasting was a risk: "where the AI may see it".
- L65 (cut lines that answer no question): every body line serves Q1, Q2 or Q3 ("Picture a doorman." cut in round 1).
- L66 (takeaway keeps every condition): the before ("instead of typing or pasting your airline password") and the now with its condition ("1Password signs the AI in after your yes"), spoken and on the card (items 19-20; judge round 1 M3).
- L67 (say what a label is): "1Password in ChatGPT: a password manager" (the topic's name first, its kind word right after it, line 1; judge round 1 M1); "your AI" for ChatGPT (line 1), its maker in line 2 ("OpenAI says its model"); the hedge "may see it" ([B] "may expose"); the duration says what it covers: "use a login up to thirty days" (round 1 must-fix 2), shown as "ONE YES: THIS LOGIN, UP TO 30 DAYS" and "SAME LOGIN: NO NEW YES".
- L68 (absolute words need a row): "never before your yes" (row 5: "It can't approve its own sign-in requests"); "never sees it" credited to OpenAI (row 3).
- L69 (say whose claim): "OpenAI says its model never sees it"; the card "OPENAI SAYS".
- L70 (show what slips through without it): the pasted password in the chat with the open eye, "THE AI MAY SEE IT" (item 11).
- L71 (every number on screen is said): "30 DAYS" and the 30 day boxes said as "thirty days"; no other digit but the brand's "60s", "IN 60 SECONDS" and the name "1Password".
- L72 (every part of "why it matters" spoken): quoted from lines 2, 4 and 6 above.
- L74 (re-quote before each student run): every quote above taken from the round-3 `film/script.txt`; the rounds 1-2 cut words grepped (output above).
- L76 (one word for one thing): "yes" always the approval; "key" only the door key in the story; "password" only the login's password; "login" the website sign-in; "sign in" the act.
- L77 (say what the before withheld): the before line says what you had to do ("you typed it") and what it risked ("where the AI may see it").
- L78, L81, L84, L92, L93: n/a (no safeguard rate, no proof line with numbers, no maker's unit counted, no advice carrying a test result, no cost or speed win).
- L89 (misconception as the step): whether it needs your password, not "safe".
- L95: the login keeps its noun ("the login") in the now line; the takeaway names the example ("your airline password").
- L96 (the story's before carries the tech's own risk, no thief): the risk drawn is your own walker holding your key; no stranger or thief.
- L97 (a check acts on the example's own steps): the 1Password prompt acts on our airline login.
- L98 (story words first, condition right after its claim): "instead of typing or pasting your airline password, like the doorman, 1Password signs the AI in after your yes".
- L100 (present tense for what still exists): the dog walker and the doorman in the present; the AI's old stop in the past with "Before,".
- L101 (every "where it stops" row in the picture): the card "UNLIKE THE DOORMAN:" with "HE ASKS EACH VISIT" and "1PASSWORD: ONE YES, UP TO 30 DAYS" (item 13, gate round 2 must-fix 3); "OPENAI SAYS" (item 5); the walker going in (item 13); the robot and the phone tap (items 3, 14).
- L102 (options on screen only those the voice names; plain words): "APPROVE" and "DENY" on the prompt; the voice names the yes, "DENY" is its other case.
- L103 (a plain word for a source's unit shown on the example's label): "your yes" shown as "APPROVE" on the airline login's prompt.
- L108 (word payment never cuts brand words): round 1 paid with "Picture a doorman." (not a brand word); judge round 1 paid for line 1's topic name with "but"; line 1 keeps "1Password in ChatGPT" first and "your".

For the takeaway, the conditions the main idea rests on: "after your yes" (rows 4-5), "out of the AI's view" (rows 6-8b, said in line 6; the takeaway carries the before "instead of typing or pasting your airline password"), "OpenAI says" for "never sees" (row 3, said in line 2; the takeaway states only what 1Password does).
