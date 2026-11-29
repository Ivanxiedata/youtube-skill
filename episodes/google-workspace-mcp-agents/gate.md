gate: pass (1 should-fix)

> Note (writer, after the claim check, 2026-11-29): this file quotes the gated wording before the claim fixes of `claims.md` rows 3-8, 10, 11, 18, 21 ("once paid, with nobody asking you", "counted as your OK", "where you clicked each step", "ask in their app", "NOBODY ASKED YOU", "APPROVE THIS PAYMENT?", eight tiles). The current words are in `film/script.txt` and `viewer.md`.

# Content gate, round 3 (re-gate, the last round): google-workspace-mcp-agents

Critic: a fresh agent that wrote neither the episode nor rounds 1-2. Read: `docs/roles/content-gate.md`, `gate_round1.md`, `gate_round2.md`, `lesson.md`, `viewer.md`, `film/script.txt`, `research.md`, `gate_student3.md`, and every open `check: gate` lesson in `docs/lessons.md` (L3, L58-L72, L74, L76-L78, L81, L82, L84, L89, L92, L93, L95).
Re-gate mode: this round re-checks round 2's 1 must-fix and 3 should-fix and every changed line (line 8, line 9 the takeaway, items 15, 18, 20, and `lesson.md`), and runs G1, G2, G3 and G10 in full. Anything new elsewhere is a should-fix unless it breaks G1, G2, G10 or an open `check: gate` lesson.

**G0:** pass. `viewer.md` holds only the spoken lines and plain picture descriptions; its 10 spoken lines match `film/script.txt` word for word (diffed, blank lines ignored).

**Word budget:** style A, 120-125 words, at most 5% over (131.25). The script is **131** (`wc -w film/script.txt`). The only fix below is 0 spoken words, so the total stays 131. Line 8 is now 16 words (+1 from round 2) and the takeaway 23 (net 0); the round-2 draft voice ended at 55.9 s with 130 words, so one more word lands near 56.3 s, inside 60 s.

## Student (copied verbatim from `gate_student3.md`)


### Main idea
When an AI agent connects to your Google apps through Google Workspace MCP, handing it a key at sign-in is no longer treated as your permission to send things. By default, sending to other people waits for your explicit yes, while private work like a draft runs on its own.

### Explained to a friend
1. Google Workspace MCP is a "door" that lets an AI agent reach Gmail, Drive, Docs, Sheets and similar apps. The video's example is one email reply. The agent can write the draft by itself, but it won't send it until you tap "Allow once" on your phone.

2. Before, it was like early online card payments. Card details alone could complete a payment and nobody checked with you. In the same way, the key you gave an agent at sign-in counted as your OK, so the agent could draft and send the reply without asking. That worked when you clicked every step yourself. It doesn't suit agents that act alone.

3. Now it's like banks that ask you to approve a payment in their app. At the agent's door, Google checks each step (draft, send) against your company's rules: permissions, data-loss rules and classification labels. A private draft runs alone. Sending to others waits for your yes, unless you choose "always allow".

### Can't explain / on faith / scroll away
- "M C P": never spelled out. I don't know what it stands for or how it differs from a normal Gmail connection.
- "Data-loss rules" and "classification labels": I can't explain either. I'd guess they stop sensitive data leaving the company, but the video doesn't say.
- "Permissions: same as yours": I don't know what this means. Does the agent get my permissions, or only a subset?
- "Google says" the key counted as your OK: I took this on faith, with no source and no explanation of why it was designed that way.
- "By default": I don't know who sets the default, or how "always allow" is turned on. Is it per action, or per agent?
- The card comparison is hazy. Online payments before were not really "nobody asking you" in a way I could check, and I'm taking the analogy on faith.
- Where is this? Is it a Google product I can use today, or an announcement? The video doesn't say.
- Scroll-away moments: the title card with "Google Workspace MCP" (line 1) tells me nothing and just repeats the name. The "Here's how, with your bank card" line is a detour before I know why I should care. The final "Want more? Subscribe" line (the call to action).
- The line "That fit apps where you clicked each step, not agents acting alone" is dense. I had to think to follow it.

### Answers to the 3 questions
1. Before, an agent's Gmail key was like card details online that alone completed a payment. Whoever held the key could act, and nobody asked you again. Google says the key, given at sign-in, counted as your OK too, so the agent's draft and send both just ran.

2. Now the agent's one reply splits into two steps. The draft is private and runs on its own. The send, which goes to other people, waits for your yes, and you tap "Allow once" on your phone. That's like banks that ask you to approve a payment in their app before some payments go through. You can pick "always allow" to skip the question.

3. A key given at sign-in was meant for apps where you clicked each step yourself, so the click was the real OK. An agent acts alone, so the key says nothing about whether you want this particular email sent. So by default your yes at the moment of sending is what counts, not the key.

## G1-G13

| # | Check | Result | Evidence |
|---|---|---|---|
| G1 | Main idea is an insight | pass | "At your AI agent's door, a Gmail key given at sign-in is no longer your OK to send; by default, your yes is." 23 words (`wc -w`, matches `lesson.md`'s "(23 words)"). It says what the viewer will think differently (who gives the OK to send), with no who, when or count; its absolutes are hedged ("no longer", "by default") and row 2 says it ("a valid token is no longer enough"). |
| G2 | Deepest true idea | pass | Row 2 is still the deepest idea that fits 60 s. The "done, but not yet" gaps are carried as conditions, not a deeper idea: the prompts cover the door, not the REST APIs (row 10, "at your agent's door"), the requirement is enforced from Feb 1, 2027 (row 3, left out on purpose as news), and "always allow" / admin Allow (rows 8, 8d, "by default"). Row 7c (the yes is bound to the exact call) is a mechanism of the same idea, not a deeper one. |
| G3 | The student got it | pass | **Main idea:** "handing it a key at sign-in is no longer treated as your permission to send things. By default, sending to other people waits for your explicit yes, while private work like a draft runs on its own" matches `lesson.md` with the place ("through Google Workspace MCP"), "to send" and "by default". **Q1** complete: card details alone completed a payment, nobody checked; the key given at sign-in, "Google says", counted as your OK; draft and send both ran. **Q2** complete across the whole notes: the draft runs alone, the send waits for "Allow once", banks ask in their app before some payments, "always allow"; the company-rules check is not in the Q2 answer but is in "Explained to a friend" #3 ("Google checks each step (draft, send) against your company's rules"), and the gate grades the whole notes. **Q3** gives the spoken reason: "meant for apps where you clicked each step yourself... An agent acts alone." **Faith flags:** "Google says ... with no source and no explanation of why" comes after the student repeated the credit and the spoken reason (Q3) correctly: the wish rule. "The card comparison is hazy ... taking the analogy on faith" doubts the history, not the lesson: the student answered Q1 with it fully, line 4 hedges it ("once"), and row S1 supports it ("this has not generally been true for Internet transactions"); no spare words to cite it, so a wish. "Who sets the default, how always allow is turned on": the hedge's other case now says who ("unless you always allow"), and the student repeated it ("unless you choose 'always allow'"); the rest is a wish. **Re-tick of every key against the current script (L60, quoted):** Q1: line 4 "Online, card details alone once paid, with nobody asking you." and line 6 "An agent's Gmail key, given at sign-in, Google says, counted as your OK too." Q2: line 9 "Now many banks ask in their app before some payments.", line 11 "At that door, Google checks each step against your company's rules." and line 12 "Your private draft runs alone; sending to others waits for your yes, unless you always allow." Q3: line 6 "Google says, counted as your OK too." and line 7 "That fit apps where you clicked each step, not agents acting alone." Every part spoken. Grep of `lesson.md` for round 2's removed words ("always allowed", "at your agent's door, like card details", "GOOGLE'S DOOR"): no hits. |
| G4 | Questions worth asking | pass | Q1 how, Q2 what changes (asks for draft, send and the bank part of its key), Q3 why. Unchanged since round 2. |
| G5 | Shown, not asserted | pass | Q1: items 6-9 (PAY -> PAID with the phone dark, "NOBODY ASKED YOU", both chips "RAN"). Q2: items 12-13 (the bank's ask, "PAY" waiting) and 16-18 ("RAN ALONE · PRIVATE" vs "WAITS FOR YOUR YES", the gate held until "ALLOW ONCE", "UNLESS YOU ALWAYS ALLOW"). Q3: item 10 vs 11. Every Picture line in `lesson.md` re-ticked against the current `viewer.md`: labels match (item 18 now "UNLESS YOU ALWAYS ALLOW", as Q2's Picture line quotes). |
| G6 | Why it matters | pass | `lesson.md`'s "Why it matters" re-quoted from the current lines: the before and its reason (lines 6-7), the rules check (line 11), draft vs send "unless you always allow" (line 12). Every part spoken; it names what changes, not a proxy. |
| G7 | Misconception | pass | Said: line 6 "counted as your OK too"; corrected: line 12 and the takeaway "a key isn't your OK to send at your agent's door; by default, your yes is". `lesson.md`'s Misconception quotes both current lines verbatim. Worded as the step (L89). |
| G8 | No faith steps | pass (round 2's should-fix 2 fixed) | Line 12 now says who makes the other case happen: "unless you always allow"; the student no longer reads it as a loophole (it repeats it as "unless you choose 'always allow'"). Line 7 gives the key's reason (L64), "Google says" credits the claim (L69), and "private" / "to others" is the reason the draft runs and the send waits. |
| G9 | Every line serves | pass (round 2's should-fixes 1 and 3 fixed) | The takeaway's main clause now comes right after the analogy; the student no longer flags it. The board shows "SAME AS YOURS" under "PERMISSIONS" (row 12). The student asks whether that means the agent gets all of your permissions or a subset: the label answers it (the same, row 12), so it is a wish; "DATA-LOSS RULES" and "CLASSIFICATION LABELS" stay unglossed because no row glosses them (round 2's ruling; the full list goes in the description). "M C P" never spelled out: the kind word "your AI agent's door" is in line 1 and the student explained it correctly, so a wish. L76: "door", "key", "draft", "send", "your yes", "OK" each one thing. Body scroll-aways: one ("That fit apps where you clicked each step, not agents acting alone" is dense); the title card, line 2 and the closing ask are exempt. |
| G10 | True main idea | pass (round 2's must-fix 1 fixed) | **Spoken:** the takeaway "like card details, a key isn't your OK to send at your agent's door; by default, your yes is." (23 words, longer than line 12's 16) keeps every condition: "at your agent's door" (rows 3, 10), "to send" (rows 8, 8b), "by default" (rows 8, 8c, 8d). It does not claim your yes beats a company block (row 9) or that the rule reaches the REST APIs (row 10). True today at the door: the servers with their confirmations are generally available (row 1, Nov 24, 2026); only the requirement to use them is enforced from 2027 (row 3), and the script doesn't claim that. **On screen:** the closing card (items 20-21) now reads "A KEY ISN'T YOUR OK TO SEND" / "AT YOUR AGENT'S DOOR" / "YOUR YES IS" / "BY DEFAULT", in the order the voice says it, with all three conditions. Unit: steps (draft, send), the same as the strip it closes on (item 19). |
| G11 | Carry-over limits | pass | No stranger drawn; "many banks", "some payments" (S2, S3); "unless you always allow" no longer reads as undoing the rule. The student's "nobody asking you ... I couldn't check" doubts the story's history, not a false carry-over (row S1 supports it). |
| G12 | Lessons | pass; see Should-fix 1 | L66 now met on the card (round 2's must-fix). Every Lesson check entry re-ticked against the current script and `viewer.md`, and every quote in it is current: L3 (lines 4, 6, 9, 12 and the takeaway), L58 (23 words, no who/when/count), L59, L60 (every key quoted in G3), L61, L62, L63, L64, L65, L66 (items 20, 21), L67, L68, L69, L70 (item 9), L71 ("1 REPLY" said; brand "60s" exempt), L72, L76, L77, L84, L89, L95 ("one reply" kept in line 1); L78, L81, L92, L93 n/a; L82 holds (script and viewer.md unchanged since the student ran). The L74 entry itself is stale in what it names: it says the quotes come from "the round-2 `film/script.txt`" and that "every word cut in round 1" was grepped, while the script under gate is the one fixed after round 2 and round 2 removed "always allowed" and the old takeaway order. The grep is in fact clean (G3), so no stale quote: a should-fix, not a must-fix (Should-fix 1). |
| G13 | A story everyone knows | pass | Before in the story's words (line 4, row S1), now in the story's words (line 9, rows S2, S3), the takeaway's "card details" first said in line 4. The mechanism matches (card details = the key; the bank's ask = the send waiting for your yes; "some payments" = some steps), and every drawn story detail (checkout page, bank app card) has a row. |

## Round 2 re-check
| Round-2 fix | Now |
|---|---|
| MF1 takeaway card drops "at your agent's door" | fixed: item 20 "A KEY ISN'T YOUR OK TO SEND" / "AT YOUR AGENT'S DOOR", the voice's own words; `lesson.md`'s takeaway conditions name the card |
| SF1 takeaway a mouthful | fixed: "like card details, a key isn't your OK to send at your agent's door; by default, your yes is." (net 0); the student no longer flags it |
| SF2 "unless always allowed" reads as a loophole | fixed: "unless you always allow" (+1, total 131), item 18 matches; grep of `lesson.md` for "always allowed": no hits |
| SF3 rules board unexplained | fixed as specified: "SAME AS YOURS" under "PERMISSIONS" (row 12); the other two stay unglossed (no row) |

## Must-fix
None.

## Should-fix

### Should-fix 1: `lesson.md`'s Lesson check names the wrong round (G12, L74)
- **What:** `lesson.md` line 27 says the Lesson check is "quoted from the current `film/script.txt` and `viewer.md`, round 2", and the L74 entry (line 44) says "every quote above re-taken from the round-2 `film/script.txt`; every word cut in round 1 grepped in this file". The script under gate is the one after round 2's fixes, and round 2 removed "always allowed" and the old takeaway order ("at your agent's door, like card details"). Every quote is in fact current and the grep is clean, so this is a label, not a stale quote. Severity: should-fix.
- **Fix:** 0 spoken words (script stays 131). In `lesson.md` line 27, change "round 2" to "round 3 (after round 2's fixes)". In line 44, replace "every quote above re-taken from the round-2 `film/script.txt`; every word cut in round 1 grepped in this file" with "every quote above re-taken from the `film/script.txt` gated in round 3; every word cut in rounds 1 and 2 (round 2: "always allowed", "at your agent's door, like card details") grepped in this file, no hits".
- **Rule:** none (L74 covers it: after every fix round, re-date the Lesson check and list the words that round removed).
