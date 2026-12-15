# Beats: chatgpt-dots-dotmail (workflow step 3)

Written 2026-12-15 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"ChatGPT Dotmail: Forward 1 Email, Keep Your Inbox Private"** + thumbnail **"LEARN OPENAI'S DOTMAIL IN 60 SECONDS"**.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. Every claim traces to `research.md` / `brief.json`. The renderer times every cut from the real `vo_lines.json`.
Gate round 1 (`gate_round1.md`) changed line 1, line 2, lines 5-8, the meter labels and the cards; gate round 2 (`gate_round2.md`) changed lines 1, 5 and 8 and three cards; this file is the round-3 state.

## Per-beat word table (the table was written before any body line, L21; sum target 120; counts are `awk 'NF{print NF}' film/script.txt`, see `lesson.md`'s sweep record)
| Line | Beat | Budget | Spoken words |
|---|---|---|---|
| 1 | hook (maker, name, kind words, misconception, correction) | 19 | 20 |
| 2 | condition | 9 | 5 |
| 3 | story + before (the in-tray you connect, our 2,000) | 14 | 14 |
| 4 | now (its own in-tray, forward one hotel email or CC = carbon copy) | 19 | 20 |
| 5 | maker's claim with its cause (not your inbox, unless you connect it) | 11 | 12 |
| 6 | where the story stops (a CC'd dot normally replies to all) | 13 | 13 |
| 7 | takeaway, now side + condition | 19 | 19 |
| 8 | takeaway, the before side on the counted example ("As before") | 6 | 12 |
| 9 | close | 10 | 10 |
| | **total** (`wc -w film/script.txt`) | 120 | 125 |

## The flow (lesson L25)
- **The story (everyday office life, `research.md` S1-S5):** every desk in an office has its own in-tray, where its mail arrives; a carbon copy (CC) was a typed duplicate made with carbon paper.
- **One counted example from first beat to last:** our inbox of **two thousand emails** (ours, `research.md` row 19) and **one hotel email** you forward (OpenAI's own example is a hotel confirmation, row 4).
- **The meter** counts emails in the tray the dot works from, each side under its spoken name: BEFORE "THE IN-TRAY YOU CONNECT: EMAILS · OUR EXAMPLE" fills to 2,000 (amber); NOW "ITS OWN IN-TRAY: EMAILS" reads 1 (teal).
- **The how on one scene that grows:** your desk and tray -> a second desk with its own tray (its address) -> the hotel letter dropped in -> the carbon copy sheet -> the dot reading only that letter, your tray's lid closed behind.
- **The proof** is OpenAI's own sentence (row 3), said with "OpenAI says".
- **Where the story stops** (row 10): a paper carbon copy only informs; a CC'd dot normally replies to all, drawn with its reply going to every figure on the copy list, under "UNLIKE A CARBON COPY:".

## Hooks
Read `hookscore.py`'s lists first (L33): you (first 6 words), a digit, stakes (before, never, cost, risk), curiosity (but, actually, until, before). Line 1 opens with the maker and the topic's name, as the title card reads ("LEARN OPENAI'S DOTMAIL", L14), then the kind words (L67, L115).
The spoken hook has no digit: the voice says words, and a written "1" scores what a listener never hears (L33: the score of the sentence as spoken). `hookscore.py` scores the first sentence.

### 1 (chosen, gate round 3) 57 WORKABLE (formula: myth correction, "you'd think X. Not with Y.")
"OpenAI's Dotmail gives your dot, ChatGPT's agent, an address: you'd think dots need your inbox before helping. Not with Dotmail." (line 1: 20 words; gate round 2 should-fix S1 turned "it needs" into "dots need", re-scored: 57)
```
SPECIFICITY 46 · ADDRESS 100 · STAKES 48 (before) · CURIOSITY 41 (before) · BREVITY 100 · VERDICT 57 WORKABLE   (sentence 1, `hookscore.py --hook`)
```
Scorer groups ticked: you in the first 6 words ("your", word 4) ✓; digit ✗ (none spoken); stakes ✓ (before); curiosity ✓ (before).
Why below 72 (workflow: "below 72, look again", L33): gate round 1 ruled the 57-61 drafts' "never does" wider than row 2 (must-fix A) and the feature-first order wrong (must-fix B); with the maker, the name and both kind words in line 1 (9 of 20 words), the drafts that hold every rule score 43-62, and the 62 one is 21 words. The kind-word cut (L33) was tried: without "ChatGPT's agent" the dot has no kind word in its first line (L115). Kept at 57 for truth and the rules.
3-second test passes: "OpenAI's Dotmail gives my AI an address, so it doesn't need my inbox." No architecture term.
Panels: title card; the mascot at his desk with the dot beside him, the card "DOTS NEED YOUR INBOX?"; then the dot at its own small desk holding one letter, "NOT WITH DOTMAIL".

### 2 (runner-up) 62 WORKABLE
"OpenAI's Dotmail gives your dot, ChatGPT's agent, an address: you think it needs your inbox before helping, but not with Dotmail." (21 words: over line 1's 20-word cap, L46.)

### All hooks scored (as typed; a digit draft's spoken score is lower; rounds before the gate)
| Score | Words | Hook | Note |
|---|---|---|---|
| 72 | 21 | Dotmail, your dot's email from OpenAI: you think it needs your inbox before helping, but it never does: 1 email will do. | over 20 words; "1" not spoken as a digit; "will do" overclaims |
| 72 | 22 | ... before helping, but it never does; forward 1 email. | over 20; a command, not the correction |
| 71 | 25 | Dotmail, your dot's own email from OpenAI: you'd think it must see your inbox before it helps, but it never does: 1 email will do. | over 20 |
| 70 | 21 | ... before helping, but actually, 1 forwarded email will do. | over 20; overclaims |
| 69 | 24 | ... you'd think it must see your inbox before it helps, but it sees only 1 email you send. | over 20 |
| 61 | 19 | Dotmail, your dot's email from OpenAI: you think a dot needs your inbox before helping, but it never does. | first choice; "never does" uncredited (L69) |
| 57 | 19 | Dotmail, your dot's email from OpenAI: you think a dot needs your inbox, but OpenAI says it never does. | round-1 hook; gate must-fix A, B |
| 64 | 19 | ... you think a dot needs your inbox before helping, but OpenAI says never. | "says never" is not plain speech |
| 61 | 18 | ... you think it needs your inbox before helping, but it never does. | "it" ambiguous |
| 60 | 22 | ... you'd think it must see your inbox before helping, but it sees only what you send. | over 20 |
| 55 | 19 | ... you think it must see your inbox, but it never sees the rest. | "the rest" has no noun |
| 47 | 19 | ... you think it needs your inbox, but it sees only what you send. | no stakes word |
| 62 | 21 | OpenAI's Dotmail gives your dot, ChatGPT's agent, an address: you think it needs your inbox before helping, but not with Dotmail. | gate round 2 draft; 21 words |
| 57 | 18 (sentence 1) | OpenAI's Dotmail gives your dot, ChatGPT's agent, an address: you'd think it needs your inbox before helping. Not with Dotmail. | gate round 2 hook; should-fix S1 ("it" after "an address") |
| 57 | 18 (sentence 1) | **OpenAI's Dotmail gives your dot, ChatGPT's agent, an address: you'd think dots need your inbox before helping.** Not with Dotmail. | chosen (gate round 3); line 1 is 20 words |
| 57 | 19 | OpenAI's Dotmail gives your dot, ChatGPT's agent, an address: must it see your inbox before helping? Not with Dotmail. | "see" is a second verb |
| 47 | 19 | OpenAI's Dotmail gives your dot, ChatGPT's agent, an address: you think it needs your inbox, but not with Dotmail. | no stakes word |
| 43 | 19 | OpenAI's Dotmail, email for dots, ChatGPT's agents: you think a dot needs your inbox, but with Dotmail it doesn't. | "you" at word 9 |


## The parts, in one line each
- **Hook:** title card; "DOTS NEED YOUR INBOX?"; "NOT WITH DOTMAIL".
- **Condition:** on Pro and Business plans.
- **Before, in the story's words:** the dot can search the in-tray you connect: our two thousand emails.
- **Now:** its own in-tray, an address; you forward one hotel email, or CC it, a carbon copy.
- **Proof, with its cause:** OpenAI says it reads that, not your inbox, unless you connect it.
- **Where the story stops:** unlike a carbon copy, a CC'd dot normally replies to all.
- **Close:** "So, what we learned:" its own in-tray, reads what you send, on Pro and Business plans; as before, it searches the in-tray you connect: our two thousand emails; the ask.

## Cast and places (palette from `docs/brand.md`: dusk `#120C22`-`#2A1C46`, amber `#FFC66E`, teal `#2DB2AE`, off-white `#F8E9CC`, outline `#120A1C`; red `#E4493F` only on the sticker and Subscribe, L88)
- **You = the mascot** (round cream face, coral hoodie) with an office **tie** in amber (the story's costume), at **your desk** on the left: a wooden desk with **your in-tray** (a wire letter tray) that holds a tall stack of letters.
- **The dot = a round teal ball with a small screen face** (visibly AI, brand casting), floating, about 120 px wide; its label "DOT: CHATGPT'S AGENT" the first time.
- **Its desk:** a small second desk on the right with **its own in-tray**, label "ITS OWN IN-TRAY: AN ADDRESS".
- **Letters:** off-white rectangles with three grey lines; the forwarded one has a small amber hotel drawing (a box with windows and a roof) and the label "ONE HOTEL EMAIL".
- **The carbon copy:** a typewriter sheet with a dark carbon sheet under it and a second, fainter copy sliding out; label "CC = CARBON COPY".
- **The meter**, under the picture (y about 1250-1500): a bar and a big whole-number counter, with "OUR EXAMPLE" under it on the before side. BEFORE: "THE IN-TRAY YOU CONNECT: EMAILS", 0 to 2,000, amber. NOW: "ITS OWN IN-TRAY: EMAILS", 1, teal.
- **Tabs:** amber "BEFORE: WITHOUT DOTMAIL", teal "NOW: WITH DOTMAIL".
- Every frame: corner tag "Dotmail · 60s" top-left inside the safe area (x >= 60, y >= 100, 44 px or more; L79).

## Shots
Times come from `vo_lines.json` at build. Shot 0 cuts on the measured pause after "Dotmail" inside line 1 (L16); a voice line over about 4 s gets two or three shots (L1).

| # | Line | Spoken line (part) | ON SCREEN | Purpose |
|---|---|---|---|---|
| 0 | 1a | "OpenAI's Dotmail" | Full-screen title card: "LEARN OPENAI'S" small, "DOTMAIL" huge in amber, red tilted sticker "IN 60 SECONDS"; corner tag | hook |
| 1 | 1b | "gives your dot, ChatGPT's agent, an address:" | The mascot (tie) at his desk, his in-tray stacked high; the dot floats beside him, label "DOT: CHATGPT'S AGENT"; slow linear push to 1.1 | hook |
| 2 | 1c | "you'd think dots need your inbox before helping." | Same desk, closer: the card "DOTS NEED YOUR INBOX?" over the mascot and the dot | hook |
| 3 | 1d | "Not with Dotmail." | Cut: the dot floats at its own small desk, holding one letter; teal label "NOT WITH DOTMAIL" | hook |
| 4 | 2 | "On Pro and Business plans." | The chip "PRO AND BUSINESS PLANS" eases in under the dot; push to 1.1 | condition |
| 5 | 3a | "Without Dotmail, a dot can search the in-tray you connect:" | Cut: amber tab "BEFORE: WITHOUT DOTMAIL"; the mascot's desk and his tall in-tray, label "THE IN-TRAY YOU CONNECT"; the mascot slides his whole tray across to the dot (L116), which floats over it with a magnifier, going through the stack (rows 16, 17: "search") | before |
| 6 | 3b | "our two thousand emails." | Cut: the meter "THE IN-TRAY YOU CONNECT: EMAILS · OUR EXAMPLE" fills (amber) to 2,000; the stack lights up letter by letter, slowly | before |
| 7 | 4a | "With Dotmail, it gets its own in-tray, an address:" | Cut: teal tab "NOW: WITH DOTMAIL"; the second desk with its own empty in-tray, label "ITS OWN IN-TRAY: AN ADDRESS"; the dot floats above it | now |
| 8 | 4b | "forward one hotel email," | Cut: the mascot carries one letter with a hotel drawing ("ONE HOTEL EMAIL") from his stack to the dot's tray and drops it in; the meter "ITS OWN IN-TRAY: EMAILS" (teal) reads 1 | now |
| 9 | 4c | "or C C it, a carbon copy." | Cut: a typewriter sheet with a dark carbon sheet under it; a second, fainter copy slides out and into the dot's tray; label "CC = CARBON COPY" | now |
| 10 | 5a | "OpenAI says it reads that," | Cut: the dot holds the hotel letter and reads it (eyes moving); his big in-tray behind, a closed lid over it | proof |
| 11 | 5b | "not your inbox, unless you connect it." | Cut: label "OPENAI SAYS: NOT YOUR INBOX, UNLESS YOU CONNECT IT"; the teal meter stays at 1; his tray's lid stays closed, no line from it to the dot | proof |
| 12 | 6a | "But unlike a carbon copy," | Cut: heading "UNLIKE A CARBON COPY:"; a paper carbon copy on a desk, only being read (an eye icon) | stop |
| 13 | 6b | "a C C'd dot normally replies to all." | Cut: a letter with three small stick figures on its copy list (no names); the dot sends a reply letter that splits into three arrows, one to each figure; label "A CC'D DOT NORMALLY REPLIES TO ALL" | stop |
| 14 | 7a | "So, what we learned:" | Cut: "WHAT WE LEARNED" card eases in over the office (linear push 1.03) | payoff |
| 15 | 7b | "with its own in-tray, your dot reads what you send," | Mini panel "NOW: WITH DOTMAIL": the dot's own tray with the hotel letter, meter "ITS OWN IN-TRAY: EMAILS" at 1 (same state as shot 8) | payoff |
| 16 | 7c | "on Pro and Business plans." | Takeaway card: "WITH ITS OWN IN-TRAY," / amber "YOUR DOT READS WHAT YOU SEND, ON PRO AND BUSINESS PLANS" | payoff |
| 17 | 8 | "As before, it searches the in-tray you connect: our two thousand emails." | Beside it, mini panel "AS BEFORE: THE IN-TRAY YOU CONNECT": the tall tray, meter "THE IN-TRAY YOU CONNECT: EMAILS" at 2,000, "OUR EXAMPLE", the dot's magnifier over it (same state as shot 6), held | payoff |
| 18 | 9 | "Want more? Subscribe, and comment what we should explain next." | Red Subscribe button and a comment button; the mascot (tie) waves; the dot bobs; nothing under them (L24) | close |
