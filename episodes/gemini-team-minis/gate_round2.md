gate: fail (2 must-fix, 1 should-fix)

# Gate round 2 (re-gate): gemini-team-minis (critic)

G0: pass. `viewer.md` holds only the spoken lines and the on-screen description (no notes, lesson ids, rows or shot numbers); its Spoken block matches `film/script.txt` line for line (the four changed lines are identical in both, `diff` of each file against its round-1 copy shows the same 4 spoken changes).
Word budget: style A, about 120-125. `wc -w film/script.txt` = 125; line 1 = 18 (`sed -n 1p | wc -w`); per sentence (split on . ? !): 18 6 11 8 13 7 13 16 15 8 2 8, longest 18.
Lines changed since round 1 (`diff snap1/script.txt film/script.txt`): line 3 ("A new hire, lent your badge, ..."), line 6 second sentence ("Google says a team mini, like the new hire, gets its own account."), line 7 ("It works with your team, opening only what you share: ..."), the takeaway ("... your Gemini agent opens all twenty folders."). `viewer.md` items 6, 10, 13-20 changed with them.

## Student's notes and answers (verbatim, `gate_student2.md`)

# Gate student 2 notes

## Main idea
Google's new "team mini" agents start with no access to your private files and only get what you hand over, unlike your own Gemini agent, which acts as you and can open everything you can.

## Ideas explained
1. A lent badge opens everything. If you lend a new hire your badge, they can open every door you can (in the video, all 5 doors). Their own badge opens only the doors for their job (1 door, the other 4 stay shut).
2. Your Gemini agent works as you. Google's work assistant uses your identity, like the lent badge, so in the example it opens all 20 folders.
3. A team mini is different. Google says it gets its own account, like the new hire's own badge. It works with your team, and it opens only what you share: in the example, 1 folder of 20.

## Can't explain / on faith / scroll away
- "Team mini": never defined beyond "coworker agent". What it actually does for the team, and how you create one, isn't said.
- "Coworker agents" (line 4): vague. Is it one agent or many? Who is on the team?
- "Zero access to your private data, until you share" (line 4): taken on faith. It says "Google says" but gives no why or proof.
- "Its own account" (line 11): I don't know what an account means here, who creates it, or how it differs technically from "works as you".
- "Your Gemini agent, Google's work assistant" (line 10): is this a different product from a team mini? I'm not sure what it is or where I'd find it.
- "Works as you": how does an agent work as you? Is that my login being used? Taken on faith.
- "Share": share how, with which button or setting? The video shows a hand passing a folder, but not where I'd do it in real life.
- "One folder of twenty": the numbers are "our example", so they are made up, not a real limit.
- Scroll-away moments: the long badge/door section (lines 7-8, scenes 6-8) felt slow after the idea was clear. Line 13 ("works with your team, opening only what you share") repeats the hook. Line 15 repeats the whole video as a recap.

## Answers
Q1. A team mini starts with zero access because it has its own account, separate from yours, so it doesn't inherit your access. The new hire works the same way: their own badge opens only their job's doors, not everything you can open. Until you share a folder, it has nothing of yours.

Q2. You share it. You hand a folder to the team mini yourself, and it opens only what you share. In our example it opens 1 folder out of 20.

Q3. Your Gemini agent works as you, like a lent badge, so it has all your access and opens all 20 folders. A new hire lent your badge opens every door you can because the badge carries your access. The new hire isn't limited, since the badge is yours. A team mini has its own account, so it gets only what you share.

## G1-G13 (round 2)

| # | Check | Re-checked | Result | Notes |
|---|---|---|---|---|
| G1 | Main idea is an insight | in full | pass (round-1 must-fix 1 fixed) | "A Gemini team mini works with your team under its own account, not as you, so it opens only what you share." 22 words (`wc -w`). Subject is the product; "share" now names only giving it something, as in every spoken line; "only" rests on row 5. |
| G2 | Deepest true idea | in full | pass (round-1 must-fix 2 fixed in the voice) | Rows 2 and 7's deeper idea (whom each agent works for) is now spoken as a pair: "works as you" (line 5) against "It works with your team" (line 7). The student wrote both (Ideas 2 and 3). It is heard as a fact, not as the reason; that is should-fix 1 (G8), not a missing idea. |
| G3 | The student got it | in full | **fail (must-fix 2)** | Main idea: matches lesson.md's core (not as you; only what you hand over). The student leaves out "works with your team", the same root as must-fix 2. Q2: full. Q3: full ("works as you, like a lent badge"; "the badge carries your access"). Q1 is partial: "zero access", "its own account" and the badge story are there, but the key part "It works with your team" is missing. Q1 never asks for it (must-fix 2). The student's "zero access ... taken on faith: no why or proof" comes after repeating the spoken reason correctly in Q1 ("because it has its own account, separate from yours"). The wish rule wins there, and the same goes for "what an account means", "how you share" and "which button". I ticked every key part against the current script myself: all 6 are spoken (`quotes.py` run by me: every spoken quote in lesson.md is found in `film/script.txt`. The 10 misses are rule labels and research.md quotes, never offered as spoken lines). |
| G4 | Questions worth asking | changed keys | **fail (must-fix 2)** | Round 1's fix added "It works with your team" to Q1's key, but Q1's question was not reworded to ask for it ("Why does a team mini start with zero access ..."). L60 (repeated 2026-12-07) makes that a must-fix. Q2 correctly lost its "like the new hire" part with line 7's "Like". Q3 was reworded to "lent your badge". No key holds a takeaway line. |
| G5 | Shown, not asserted | changed items | pass | Item 7 (5 doors) against item 8 (1 door). Item 10 (20 amber) against item 16 (1 teal, 19 dark). Item 15 draws "works with your team" (the team at a table). |
| G6 | Why it matters | changed lines | pass | Three quoted spoken lines, word for word (lines 5, 6b, 7). It opens and closes with a quoted line. |
| G7 | Misconception | changed line 6 | pass | "You'd think a team mini must too. Google says a team mini, like the new hire, gets its own account." The correction keeps the believed subject. "But" dropped without loss. |
| G8 | No faith steps | changed lines | **should-fix 1** | Round-1 must-fix 3 fixed: "like the new hire" now sits right before the shared act ("gets its own account"), and "opening only what you share" (tech-only, X1) carries no "like". New: "gets its own account" and its reason "It works with your team" are two sentences with no causal word. The student lists "works with your team" as a plain fact and gives no reason for the account beyond "separate from yours". |
| G9 | Every line serves | changed lines, cards | pass (round-1 should-fix 1 fixed) | "lent your badge" (line 3, item 6) and "a lent badge" (lines 5, 8): one name. Cards are the voice's words: "LIKE THE NEW HIRE", "ITS OWN ACCOUNT", "WORKS WITH YOUR TEAM", "OPENING ONLY WHAT YOU SHARE", "FOLDERS IT OPENS". The student's "coworker agents: one or many?", "what does it do for the team" and "where would I find it" are wishes beyond 60 s; the kind words are there (L67, L115). Scroll-away moments in the body: 2 (badge stretch, line 7 as a "repeat"), not more than 2. Line 7 opens with "It" after "the new hire" and "its own account". The student read it right; noted, not failed (line 7 was not made by a split). |
| G10 | True main idea | in full | pass | Main idea within rows 2, 3, 5, 7 and 11. Takeaway: "like a lent badge, your Gemini agent opens all twenty folders. A team mini, only the one you share." The before side is in the present tense and names the product (it still exists, row 7). The now side keeps "you share". The card (item 20) carries the same words in the same order, tagged "OUR EXAMPLE". The verb "opens" matches line 3, the cards and the counters. |
| G11 | Carry-over limits | changed lines, X1/X2 | pass (round-1 must-fix 3 fixed) | The voice no longer contradicts X1. Item 13 (a person at the desk hands the new hire the badge) against item 16 (your own hand under "YOU SHARE"). X2: item 2. L93 n/a (no speed or cost win). |
| G12 | Lessons | in full for the bookkeeping | **fail (must-fix 1, must-fix 2)** | L74: round-1 must-fix 4 is not fixed (must-fix 1). L60 (2026-12-07): must-fix 2. Round-1 must-fix 5 is fixed: every Lesson check entry now quotes a spoken line, and I verified them all with `quotes.py`. |
| G13 | A story everyone knows | changed line 3 | pass | The badge story carries the before ("A new hire, lent your badge, opens every door you can.") and the now ("Their own badge opens only their job's doors."). It returns in line 6 and the takeaway. |

## Must-fix

### Must-fix 1 (G12; L74 repeated 2026-12-17, 2026-12-13, 2026-12-10, 2026-12-07): the sweep still hides files, allows whole files, and the record claims a grep it never ran
- **What:** Round-1 must-fix 4 asked to drop the three `--exclude` flags. Every grep in the round-2 record still runs `grep -rinF ... . --exclude='gate*.md' --exclude=mistakes.md --exclude=claims.md` (and `sweep.py` still writes them). This hides real hits. `grep -rinF 'can open' gate_student2.md` prints 3 lines (4, 7, 23) that the record's `can open` grep shows as "(no output)". The Allowed hits still allow whole files ("trace.md (the run's command log) lines", "film/*.js and film/audio_mix.py lines", "mistakes.md rows quoting round 1"), where L74 2026-12-17 says "an allowed hit is a line, never a file". Also, the Lesson check header says "each quote copied from the current `film/script.txt` and grepped below", but no such grep is in the record. `quotes.py` was not run there, and its output is not pasted (L74 2026-12-13: the record holds only commands that ran; 2026-12-10: the entry describes only what the pasted command runs). Must-fix.
- **Fix:** no spoken words (net 0).
  - In `$RUNNER_TEMP/gemini-team-minis/sweep.py`, delete ` --exclude='gate*.md' --exclude=mistakes.md --exclude=claims.md` from the grep string.
  - Rebuild the cut list from this round's diffs, round 3's edits included.
  - Cut the old record from `lesson.md`, re-run the sweep and paste it unedited.
  - Replace the Allowed-hits sentence with one `file:line` per allowed hit, copied from the printed output (for example `gate_student2.md:4`, `gate_student2.md:7`, `gate_student2.md:23`, `trace.md:30`, `film/sets/cafe.js:14`, ...).
  - Have `sweep.py` also run `python3 $RUNNER_TEMP/gemini-team-minis/quotes.py` (printed from the same string it runs) so the quote check is in the record. Or remove "and grepped below" from the Lesson check header.
- **Rule:** none (L74 already states it).

### Must-fix 2 (G4, G3, G12; L60 repeated 2026-12-07): Q1's key gained "It works with your team", but Q1 never asks for it
- **What:** Round 1's fix put "It works with your team" into Q1's key as the why, but left Q1 as "Why does a team mini start with zero access to your private data, and what in the new hire's story works the same way?". "Works with your team" is the reason for the account, not for the zero access the question asks about. The student answered the question as asked ("because it has its own account ... their own badge opens only their job's doors") and left the key part out, in Q1 and in the main idea. L60 (repeated 2026-12-07): "a fix round that adds a part to a key rewords its question to ask for that part in the same edit." Must-fix.
- **Fix:** in `lesson.md` (net 0 spoken words), replace Q1's question with: "Why does a team mini get its own account and start with zero access to your private data, and what in the new hire's story works the same way?" Keep the key as it is: "with zero access to your private data, until you share." / "Google says a team mini, like the new hire, gets its own account." / "It works with your team" / "Their own badge opens only their job's doors." Put item 15 first in Q1's Picture list for "works with your team". Re-tick L60 and L65 with the new wording. If should-fix 1 is taken, Q1's key takes its new line 7 words in the same edit.
- **Rule:** When a fix adds a reason to a key, the question names the thing that reason explains ("why does it get its own account"), not only the result the old question asked about.

## Should-fix

### Should-fix 1 (G8; L64): the account's reason sits in the next sentence with no causal word
- **What:** "Google says a team mini, like the new hire, gets its own account." is followed by "It works with your team, opening only what you share: ...". The voice never ties the two, so the student heard "works with your team" as one more fact and gave no reason for the account. This is new elsewhere and breaks no open lesson outright, so it is a should-fix.
- **Fix:** replace line 7 "It works with your team, opening only what you share: our example, one folder of twenty." (16) with "That's because it works with your team, opening only what you share: our example, one folder of twenty." (18; net +2, so 127 words; `wc -w` of the new line = 18). Before taking it, the claim check must confirm that rows 2, 7 and 11 support the cause: row 7 says the Gemini agent works under your identity "for private, behind-the-scenes work", row 2 says team minis "collaborate across your team", and row 11 sets "works under an employee's account" against "an account of its own". If the claim check judges the cause unsupported, drop this should-fix and keep line 7 as it is: do not invent Google's reason. Update item 15's words only if the line's card changes (it does not: "WORKS WITH YOUR TEAM" stays), `brief.json` line 70, `beats.md` shot 14 and the word table (pasted `awk` output), Why it matters, and Q1's key in the same edit.
- **Budget (L92, shortest form and cuts tried):** the shortest form is the +2 above ("That's because"). A bare "Because it works with your team, it opens ..." is also +2 and moves the reason onto "opens" instead of the account. Paired cuts tried, none usable:
  - "So," in the takeaway: brand-fixed (`docs/brand.md`, L24, L32).
  - "our example," in line 7: the only spoken label on the invented numbers.
  - "folders" in the takeaway: L95 keeps the counted noun.
  - "Google's work assistant": L115 kind word.
  - Line 2 "A new hire's badge shows how.": the hook's announcement.
  
  127 is 1.6% over the 125 cap. Take it only if `vo_lines.json` keeps the film at or under 60 s. Otherwise leave it open with this record for the owner.
- **Rule:** When the voice gives a thing's reason in the next sentence, tie it with a causal word ("That's because ...") so it is heard as the reason, not as one more fact.

## Earlier fails, re-checked
- Round-1 must-fix 1 (main idea subject and "share"): fixed.
- Round-1 must-fix 2 (whom a team mini works with): fixed in the voice (line 7, item 15). Its follow-ons are must-fix 2 (Q1) and should-fix 1 (the causal tie).
- Round-1 must-fix 3 ("Like the new hire" before a tech-only act): fixed (line 6, item 13).
- Round-1 must-fix 4 (sweep excludes, file-level allowed hits): **not fixed**, so it is must-fix 1 again.
- Round-1 must-fix 5 (Lesson check quotes): fixed. Every entry quotes a spoken line, all verified.
- Round-1 should-fix 1 (two badge names): fixed (line 3, item 6, `beats.md` shot 5).

## Budget after every fix
Must-fix 1: 0, must-fix 2: 0, should-fix 1: +2 (optional, see above). 125 without the should-fix, 127 with it. Line 1 unchanged at 18.
