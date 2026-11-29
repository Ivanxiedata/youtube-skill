# Beats: google-workspace-mcp-agents (workflow step 3)

Written 2026-11-29 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"Google Workspace MCP 2026: Sending Waits for You by Default"** + thumbnail **"LEARN GOOGLE WORKSPACE MCP IN 60 SECONDS"**. The hook sells the viewer's moment (your AI agent's reply doesn't go out before your yes, by default);
the tech (the MCP servers checking each step against the company's rules, the send waiting for the user's approval) comes after, as the how. Every claim traces to `research.md` / `brief.json`.
Spoken text: `script.md`; as the voice says it: `film/script.txt` (passed the content gate in round 3, `gate.md`). The renderer times every cut from the real `vo_lines.json` and the measured pauses; the film ends at 60.0 s at most.

**The story everyone knows (lesson L3, gate G13): paying online with a bank card** (`research.md` rows S1-S3). Before, in Europe, card details alone often paid online, with no second check (S1); now many banks there ask you first, by a code or in their app, before some payments (S2), and small ones may skip the ask (S3).
The mascot is the cardholder and the agent's owner (amber visor). Before: the agent's Gmail key, given at sign-in (row 14), implied your OK, Google says (row 2: "a valid OAuth token implied user intent"), so in our example its draft and its send both ran. Now: at the door (the MCP servers) Google checks each step against your company's rules (row 5); the private draft runs alone (row 8b); sending to others waits for your yes (rows 6, 7b, 8c), unless you always allow (row 8d).
Where it stops (`research.md`): the bank decides by amount and risk, Google by the kind of step and the settings; the card law is the EU's and UK's ("many banks"); no stranger or thief is drawn: the agent is yours; your yes can't override a company block (description only).

The flow the owner chose (lesson L25): **one counted example, our example: one reply to a client, in two steps** (DRAFT, SEND), from the hook to the close;
a **strip "OUR EXAMPLE: 1 REPLY"** with the two step chips, the same strip in BEFORE (both grey "RAN", "THE KEY WAS ENOUGH") and NOW ("DRAFT" teal "RAN ALONE · PRIVATE", "SEND" amber "WAITS FOR YOUR YES · BY DEFAULT"): it counts steps, Google's own unit (L84), and every chip's state is tied to its own drawing, never to the BEFORE/NOW tab (L34);
**the how on one door that grows** (the door and its sign -> the key in the lock -> the scanner frame -> the rules board -> the gate in front of the envelope) with a highlight on what the voice names;
the proof is **Google's own words** (rows 2, 5, 6, 8b, 8c, 8d), with "Google says" where the voice states Google's view (row 2).

Colours (`docs/brand.md`, lesson L88): ground dusk purple `#120C22` -> `#2A1C46`; the door's wall `#2A1C46` with an off-white `#F8E9CC` door frame and an amber `#FFC66E` sign; the key, the bank card, the gate and the WAITS chip amber `#FFC66E`; the RAN ALONE chip, the scanner, the ticks, ALLOW ONCE and the fingerprint mark teal `#2DB2AE`; the RAN chips, DON'T ALLOW grey `#8C8299`; the robot agent has a teal screen for a head (visibly AI, casting rule) and a dusk-grey body; the phone dark `#120A1C` with an off-white screen edge; text off-white `#F8E9CC` outlined `#120A1C`; the mascot's visor amber with a dusk-purple band. Red `#E4493F` only on the "IN 60 SECONDS" sticker and the Subscribe button.
Corner tag: "Google Workspace MCP · 60s", inside the safe area (x 60-918, y 100-1536), at least 44 px (L79).

## Hooks
Written against `.claude/skills/yt-script/hooks.json` after reading `hookscore.py`'s word lists (lesson L33). Every one opens with the topic's name (lesson L14), in one sentence with the hook (lesson L16). Picked by the 3-second test (lesson L16), then the score.

### 1 (chosen) 73 STRONG with the digit ("1 reply"), 66 WORKABLE as spoken ("one reply"; judge should-fix S1, left open: line 1 is at its 19-word cap) (formula: The Warning)
"Google Workspace MCP, your AI agent's door: 1 reply, but never sent before your yes, by default." (19 spoken words, "M C P" counted as 3; the draft voice timed it at 7.87 s, under 8 s, L46)
Round 1 of the gate asked for the product's kind word in line 1 (L67): "your AI agent's door" was added and "drafts" cut; rescored alone with `--hook`.
3-second test: someone who knows no AI tech hears "this is the door my AI agent uses, and a reply it writes doesn't go out before I say yes". The topic is the first words; no architecture word; it ends on the outcome, not "but how?" (L31); "by default" carries its condition (rows 8, 8c).
Panels: title card; a door with the sign "GOOGLE WORKSPACE MCP", "YOUR AI AGENT'S DOOR", the robot walking up; the robot's email card "TO: CLIENT" under "OUR EXAMPLE: 1 REPLY"; the SEND button pulsing while the envelope waits behind an amber gate, the mascot's phone "ALLOW ONCE" / "DON'T ALLOW", the tag "BY DEFAULT".

### 2 (runner-up) 73 STRONG
"Google Workspace MCP: your AI agent drafts 1 reply, but by default never sends before you say yes." (20 words, 8.29 s in the draft voice: over 8 s; and no kind word in line 1, gate round 1 must-fix 1)
Why 1 over 2: same promise, and 1 fits the 8 s limit with the kind word.

## Shots (one per `viewer.md` item; every shot 1-3 s at the draft voice's pace, none over 5 s; PLACE letters: a new letter after every cut, L47)
| # | time (draft voice) | spoken line (span) | ON SCREEN | purpose | place |
|---|---|---|---|---|---|
| 1 | 0.0-2.2 | "Google Workspace M C P," | Full-screen title card from frame 0: small "LEARN", huge amber "GOOGLE WORKSPACE MCP", red tilted sticker "IN 60 SECONDS"; cut on the measured pause after "M C P" inside line 1 (L16, L36) | hook | A |
| 2 | 2.2-3.9 | "your AI agent's door:" | A tall door in a dusk wall; amber sign "GOOGLE WORKSPACE MCP", under it "YOUR AI AGENT'S DOOR"; behind the open door nine small tiles "GMAIL", "DRIVE", "DOCS", "SHEETS", "SLIDES", "CALENDAR", "CHAT", "TASKS", "PEOPLE" (row 1's list plus the docs' People API, claims.md); the robot walks up; slow push to 1.1 | hook | B |
| 3 | 3.9-5.0 | "one reply," | The robot at a laptop; on it an email card "TO: CLIENT", grey text lines, a "SEND" button; label "OUR EXAMPLE: 1 REPLY" (enters with the card, L26) | hook | C |
| 4 | 5.0-8.4 | "but never sent before your yes, by default." | The SEND button pulses; the envelope stays behind a small amber gate; the mascot (amber visor) holds up a phone: "ALLOW ONCE" (teal), "DON'T ALLOW" (grey); tag "BY DEFAULT" | hook | D |
| 5 | 8.4-10.8 | "Here's how, with your bank card." | The mascot holds up a large amber bank card with a chip, no numbers | turn | E |
| 6 | 11.2-13.6 | "In Europe, card details alone often paid online," | Yellow tab "BEFORE" with a small "IN EUROPE"; a laptop checkout page: a card field of dots, a "PAY" button; it is pressed and cross-fades (0.5 s) to "PAID" with a tick | beat (before, story) | F |
| 7 | 13.6-16.5 | "with no second check." | The mascot's own phone lies dark on the desk beside the laptop; the page shows "PAID"; label "NO SECOND CHECK"; no stranger (gate round 1 should-fix 1) | beat (before, story) | G |
| 8 | 16.5-19.3 | "An agent's Gmail key, given at sign-in," | Tab "BEFORE"; the mascot signs in on a screen ("SIGN IN") and hands the robot a big amber key, tag "GIVEN AT SIGN-IN", in front of a Gmail envelope | beat (before) | H |
| 9 | 19.3-22.4 | "Google says, implied your OK too." | The key turns in the door; stamp "IMPLIED YOUR OK" with "GOOGLE SAYS" under it (one entrance); the strip "OUR EXAMPLE: 1 REPLY": chips "DRAFT" and "SEND" both cross-fade to grey "RAN"; the envelope leaves on a cut-free short hop (no long slide, L23); label "THE KEY WAS ENOUGH" | beat (before) | I |
| 10 | 22.4-24.6 | "That fit apps moving at your pace," | The mascot at a laptop clicks one button at a time (three clicks, each a small highlight); label "APPS AT YOUR PACE" | beat (before, why) | J |
| 11 | 24.6-27.3 | "not agents acting alone." | The robot alone at the laptop, the chair beside it empty; small envelopes leave the screen one after another (slow, small); label "AGENTS ACTING ALONE" | beat (before, why) | K |
| 12 | 27.3-29.0 | "Now many banks there ask you first," | Yellow tab "NOW" with a small "MANY BANKS"; the mascot holds a phone: bank app card "CONFIRM THIS PAYMENT" with a teal fingerprint mark (S2: "fingerprint authentication through their mobile banking app") | beat (now, story) | L |
| 13 | 29.0-31.4 | "before some payments." | The checkout page again: "PAY" shows a small clock and "WAITING FOR YOU"; the mascot touches the fingerprint mark; the page cross-fades to "PAID" | beat (now, story) | M |
| 14 | 31.4-33.6 | "At that door, Google checks each step" | The door again with a teal scanner frame; the chips "DRAFT" and "SEND" pass through it one after the other, each gets a tick | how | N |
| 15 | 33.6-35.9 | "against your company's rules." | Beside the door a board "YOUR COMPANY'S RULES": "PERMISSIONS" (small "SAME AS YOURS" under it, row 12), "DATA-LOSS RULES", "CLASSIFICATION LABELS" (row 5's list, word for word but "DLP" said as "DATA-LOSS"); a teal tick lands on each row | how | O |
| 16 | 35.9-38.4 | "Your private draft runs alone;" | The strip "OUR EXAMPLE: 1 REPLY": "DRAFT" cross-fades to teal "RAN ALONE · PRIVATE" | how | P |
| 17 | 38.4-40.6 | "sending to others waits for your yes," | "SEND" cross-fades to amber "WAITS FOR YOUR YES · BY DEFAULT"; the envelope stops at the amber gate; the mascot's phone: "ALLOW ONCE" / "DON'T ALLOW"; he taps "ALLOW ONCE"; the gate swings open and the envelope goes | how | Q |
| 18 | 40.6-42.5 | "unless you always allow." | Under the phone a small label "UNLESS YOU ALWAYS ALLOW"; slow push | how | R |
| 19 | 42.5-44.8 | "So, what we learned:" | Card "WHAT WE LEARNED" with two mini panels: "BEFORE": the key and both chips grey "RAN"; "NOW": "DRAFT" teal "RAN ALONE", "SEND" amber "WAITS FOR YOUR YES · BY DEFAULT" (the same states and labels as shots 9 and 16-17, L38); the card grows slowly from its first frame (L23) | payoff | S |
| 20 | 44.8-49.0 | "like card details, a key isn't your OK to send at your agent's door;" | Takeaway card, line one off-white "A KEY ISN'T YOUR OK TO SEND", under it smaller "AT YOUR AGENT'S DOOR" (one entrance, gate round 2 must-fix 1) | payoff | T |
| 21 | 49.0-51.8 | "by default, your yes is." | Line two in amber "YOUR YES IS", small "BY DEFAULT" under it (one entrance) | payoff | U |
| 22 | 51.8-56.3 | "Want more? Subscribe, and comment what we should explain next." | Red "SUBSCRIBE" button and a comment button beside it; nothing under them (L24) | close | V |

Shot 20 runs about 4.2 s at the draft pace; if the final voice puts it over 5 s, cut it on the pause after "like card details," with a small amber card icon beside the takeaway's first line (L1).

## The parts, in one line each
- Door: the Google Workspace MCP servers (row 1), "your AI agent's door".
- Key: the OAuth token, "given at sign-in" (rows 2, 14).
- Scanner and board: every call checked against the organization's Workspace permissions, DLP rules and classification labels (row 5); "SAME AS YOURS" under PERMISSIONS (row 12).
- Gate and phone: the server pauses before running the tool and asks Allow once or Don't allow (rows 7, 7b).
- DRAFT chip: a Gmail draft runs without confirmation (row 8b). SEND chip: sending to others asks by default (rows 6, 8, 8c), unless you always allow (row 8d).
