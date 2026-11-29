> Note (writer, after the claim check, 2026-11-29): this file quotes the gated wording before the claim fixes of `claims.md` rows 3-8, 10, 11, 18, 21 ("once paid, with nobody asking you", "counted as your OK", "where you clicked each step", "ask in their app", "NOBODY ASKED YOU", "APPROVE THIS PAYMENT?", eight tiles). The current words are in `film/script.txt` and `viewer.md`.

gate: fail (1 must-fix, 3 should-fix)

# Content gate, round 2 (re-gate): google-workspace-mcp-agents

Critic: a fresh agent that wrote neither the episode nor round 1. Read: `docs/roles/content-gate.md`, `gate_round1.md`, `lesson.md`, `viewer.md`, `film/script.txt`, `research.md`, `gate_student2.md`, and every open `check: gate` lesson in `docs/lessons.md`.
In re-gate mode, this round re-checks round 1's 6 must-fix and 2 should-fix and every changed line (1, 2, 3, 4, 5, 8, 9, the rules board, lesson.md), and runs G1, G2, G3 and G10 in full. Anything new elsewhere is a should-fix unless it breaks G1, G2, G10 or an open `check: gate` lesson.

**G0:** pass. `viewer.md` holds only the spoken lines and plain picture descriptions. Its 10 spoken lines match `film/script.txt` word for word (diffed, blank lines ignored).

**Word budget:** style A, 120-125 words, at most 5% over (131.25). The script is 130 words (`wc -w`), and the draft voice ends at 55.9 s. With the fixes below it is **131**: Must-fix 1 is +0, Should-fix 1 is +0, Should-fix 2 is +1 and Should-fix 3 is +0. Line 1 is untouched (19 words, 7.87 s). Should-fix 2 is the only fix that adds a word. If the re-voice runs past 58 s, drop it first.

## Student (copied verbatim from `gate_student2.md`)

### Main idea
When an AI agent works in your Google apps through Google Workspace MCP, handing it a key at sign-in is no longer treated as your approval to send things. By default, sending to other people waits for you to say yes.

### Explained to a friend
1. Google Workspace MCP is a "door" that lets an AI agent reach Gmail, Drive, Docs and so on. The example is one email reply. The agent can draft it alone, but the send waits until you tap "Allow once" on your phone.

2. Before, it was like paying online with only your card details. You typed the card, pressed pay, and nobody asked you to confirm. In the same way, the key you gave the agent at sign-in counted as your OK, so the agent could draft and send without asking you.

3. That worked for apps where you clicked every step yourself. It doesn't suit an agent acting alone, sending many emails. So it is like banks that now ask you to approve a payment in their app. At the door, Google checks each step against your company's rules. The private draft runs alone. Sending to others waits for your yes, unless you set it to "always allowed".

### Can't explain / on faith / scroll away
- "M C P": never spelled out. I don't know what it stands for or what it technically is.
- "Google says, counted as your OK too": taken on faith. There is no source, and I don't know when or where Google said it.
- "Door": a metaphor. I'm not sure if it is a real product component or only an image.
- "Your company's rules", "data-loss rules", "classification labels": I can't explain these. They flash by as ticks with no detail.
- "Permissions": I only get it vaguely.
- "Unless always allowed": said in one breath. I don't know who sets it, where, or the risk. It sounds like it undoes the whole point.
- "By default": I don't know who can change the default, or whether it applies to personal accounts or only company ones.
- "Your yes" versus "a key": I had to take on faith why a sign-in key isn't consent. The card analogy helps, but the video doesn't say why a key is weaker than a tap.
- Does this apply to every agent, or only Google's? Not said.
- Scroll-away moments: the title card and "Here's how, with your bank card" (a slow detour). Also the rules board with three labels read too quickly, and the last line, "at your agent's door, like card details, a key isn't your OK to send; by default, your yes is". It is a mouthful and I had to reread it in my head.

### Answers to the 3 questions
1. How was an AI agent's Gmail key like card details online, before?
Online, card details alone could complete a payment, and nobody checked with you. The agent's Gmail key worked the same way. You handed it over at sign-in, and Google counted that as your OK for everything the agent did afterwards. The agent's draft and its send both ran with no further question to you.

2. What changes now for your agent's one reply, its draft and its send, and how is that like paying online today?
The draft is private, so it runs alone. The send goes to other people, so it waits for your yes, and you tap "Allow once" on your phone. Many banks now work the same way. Before some payments they ask you to approve in their app, and the payment waits until you do. Google also checks each step against your company's rules at the door.

3. Why does a key given at sign-in no longer count as your OK?
That arrangement fit apps where you clicked each step yourself, so each click was your OK. An agent acts alone and can send many things with nobody at the desk. A key handed over once doesn't say you approve this particular send. So now, by default, your yes is what counts for sending, unless you've set it to always allowed.

## G1-G13

| # | Check | Result | Evidence |
|---|---|---|---|
| G1 | Main idea is an insight | pass | "At your AI agent's door, a Gmail key given at sign-in is no longer your OK to send; by default, your yes is." It is 23 words (recounted), and it says what the viewer will think differently: who gives the OK to send. It has no who, when or how many. Its absolutes are hedged ("no longer", "by default"), and row 2 supports it ("a valid token is no longer enough"). |
| G2 | Deepest true idea | pass | Row 2 is the deepest idea that fits 60 s. The "not yet" gaps are enforcement only from Feb 1, 2027 (row 3) and the REST APIs, which these prompts don't cover (row 10). Both are conditions on this idea, carried by "at your agent's door", so they are not a deeper idea. Row 7c (the yes is bound to the exact call) sharpens the same idea; it would answer the student's "why a key is weaker than a tap", but it is a mechanism, and Q3 is already answered (see G3). |
| G3 | The student got it | pass | **Main idea:** the student's "handing it a key at sign-in is no longer treated as your approval to send things. By default, sending to other people waits for you to say yes" matches `lesson.md`, including the place ("through Google Workspace MCP"), "to send" and "by default". **Q1** is complete: card details alone, nobody asked; the key handed over at sign-in; "Google counted that as your OK". **Q2** has every part: banks asking in their app before some payments, the check against company rules, the private draft running alone, and the send waiting for your yes. Its answer leaves out "unless always allowed", but the student says it in "Explained to a friend" #3 and in its Q3 answer, and the gate grades the whole notes. **Q3** gives the spoken reason: "fit apps where you clicked each step yourself... An agent acts alone." **Faith flags:** "I don't know when or where Google said it" and "why a key is weaker than a tap" come after the student repeated the claim's credit and the spoken reason correctly. Both are wishes for more detail (the wish rule), not missing reasons. **Re-tick of every key against the script (L60, quoted):** Q1: line 3 "Online, card details alone once paid, with nobody asking you." and line 4 "An agent's Gmail key, given at sign-in, Google says, counted as your OK too." Q2: line 6 "Now many banks ask in their app before some payments.", line 7 "At that door, Google checks each step against your company's rules." and line 8 "Your private draft runs alone; sending to others waits for your yes, unless always allowed." Q3: line 4 "Google says, counted as your OK too." and line 5 "That fit apps where you clicked each step, not agents acting alone." Every part is spoken. A grep of `lesson.md` for the words round 1 removed ("sign-in key", "person's pace", "whoever", "Google's door", "drafts one reply", "explained", "you always allow", "waits, by default") finds no hits. |
| G4 | Questions worth asking | pass (round 1's fail fixed) | Q2 now asks "...its draft and its send, and how is that like paying online today?", so it asks for the bank part of its key. Q1 asks how, Q2 what changes, Q3 why. |
| G5 | Shown, not asserted | pass | Q1: items 6-9 (PAY -> PAID with the phone dark, "NOBODY ASKED YOU", both chips "RAN"). Q2: items 12-13 (the bank app's ask, with "PAY" waiting) and items 16-18 (the same strip: the draft "RAN ALONE · PRIVATE", the send "WAITS FOR YOUR YES", the gate held until "ALLOW ONCE"). Q3: items 10 against 11. Each is a contrast, and every shot that `lesson.md`'s Picture lines quote exists in `viewer.md` with the same labels. |
| G6 | Why it matters | pass (round 1's fail fixed) | Every part of `lesson.md`'s "Why it matters" is spoken: lines 4 and 5 (the before and its reason), line 7 (the rules) and line 8 (draft against send, "unless always allowed"). It names what changes (who gives the OK to send), not a proxy. |
| G7 | Misconception | pass | Said: line 4, "counted as your OK too". Corrected: line 8, and the takeaway's "a key isn't your OK to send; by default, your yes is". It is worded as the step (the OK to send), not an end state (L89). |
| G8 | No faith steps | pass (round 1's fails fixed); see Should-fix 2 | Line 5 now says what the earlier apps had: "where you clicked each step" (L64). Line 8 now gives the reason in the same breath: "private" against "to others" (rows 8, 8b). "Google says" credits line 4, and line 5 is that claim's reason (row 2), so L69 is met. Side step (should-fix): "unless always allowed" doesn't say who allows it, and the student read it as a loophole: "I don't know who sets it... It sounds like it undoes the whole point" (Should-fix 2). |
| G9 | Every line serves | pass (round 1's must-fixes fixed); see Should-fixes 1 and 3 | Line 1 gives the kind word: "Google Workspace M C P, your AI agent's door". The student explained it as "a 'door' that lets an AI agent reach Gmail, Drive, Docs". It also asked what MCP stands for and whether the door is real, which is a wish for detail, with the app tiles on screen. The key now says when it was given ("given at sign-in"), and the student had no question about it. The hedge's other case is spoken ("unless always allowed"). The board now shows the source's full list (row 5), but each item is still unexplained, and the student flagged all three (Should-fix 3, round 1's Should-fix 2 carried over). L76: "door" is always the MCP servers, "key" always the key, "your yes" always the tap, and "OK" is what the key counted as, until the takeaway says your yes is that OK. Scroll-aways: line 2 is the hook's announcement and exempt. The body has two (the board and the takeaway), which is not more than 2, but the takeaway's "mouthful" is Should-fix 1. |
| G10 | True main idea | **fail** | **Spoken:** the takeaway (23 words, longer than line 8's 15) keeps every condition: "at your agent's door" (rows 3, 10), "to send" (row 8b) and "by default" (rows 8, 8d). It doesn't claim more than the rows: "your agent's door" is what the Addendum requires of AI agents (rows 3, 4), and it doesn't say your yes overrides a company block (row 9). **On screen:** the takeaway card that closes the video (items 20-21) reads "A KEY ISN'T YOUR OK TO SEND" / "YOUR YES IS" / "BY DEFAULT". It drops the place, which round 1's Must-fix 5 put on the card ("AT GOOGLE'S DOOR, A KEY ISN'T YOUR OK TO SEND"). The picture the video closes on states the claim in general, and outside the door (REST APIs, row 10) a key still is enough (Must-fix 1). |
| G11 | Carry-over limits | pass (round 1's should-fix fixed) | Line 3 is now "with nobody asking you", and no stranger is drawn (item 7: the figure's own phone lies dark). The story no longer suggests the door stops thieves. |
| G12 | Lessons | **fail** (L66, via Must-fix 1) | L66: the takeaway card drops a condition the main idea needs (Must-fix 1). The rest were re-ticked against the current script and `viewer.md` and pass: L3 (lines 3, 4, 6, 8 and the takeaway's "like card details"), L58 (23 words), L59, L60 (every key quoted in G3), L61, L62, L63, L64 (lines 5, 8), L65, L67 (the kind word in line 1, "key, given at sign-in", the hedge's other case), L68 ("never" carries "by default"), L69, L70 (item 9: the reply sent, "NOBODY ASKED YOU"), L71 ("1 REPLY" said as "one reply"; the board's three rows are words, not numbers), L72, L74 (every Lesson check, Misconception and counted-example quote is current; the main idea's "(23 words)" was recounted), L76, L77 (line 3), L84 (steps), L89 and L95 ("one reply" kept). L78, L81, L92 and L93 are n/a. One small stale detail: `lesson.md`'s counted-example paragraph lists item 3 as showing the strip, but item 3 shows only the label "OUR EXAMPLE: 1 REPLY", with no chips. It is outside a key and fixed by changing "items 3, 9" to "item 3's label; items 9". |
| G13 | A story everyone knows | pass | The before is in the story's own words (line 3, row S1), and so is the now (line 6, rows S2, S3). The takeaway's "card details" was said in line 3. No story detail is drawn without a row: there is no stranger now, and the bank app card in item 12 matches row S2. The mechanism matches: the card details stand for the key, and the bank's ask stands for the send waiting for your yes. |

## Round 1 re-check
| Round-1 fix | Now |
|---|---|
| MF1 kind word in line 1 | fixed: "your AI agent's door"; line 1 is 19 words, 7.87 s (under 8 s) |
| MF2 key said by what it opens | fixed: "Gmail key, given at sign-in" |
| MF3 line 5's reason | fixed: "where you clicked each step"; the student answered Q3 with it |
| MF4 line 8 reason and hedge | fixed: "private" / "to others", "unless always allowed" (who sets it: Should-fix 2) |
| MF5 main idea and takeaway conditions | spoken: fixed; takeaway card: **not applied** (Must-fix 1) |
| MF6 lesson.md bookkeeping | fixed (every key, Why it matters, Lesson check re-quoted; grep clean) |
| SF1 story's stranger | fixed |
| SF2 rules board | ticks on both chips: fixed; glosses: dropped as unsourced, but row 12 sources one (Should-fix 3) |

## Must-fix

### Must-fix 1: the takeaway card drops "at your agent's door" (G10, G12 L66)
- **What:** The spoken takeaway keeps the place. The card the video closes on (items 20-21) doesn't: "A KEY ISN'T YOUR OK TO SEND" / "YOUR YES IS" / "BY DEFAULT". Round 1's Must-fix 5 put the place on the card line, and that part wasn't applied. On the closing picture the claim is general, but for agents on the REST APIs a key is still enough (row 10), and enforcement starts only on Feb 1, 2027 (row 3). Severity: must-fix (an open lesson, L66; G10's picture rule).
- **Fix:** 0 spoken words (the script stays 130).
  - `viewer.md` item 20: change the card's line one to "A KEY ISN'T YOUR OK TO SEND", with a second small line under it, "AT YOUR AGENT'S DOOR". Use the voice's own words (L76, L71): not "GOOGLE'S DOOR".
  - Item 21 stays as it is.
  - With Should-fix 1, item 20's voice span becomes "like card details, a key isn't your OK to send at your agent's door;", so the card reads in the order it is spoken.
  - In `lesson.md`, add to the takeaway's conditions: "the card carries 'AT YOUR AGENT'S DOOR' too".
- **Rule:** A takeaway card carries every condition the spoken takeaway carries; when a fix adds a condition to the takeaway, apply it to the card in the same round.

## Should-fix

### Should-fix 1: the takeaway is a mouthful, with three inserts before its main clause (G9 scroll-away)
- **What:** Line 9 is "So, what we learned: at your agent's door, like card details, a key isn't your OK to send; by default, your yes is." The student: "It is a mouthful and I had to reread it in my head." The main clause comes after two inserted phrases. Severity: should-fix.
- **Fix:** Replace line 9 with "So, what we learned: like card details, a key isn't your OK to send at your agent's door; by default, your yes is." (23 words, **net 0**). It keeps all three conditions and the story word (L66, L3). The main clause now comes right after the analogy. Update the takeaway quotes in `lesson.md` (Misconception, L3, L66 and the counted example) and item 20's voice span.
- **Rule:** Put the takeaway's main clause before its conditions; never stack two inserted phrases in front of it.

### Should-fix 2: "unless always allowed" doesn't say who allows it, so it reads as a loophole (G8 side step, G11)
- **What:** Line 8 ends "unless always allowed." The student: "I don't know who sets it, where, or the risk. It sounds like it undoes the whole point." In the sources it is the user's own saved choice for that agent (rows 8c, 8d). Saved approvals expire after 90 days (row 13), and the admin can turn "always" off (row 8e). Severity: should-fix.
- **Fix:** Replace "unless always allowed" with "unless you always allow" (line 8 becomes "Your private draft runs alone; sending to others waits for your yes, unless you always allow.", 16 words, **net +1**, total 131). The admin's Allow is still covered by "by default" in line 1 and the takeaway, as round 1's Must-fix 4 reasoned.
  - Item 18's label becomes "UNLESS YOU ALWAYS ALLOW".
  - Re-quote line 8 in `lesson.md`'s Why it matters, Q2's key, Misconception and Lesson check (L60, L64, L67, L72).
  - Grep `lesson.md` for "always allowed" afterwards.
  - If the re-voice runs past 58 s, this is the fix to drop.
- **Rule:** A hedge's other case says who makes it happen ("unless you ..."), so it isn't heard as a way around the rule.

### Should-fix 3: the rules board's three items are still unexplained (G9)
- **What:** The board in item 15 reads "PERMISSIONS", "DATA-LOSS RULES", "CLASSIFICATION LABELS", and the student could explain none of them: "flash by as ticks with no detail". Round 1 asked for glosses only where a row sources them, and the writer found none. Row 12 does source one: "Inherit the same permissions and data governance controls as the user." Severity: should-fix (carried over from round 1's Should-fix 2).
- **Fix:** 0 spoken words.
  - Under "PERMISSIONS", a small gloss: "SAME AS YOURS" (row 12).
  - Leave the other two unglossed unless a quoted Google row says what each guards. Don't invent one.
- **Rule:** none (round 1's rule covers it).
