gate: fail (5 must-fix, 1 should-fix)

# Gate round 1: gemini-team-minis (critic)

G0: pass. `viewer.md` holds only the spoken lines and the on-screen description (no notes, lesson ids, rows or shot numbers), and its Spoken section matches `film/script.txt` line for line (`diff` of the blank-stripped Spoken block against `film/script.txt`: no output).
Word budget: style A, 120-125. `wc -w < film/script.txt` = 123; `sed -n 1p film/script.txt | wc -w` = 18. All fixes below together: 125 spoken words; line 1 is untouched (18).

## Student's notes and answers (verbatim, `gate_student1.md`)

# Student notes: gemini-team-minis

## Main idea
Google's "team mini" agents don't borrow your identity the way your regular Gemini agent does. They get their own account, so they can open only the folders you choose to share.

## Ideas explained
1. A team mini is a coworker agent. It starts with no access to your private data, and you share things with it one at a time. In the video's example you hand it 1 folder out of 20, and only that one lights up.
2. The new-hire badge analogy. If you lend a new hire your badge, they can open every door you can (all 5 corridor doors). If the company gives them their own badge, it opens only the doors their job needs (1 of 5).
3. Your Gemini agent, which the video calls Google's work assistant, acts as you. It is like the lent badge, so it can open all 20 folders. You might expect a team mini to work the same way, but Google says it gets its own account, like the new hire's own badge. It opens only what you share, which is 1 of 20 in the example.

## Can't explain / on faith / scroll away
- "Team minis": I only know them as "coworker agents". I don't know what they do or what they are for. The video never says what work they do.
- "Your Gemini agent, Google's work assistant": I can't tell what this is or how it differs from a team mini beyond the badge.
- "Works as you": taken on faith. It never says what that means technically (same login? same permissions?).
- "But Google says a team mini gets its own account": taken on faith. There is no source, no date, and no explanation of why Google built it this way.
- Why zero access by default is the design is never explained. It is implied to be about safety, but the video doesn't say so.
- "Until you share": it never shows how you share (a button? a setting?) or whether you can take access back.
- "20 folders" and "1 folder": made-up example numbers. It says "our example", so that's fine, but I don't know what real limits look like.
- Line "A new hire's badge shows how." I'd scroll away on the title card and the opening hook until the badge story starts. The first claim is dense.
- The badge analogy runs a long time (frames 5-8) before it returns to Gemini. I might drift, though it is clear.
- The recap repeats the earlier points, which is fine but a bit slow.
- The subscribe call to action at the end: scroll.
- Unclear whether a team mini can ever see more than what's shared, for example through the shared folder's contents or other people's data.

## Answers (from memory)
Q1. The video says Google made it so a team mini has its own account instead of using yours. So it starts with nothing of yours and gets only what you share. I don't remember it giving a deeper reason, such as privacy or risk. The new hire works the same way. With their own badge they open only their job's doors, not everything you can open. The badge is theirs, so it doesn't carry your access.

Q2. You share it. You hand the team mini a folder yourself, and that one folder turns teal. In our example it opens 1 folder out of 20. It is like the new hire's own badge opening just 1 door out of 5 and leaving the other 4 shut.

Q3. Your Gemini agent works as you, like a lent badge, so it has your access and can open all 20 folders. A new hire with your badge opens every door you can because the badge is yours. It carries your permissions, and the door readers can't tell the new hire from you.

## G1-G13

| # | Check | Result | Notes |
|---|---|---|---|
| G1 | Main idea is an insight | **fail (must-fix 1)** | "Sharing an AI coworker no longer means lending it your account: ..." (20 words) makes the category ("an AI coworker") the subject of the claim, and uses "Sharing" for putting the coworker on a team while every spoken line uses "share" for giving it a folder (L68, L76). |
| G2 | Deepest true idea | **fail (must-fix 2)** | Rows 2 ("coworker agents that collaborate across your team") and 7 ("operate under your individual Workspace identity for private, behind-the-scenes work") support a deeper idea that fits: the account follows whom the agent works for. Your Gemini agent works as you; a team mini works with your team, so it gets its own. The script never says whom a team mini works with. |
| G3 | The student got it | **fail (must-fix 2)** | The main idea matches. Q2 and Q3 are fully right. Q1 is right as far as the voice goes, but the student marks the key part "But Google says a team mini gets its own account" as taken on faith ("no explanation of why Google built it this way") and writes "I don't remember it giving a deeper reason". Same root as G2. "Works as you" (same login?) falls under the wish rule: the student repeated it correctly ("it has your access"). Every key part was ticked against the current script: all spoken. |
| G4 | Questions worth asking | pass | Q1 asks why and asks for the story's part; Q2 asks how and how many, with the story's part; Q3 asks why for both the agent and the badge. No key holds a takeaway line; every key is pasted from `film/script.txt`. After the fixes, Q1's key gains "It works with your team" (the why), and the story part moves to line 6 ("like the new hire, gets its own account"). Paste only the clauses each question asks for (L60). |
| G5 | Shown, not asserted | pass | 5 doors open (item 7) against 1 (item 8); 20 amber icons (item 10) against 1 teal and 19 dark (item 15). The effort of the before is drawn (item 6, item 10). |
| G6 | Why it matters | pass | Every sentence is a quoted spoken line with its row. After the fixes, re-copy it word for word from the new lines 6 and 7 (L72). |
| G7 | Misconception | pass | "You'd think a team mini must too." carries "must" and keeps the believed subject in its correction (L89, L120). The hook stays inside row 4 and row 5. |
| G8 | No faith steps | **fail (must-fix 3)** | Line 7, "Like the new hire, it opens only what you share", puts a tech-only clause ("what you share"; X1: a new hire's doors are set at the office desk, not by you) right after "Like the new hire" (L64, L98 repeated 2026-12-17). Other reasons are spoken: "with your badge", "works as you", "gets its own account". |
| G9 | Every line serves | **should-fix 1**; student part in must-fix 2 | The before's badge has two names, "your badge" (line 3, item 6 "YOUR BADGE") and "a lent badge" (lines 5 and 8), and `lesson.md`'s own L76 entry lists both (L76). Kind words are in place: "coworker agents" and "Google's work assistant" (L115). The student's "never says what work they do" / "how it differs from a team mini" is must-fix 2's root. Scroll-away moments in the body: 2 (the badge stretch and the recap), not more than 2. Every number on screen is spoken or brand. |
| G10 | True main idea | **fail (must-fix 1)** | The main idea's subject is the category, not the product (L68 repeated 2026-12-09). Takeaway: "A team mini, only the one you share." keeps "you share", and its before side names the product in the present tense. No before word ("older", "as before") is required: the premise check says the Gemini agent launched the same day and still works as you, so a before word would be false. The takeaway restates line 7, which carries no maker's credit, so no credit is dropped. |
| G11 | Carry-over limits | **fail (must-fix 3); touched by must-fix 2** | X1 is drawn (item 8 desk against item 15 your hand), but the voice in line 7 tells the opposite ("Like the new hire, it opens only what you share"). Without "works with your team", the lent-badge mapping also reads as if your Gemini agent were misused, when Google built it for "private, behind-the-scenes work" (row 7). X2 is drawn (items 2, 12). No speed or cost win (L93 n/a). |
| G12 | Lessons | **fail (must-fix 4, must-fix 5)** | L74 (repeated 2026-12-17): the sweep hides hits by file, and the cut list was typed, not built from a diff. L74 (2026-12-02) and L109: Lesson check entries are ticked without a verbatim spoken quote. L68, L76 and L64/L98 are broken as listed above. |
| G13 | A story everyone knows | pass | A new hire's badge (S1-S3) carries both the before ("A new hire with your badge opens every door you can.") and the now ("Their own badge opens only their job's doors."), in the story's own words, and comes back in the recap. |

## Must-fix

### Must-fix 1 (G1, G10; L68, L76): the main idea's subject is the category, and "share" names two acts
- **What:** `lesson.md`'s main idea, "Sharing an AI coworker no longer means lending it your account: a Gemini team mini opens only what you share." Its subject is "an AI coworker", a claim about the whole category (L68 repeated 2026-12-09: "the main idea's subject is the product, never its category"). It also uses "Sharing" for putting a coworker on a team, while lines 1, 7 and 8 use "share" only for giving the team mini a folder (L76: one word for one thing, in the main idea too). Must-fix.
- **Fix:** in `lesson.md` (no spoken words; `wc -w` = 22): "Main idea: A Gemini team mini works with your team under its own account, not as you, so it opens only what you share." It uses the script's words "works", "your team" (after must-fix 2), "its own account", "as you" and "opens only what you share". "Only" rests on row 5. Re-tick the L58 and L68 entries with `wc -w` output.
- **Rule:** The main idea's first noun is the product the sources name, and each of its verbs is the one the script uses for that act.

### Must-fix 2 (G2, G3, G9 student note, G11): nothing says whom a team mini works with, so the account has no reason
- **What:** The script contrasts "works as you" with "gets its own account" but never says why the two agents differ. Rows 2 and 7 say why: the Gemini agent works as you for your private work, and a team mini is a coworker that works across your team. The student took "gets its own account" on faith, couldn't say what a team mini is for or how it differs from your Gemini agent, and found no reason in Q1. `package.md`'s viewer moment ("an AI helper for your team's project") is never spoken. Must-fix.
- **Fix:** replace line 7 "Like the new hire, it opens only what you share: our example, one folder of twenty." (16) with "It works with your team, opening only what you share: our example, one folder of twenty." (16; net 0). Row 2 says "collaborate across your team"; let the claim check confirm "works with". The "Like the new hire" that leaves this line moves to line 6 (must-fix 3). Rewrite Q1's key to "It works with your team" + "Google says a team mini, like the new hire, gets its own account." + "Their own badge opens only their job's doors."; rewrite Why it matters from the new lines; update item 14/15 words (item 15: "WORKS WITH YOUR TEAM" / "OPENS ONLY WHAT YOU SHARE"); and update `brief.json`, `beats.md` (shots 13-14 and the word table, pasted from `awk`) in the same edit.
- **Rule:** When two products differ in whose account they work under, say in one line whom each works for; that is the reason, and the account is only its result.

### Must-fix 3 (G8, G11; L64, L98 repeated 2026-12-17, L101): "Like the new hire" sits before an act only the tech takes
- **What:** Line 7, "Like the new hire, it opens only what you share". "Like the new hire" is followed by "what you share", which the story does not share (X1: a new hire's badge doors are set at an office desk). The voice tells the viewer the opposite of the stop drawn in items 8 and 15. Must-fix.
- **Fix:** replace line 6's second sentence "But Google says a team mini gets its own account." (10) with "Google says a team mini, like the new hire, gets its own account." (13; net +3). "Like the new hire" now sits right before the act the story shares (getting its own badge or account), and the tech-only "what you share" is in line 7 with no "like" (must-fix 2). Dropping "But" pays one word, and the correction still follows "You'd think" (L120 keeps the subject "a team mini"). Pay one more in the takeaway: "your Gemini agent can open all twenty folders" -> "your Gemini agent opens all twenty folders" (net -1). That keeps line 3's verb and the elided "[opens] only the one you share". Card item 19: "LIKE A LENT BADGE, YOUR GEMINI AGENT OPENS ALL 20 FOLDERS." Move item 14's split frame ("LIKE THE NEW HIRE") under line 6. Net for must-fixes 2+3: +2, so 125 words. Re-tick L63, L98, L100, L120 and the takeaway condition list against the new sentences.
- **Rule:** A "like <story>" goes right before the act the story shares; anything only the tech does goes in its own clause without "like".

### Must-fix 4 (G12; L74 repeated 2026-12-17, 2026-12-02): the sweep hides hits by file and its cut list was typed
- **What:** `sweep.py` runs `grep -rinF ... --exclude='gate*.md' --exclude=mistakes.md --exclude=claims.md`, so `mistakes.md:5` ("cut \"that start\" to 18 words") is a hit the record never prints. The Allowed hits allow "trace.md" as a whole file. `cuts1.txt` was typed by hand, not built by a diff script from `draft1/film/script.txt` against `film/script.txt` (L74 2026-12-17: "an allowed hit is a line, never a file"; "the cut list is built from a diff by a script that keeps each span exactly as the old file wrote it"). Must-fix.
- **Fix:** drop all three `--exclude` flags from `sweep.py`. Build the cut list with a script (difflib over the old and new file of every file the round edits, `lesson.md`, `beats.md`, `research.md`, `viewer.md`, `brief.json` and `package.md` included, keeping punctuation), with one-word spans grepped with `-w`. List each allowed hit as a file:line (`mistakes.md:5`, `beats.md:38`, ...). After this round's fixes, the cut list must hold at least "But Google says a team mini gets its own account", "Like the new hire, it opens only what you share", "can open", "Sharing an AI coworker no longer means lending it your account", "your badge" (if the should-fix is taken) and every card word changed.
- **Rule:** none (L74 already states it).

### Must-fix 5 (G12; L74 repeated 2026-12-02, L109): Lesson check entries ticked without a verbatim spoken quote
- **What:** These entries tick their lesson with no quoted spoken line. L84 ("folders, the unit Google names"), L95 ("folder", "folders" as bare words) and L96 (a description) quote nothing spoken. L89 quotes an altered line ("must [work as you] too"). L61, L101, L116 and L123 cite only `viewer.md` items. Must-fix.
- **Fix:** give each entry one line copied from the current `film/script.txt` after this round's fixes. Picture lessons quote the spoken line the item plays under, then the item: L61 "opens every door you can" + item 7 / "only the one you share" + item 19; L84 "one folder of twenty"; L89 "You'd think a team mini must too."; L95 "all twenty folders"; L96 "A new hire with your badge opens every door you can." (or the should-fix wording); L101 "Their own badge opens only their job's doors." + item 8 against "opening only what you share" + item 15; L116 "works as you, like a lent badge" + item 10; L123 "can open all twenty folders" (as fixed) + item 10. Then grep each quote with `grep -iF` against `film/script.txt`, pasted.
- **Rule:** none (L109 already states it).

## Should-fix

### Should-fix 1 (G9; L76): one badge, two names
- **What:** line 3 says "A new hire with your badge", and lines 5 and 8 say "a lent badge" for the same badge. `lesson.md`'s L76 entry lists both names. The student followed it, so this is a should-fix.
- **Fix:** replace line 3 "A new hire with your badge opens every door you can." (11) with "A new hire, lent your badge, opens every door you can." (11; net 0), and item 6's words "A NEW HIRE WITH YOUR BADGE" with "A NEW HIRE, LENT YOUR BADGE". Shortest form: 0 net, so it fits. Total with all fixes: 125 (`wc -w` the new file to confirm).
- **Rule:** When a story thing comes back under a new adjective ("lent"), say that adjective the first time the thing appears.

## Budget after every fix
Line 6 +3, line 7 0, takeaway -1, line 3 0: 123 -> 125 spoken words. Line 1 unchanged at 18 words. Check with `wc -w < film/script.txt` and `sed -n 1p film/script.txt | wc -w`.
