gate: pass (2 should-fix)

# Gate round 3 (re-gate, last round): gemini-team-minis (critic)

G0: pass. `viewer.md` holds only the spoken lines and the on-screen description (no notes, lesson ids, rows or shot numbers). Its Spoken block matches `film/script.txt` line for line (`diff` of the Spoken block, blank lines dropped, against `film/script.txt`: no difference).
Word budget: style A, about 120-125. `wc -w film/script.txt` = 125. Line 1 = 18. Per sentence (split on . ? !): 18 6 11 8 12 7 18 12 15 8 2 8, so the longest is 18.
Lines changed since round 2 (`diff snap2/script.txt film/script.txt`):
- line 5: "Google's work assistant" became "Google's assistant" (-1);
- line 6, second sentence: gained ", since it serves your team" (+5);
- line 7: "It works with your team, opening only what you share: ..." became "It opens only what you share: ..." (-4).
- Net 0.
`viewer.md` items 9, 15 and 16 changed with them ("GOOGLE'S ASSISTANT", "SERVES YOUR TEAM", "OPENS ONLY WHAT YOU SHARE"). `research.md` gained row 16. `beats.md`, `brief.json` and `package.md` took the same words.

## Student's notes and answers (verbatim, `gate_student3.md`)

# Gate student 3 notes

## Main idea
Google's Gemini "team minis" are shared coworker agents that start with no access to your private data and only get the one thing you hand them, unlike your personal Gemini agent, which acts as you and can open everything you can.

## Ideas explained
1. A lent badge opens everything you can. If you lend your badge to a new hire, they can open every door you can. In the video's corridor there were 5 doors, and all 5 opened.
2. Their own badge only opens their job's doors. Give the new hire their own badge and it opens just one door of the 5.
3. Your Gemini agent works as you, like the lent badge. It is Google's assistant and uses your identity. In the example it opens all 20 of your folders.
4. A team mini gets its own account, like the new hire's own badge. Google says it works this way because it serves your team, not just you. It starts with zero access to your private data.
5. You decide what it opens by sharing. In the example you hand it 1 folder out of 20, and only that one opens.

## Can't explain / on faith / scroll away
- "Team mini" is never defined beyond "coworker agent". I don't know what it does all day, how I'd create one, or whether it is an app, a chat or a bot. (line 4)
- "Zero access to your private data, until you share" is taken on faith. It doesn't say what "share" involves or whether I can undo it. (lines 4, 13)
- "Google says a team mini gets its own account" is a claim I took on faith. I'm not told why having its own account means no access, or why it serves the team instead of me. (line 11)
- The "since it serves your team" reasoning is thin. I don't see why serving a team requires a separate account. (line 11)
- "You'd think a team mini must too" is confusing on first hearing. "Must too" means must also work as you. (line 11)
- "Your Gemini agent, Google's assistant" is vague. Is it the Gemini app? Gemini in Workspace? (line 10)
- "Twenty folders" and "one of twenty" are only an example. I don't know what real numbers look like. (lines 13, 15)
- The badge analogy is repeated a lot. By the recap I'd be tempted to scroll. (line 15)
- The ending "Want more? Subscribe" is skippable. (line 17)
- Who is the "person at the office desk" who issues the badge? It maps to Google or an admin, but the video doesn't say.
- The opening line is dense. "Coworker agents" plus "zero access" plus "until you share" arrives all at once. (line 4)

## Answers (from memory)
Q1. A team mini gets its own account because it serves your team, not just you. Google says it works like the new hire, who gets their own badge. With its own account it doesn't act as you, so it starts with no access to your private data, the way the new hire's own badge opens only their job's doors and not everything you can open. I can't say more about why from the video.

Q2. You share it. You hand it a folder yourself, and only that one then opens. In our example it opens 1 folder out of 20.

Q3. Your Gemini agent works as you, like a lent badge, so it opens everything you can open, which is all 20 folders. A new hire lent your badge opens every door you can because the badge is yours, so the doors see you. A team mini has its own account, like the new hire's own badge, so it opens only what you share.

## G1-G13 (round 3)

| # | Check | Re-checked | Result | Notes |
|---|---|---|---|---|
| G1 | Main idea is an insight | in full | pass | "A Gemini team mini serves your team under its own account, not as you, so it opens only what you share." 21 words (`wc -w`, printed in the record). Its subject is the product. It states what the viewer will think differently (whose account, so what it opens), not a headline. "only" rests on row 5. No other absolute or superlative. |
| G2 | Deepest true idea | in full | pass | The deeper idea of rows 2, 7 and 16 is now spoken as the reason: Google matches each agent's identity to its job ("works as you" against "since it serves your team"). The deeper reason behind row 16 is row 10, the accidental data leak that Google's "That is why" ties to the dual-agent model. I weighed it. Telling it needs a new beat (an agent that sees your private mail and messages the team), about 8-10 words plus a picture, and the script is at the 125 cap. Every candidate cut is line 1, the turn, a key or the brand close. It does not fit the length, so it is not a must-fix. The owner may consider it for a longer cut. |
| G3 | The student got it | in full | pass | **Main idea:** the student wrote "start with no access ... only get the one thing you hand them, unlike your personal Gemini agent, which acts as you". That is lesson.md's core (not as you, so only what you share). "Its own account" is in Idea 4 and Q1. **Keys:** every key part is ticked against the current script; `quotes.py` (pasted in the record, and re-run by me) finds each key in `film/script.txt`. **Q1** is full: own account "because it serves your team", "like the new hire, who gets their own badge", "starts with no access to your private data", "the new hire's own badge opens only their job's doors". **Q2** is full: "You share it ... 1 folder out of 20". **Q3** is full: "works as you, like a lent badge"; "the badge is yours, so the doors see you". **Faith notes:** "why serving a team requires a separate account" and "why having its own account means no access" both come after the student repeats the spoken reason correctly in Q1 ("because it serves your team"; "With its own account it doesn't act as you, so it starts with no access"). The wish rule wins there, and the sourced deeper reason (row 10) does not fit the length (G2). "What share involves", "how I'd create one" and "real numbers" are also wishes beyond 60 s. |
| G4 | Questions worth asking | all three, changed keys | pass (round-2 must-fix 2 fixed) | Q1 now asks "Why does a team mini get its own account and start with zero access ..., and what in the new hire's story works the same way?" Its key holds the reason ("since it serves your team"), so a why question is right (L60, 2026-12-16). Q2 is a how question with a count; its key holds no reason and no other question's answer. Q3 asks why for both the agent and the badge. No key holds a takeaway line. Every key is pasted from `film/script.txt`. |
| G5 | Shown, not asserted | changed items 9, 15, 16 | pass | Item 15 draws "serves your team" (the team at a table). Item 16 (1 teal, 19 dark) is set against item 10 (20 amber). Item 8 (1 door) is set against item 7 (5 doors). Before pictures draw only row 7/8's reach. |
| G6 | Why it matters | in full | pass | Three quoted spoken lines, word for word: line 5, line 6's second sentence and line 7, each verified against the script. It opens and ends with a quoted line, and there is no writer's sentence. |
| G7 | Misconception | changed line 6 | pass | "You'd think a team mini must too. Google says a team mini, like the new hire, gets its own account, since it serves your team." The believed subject is the noun "a team mini", carries "must", and is kept in the correction. The correction is no wider than rows 3 and 16. The student found "must too" hard on first hearing but explained it right ("must also work as you"). The line is unchanged since round 1 there, so no fail. |
| G8 | No faith steps | changed lines | pass (round-2 should-fix 1 fixed) | **The account's reason:** it is now in the same sentence with a causal word ("gets its own account, since it serves your team"), credited by the sentence's "Google says" (row 16: "matching each agent's identity and data boundary to the job it does", which the source introduces with "That is why"). **L64/L98 (2026-12-17):** "like the new hire" sits right before the shared act (getting its own). The reason clause names the team mini's role, not an act the story shares, and it does not follow the story's noun. **L69:** credit present. |
| G9 | Every line serves | changed lines, cards | **should-fix 1** | **New:** line 5's kind word lost "work" to pay for the "since" clause. "Your Gemini agent, Google's assistant" now names no product the agent lives in, and it sounds like Google Assistant, a different, older Google product. The student asks "Is it the Gemini app? Gemini in Workspace?" (line 10). The kind word is still there, so this is not an L67 break; it is new and should-fix. **Cards:** they are the voice's words ("GOOGLE'S ASSISTANT", "SERVES YOUR TEAM", "OPENS ONLY WHAT YOU SHARE"). **One verb, one act:** "serves" appears in line 6, item 15, the main idea, `research.md` and `package.md`. "opens" is kept everywhere. No stale "works with" or "opening" anywhere outside history rows (`grep -rniE`). **Line 7 "It":** it now follows "... since it serves your team." The student resolved it to the team mini correctly. The sentence was not made by a split: its "It" survived from round 2, where it was noted. Noted, not failed. **Scroll-away moments in the body:** 1 (the recap, line 15). The close is exempt. |
| G10 | True main idea | in full | pass | **Main idea:** within rows 2, 3, 5, 7 and 16. **Takeaway:** "like a lent badge, your Gemini agent opens all twenty folders. A team mini, only the one you share." Its now side keeps "only" and "you share". Its before side names the product, in the present tense, opened by the story word, and "your" names whose it is. The takeaway card (item 20) carries the same words in the same order, tagged "OUR EXAMPLE". **Before word (L100, 2026-12-17):** it is n/a here by `research.md`'s premise check. The Gemini agent launched the same day and still works as you, so a time word ("as before", "older") would be false. "like a lent badge" marks the before side. **Unit:** folders, as in the picture. **Condition list:** holds only "only" and "you share", both ticked in the takeaway. |
| G11 | Carry-over limits | changed lines, X1/X2 | pass | "since it serves your team" lends the story nothing false (a new hire, too, gets their own badge for their own job). X1: item 8 (a desk hands the badge) against item 16 (your hand under "YOU SHARE"). X2: item 2. L93 is n/a (no speed or cost win). |
| G12 | Lessons | in full for the bookkeeping | **should-fix 2** | Round-2 must-fix 1 is fixed. `sweep.py` runs `grep -rinF`/`-rinwF` over `.` with no `--exclude` and prints each command from the string it runs. The cut list comes from `cutlist.py` (a difflib diff of every edited file against snap2). `quotes.py` runs inside the record, and its 10 MISS lines are labels, research quotes, lesson names and the cut "But", none of them a spoken line. Allowed hits are lines, not files. Every Lesson check entry quotes the current script; I re-ran `quotes.py`. L58/L117 numbers are printed by the record. **New:** I compared every file:line the record prints with the Allowed-hits list. They differ by one: the output prints `./trace.md:35`, the list says `trace.md: ... 34`. The hit is harmless (the path `/home/runner/work/...` in the run's own command log), but the allowed list does not match the output. It is a should-fix: every allowed hit is a line, which L74 asks for; only the number is mistyped. |
| G13 | A story everyone knows | changed line 6 | pass | The badge story carries before ("A new hire, lent your badge, opens every door you can.") and now ("Their own badge opens only their job's doors."), and it returns in lines 5 and 6 and in the takeaway. S1-S3 rows back it. |

## Should-fix

### Should-fix 1 (G9; L67): "Google's assistant" names no product and sounds like Google Assistant
- **What:** Round 3 paid for "since it serves your team" by cutting "work" from line 5's kind word. "Your Gemini agent, Google's assistant," now says neither where the agent lives nor how it differs from Google's older product, Google Assistant. The student asked whether it is "the Gemini app? Gemini in Workspace?". This is a should-fix: the kind word is present, and the student still answered Q3 in full.
- **Fix:** replace line 5 "Your Gemini agent, Google's assistant, works as you, like a lent badge." (12) with "Your Gemini agent, Google's Workspace assistant, works as you, like a lent badge." (13, `wc -w`; net +1, so 126 words). Rows 7 and 8 back it ("your individual Workspace identity", "across your entire Workspace"). In the same edit, change:
  - item 9's card to "GOOGLE'S WORKSPACE ASSISTANT";
  - `beats.md` line 14 (12 -> 13, from pasted `awk` output) and shot 8;
  - `brief.json` line 53;
  - `script.md` line 14;
  - `lesson.md`'s Why it matters, Q3's key, and the L67, L69 and L115 entries;
  - then re-run the sweep with "assistant," and "GOOGLE'S ASSISTANT" in the cut list.
- **Budget (L92):** the shortest form is +1 ("Workspace"). Paired cuts tried, none usable:
  - line 1 and the turn (L108, L128);
  - "our example," in line 7 (the only spoken label on the invented numbers);
  - "all" in the takeaway (the card says "ALL 20");
  - "folders" (L95);
  - "So, what we learned:" (brand).
  126 is "about 120-125". Take it if `vo_lines.json` keeps the film at or under 60 s. Otherwise keep line 5 as it is: this should-fix does not block.
- **Rule:** When a word payment cuts part of a kind word, re-read what is left for a clash with another product's name ("Google's assistant" heard as Google Assistant).

### Should-fix 2 (G12; L74): one allowed hit's line number does not match the printed output
- **What:** The sweep output prints `./trace.md:35:` for the `work` grep. The Allowed-hits list says `trace.md: 28, 33, 34`. Every other file:line matches (compared by script). Should-fix: the hit is the run's own command path, not a cut word.
- **Fix:** no spoken words (net 0). In `lesson.md`'s Allowed-hits line, change `trace.md: 28, 33, 34` to `trace.md: 28, 33, 35`. If should-fix 1 is taken, the sweep is re-run anyway; build the Allowed-hits list from the new output by script, not by hand. `trace.md` lines move as the log grows (today the same three hits sit at 30, 36, 38), so re-read them from the pasted output each time.
- **Rule:** Build the Allowed-hits list from the sweep's printed `file:line` prefixes by script, never by retyping them.

## Earlier fails, re-checked
- **Round-1 must-fix 1** (main idea subject, "share" for two acts): still fixed. Subject "A Gemini team mini"; "share" only for giving.
- **Round-1 must-fix 2** (whom a team mini works with): still fixed, now as the reason in line 6 ("since it serves your team", item 15).
- **Round-1 must-fix 3** ("like the new hire" before a tech-only act): still fixed. It sits before "gets its own account".
- **Round-1 must-fix 4 / round-2 must-fix 1** (sweep excludes, whole-file allowed hits, quote check not in the record): fixed. There are no `--exclude` flags, allowed hits are lines, and `quotes.py` is in the record. One mistyped line number is left (should-fix 2).
- **Round-1 must-fix 5** (Lesson check quotes): still fixed. All spoken quotes found by `quotes.py`.
- **Round-1 should-fix 1** (two badge names): still fixed ("lent your badge", "a lent badge").
- **Round-2 must-fix 2** (Q1 never asked for its added key part): fixed. Q1 asks why it gets its own account.
- **Round-2 should-fix 1** (no causal word for the account's reason): fixed with "since it serves your team". Net 0 words, paid by "work" (line 5) and the line-7 rewrite. That payment caused should-fix 1.

## Budget after every fix
- Should-fix 1: +1 (optional; 126, see its budget note).
- Should-fix 2: 0.
- Total: 125 without should-fix 1, 126 with it. Line 1 is unchanged at 18. The longest sentence stays 18 (line 5 becomes 13).
