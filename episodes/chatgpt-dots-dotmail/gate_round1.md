gate: fail (7 must-fix, 2 should-fix)

# Content gate: chatgpt-dots-dotmail (round 1)

Critic: a fresh agent that did not write the episode. Script read: `film/script.txt`, 121 words (`wc -w`), per line `19 10 14 19 11 13 19 6 10`. G0: `viewer.md` spoken lines `diff` against `film/script.txt`: identical; no notes, ids or shot numbers in it.

## Student (round 1, verbatim from gate_student1.md)

### Main idea
OpenAI gave its always-on ChatGPT agents ("dots") their own email address, so a dot can read just the emails you send it instead of needing access to your whole inbox.

### What I learned
1. A dot is ChatGPT's always-on agent, on Pro and Business plans. Before Dotmail, it could search the inbox you connected. In the video's example that was 2,000 emails, shown as a tall stack of letters in the man's in-tray that the dot went through with a magnifying glass.

2. Dotmail gives the dot its own in-tray, which is an email address. You forward it one email, or CC it, and it reads only that. In the example the man drops one letter into the dot's tray and the counter shows 1 instead of 2,000. OpenAI says the dot does not read the rest of your inbox.

3. CC means carbon copy. An old paper carbon copy is only read by whoever gets it. A dot that is CC'd can reply to all, so a reply goes to everyone on the copy list. The video showed this as one reply splitting into three arrows to three people.

### What I couldn't explain, took on faith, or would scroll past
- "Dot": I only know it as ChatGPT's always-on agent. I don't know what it actually does all day or why it's "always on".
- "Always-on agent" is not explained beyond that label.
- "Dotmail": I have no idea what the address looks like, or how to set it up.
- Taken on faith: "OpenAI says it reads that, not the rest of your inbox." The video gives no proof or reason, only OpenAI's word.
- Why would you want the dot to work on email at all? The video never says what it does with the email.
- "Pro and Business plans": no prices or how to get them.
- The 2,000 emails is "our example", so I don't know what a real number would be.
- Would a CC'd dot reply to all by itself, or only when asked? That is unclear, and it could be risky.
- Scroll-away moments: the title card, "Want more? Subscribe, and comment what we should explain next", and the carbon copy typewriter part, which felt slow for something I basically know.

### Answers to the 3 questions
1. Dotmail gives the dot its own in-tray, which is an email address. You forward or CC it just the emails you want it to work on, so it doesn't need your inbox. In the office story it is a second small desk with its own empty in-tray next to the man's big desk.

2. Without Dotmail, the dot can search the inbox you connect, which is 2,000 emails in our example. With Dotmail, it works from 1 email, the one you send it.

3. An old paper carbon copy is only read by the person who gets it. A CC'd dot can reply to all, so its reply goes to everyone on the copy list.

## Critic: G0-G13

| # | Check | Verdict | Reason |
|---|---|---|---|
| G0 | viewer.md | pass | Spoken section identical to `film/script.txt` (`diff`: no output); on-screen list holds only words and plain pictures. |
| G1 | Main idea is an insight | pass | "A ChatGPT dot can work on your email without searching your inbox: with Dotmail, it reads only what you send it." is a belief, 21 words, no who/when. Its missing condition ("only" holds only with no inbox connected) is G10's, root C. |
| G2 | Deepest true idea | pass | The deeper candidate rows (15 sending to others, rolling out; 13 it can misunderstand) are a second idea; row 3's "an address isn't access" is already the core. |
| G3 | The student got it | pass | Student's main idea matches; Q1-Q3 answered from spoken lines; every key part ticked against `film/script.txt` (line 4 "it gets its own in-tray, an address: forward one email, or C C it, a carbon copy."; line 5 "OpenAI says it reads that, not the rest of your inbox."; line 3 whole; line 6 whole). The student's "taken on faith" on line 5 is a missing reason, G8's (overlap rule), root C. |
| G4 | Questions worth asking | pass | Q1 how + story part, Q2 what changes on both sides, Q3 what changes vs the story's carbon copy; every key part pasted from spoken lines; no key holds a takeaway line. Q1 and Q2 both use line 5, but its one clause answers both. |
| G5 | Shown, not asserted | pass | Q1: closed lid on his tray vs the dot's own tray (items 7-10); Q2: meter 2,000 vs 1 (items 6, 8, 11); Q3: paper copy only read vs reply splitting to three (items 12-13). |
| G6 | Why it matters | must-fix (root H) | `lesson.md`'s Why it matters opens "You choose what your dot reads", a paraphrase no line speaks (L72 repeated 2026-12-03: copies the spoken words). |
| G7 | Misconception | must-fix (root A) | Belief said and corrected in the hook, subject kept (L120 ok); but "OpenAI says it never does" is stronger than row 2 ("You don't need to connect your Gmail or Outlook inbox" to use the dot's email); without Dotmail a dot does need the connected inbox (rows 16, 17), which line 3 itself says (L89 repeated 2026-12-10). |
| G8 | No faith steps | must-fix (root C) | Line 5 "it reads that, not the rest of your inbox" is a result line with no cause; the student marked it "taken on faith". The sources give the cause: you don't connect the inbox (row 2), and a dot reaches only "the apps you've connected" (row 16). L64 repeated 2026-12-09: a result line carries its cause. |
| G9 | Every line serves | must-fix (roots B, G) | B: line 1 names the feature before the maker and kind word, and "dot" (first said in line 1) gets its kind word only in line 2 (L67 repeated 2026-12-11/2026-12-13; L115). G: the meter "EMAILS IN ITS IN-TRAY" labels the connected inbox with the words the voice keeps for the dot's own address ("its own in-tray"); the voice calls that tray "the in-tray you connect" (L76 repeated 2026-12-08, L114). Sentences all <= 20 words; one scroll-away moment in the body (the typewriter), under the limit. |
| G10 | True main idea | must-fix (roots C, D) | C: the main idea's "reads only what you send it", the takeaway's "your dot reads only what you send" and "Not our two thousand connected emails" drop the condition `research.md`'s narrowing list names ("it does not undo an inbox you also connected ... So the claim is 'without connecting your inbox'"); "connected emails" is exactly what a dot can search (row 17), so the last line is false as heard. D: line 2's condition "on Pro and Business plans" loses "plans" in the takeaway "on Pro and Business" (L66 repeated 2026-12-12: keeps every word of the condition), and card 16 puts the condition before the claim (L98, L66 2026-11-29). |
| G11 | Carry-over limits | should-fix (root E) | Stop 1 is drawn under "UNLIKE A CARBON COPY:" (items 12-13, L101 ok); but "a C C'd dot can reply to all" reads as optional, while row 10 says it "normally replies to you and anyone you include in To or Cc"; the student asked "by itself, or only when asked? ... could be risky" (L121: when it can happen). |
| G12 | Lessons | must-fix (root I; plus the Lesson check entries broken by A, B, C, D, G, H) | `research.md` and `package.md` keep the pre-script verb "see" ("The voice uses 'see' for the dot"; stop 2 "the voice says 'sees only what you send it'"; title 3 "Sees Only"; Chosen "must see your inbox"), while the voice says "reads"; stop 1 still says "UNLIKE A PAPER CARBON COPY:" and "the customer on the copy list" where `viewer.md` has "UNLIKE A CARBON COPY:" and three figures (L76 repeated 2026-12-10, L74 repeated 2026-12-09). Wrong Lesson check entries: L67 and L115 (root B), L76 and L114 (root G), L66 and L98 (roots C, D), L72 (root H), L89 and L68 (root A: "never does" is not row 2). |
| G13 | A story everyone knows | pass | Office in-tray and carbon copy (S1-S5); before said in story words ("the in-tray you connect"), now ("its own in-tray"), recap ("with its own in-tray"). |

Should-fix F (G9, L124, L74): see below.

## Fixes (word budget: 121 now; all fixes together 123, inside 125)

### A. Hook overclaims row 2 (must-fix, G7, G12 L89)
- **What:** line 1 "but OpenAI says it never does." A dot without Dotmail does use your connected inbox (rows 16, 17; line 3). Row 2 only says you don't need to connect it to use the dot's email. Card item 3 "OPENAI SAYS: IT NEVER DOES" repeats it.
- **Fix:** "but OpenAI says it never does." -> "but OpenAI says with Dotmail it doesn't." (+1 word; combined with B's line 1 below). Card item 3 -> "OPENAI SAYS: WITH DOTMAIL, IT DOESN'T". `lesson.md` Misconception and the L63/L68/L69/L89/L120 entries re-quoted; `beats.md` hook lines and `package.md` "Chosen" ("must see your inbox, and corrects it") take the new words.
- **Rule:** A hook's correction never widens the row it quotes: if the row holds only with the new feature, the correction names the feature ("with Dotmail it doesn't"), never "never".

### B. Line 1: feature before maker and kind word; "dot" without its kind word in its first line (must-fix, G9, G12 L67, L115)
- **What:** line 1 opens "Dotmail, your dot's email from OpenAI:"; the maker and kind word follow the feature, and "dot" waits until line 2 for "ChatGPT's always-on agents".
- **Fix:** lines 1 and 2 (19 + 10 = 29 words) become (24 + 5 = 29 words; with A's +1, B is -1):
  - line 1: "OpenAI's email address for dots, ChatGPT's always-on agents, is Dotmail. You think a dot needs your inbox, but OpenAI says with Dotmail it doesn't." (sentences 10 and 14 words; rows 1, 2, 9, 20)
  - line 2: "On Pro and Business plans." (row 6)
  - Cards: item 4 keeps "DOT: CHATGPT'S ALWAYS-ON AGENT" and chip "PRO AND BUSINESS PLANS"; move item 4 to sit under the first sentence.
- **Rule:** none new (L67, L115 already say it: the maker and kind word come before the feature, and each part's kind word is in its first line).

### C. "Only what you send" without its condition; line 5's result without its cause (must-fix, G10, G8, G12 L64, L66)
- **What:** research.md's narrowing list: the claim holds "without connecting your inbox". Line 5 gives no cause (student: "only OpenAI's word"); the takeaway's "reads only what you send" and "Not our two thousand connected emails" are false for a viewer who also connected an inbox, and the last line negates exactly what row 17 says a dot can search.
- **Fix:**
  - line 5: "OpenAI says it reads that, not the rest of your inbox." -> "OpenAI says it reads that, not the rest of your unconnected inbox." (+1; rows 2, 3, 16)
  - line 7: "... your dot reads only what you send, ..." -> "... your dot reads what you send, ..." (-1)
  - line 8: "Not our two thousand connected emails." -> "Not our two thousand unconnected emails." (0; rows 2, 3, 19)
  - Main idea (`lesson.md`): "With Dotmail, a ChatGPT dot can work on the emails you send it, without you connecting your inbox." (18 words by `wc -w`).
  - Cards: item 11 "OPENAI SAYS: NOT THE REST OF YOUR UNCONNECTED INBOX"; item 16 the voice's order cut down: "WITH ITS OWN IN-TRAY, YOUR DOT READS WHAT YOU SEND, ON PRO AND BUSINESS PLANS"; item 17 the tall tray with its lid closed, "NOT OUR 2,000 UNCONNECTED EMAILS · OUR EXAMPLE" (no longer "BEFORE", since line 8 is now the now side's scope).
  - Q1 and Q2 keys re-pasted with line 5's new words; the takeaway condition list adds "unconnected" (line 8).
- **Rule:** When `research.md`'s narrowing list names a condition the claim needs ("without connecting your inbox"), every line and card stating the claim carries it, and an "only" is cut rather than left without it.

### D. Takeaway drops "plans" and card 16 reorders it (must-fix, G10, G12 L66, L98)
- **What:** line 2 "on Pro and Business plans"; takeaway "on Pro and Business."; card 16 puts "ON PRO AND BUSINESS" before the claim.
- **Fix:** line 7 "on Pro and Business." -> "on Pro and Business plans." (+1). Final line 7 (19 words): "So, what we learned: with its own in-tray, your dot reads what you send, on Pro and Business plans." Card 16 as in C; chip under the panel "PRO AND BUSINESS PLANS".
- **Rule:** none new (L66 repeated 2026-12-12).

### G. Meter label names the connected tray with the dot's own-tray words (must-fix, G9, G12 L76, L114)
- **What:** item 6 "EMAILS IN ITS IN-TRAY" fills to 2,000 for the tray the voice calls "the in-tray you connect"; "its own in-tray" is the voice's word for the Dotmail address (lines 4, 7).
- **Fix:** 0 spoken words. Before (items 5-6): "THE IN-TRAY YOU CONNECT: EMAILS · OUR EXAMPLE"; now (items 8, 11, 15): "ITS OWN IN-TRAY: EMAILS". Same unit, emails, on both sides (L84). `beats.md` meter rows updated.
- **Rule:** A meter that spans before and now takes each side's spoken name for the place it counts, never one label whose words the voice keeps for one side.

### H. Why it matters is a paraphrase (must-fix, G6, G12 L72)
- **What:** `lesson.md` "You choose what your dot reads: ..." is not spoken.
- **Fix:** 0 spoken words. Rewrite after the script's last cut, quoting only spoken words: "With Dotmail, 'forward one hotel email, or C C it, a carbon copy': 'OpenAI says it reads that, not the rest of your unconnected inbox' (rows 1, 2, 3, 4), where 'without Dotmail, a dot can search the in-tray you connect: our two thousand emails' (rows 16, 17, 19)."
- **Rule:** none new (L72 repeated 2026-12-03).

### I. research.md and package.md keep words the script dropped (must-fix, G12 L74, L76)
- **What:** `research.md` narrowing list "'See' is the script's one plain word ... The voice uses 'see' for the dot" and "'Sees only what you send'"; stop 2 "the voice says 'sees only what you send it'"; stop 1 "under 'UNLIKE A PAPER CARBON COPY:'" and "the customer on the copy list"; `package.md` title 3 "Sees Only" and Chosen "must see your inbox". The voice says "reads"; `viewer.md` says "UNLIKE A CARBON COPY:" and three figures.
- **Fix:** 0 spoken words. `research.md`: "see/sees" -> "reads" (the voice's word for the dot, line 5 and the takeaway), the "Sees only" bullet reworded to "Reads what you send" with "unconnected" (root C); stop 1 -> "under 'UNLIKE A CARBON COPY:'", "the three people on the copy list"; stop 2 rewritten or cut (a dot reading all of the letter it is handed is a point the story shares, not a stop, L101 2026-12-13). `package.md`: title 3 "Sees" -> "Reads", Chosen line re-worded to the new hook. Then `grep -rinE` the folder for "see", "sees", "never does", "connected emails", "only what you send", "its in-tray", "paper carbon", "customer", and paste the command and output in the sweep record.
- **Rule:** After the script is final, `research.md`'s narrowing list and stop rows and `package.md` take the voice's own verb and the cards' own labels in the same edit.

### E. "Can reply to all" reads as optional (should-fix, G11, L121)
- **What:** line 6 "a C C'd dot can reply to all." Row 10: "Your dot normally replies to you and anyone you include in To or Cc". The student: "by itself, or only when asked? ... could be risky".
- **Fix:** line 6 -> "But unlike a carbon copy, a C C'd dot normally replies to all." (0 words). Card item 13 "A CC'D DOT NORMALLY REPLIES TO ALL"; Q3 key re-pasted. The private-reply tip (row 11) stays in the description.
- **Rule:** A limit line keeps the source's frequency word ("normally"), so the viewer hears a default, not an option.

### F. The "one email" has no content; lesson.md says it is drawn as the hotel confirmation (should-fix, G9, L124, L74)
- **What:** `lesson.md`'s counted-example note says OpenAI's hotel confirmation (row 4) is "drawn as the one letter"; `viewer.md` item 8 only says "ONE EMAIL". The student: "The video never says what it does with the email."
- **Fix:** line 4 "forward one email" -> "forward one hotel email" (+1; row 4; line 4 becomes 20 words, at the limit). Card item 8 "ONE HOTEL EMAIL"; Q1 and Q2 keys and the L95/L124 entries re-pasted. Shortest form if the budget is needed elsewhere: cut the "drawn as the one letter" claim from `lesson.md` (0 words).
- **Rule:** none (L124 covers it).

### Script after all fixes (123 words by `wc -w`; per line `24 5 14 20 12 13 19 6 10`; sentences `10 14 5 14 20 12 13 19 6 2 8`)
```
OpenAI's email address for dots, ChatGPT's always-on agents, is Dotmail. You think a dot needs your inbox, but OpenAI says with Dotmail it doesn't.

On Pro and Business plans.

Without Dotmail, a dot can search the in-tray you connect: our two thousand emails.

With Dotmail, it gets its own in-tray, an address: forward one hotel email, or C C it, a carbon copy.

OpenAI says it reads that, not the rest of your unconnected inbox.

But unlike a carbon copy, a C C'd dot normally replies to all.

So, what we learned: with its own in-tray, your dot reads what you send, on Pro and Business plans.

Not our two thousand unconnected emails.

Want more? Subscribe, and comment what we should explain next.
```
Net words: A+B 0, C 0, D +1, E 0, F +1, G/H/I 0: 121 -> 123.
