gate: fail (3 must-fix, 2 should-fix)

# Content gate: chatgpt-dots-dotmail (round 3, re-gate, the last round)

Critic: a fresh agent that wrote none of the episode. Script: `film/script.txt`, 125 words (`wc -w`), per line `20 5 14 20 12 13 19 12 10`, sentences `17 3 5 14 20 12 13 19 12 2 8` (split on `.?!` only).
G0: the `## Spoken` lines of `viewer.md` match `film/script.txt` (`diff`: no output). The on-screen list holds only words and plain pictures, with no notes, ids or shot numbers. **Pass.**
Changed lines: I diffed every file against `/home/runner/work/_temp/chatgpt-dots-dotmail/pre_r3/`. The edited files were script.txt, script.md, viewer.md, lesson.md, beats.md, research.md and package.md.
Sweep record: I copied the folder, cut the record out of `lesson.md`, and ran every `$` command the record shows. The output matches the record byte for byte, so the record is what ran. Its cut list is incomplete (must-fix 3).

## Student (round 3)

### Main idea
Dotmail gives ChatGPT's agent (the "dot") its own email address, so it can read emails you send or CC it on, without being connected to your whole inbox. This is for Pro and Business plans.

### What I learned
**Own address vs. connected inbox.** Before, the dot could only work on your emails if you connected your inbox, and then it could search all of them (the example had 2,000). Now the dot has its own small in-tray, which is an address. You can forward it one email, such as a hotel email, and it reads just that one.

**CC.** CC means carbon copy. You can CC the dot on an email, and it lands in its in-tray, like a faint copy sliding out from a typewriter. OpenAI says it reads only that, not your inbox, unless you connect the inbox yourself.

**CC difference.** An old paper carbon copy was only read. A CC'd dot normally replies to all, so everyone on the copy list gets its reply.

**Recap.** With its own in-tray, the dot reads what you send. As before, if you connect your inbox, it searches all 2,000 emails.

### What I couldn't explain, took on faith, or would scroll past
- "Dot" is never explained beyond "ChatGPT's agent". I don't know what an agent is or why it's called a dot.
- I can't say what Pro and Business plans cost or whether I have one. The line "On Pro and Business plans." is a throwaway and I'd scroll past it.
- It never says what the address looks like or how to find it. I'd have to take on faith that it exists.
- "OpenAI says it reads that, not your inbox": it's a claim, with no way to check it.
- "Normally replies to all" has no why and no way to stop it. Is that good or risky? The video doesn't say.
- The first few seconds are a bit confusing: "you'd think dots need your inbox" is a double negative setup. I'd nearly scroll away at "Without Dotmail, a dot can search the in-tray you connect: our two thousand emails", since "in-tray you connect" is clumsy wording.
- The recap repeats the 2,000 emails line, which feels like filler.
- I don't know what the dot actually does with the hotel email (summarize? book?). The example never shows a result.

### Answers to the 3 questions
1. Dotmail gives the dot its own in-tray, an address. You forward or CC an email to it, so it reads that without your inbox. In the office story the dot's own small desk and in-tray stands for the address.
2. If you connect your inbox, the dot can search 2,000 emails. If you forward with Dotmail, it works from 1 email, the hotel one.
3. An old carbon copy was only read. A CC'd dot normally replies to all, so it sends a reply to everyone on the copy list.

## Round-2 fails, re-checked

| Root | Round-2 fail | Verdict | Why |
|---|---|---|---|
| 1 | Line 5 had a result with no cause (G8, L64) | **met** | "OpenAI says it reads that, not your inbox, unless you connect it." The hedge gives the cause from rows 16-17: a dot reaches an inbox only when you connect it. It names who decides ("you"). The student repeats the cause ("not your inbox, unless you connect the inbox yourself"). The student's new note, "it's a claim, with no way to check it", asks for proof beyond the spoken credit. That is a wish, not a fail (the wish rule). Card 11 and Why it matters are re-copied. |
| 2 | Line 8 had no before word, no unit, and was heard as advice (G10) | **met in the script; lesson.md not fully re-ticked** | "As before, it searches the in-tray you connect: our two thousand emails." It opens with the before word, is in the present tense, says whose example it is ("our") and keeps "emails". The student hears it correctly: "As before, if you connect your inbox, it searches all 2,000 emails." Card 17 reads "AS BEFORE: THE IN-TRAY YOU CONNECT". But fix 2 asked for the L98 entry to be re-quoted, and it still quotes only sentence 1. The condition list and the L66 entry still tick a before-side line as a condition. See must-fix 2. |
| 3 | Support files kept "can answer" and dropped "normally" (G12) | **met** | Research.md stop 1, lesson.md's L101 entry and package.md description line 2 now say "normally replies". A further spot of the same kind, not named in round 2, is should-fix S1. |
| 4 | The sweep record was not what ran and missed removed spans (G12, L74) | **half met** | Met: the record was printed by `sweep.py` with each command and filter written out, it ran with no record in lesson.md, and it matches a re-run exactly. Not met: the cut list was not built from a diff of every edited file. Several of round 2's removed spans in lesson.md, beats.md and research.md are not grepped (L74 repeated 2026-12-14). See must-fix 3. |
| S1 | "it" after "an address:" (G7, L120) | **met** | "you'd think dots need your inbox before helping." Card 2 reads "DOTS NEED YOUR INBOX?". |
| S2 | Q1 asked "what is its address in the office story" (G4) | **met** | Q1 now asks "what stands for its address in the office story". The student answers "the dot's own small desk and in-tray stands for the address". |
| S3 | Card 7 said "AN EMAIL ADDRESS" where the voice says "an address" (G9, L76) | **met** | Item 7 reads "ITS OWN IN-TRAY: AN ADDRESS". |
| S4 | Line 6 never says what replying to all costs you (G11, L121) | **not met** | The line was left as it was, and the round-2 critic dropped the fix for the word budget. The round-3 student asks the same question as the round-2 student: "'Normally replies to all' has no why and no way to stop it. Is that good or risky?" Two students in a row cannot tell whether the limit is a risk. That is open lesson L121's case, so it is now a must-fix (G12: open lessons win). A form that fits the budget exists, so L92 (repeated 2026-12-13) forbids dropping it. See must-fix 1. |

## G0-G13

| # | Check | Verdict | Reason |
|---|---|---|---|
| G0 | viewer.md | pass | See above. |
| G1 | Main idea is an insight | pass | "With Dotmail, a ChatGPT dot can work on the emails you send it, without you connecting your inbox." It is 18 words (`wc -w`, in the record) and states a belief the viewer changes. It has no who or when, no absolute word and no superlative, and its subject is the product (L68). |
| G2 | Deepest true idea | pass | Row 3, "Giving it an email address doesn't give it access", is the core, and the script carries it. Rows 10-12 (replies reach people outside your workspace, sometimes without asking again) are the other side of the same privacy idea. They are not a deeper idea that fits 60 s. Line 6 is where they belong (must-fix 1). |
| G3 | The student got it | pass | The student's main idea matches lesson.md's: "read emails you send or CC it on, without being connected to your whole inbox". Every key part is ticked against the current `film/script.txt`. **Q1:** "it gets its own in-tray, an address: forward one hotel email, or C C it, a carbon copy." is in line 4, and "OpenAI says it reads that, not your inbox, unless you connect it." is line 5 whole. The student answers both parts, the story part included. **Q2:** "a dot can search the in-tray you connect: our two thousand emails." is in line 3, "forward one hotel email" is in line 4 and "it reads that" is in line 5. The student says 2,000 against 1, the hotel email. **Q3:** "But unlike a carbon copy, a C C'd dot normally replies to all." is line 6 whole, and the student answers it. The faith note on line 5 is a wish for verification after a spoken cause and credit (the wish rule), not a fail. No key holds a takeaway line whole (G4). |
| G4 | Questions worth asking | pass | Q1 asks how and what stands for the address, Q2 asks for both sides' counts, and Q3 asks for both the CC and the carbon copy. Every key is pasted from spoken lines. After must-fix 1, Q3 must also ask who gets the reply (L60 repeated 2026-12-07). |
| G5 | Shown, not asserted | pass | Q1: items 7-11 (his tray's lid closed, its own tray, the hotel letter). Q2: the meter at 2,000 (items 5-6) against 1 (item 8). Q3: the copy that is only read (item 12) against the reply splitting to three (item 13). |
| G6 | Why it matters | pass | It quotes lines 4, 5 and 3 whole, as the current script has them. Re-copy line 3 after must-fix 1. |
| G7 | Misconception | pass | "you'd think dots need your inbox before helping. Not with Dotmail." The belief carries "need" (L89, a default stated as a must), the correction keeps the subject "dots" (L120), and it is no wider than row 2. The student found the setup "a bit confusing" but stayed and got the correction. |
| G8 | No faith steps | pass | Line 5 now has its cause (root 1 met). Line 6's missing cost is G11's and L121's, see must-fix 1. |
| G9 | Every line serves | pass (at the limit) | The changed cards (items 2, 7, 11, 17) match the voice's words. No sentence is over 20 words. Scroll-aways in the body: line 2 ("a throwaway and I'd scroll past it") and line 3 ("I'd nearly scroll away"). That is 2, the limit. "Dot" carries its kind word "ChatGPT's agent". The student's wish to know what an agent is, what the plans cost and what the address looks like is more than 60 s can hold. |
| G10 | True main idea | **must-fix 2** | The script is true. Line 5 is rows 3, 16 and 17. Line 7 is rows 1, 3 and 6. Line 8 is rows 16, 17 and 19 and keeps "our" and "emails". But `lesson.md`'s takeaway condition list holds before-side words: "no connected inbox (... the before side, line 8: 'As before, it searches ...')". That breaks G10's must-fix (L68, L66 repeated 2026-12-09: "the condition list holds no before-side words"), and the L66 entry ticks the same "condition" on line 5, an earlier line (L66 repeated 2026-12-07: no earlier line excuses one). "Without connecting your inbox" is not a limit: "your dot reads what you send" is true whether or not an inbox is connected (L100 repeated 2026-12-13: the list holds only words without which the now claim is false). The L98 entry still quotes only the takeaway's first sentence (L98 repeated 2026-12-14: tick every sentence of the takeaway, the second included). Round 2's fix 2 asked for that re-quote. |
| G11 | Carry-over limits | **must-fix 1** | Stop 1 is drawn under "UNLIKE A CARBON COPY:" (items 12-13, L101). But the line never says what goes wrong (root S4 above, L121, L92). |
| G12 | Lessons | **must-fix 1, 2, 3** | Must-fix 1: L121 and L92 (and the L92 entry's "n/a" is wrong, since a should-fix was dropped for the word budget). Must-fix 2: the L66 and L98 entries. Must-fix 3: L74 repeated 2026-12-14 (the cut list). |
| G13 | A story everyone knows | pass | The office in-tray and the carbon copy (S1-S5) carry the before ("the in-tray you connect") and the now ("its own in-tray") through to the recap. Every drawn detail has a row. S2 below covers the one story row that is not drawn. |

## Lesson check, ticked against `film/script.txt` by the critic
Correct: L3, L58 (18, in the record), L59, L60, L61, L62, L63, L64, L65, L67, L68, L69, L70, L71, L72, L76, L77, L78, L81, L84, L89, L93, L95, L96, L97, L100, L101, L102, L103, L108, L114, L115, L116, L117 (no sentence over 20), L118, L120, L123, L124 (the hotel email is drawn; see S2 for its task), L125.
Wrong:
- **L121** says "a C C'd dot normally replies to all." states what goes wrong. It states what happens, not what goes wrong, and two students could not tell whether it is a risk (root 1).
- **L92** is marked "n/a", but its 2026-12-13 rule (never drop a should-fix whose shortest form fits) applies to round 2's S4 (root 1).
- **L66** ticks "without connecting your inbox" as a condition on line 5 and on the before side (root 2).
- **L98** quotes only sentence 1 of the takeaway (root 2).
- **L74** says the cut-word greps are in the record, but the record's list misses removed spans (root 3).

## Fixes (word budget: 125 now; all fixes together 125, inside 125)

### 1. Line 6 says what happens, not what goes wrong (must-fix, G11, G12 L121, L92; round-2 S4)
- **What:** "But unlike a carbon copy, a C C'd dot normally replies to all."
  - Round 3: "Is that good or risky? The video doesn't say."
  - Round 2: "Is replying to all good or bad?"
  - Row 10 gives what goes wrong: "even people outside your workspace".
- **Fix:** two lines change, net **0**.
  - Line 6 (13 words) becomes "Unlike a carbon copy, a C C'd dot normally replies to all, outsiders too." (14 words, **+1**). "Outsiders" is row 10's "people outside your workspace". "Unlike" alone carries the contrast that "But" carried.
  - Line 3 (14 words) becomes "Without Dotmail, a dot searches the in-tray you connect: our two thousand emails." (13 words, **-1**). It is the same verb as line 8's "searches" (L76) and still present tense (L100). Row 17: "lets ChatGPT search".
  - Item 13: draw one of the three copy-list figures standing outside the office wall. Its label becomes "A CC'D DOT NORMALLY REPLIES TO ALL, OUTSIDERS TOO".
  - Re-paste Q3's key, and add the new part to Q3 in the same edit: "What changes when you CC your dot, compared with an old paper carbon copy, and who gets its reply?" (L60 repeated 2026-12-07).
  - Re-paste Q2's key ("a dot searches the in-tray you connect: our two thousand emails.").
  - Re-copy Why it matters (it quotes line 3 whole).
  - Re-quote the L3, L76, L100, L101, L121 and L92 entries.
  - Update research.md stop 1 and its narrowing bullet (add "outsiders" for row 10's "people outside your workspace"), beats.md (rows 3 and 6 of the word table, shots 5, 12-13, and the "Before" and "Where the story stops" bullets), script.md, and viewer.md's spoken lines and item 13.
- **Shortest form (L92):** "+2 outsiders too, -1 But" is the shortest that says what goes wrong. "Even outside your workspace" is +4 and needs a second cut that no line can spare: line 1's "before helping" is the hook's stakes, line 2 is the condition, and lines 7 and 9 are brand.
- **Rule:** none new (L121: a limit line says what goes wrong and when; L92 repeated 2026-12-13: a should-fix whose shortest form fits is never dropped).

### 2. lesson.md's takeaway bookkeeping was not re-ticked after line 8 changed (must-fix, G10, G12 L66, L98)
- **What:**
  - The condition list ends "no connected inbox ('unless you connect it', line 5; the before side, line 8: ...)". That puts before-side words in the condition list, and it ticks a condition on an earlier line.
  - The L66 entry ends "the condition 'without connecting your inbox' is line 5's 'unless you connect it'".
  - The L98 entry quotes only "with its own in-tray, your dot reads what you send, on Pro and Business plans."
- **Fix:** 0 spoken words.
  - The condition list becomes: "the dot's own address ('with its own in-tray'), what you send ('reads what you send'), the plans ('on Pro and Business plans')."
  - Add a separate note under it: "Not a condition: 'without connecting your inbox' is the contrast, which the before side carries ('As before, it searches the in-tray you connect: our two thousand emails.')."
  - Cut the L66 entry's last clause.
  - The L98 entry adds sentence 2: "As before, it searches the in-tray you connect: our two thousand emails." (the before word first, the story's words, no condition to place).
- **Rule:** When a fix rewrites a takeaway sentence, re-tick every Lesson check entry that names the takeaway (L66, L98, L100) and the condition list in the same edit, against each takeaway sentence.

### 3. The sweep's cut list was not built from a diff of every edited file (must-fix, G12 L74 repeated 2026-12-14)
- **What:** these spans that round 2's fixes removed are not grepped:
  - lesson.md: "then shown", "what is its address", "follows line 3's noun", "is \"it\" in both", "its other case said".
  - beats.md: "the reason to trust it", "the other case on the counted example", "round-2 state", "Proof:".
  - research.md: "Replies reach everyone".
  - package.md line 53 and research.md row 10 lost their bare "dot replies to everyone". That pattern would have found S1's stale spots.

  My own greps found no stale hit for the lesson.md, beats.md and research.md spans (only `mistakes.md`), so this fix is to the record alone.
- **Fix:** 0 spoken words.
  - Cut the record from lesson.md.
  - Build the pattern list from `diff pre_r3/<file> <file>` for every edited file, plus the spans that fixes 1-2 remove ("but unlike", "can search", "REPLIES TO ALL\"", the old condition-list clause "no connected inbox").
  - Re-run `sweep.py` and paste its output.
- **Rule:** none new (L74 repeated 2026-12-14).

### S1. Row 10's "normally" is still missing in two support spots (should-fix, G12 L76)
- **What:** these two places still drop row 10's "normally", which the voice says:
  - research.md row 10's Fact cell: "A CC'd dot replies to everyone on it".
  - brief.json's `one_line`: "A CC'd dot replies to everyone in To or Cc."
- **Fix:** 0 spoken words.
  - research.md row 10's Fact cell becomes "A CC'd dot normally replies to all on it, outsiders too".
  - brief.json's `one_line` becomes "A CC'd dot normally replies to everyone in To or Cc, even people outside your workspace."
- **Rule:** none (L76 repeated 2026-12-10: support files take the script's final words in the same edit).

### S2. OpenAI's example task is in research.md's story table but never drawn (should-fix, G9, L124)
- **What:** research.md's story table has "The hotel letter, and a reminder note a day before free cancellation ends | OpenAI's own example | row 4", but no item in viewer.md draws the note. The student: "I don't know what the dot actually does with the hotel email (summarize? book?). The example never shows a result."
- **Fix:** 0 spoken words. In item 10, the dot pins a small wordless reminder note with a bell beside the hotel letter, on a desk calendar with one day circled (no card words, L76). Update beats.md shot 10. If it can't be drawn, cut the reminder from research.md's story table instead.
- **Rule:** Every row of research.md's story table is drawn in viewer.md, or cut from the table.

### Script after all fixes (125 by `wc -w`; per line `20 5 13 20 12 14 19 12 10`; sentences `17 3 5 13 20 12 14 19 12 2 8`)
```
OpenAI's Dotmail gives your dot, ChatGPT's agent, an address: you'd think dots need your inbox before helping. Not with Dotmail.

On Pro and Business plans.

Without Dotmail, a dot searches the in-tray you connect: our two thousand emails.

With Dotmail, it gets its own in-tray, an address: forward one hotel email, or C C it, a carbon copy.

OpenAI says it reads that, not your inbox, unless you connect it.

Unlike a carbon copy, a C C'd dot normally replies to all, outsiders too.

So, what we learned: with its own in-tray, your dot reads what you send, on Pro and Business plans.

As before, it searches the in-tray you connect: our two thousand emails.

Want more? Subscribe, and comment what we should explain next.
```
Net words: fix 1 is +1 (line 6) and -1 (line 3). Fixes 2, 3, S1 and S2 are 0. The total stays at 125.
This was round 3, the last round the gate allows, so the owner decides.
