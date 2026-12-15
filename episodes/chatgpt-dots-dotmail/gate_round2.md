gate: fail (4 must-fix, 4 should-fix)

# Content gate: chatgpt-dots-dotmail (round 2, re-gate)

Critic: a fresh agent that wrote none of the episode. Script: `film/script.txt`, 124 words (`wc -w`), per line `20 5 14 20 13 13 19 10 10`, sentences `17 3 5 14 20 13 13 19 10 2 8` (split on `.?!` only).
G0: the `## Spoken` lines of `viewer.md` match `film/script.txt` exactly (`diff`: no output). The on-screen list holds only words and plain pictures, with no notes, ids or shot numbers. **Pass.**
Changed lines: I diffed every file against `/home/runner/work/_temp/chatgpt-dots-dotmail/pre_r2/` (script.txt, viewer.md, lesson.md, beats.md, research.md, package.md).

## Student (round 2)

### Main idea
OpenAI's Dotmail gives ChatGPT's agent (the "dot") its own email address, so it can read just the emails you send it instead of needing access to your whole inbox.

### What I learned
- Without Dotmail, the dot has to search the inbox you connect. In the example that is a tall stack of 2,000 emails, and the dot goes through them with a magnifying glass.
- With Dotmail, the dot gets its own small in-tray with an email address. You forward one email (the example was a hotel email) or CC the dot, and it reads that one. OpenAI says it has no access to the rest of your inbox.
- CC means carbon copy, like a second copy made with carbon paper. A paper carbon copy is only read. A CC'd dot normally replies to all, so everyone on the copy list gets its reply.
- It is available on Pro and Business plans.

### What I couldn't explain, took on faith, or would scroll past
- "Dot" is never explained beyond "ChatGPT's agent". I don't know what an agent is or why it is called a dot. I'd stay, but I'm a bit lost.
- I took "no access to the rest of your inbox" on faith. It is only "OpenAI says", with no why or how.
- "Pro and Business plans": I don't know what they cost or whether my plan counts. The line is dropped in early with no context ("On Pro and Business plans.") and I'd skim past it.
- The carbon copy comparison is dated. I'm not sure what carbon paper is, and the line "unlike a carbon copy, a C C'd dot normally replies to all" is confusing. Is replying to all good or bad? Why "normally"? Can I turn it off? I'd scroll away here.
- Why would I choose Dotmail over connecting my inbox? The video says what each does but not when to pick which. Connecting the inbox finds more (2,000 emails), and Dotmail is private, but it never says so.
- "Our two thousand emails" is a made-up example number, which I only partly follow.
- The recap near the end repeats earlier lines, so I'd scroll past it.

### Answers to the 3 questions
1. Dotmail gives the dot its own in-tray, which is its own email address. You forward or CC an email to it, so it reads only that email and not your inbox. The video doesn't say what the address is in the office story. I think it is a small separate desk with its own in-tray, next to the person's desk. I can't recall an actual address text, only the label "its own in-tray: an email address".
2. With your inbox connected, the dot can work from 2,000 emails. When you forward with Dotmail, it works from 1, the hotel email.
3. A paper carbon copy is only read. A CC'd dot normally replies to all, so it sends a reply to everyone on the copy list.

## Round-1 fails, re-checked

| Root | Round-1 fail | Verdict | Why |
|---|---|---|---|
| A | The hook "OpenAI says it never does" claimed more than row 2 (G7, L89) | **met** | "you'd think it needs your inbox before helping. Not with Dotmail." Row 2 holds only with Dotmail ("You don't need to connect your Gmail or Outlook inbox"), and the correction names the feature. Card item 3 reads "NOT WITH DOTMAIL". The Misconception entry and `package.md` Chosen now use the new words. |
| B | Line 1 put the feature before the maker and kind word, and "dot" had no kind word in its line (G9, L67, L115) | **met** | "OpenAI's Dotmail gives your dot, ChatGPT's agent, an address". The maker and the topic's name come first, as the title card reads (L14). Dotmail's kind (an address) is the verb's object, the same pattern as L67's 2026-12-02 example "Copilot connectors let Copilot, Microsoft's A I". The dot gets its apposition "ChatGPT's agent" in line 1. Line 1 is 20 words. |
| C | "reads only what you send" dropped the condition (G10), and line 5's result had no cause (G8, L64) | **half met** | G10 part met: "only" is cut, the main idea carries "without you connecting your inbox", and line 8 says the other case. G8 part **not met**: "OpenAI says it reads that, without access to the rest of your inbox." restates the result ("not the rest" becomes "without access to the rest") and gives no cause. The student again: "I took 'no access to the rest of your inbox' on faith. It is only 'OpenAI says', with no why or how." See must-fix 1. |
| D | The takeaway dropped "plans", and card 16 put the condition first (G10, L66, L98) | **met** | "your dot reads what you send, on Pro and Business plans." Card 16 has the condition after the claim. |
| G | The meter label used the dot's own-tray words for the connected tray (G9, L76, L114) | **met** | Items 6 and 17 read "THE IN-TRAY YOU CONNECT: EMAILS". Items 8 and 15 read "ITS OWN IN-TRAY: EMAILS". |
| H | Why it matters was a paraphrase (G6, L72) | **met** | It quotes lines 4, 5 and 3 whole. It must be re-copied after must-fix 1 changes line 5. |
| I | research.md and package.md kept words the script had dropped (G12, L74, L76) | **mostly met** | "see/sees", "customer" and "PAPER CARBON COPY" are gone from research.md. But research.md's stop 1 still heads "a CC'd dot **can answer**", and lesson.md's L101 entry repeats it, while the voice says "normally replies to all". package.md's description line 2 dropped row 10's "normally" ("a CC'd dot replies to everyone"), which round 2's "normally" fix should also have changed. See must-fix 3. |
| E | "can reply to all" sounded optional (G11, L121; should-fix) | **met** | "a C C'd dot normally replies to all." The student repeats it correctly. The student's new question ("good or bad?") is should-fix S4. |
| F | The one email had no content (G9, L124; should-fix) | **met** | "forward one hotel email". Items 8, 10 and 15 draw the hotel letter, and the student recalls "the hotel email". |

## G0-G13

| # | Check | Verdict | Reason |
|---|---|---|---|
| G0 | viewer.md | pass | See above. |
| G1 | Main idea is an insight | pass | "With Dotmail, a ChatGPT dot can work on the emails you send it, without you connecting your inbox." It is 18 words (`wc -w`), a belief the viewer changes (you don't hand over your inbox), with no who or when and no absolute word. The subject is the product (L68). |
| G2 | Deepest true idea | pass | Row 3's "an address isn't access" is already the core. Row 15 (sending to others, rolling out) and rows 12-13 (it can send without asking again, it can misunderstand) are second ideas, not deeper ones. |
| G3 | The student got it | pass (the faith mark goes to G8) | The student's main idea matches ("read just the emails you send it instead of needing access to your whole inbox"). Every key part, ticked against `film/script.txt`: Q1 "it gets its own in-tray, an address: forward one hotel email, or C C it, a carbon copy." is in line 4, and "OpenAI says it reads that, without access to the rest of your inbox." is line 5 whole. Q2 "a dot can search the in-tray you connect: our two thousand emails." is in line 3, "forward one hotel email" in line 4, "it reads that" in line 5. Q3 "But unlike a carbon copy, a C C'd dot normally replies to all." is line 6 whole. Q2 and Q3 were answered fully. On Q1, the student marked line 5 as taken on faith, which is G8's (overlap rule, must-fix 1). The student also hedged on the story part ("I think it is a small separate desk with its own in-tray") because of the question's wording (S2). |
| G4 | Questions worth asking | should-fix (S2) | Q1 asks "what is its address in the office story", but the in-tray stands for the address, so the student looked for an address text. Every key is pasted from spoken lines, and none holds a takeaway line. |
| G5 | Shown, not asserted | pass | Q1: items 7-11 (his tray's lid closed, its own tray, the hotel letter). Q2: the meter at 2,000 (items 5-6) against 1 (item 8). Q3: the copy that is only read (item 12) against the reply splitting to three (item 13). |
| G6 | Why it matters | pass (re-copy after fix 1) | It quotes lines 3, 4 and 5 word for word. |
| G7 | Misconception | pass; S1 should-fix | The belief is said and corrected (A met). The belief carries "needs", so a before that is true by default reads as a belief (L89). The pronoun in "you'd think **it** needs your inbox" follows "an address:", where "Dotmail", "your dot" and "an address" are all candidates. beats.md's own round-1 note rejected "it" as ambiguous for this reason (L120). S1. |
| G8 | No faith steps | **must-fix 1** | Line 5 is a result line with no cause (L64 repeated 2026-12-09), and the student marked it as taken on faith. The sources give the cause: a dot works with "the apps you've connected" (row 16), and with Dotmail "You don't need to connect" the inbox (row 2). |
| G9 | Every line serves | should-fix (S3); scroll-aways at the limit | Item 7's card says "AN EMAIL ADDRESS", but line 4, the line under it, says "an address" (L76: a card is the voice's words cut down). All sentences are 20 words or fewer. The student would scroll at line 6 and at the recap, and would "skim" line 2. That is 2 firm moments, which is the limit. Line 6's part is S4. |
| G10 | True main idea | **must-fix 2** | The main idea and line 7 are true (rows 1, 2, 3, 6). Line 8 is the takeaway's before side, "Connect your inbox, and it can search our two thousand." It has no before word to open it and does not say whose before it is (L66, L98, L100 repeated 2026-12-08, 2026-12-10, 2026-12-12: "as before, ..."). It drops the counted thing's noun, "emails" (L67 repeated 2026-12-03, L95: every number carries its unit, and a cut never drops the noun). The picture it closes on counts "EMAILS". And it is an imperative, heard as advice to connect your inbox, the opposite of the lesson (L98: read a reworded line for a second meaning). The student: "Why would I choose Dotmail over connecting my inbox?" |
| G11 | Carry-over limits | pass; S4 should-fix | Stop 1 is drawn under "UNLIKE A CARBON COPY:" (items 12-13, L101). "normally" is now spoken (E met). |
| G12 | Lessons | **must-fix 3, 4** (and the Lesson check entries broken by 1, 2) | 3: stale words in support files (see the table above). 4: the sweep record (below). Wrong Lesson check entries: **L64** cites line 5 as the reason, but line 5 is a restatement (root 1). **L66, L67, L95, L98, L100** pass line 8 as the before side and say "line 8 'our two thousand' follows line 3's noun", but the noun is gone (root 2). **L101** says "can answer" (root 3). |
| G13 | A story everyone knows | pass | The office in-tray and the carbon copy (S1-S5) carry the before ("the in-tray you connect") and the now ("its own in-tray"). Every drawn detail has a row. |

## Lesson check, ticked against `film/script.txt` by the critic
All entries were ticked against the current script. Correct: L3, L58 (18 by `wc -w`), L59, L60, L61, L62, L63, L65, L68, L69, L70, L71, L72, L76 (S3 aside), L77, L78, L81, L84, L89, L92, L93, L96, L97, L102, L103, L108, L114, L115, L116, L117 (no sentence over 20), L118, L120 (S1 aside), L121 (S4 aside), L123, L124, L125. Wrong: **L64** (root 1); **L66, L67 ("the hedge's other case: 'Connect your inbox ...'"), L95, L98 (line 8 not covered), L100** (root 2); **L101** (root 3); **L74** (root 4: the counts are in the record, but the record is not what ran).

## Fixes (word budget: 124 now; all fixes together 125, inside 125)

### 1. Line 5's result has no cause (must-fix, G8, G12 L64)
- **What:** "OpenAI says it reads that, without access to the rest of your inbox." "Without access" renames "not the rest"; it is not a reason. The student took it on faith.
- **Fix:** line 5 (13 words) becomes "OpenAI says it reads that, not your inbox, unless you connect it." (12 words, **-1**). Rows 2, 3, 16, 17: a dot reaches only what you connect, so no connection means no inbox. The hedge names who decides, "you" (L67 2026-11-29), and gives its other case.
  - Card item 11 becomes "OPENAI SAYS: NOT YOUR INBOX, UNLESS YOU CONNECT IT".
  - Re-paste the Q1 key and the Q2 key ("it reads that" is unchanged).
  - Re-copy Why it matters (L72) and the L62, L64 and Misconception quotes.
  - Update research.md's "script's verbs" bullet ("without access to ...") and beats.md shots 10-11 and its Close/Proof bullets.
  - Add "without access" and "no access" to the sweep.
- **Rule:** A maker's "it can't see X" line gives the cause the sources give (what the tech reaches, and why X isn't in it), never the same result in other words ("without access" for "not").

### 2. The takeaway's before side: no before word, no unit, heard as advice (must-fix, G10, G12 L66, L98, L100, L67, L95)
- **What:** "Connect your inbox, and it can search our two thousand."
- **Fix:** line 8 (10 words) becomes "As before, it searches the in-tray you connect: our two thousand emails." (12 words, **+2**). It opens with the before word, is in the present tense, says whose ("our"), keeps the unit, and repeats line 3's story words and verb (rows 16, 17, 19).
  - Item 17's panel becomes "AS BEFORE: THE IN-TRAY YOU CONNECT", with the meter "THE IN-TRAY YOU CONNECT: EMAILS" at 2,000, "OUR EXAMPLE", the magnifier kept.
  - Re-quote the L66, L67, L95, L98 and L100 entries and the takeaway condition list (the other case is now "As before, it searches the in-tray you connect").
  - Update research.md's narrowing bullet "So the voice says the other case: ...", beats.md shot 17 and its Close bullet, and script.md.
  - Add "connect your inbox, and" and "search our two thousand\." to the sweep.
- **Rule:** none new (L66, L100 repeated 2026-12-12: the takeaway's before side opens "as before" and names whose it is; L67 repeated 2026-12-03: a number keeps its unit).

### 3. Support files keep the old stop verb and lose "normally" (must-fix, G12 L76, L74)
- **What:**
  - research.md stop 1 heads "a CC'd dot **can answer**", and lesson.md's L101 entry says "(a CC'd dot can answer)". The voice says "normally replies to all".
  - package.md description line 2 says "a CC'd dot replies to everyone in To or Cc" without row 10's "normally", which the voice now carries (L76 repeated 2026-12-07: package.md's description takes every word swap in the same edit).
- **Fix:** 0 spoken words.
  - research.md stop 1 becomes "**Unlike a carbon copy, which only informs, a CC'd dot normally replies to all.**"
  - lesson.md L101 entry becomes "(a CC'd dot normally replies to all)".
  - package.md description line 2 becomes "... a CC'd dot normally replies to everyone in To or Cc, even people outside your workspace, so for a private reply forward to it alone." (row 10's own words, rows 10-11).
  - Fixes 1 and 2 also land in research.md's narrowing list and package.md's "moment" line ("without access to the rest of your inbox" becomes the new line 5 wording) in the same edit.
- **Rule:** none new (L76 repeated 2026-12-10: research.md and package.md take the script's final verb in the same edit).

### 4. The sweep record is not what ran, and misses removed spans (must-fix, G12 L74 repeated 2026-12-10, 2026-12-13)
- **What:**
  - The record shows `python3 -c '<split film/script.txt on . ? !, print each sentence's word count>'`, a placeholder, not the command that ran.
  - Every grep is printed bare, but `sweep.sh` pipes each one through `| grep -v "^./lesson.md:.*sweep" || echo "(no hits)"`, a filter the record never shows.
  - The nested self-hits (`./lesson.md:107:./lesson.md:103:./mistakes.md:14:...`) show that a record was in lesson.md while the sweep ran.
  - Round 2's removed spans are not each grepped alone: "not the rest" (line 5), "Not our" (line 8), "ONE EMAIL" / "one email" (item 8), "paper carbon" and "empty-handed" (research.md stops), "gives it no access" (package.md), "amber stamp" (beats.md).
- **Fix:** 0 spoken words.
  - Cut the record from lesson.md first.
  - Make `sweep.sh` echo the exact command it runs, its filter included, with the Python one-liner written out.
  - Grep each removed span and word of round 2 and of fixes 1-3 alone, with `grep -rinE` over the whole folder.
  - Paste the record only after the run.
- **Rule:** The sweep script prints each command exactly as it runs it, filters and the Python one-liner included, so the record can never show a command that differs from the one that produced its output.

### S1. "it" after "an address:" (should-fix, G7, L120)
- **Fix:** in line 1, "you'd think it needs your inbox" becomes "you'd think dots need your inbox" (**0** words; row 20's noun). The card in item 2 becomes "DOTS NEED YOUR INBOX?". Re-quote the L63, L120 and Misconception entries.
- **Rule:** none (L120 covers it).

### S2. Q1 asks for "its address in the office story" (should-fix, G4)
- **Fix:** 0 spoken words. In lesson.md, Q1 becomes "How does Dotmail let your dot work on an email without your inbox, and what stands for its address in the office story?". The key is unchanged.
- **Rule:** When the story stands for a thing, the question asks what stands for it, never "what is it" in the story.

### S3. Item 7's card adds "EMAIL" to the voice's "an address" (should-fix, G9, L76)
- **Fix:** 0 spoken words. Item 7's card becomes "ITS OWN IN-TRAY: AN ADDRESS" (line 4's words cut down). Update beats.md shot 7 and lesson.md's L103 entry.
- **Rule:** none (L76 covers it).

### S4. Line 6: "Is replying to all good or bad? ... I'd scroll away here" (should-fix, G11, L121)
- **What:** the line says when (CC'd) but not what it costs you. Row 10: "even people outside your workspace".
- **Shortest form (L92):** "a C C'd dot normally replies to all, even outside your workspace." (+4). **Cut tried:** line 1's "before helping" (-2) loses the hook's stakes word, and line 7's "So, what we learned:" is brand. After fixes 1-2 the script is at 125, so this does not fit.
- **Fix:** leave line 6 as it is, and say the cost in the description, as fix 3 does.
- **Rule:** none (L121 covers it).

### Script after all fixes (125 by `wc -w`; per line `20 5 14 20 12 13 19 12 10`; sentences `17 3 5 14 20 12 13 19 12 2 8`)
```
OpenAI's Dotmail gives your dot, ChatGPT's agent, an address: you'd think dots need your inbox before helping. Not with Dotmail.

On Pro and Business plans.

Without Dotmail, a dot can search the in-tray you connect: our two thousand emails.

With Dotmail, it gets its own in-tray, an address: forward one hotel email, or C C it, a carbon copy.

OpenAI says it reads that, not your inbox, unless you connect it.

But unlike a carbon copy, a C C'd dot normally replies to all.

So, what we learned: with its own in-tray, your dot reads what you send, on Pro and Business plans.

As before, it searches the in-tray you connect: our two thousand emails.

Want more? Subscribe, and comment what we should explain next.
```
Net words: fix 1 -1, fix 2 +2, S1 0, fixes 3, 4, S2, S3 0. Total 124 -> 125.
