> Note (writer, after the claim check, 2026-11-29): this file quotes the gated wording before the claim fixes of `claims.md` rows 3-8, 10, 11, 18, 21 ("once paid, with nobody asking you", "counted as your OK", "where you clicked each step", "ask in their app", "NOBODY ASKED YOU", "APPROVE THIS PAYMENT?", eight tiles). The current words are in `film/script.txt` and `viewer.md`.

gate: fail (6 must-fix, 2 should-fix)

# Content gate, round 1: google-workspace-mcp-agents

Critic: a fresh agent that did not write the episode. Read: `docs/roles/content-gate.md`, `lesson.md`, `viewer.md`, `film/script.txt`, `research.md`, `gate_student1.md`, every open `check: gate` lesson in `docs/lessons.md`, `docs/voice.md`.

**G0:** pass. `viewer.md` holds only the spoken lines and plain picture descriptions (no notes, lesson ids, rows or shot names), and its 10 spoken lines match `film/script.txt` word for word (diffed).

**Word budget:** style A, 120-125 spoken words, at most 5% over (131.25). The script is 124 now. The writer's planned line 1 (18 words, -2) is **superseded by Must-fix 1**, which rewrites lines 1 and 2 together (-6) and also keeps line 1 under 8 s (17 words, about 7 s at the draft's pace). With every fix below the script is **131 words** (the per-fix nets add up to +7). That fits the budget but leaves no room, so voice it with `tts.py` before the claim check and confirm it ends under 58 s. If it runs long, try cutting "explained" from line 2 first (-1). Don't cut "one reply" (L95).

## Student (copied verbatim from `gate_student1.md`)

## Main idea
Google Workspace MCP is a controlled entry point for AI agents into Gmail and other Google apps. Like a bank asking you to approve a payment in your app, it now checks the agent's steps against company rules and, by default, makes the agent wait for your yes before sending.

## Explained to a friend
Google has a "door" for AI agents (Google Workspace MCP). Behind it sit Gmail, Drive, Docs and Calendar. The agent walks up to the door to do work for you.

The bank card comparison goes like this. Online, card details alone used to be enough to pay, and anyone holding the details could pay. Many banks now send an "approve this payment?" prompt to your phone first.

The agent's Gmail sign-in key used to work the same way. Google counted the key as your OK, so the agent could draft a reply and send it with nobody asking you. That was fine for apps used at a person's pace, but not for agents acting alone.

Now Google checks each step at the door against your company's rules (permissions, data-loss rules, labels). In the one-reply example, the draft runs on its own. Sending waits by default until you tap "Allow once" on your phone.

## Can't explain / on faith / scroll away
- "M C P" is never explained. I don't know what it stands for or why it's a "door".
- "Sign-in key" is vague. Is it a password, a token, or something else? "Google says counted as your OK" is a claim I have to take on faith. Why would Google have done that?
- "Data-loss rules" and "labels" are listed on the board but not explained.
- "Permissions" is not explained either. Who sets these rules, and what happens when a step fails?
- "By default" is repeated a lot, but I'm never told how to change it or who can.
- It says "many banks ask in their app", but not which ones or why. "Some payments" is vague.
- The line "That fit apps at a person's pace" is abstract. I get it from the picture, but the words are clumsy.
- The "Google says" line makes me wonder whether this is a real policy or just an opinion.
- "Your draft runs alone" is a little unclear. Does the agent need no approval for anything except sending?
- I'd scroll away around "At that door, Google checks each step against your company's rules". It's abstract, and the board of three labels goes by fast.
- The outro, "Want more? Subscribe...", is standard and skippable.

## Answers to the 3 questions
1. Online, card details alone used to be enough to pay, and whoever held them could use them. The agent's Gmail sign-in key worked the same way. Google counted the key as your OK, so having it was enough, with nobody asking you.

2. Before, the agent's draft and its send both just ran, and the email left with nobody asking you. Now the draft still runs alone, but sending waits by default. You get a prompt on your phone with "Allow once" or "Don't allow", and the email goes only after you tap yes.

3. The key only shows that the agent can get in. It doesn't show that you want this particular email sent, just as card details don't show the card owner approved a payment. So sending needs your own yes, and the key doesn't count as one.

## G1-G13

| # | Check | Result | Evidence |
|---|---|---|---|
| G1 | Main idea is an insight | pass | "An AI agent's sign-in key to your Gmail is no longer your OK to send: by default, sending waits for your yes." It says what the viewer will think differently, in 21 words, with no who/when/how many and no absolute word. Its missing scope ("at Google's door") is G10's, see Must-fix 5. |
| G2 | Deepest true idea | pass | Row 2 ("a valid token is no longer enough") supports the idea, and it is the deepest one that fits 60 s. The sources' "not yet" gaps are the REST APIs, which these prompts don't cover (row 10), and enforcement from Feb 1, 2027 (row 3). They are conditions on this idea, not a deeper idea, so they belong to G10 (Must-fix 5). Row 9 (a yes can't beat a company block) is a narrower side point. |
| G3 | The student got it | **fail** | **Q3 missed:** the student answered "The key only shows that the agent can get in. It doesn't show that you want this particular email sent". That is its own reason, not the spoken one ("fit apps at a person's pace, not agents acting alone"). It also wrote "Why would Google have done that?" (taken on faith) and called line 5 "abstract... clumsy" (Must-fix 3). **Main idea:** the student's sentence is the mechanism ("checks the agent's steps... makes the agent wait") and leaves out "the key no longer counts as your OK" (Must-fix 3 and 5). **Q2 partly:** the answer leaves out "each step is checked against your company's rules", although the student's main idea has it, and it called line 7 a scroll-away (Should-fix 2). **Unspoken key part:** Q1's key "so its draft and its send both ran" has no spoken line; it is only shot 9's chips (Must-fix 6). Q1 is otherwise answered in full. |
| G4 | Questions worth asking | **fail** | All three are how / what changes / why. But Q2 ("What changes now when your agent drafts one reply and sends it?") doesn't ask for its key's part "as many banks ask in their app before some payments" (Must-fix 6). |
| G5 | Shown, not asserted | pass | Q1: the PAY -> PAID checkout and the strip where both chips go "RAN" under "NOBODY ASKED YOU" (shots 6-9). Q2: the same strip turns "RAN ALONE" and "WAITS", the envelope waits at the gate until "ALLOW ONCE" (shots 16-18). Q3: a person clicking slowly against the robot alone with envelopes streaming out (shots 10-11). Each one is a contrast. |
| G6 | Why it matters | **fail** (via L72) | The reason names what changes ("you, not the key, decide when the agent sends"), so it isn't proxies. But parts of `lesson.md`'s "Why it matters" are never spoken: "so a reply your agent drafted could go out with nobody asking you" and "you, not the key, decide". L72 is open, so this is a must-fix (Must-fix 6). |
| G7 | Misconception | pass | Said: "An agent's Gmail sign-in key, Google says, counted as your OK too." Corrected: "sending waits, by default, for your yes" and "a key isn't your OK". It is worded as the step (who gives the OK to send), not an end state (L89). |
| G8 | No faith steps | **fail** | (a) The reason why the key counted as your OK ("a person's pace") doesn't say what pace changes: that you clicked each step yourself. The student asked why and supplied its own reason (L64; Must-fix 3). (b) "Your draft runs alone; sending waits" gives no reason why one step runs and the other waits. Rows 8 and 8b give it: the draft is private and affects only you, while sending reaches others. The student asked "Does the agent need no approval for anything except sending?" (L64; Must-fix 4). "Google says" credits line 4, and line 5 continues the same claim (L69 met). |
| G9 | Every line serves | **fail** | (a) Line 1 names "Google Workspace M C P" with no kind word; the kind word ("Google's door for AI agents") only comes in line 2. The student: "'M C P' is never explained... why it's a 'door'" (L67 "the product's kind word is in line 1"; Must-fix 1). (b) "Gmail sign-in key" is said only by what it opens, the exact L67 case ("keys said by what they open"). The student: "Is it a password, a token, or something else?" (Must-fix 2). (c) The hedge "by default" never says its other case. The student: "I'm never told how to change it or who can" (L67 "every hedge says its other case"; Must-fix 4). (d) The board rows "PERMISSIONS", "DATA-LOSS RULES", "LABELS" are never explained, and the student flagged all three (Should-fix 2). "1 REPLY" is said ("one reply"). The only body scroll-away is line 7 (the outro is exempt). |
| G10 | True main idea | **fail** | Neither the main idea nor the takeaway says the condition "at Google's door". The prompts cover agents calling the MCP servers or the CLI, not the REST APIs (row 10), and agents are only required to use the door from Feb 1, 2027 (row 3). So "a key isn't your OK" said generally claims more than the sources support. The takeaway is also shorter than the now lines it restates: it drops line 7's "At that door" and the main idea's "to send". For drafts, the key still is enough (row 8b) (L66; Must-fix 5). |
| G11 | Carry-over limits | **fail** (should-fix) | Line 3's "for whoever held them" and shot 7's grey stranger typing the owner's card details turn the story into stranger fraud. `research.md`, "Where the analogy stops": "A card is about fraud by a stranger; here the agent is yours." The viewer may think the door stops thieves rather than your own agent doing a step you didn't mean (Should-fix 1). |
| G12 | Lessons | **fail** | L60 (Q1's key has an unspoken part), L64 (two reasons missing), L66 (the takeaway drops a condition), L67 (kind word not in line 1, a key said by what it opens, a hedge without its other case) and L72 (unspoken parts of Why it matters) are broken. L74: after this round, every Lesson check quote, the counted-example line ("carried from the hook ('your AI agent drafts one reply, but by default never sends before you say yes')"), the Misconception quotes and every key must be re-quoted from the new script. The rest were ticked and pass: L3, L58, L59, L61, L62, L63, L65, L68, L69, L70, L71, L76 ("OK" = what the key counted as, "yes" = your approval, kept apart in every line), L77, L84, L89, L95. L78, L81, L92 and L93 are n/a. |
| G13 | A story everyone knows | pass | Paying online with a bank card carries the before ("Online, card details alone once paid") and the now ("Now many banks ask in their app before some payments"), in the story's own words, with rows S1-S3. The takeaway's "like card details" was said earlier. The mechanism matches: the details stand for the key, and the bank's ask stands for the send waiting for your yes. |

## Must-fix

### Must-fix 1: the product's kind word is not in line 1 (G9, G12 L67)
- **What:** Line 1 names "Google Workspace M C P" but says what it is only in line 2. The student couldn't say what it is or "why it's a door". Line 1 also runs 8.29 s, over the 8 s limit. Severity: must-fix (open lesson L67).
- **Fix:** Replace lines 1 and 2 (20 + 10 words). This supersedes the writer's planned 18-word line 1.
  - Line 1: "Google Workspace M C P, Google's door for AI agents: by default, sending waits for your yes." (17 words, about 7 s)
  - Line 2: "One reply, explained with your bank card." (7 words)
  - **Net -6.**
  - viewer.md: shot 4's door and "DOOR FOR AI AGENTS" sign move under line 1. "OUR EXAMPLE: 1 REPLY" (shot 2) moves under line 2's "One reply". Shot 3's gate and phone stay under "sending waits for your yes".
  - lesson.md: update the counted example's "carried from the hook" quote.
- **Rule:** Say the product's kind word in the first sentence. When line 1 has to get shorter, cut the example from it, not the kind word.

### Must-fix 2: "Gmail sign-in key" is said only by what it opens (G9, G12 L67)
- **What:** Line 4: "An agent's Gmail sign-in key, Google says, counted as your OK too." The student asked: "Is it a password, a token, or something else?" L67 names this exact case ("keys said by what they open"). Severity: must-fix.
- **Fix:** Replace line 4 with "An agent's Gmail key, given at sign-in, Google says, counted as your OK too." (14 words, **net +2**). This says what the key is: a pass given once, when you signed the agent in (row 2's OAuth token). It keeps "key" as the story's one word (L76). Shot 8's tag "SIGN-IN KEY" can stay.
- **Rule:** The first time the script names a key, pass or token, say what kind of thing it is and when it was given, not only what it opens.

### Must-fix 3: line 5's reason doesn't say what "a person's pace" changes (G3 Q3, G8, G12 L64)
- **What:** Line 5: "That fit apps at a person's pace, not agents acting alone." The student missed Q3 and gave its own reason. It asked "Why would Google have done that?" and called the line "abstract... clumsy". The missing link is that at a person's pace you clicked each step yourself, so your click was the real OK. Row 2: "human-paced apps where a valid OAuth token implied user intent" against "acting autonomously at machine speed". Severity: must-fix.
- **Fix:** Replace line 5 with "That fit apps where you clicked each step, not agents acting alone." (12 words, **net +1**). Shot 10's label becomes "YOU CLICKED EACH STEP". Q3's key becomes "Google says the key counting as your OK fit apps where you clicked each step, not agents acting alone."
- **Rule:** A "that fit X, not Y" reason says what X had that Y lacks (who was there to say yes), not only the two names.

### Must-fix 4: line 8 gives no reason why the draft runs and the send waits, and "by default" has no other case (G8, G9, G12 L64, L67)
- **What:** Line 8: "Your draft runs alone; sending waits, by default, for your yes." Nothing says why one step runs and the other waits. Rows 8 and 8b: a draft affects only you, while sending shares with others. Nothing says the hedge's other case either (row 8d: "always allow"; row 8: "unless permitted by user or administrator policy"). The student asked about both. Severity: must-fix. This is one line and one rewrite, so it counts once.
- **Fix:** Replace line 8 with "Your private draft runs alone; sending to others waits for your yes, unless you always allow." (16 words, **net +5**).
  - Lines 1 and 9 keep "by default", so the narrowing list's condition stays in every "sending waits" line except this one, which states the condition itself.
  - viewer.md: shot 16 "DRAFT" chip "RAN ALONE · PRIVATE". Shot 17 "SEND" chip "WAITS FOR YOUR YES". Shot 18 adds a small "UNLESS 'ALWAYS ALLOW'" under the phone's buttons, and no admin label, because the voice doesn't say it (L71).
  - The admin's Allow and Block stay in the description.
- **Rule:** When one step runs and the next waits, say in the same line what makes them differ (private vs to others), and say a hedge's other case once.

### Must-fix 5: the main idea and takeaway drop "at Google's door" and "to send" (G10, G12 L66)
- **What:** The takeaway is "like card details, a key isn't your OK; by default, sending waits for your yes", and the main idea is "An AI agent's sign-in key to your Gmail is no longer your OK...". Both leave out where it holds. The prompts apply to agents at the MCP servers or the CLI, not to the REST APIs (row 10), and the requirement is only enforced from Feb 1, 2027 (row 3). The takeaway also drops "to send": for drafts, the key still is enough (row 8b). Severity: must-fix.
- **Fix:**
  - Replace line 9 with "So, what we learned: at Google's door, like card details, a key isn't your OK to send; by default, sending waits for your yes." (24 words, **net +5**). Takeaway card line one: "AT GOOGLE'S DOOR, A KEY ISN'T YOUR OK TO SEND".
  - Rewrite `lesson.md`'s main idea to "At Google's door for AI agents, a Gmail key is no longer your OK to send; by default, sending waits for your yes." (23 words, 0 spoken).
  - Add "at Google's door" and "to send" to the takeaway's conditions list.
- **Rule:** The takeaway carries the now line's place ("at that door") and the step it limits ("to send"), even when an earlier line said them.

### Must-fix 6: lesson.md keys and "Why it matters" hold parts no line speaks or no question asks (G3, G4, G6, G12 L60, L72, L74)
- **What:** Severity: must-fix (bookkeeping, 0 spoken words).
  - Q1's key "so its draft and its send both ran" is never spoken (it is only shot 9).
  - Q2's key holds the bank part ("as many banks ask in their app before some payments"), but Q2 doesn't ask for it.
  - "Why it matters" keeps "so a reply your agent drafted could go out with nobody asking you" and "you, not the key, decide when the agent sends", and neither is spoken.
  - After Must-fixes 1-5, the Lesson check, the Misconception and the counted-example quotes will all be stale.
- **Fix:**
  - Q1 key: "Online, card details alone once paid, with nobody asking you; an agent's Gmail key, given at sign-in, Google says, counted as your OK too." (spoken in lines 3 and 4 after Should-fix 1 and Must-fix 2)
  - Q2 question: "What changes now when your agent drafts one reply and sends it, and how is that like paying online today?"
  - Q2 key: re-quote lines 6-8 as fixed.
  - Why it matters: "Before, an agent's key counted as your OK, which fit apps where you clicked each step, not agents acting alone (row 2). Now, at Google's door, each step is checked against your company's rules (row 5), your private draft runs alone (row 8b), and sending to others waits for your yes, unless you always allow (rows 6, 8, 8d)."
  - Then grep `lesson.md` for every replaced word ("sign-in key", "a person's pace", "for whoever held them", "drafts one reply", "by default, never sends", "RAN ALONE"), recount every "(N words)" with `wc -w`, and re-quote every Lesson check entry before the next student run.
- **Rule:** none. L60, L72 and L74 already cover this; mark them `Repeated:`.

## Should-fix

### Should-fix 1: the story's stranger suggests the door stops thieves (G11)
- **What:** Line 3 is "Online, card details alone once paid, for whoever held them." Shot 7 shows a grey stranger typing the card details. `research.md`, "Where the analogy stops": the card case is fraud by a stranger, while here the agent is yours and the ask guards against it doing a step you didn't mean. Severity: should-fix.
- **Fix:** Replace line 3 with "Online, card details alone once paid, with nobody asking you." (10 words, **net 0**; row S1: no second check for Internet transactions). Redraw shot 7: the hero's own card details go through, a label "NOBODY ASKED YOU", and no stranger. This also says the before's missing step aloud, which strengthens L77 and Must-fix 6's Q1 key.
- **Rule:** When the story's threat (a thief) differs from the tech's (your own agent's unwanted step), draw and say the story's before without the threat.

### Should-fix 2: shots 14-15's rules board is unexplained and detached from the one reply (G3 Q2 partly, G9)
- **What:** The board's rows "PERMISSIONS", "DATA-LOSS RULES" and "LABELS" are never explained. Only the "DRAFT" card passes the checker, so the check reads as apart from the reply's two steps. The student left it out of Q2 and named line 7 as its only body scroll-away. Severity: should-fix.
- **Fix:** 0 spoken words (line 7 unchanged, 11 words).
  - In shot 14, both chips "DRAFT" and "SEND" pass the scanner, each getting a tick.
  - In shot 15, each board row gets a plain gloss: "PERMISSIONS: WHO MAY OPEN WHAT", "DATA-LOSS RULES: WHAT MAY NOT LEAVE", "LABELS: HOW PRIVATE A FILE IS".
  - Add a `research.md` row from Google's docs for each gloss before the claim check. If none can be sourced, drop the glosses and keep only the ticks.
- **Rule:** A check shown on screen acts on the example's own steps, and each rule it lists says in a few words what it guards.

## Script after every fix (131 words; voice it before the claim check)
Google Workspace M C P, Google's door for AI agents: by default, sending waits for your yes.
One reply, explained with your bank card.
Online, card details alone once paid, with nobody asking you.
An agent's Gmail key, given at sign-in, Google says, counted as your OK too.
That fit apps where you clicked each step, not agents acting alone.
Now many banks ask in their app before some payments.
At that door, Google checks each step against your company's rules.
Your private draft runs alone; sending to others waits for your yes, unless you always allow.
So, what we learned: at Google's door, like card details, a key isn't your OK to send; by default, sending waits for your yes.
Want more? Subscribe, and comment what we should explain next.
