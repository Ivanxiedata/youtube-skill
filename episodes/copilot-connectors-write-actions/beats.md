# Beats: copilot-connectors-write-actions (workflow step 3)

Written 2026-12-02 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"Copilot Connectors 2026: Changes Wait for a Yes by Default"** + thumbnail **"LEARN MICROSOFT'S COPILOT CONNECTORS IN 60 SECONDS"**. The hook sells the viewer's moment (Copilot changes your other apps for you, as you, and nothing goes before your yes, by default); the how (as you: only what you may change; the approval card) comes after. Every claim traces to `research.md` / `brief.json`.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. The renderer times every cut from the real `vo_lines.json` and the measured pauses; the film ends at 60.0 s at most.

**The story everyone knows (lesson L3, gate G13): a cheque** (`research.md` S1-S5). A helper reads your bills and says who to pay, and you write each cheque (our scene); now the helper fills the cheque in, and it pays only from your account (S1, S2), and only once you sign (S3, S4).
The mascot is the account holder (coral hoodie, no costume hat: an amber pen behind his ear as the costume). The helper is a stick figure in a grey-violet coat (a person, story only). Copilot is a robot with a teal screen for a head (visibly AI, brand casting).
Where it stops (`research.md`): a cheque's limit is money, Copilot's is what your account may change (the padlocked ticket); the signature is by hand, Copilot's yes is a button; "don't ask again" covers one kind of change ("FOR THIS KIND OF CHANGE ONLY"); the standing order is left to the description.

The flow the owner chose (lesson L25): **one counted example, our example: your ticket and one comment on it** ("CUSTOMER CALLED BACK"), from the hook's change card to the close;
a **meter "APPS YOU SWITCH TO"** (Microsoft's own unit, row 2b) with app icons, no digits: one icon filled before (shot 9), empty now (shot 16), tied to the drawing it counts (the tracker window opening), never to the BEFORE/NOW tab (L34);
**the how on one chat window that grows** (the robot and its cables -> the ticket -> the change card -> the badge -> the two tickets -> the card's buttons -> the menu) with a highlight on what the voice names;
the proof is **Microsoft's own words** (rows 5, 6, 10, 12-14b).

Colours (`docs/brand.md`, lesson L88): ground dusk purple `#120C22` -> `#2A1C46`; the chat window `#2A1C46` with an off-white `#F8E9CC` frame; the cheque off-white `#F8E9CC` with dark `#120A1C` text, its printed line and the PAID stamp in teal `#2DB2AE`; the robot's screen, the ALLOW ONCE button, the badge "SIGNED IN AS YOU" and ticks teal `#2DB2AE`; tabs, the pen, the meter icons, the menu header amber `#FFC66E`; CANCEL, the padlock, "NOT YOURS" and the crossed-out badge in a grey made from the ground (`#5A4E78`); red `#E4493F` only on the sticker and Subscribe.

## Word table (per beat, written before the body, L21; sums to 123 spoken words after gate rounds 1-2, the claim check and judge round 1, `wc -w film/script.txt`)
| Beat | Line(s) | Budget | Spoken words (`wc -w`) |
|---|---|---|---|
| hook | line 1 (name + hook) | 20 | 18 ("A I" 2; claim fix: "some" +1, "three sixty five's" -3; judge M1: "Copilot connectors let" first, "through connectors" cut, +1; "but" cut for the 7.5 s limit, -1) |
| turn | line 2 | 5 | 4 |
| before (story, tech) | lines 3-4 | 28 | 13 + 15 = 28 |
| now (story, tech) | lines 5-6 | 31 | 15 + 15 = 30 |
| how (the yes) | line 7 | 12 | 16 (gate round 1 B: +4 "for that kind of change") |
| takeaway | line 8 | 17 | 17 |
| close | line 9 | 10 | 10 |
| total | | 123 | 123 (judge M1 +1, then -1 "but"; round 1: 122; +2 A, +4 B, -1 "Now" line 6, -1 "with" turn, -1 "Until now" to "Before"; round 2: line 1 reworded, 0 net; claim check: line 1 +1 "some", -3 "three sixty five's") |

## Hooks
Written against `.claude/skills/yt-script/hooks.json` after reading `hookscore.py`'s word lists (lesson L33): every draft up to gate round 3 had "you", a digit ("365"), a stakes word ("never", "before") and a curiosity word ("but", "before"). Every one opens with the topic's name (L14) in one sentence with the hook (L16).

### 1 (chosen, after gate round 2) 69 WORKABLE (formula: The Warning)
"Copilot connectors let Copilot, Microsoft's AI, change some apps as you, never before your yes, by default." 56 WORKABLE (18 spoken words; the 19-word version with "but" scored 63 but voiced at 7.87 s, over 7.5 s, so "but" was cut; "A I" 2; scored alone with `--hook`). Judge round 1 M1 (L14): the topic's name "Copilot connectors" must be the first spoken words; the kind word stays right after "Copilot" (gate round 2 A). Before that, the post-claim line was "Copilot, Microsoft's AI, changes apps through some connectors as you, ..." (60, 18 words).
After the gate (round 3 passed on "Copilot, Microsoft 365's AI, changes apps through connectors, as you, ...", 69, 20 words), two fixes: claims.md row 2 (narrower: "where a connector provides the tools") added "some"; the draft voicing timed that 20-word line at 8.8 s (over 7.5 s, L46), so "365" (3 spoken words) and a comma were cut. The score lost its digit (60): the 8 s line-1 limit and the condition outrank the 72 check (should-fix at the judge).
Gate round 2 must-fix A: the round-2 line ("Copilot connectors let Microsoft 365's AI change apps ...") hung "AI" on Microsoft 365, not on Copilot; now the kind word and maker follow "Copilot" directly.
Gate round 1 must-fix C asked for Copilot's kind word and what a connector does in line 1 (L67); the round-1 line ("Microsoft 365 Copilot's AI connectors can change apps ...") gave neither, and the round-2 line (above) put the kind word on the wrong noun.
Why below 72: the 72 STRONG draft ("Microsoft 365 Copilot connectors change your other apps as you, ...") had no kind word; with the kind word and the condition, 20 words was the cap (L46).
3-second test: someone who knows no AI tech hears "Microsoft's AI can now make changes in my other apps, as me, and nothing happens before I say yes". The topic is the first words; no architecture word; it ends on the outcome, not "but how?" (L31); "by default" carries its condition (rows 8b, 13-14).
Panels: title card; the robot in "COPILOT CHAT" with cables labelled "CONNECTORS" to "PROJECT TRACKER", "CUSTOMER RECORDS", "NOTES", badge "SIGNED IN AS YOU"; the change card with "ALLOW ONCE" / "CANCEL" and the tag "BY DEFAULT".

### 2 (runner-up) 72 STRONG
"Microsoft 365 Copilot connectors change your other apps as you, but never before your yes, by default." (19 spoken words; no kind word for Copilot, and "change your other apps" drops "where a connector provides the tools".)

## Shots (one per `viewer.md` item; every shot 1.5-3.5 s at about 3 words a second, none over 5 s; PLACE letters: a new letter after every cut, L47)
| # | time (est.) | spoken line (span) | ON SCREEN | purpose | place |
|---|---|---|---|---|---|
| 1 | 0.0-3.0 | "Copilot connectors let Copilot, Microsoft's AI," | Full-screen title card from frame 0: small "LEARN MICROSOFT'S", huge amber "COPILOT CONNECTORS", red tilted sticker "IN 60 SECONDS"; cut on the measured pause inside line 1 (L16) | hook | A |
| 2 | 3.0-4.6 | "change some apps as you," | The robot (teal screen head) in a window "COPILOT CHAT"; three cables labelled "CONNECTORS" to tiles "PROJECT TRACKER", "CUSTOMER RECORDS", "NOTES"; badge on the robot "SIGNED IN AS YOU"; slow linear push to 1.1 | hook | B |
| 3 | 5.7-8.3 | "never before your yes, by default." | A change card in the chat with "ALLOW ONCE" (teal) and "CANCEL" (grey); the mascot with a pen beside it; tag "BY DEFAULT" (one entrance with the card) | hook | C |
| 4 | 7.6-9.2 | "Here's how: a cheque." | The mascot holds up a large cheque: printed "YOUR NAME · YOUR ACCOUNT", blank "PAY", "AMOUNT", empty signature line | turn | D |
| 5 | 10.8-13.0 | "A helper reads your bills, says who to pay;" | Tab "BEFORE"; the helper (grey-violet coat) reads a pile of bills, points at "PLUMBER", bubble "PAY THIS ONE"; label "ONLY READS" | beat (before, story) | E |
| 6 | 13.0-14.8 | "you write each cheque." | The mascot writes "PAY: PLUMBER" on the cheque and signs it (hand drawn only once the arm is up, L52) | beat (before, story) | F |
| 7 | 15.2-17.4 | "Before, Copilot only read your ticket," | Tab "BEFORE"; chat window; the robot reads a ticket card "OUR EXAMPLE: YOUR TICKET", "STATUS: OPEN"; label "ONLY READS" | beat (before) | G |
| 8 | 17.4-18.8 | "said what to change;" | The robot's bubble "ADD THIS COMMENT: CUSTOMER CALLED BACK" | beat (before) | H |
| 9 | 18.8-20.8 | "you switched apps, changed it." | On a cut: a window "PROJECT TRACKER"; the mascot types the comment into the ticket; meter "APPS YOU SWITCH TO" at the bottom, one icon fills as the window opens | beat (before) | I |
| 10 | 21.8-23.6 | "Now the helper fills it in;" | Tab "NOW"; the helper fills in "PAY: PLUMBER"; the printed "YOUR NAME · YOUR ACCOUNT" lights teal (0.5 s cross-fade) | beat (now, story) | J |
| 11 | 23.6-25.6 | "it pays only from your account," | Label "ONLY FROM YOUR ACCOUNT"; under the cheque a coin jar "YOUR ACCOUNT" and the neighbour's jar grey "NOT YOURS" | beat (now, story) | K |
| 12 | 25.6-26.8 | "once you sign." | "NOT PAID YET" on the cheque until the mascot signs; stamp "PAID" (teal) eases in after the signature | beat (now, story) | L |
| 13 | 26.8-28.6 | "Copilot fills in the change," | Tab "NOW"; chat; the robot fills a change card: "ADD COMMENT", "TICKET: YOUR TICKET", "COMMENT: CUSTOMER CALLED BACK" (the card's frame scales in, text at 1.0) | beat (now) | M |
| 14 | 28.6-30.2 | "not with its own access:" | Beside the robot a grey badge "COPILOT'S OWN ACCESS" crossed out; its own badge "SIGNED IN AS YOU" lights teal | how | N |
| 15 | 30.2-32.0 | "only what you may change." | Two tickets: "YOUR TICKET" teal tick "YOU CAN CHANGE IT"; the other grey padlock "YOU CAN'T: LOCKED"; only the first gets the change card | how | O |
| 16 | 33.4-35.4 | "Nothing's sent before your yes," | The change card, "ALLOW ONCE" / "CANCEL"; the cable to "PROJECT TRACKER" with a paused dot and "NOTHING SENT YET"; the mascot taps "ALLOW ONCE"; the dot travels, the comment shows in the ticket; meter "APPS YOU SWITCH TO" empty, "NO SWITCH: DONE IN CHAT" under it (gate round 1 A) | how | P |
| 17 | 35.4-38.4 | "unless you say don't ask again for that kind of change." | A menu beside "ALLOW ONCE": header "DON'T ASK AGAIN:", row "ALWAYS ALLOW: ADD COMMENT" (the change card's label), under it "FOR THIS KIND OF CHANGE ONLY" (gate round 1 B, D; round 2 C); slow push | how | Q |
| 18 | 38.8-40.4 | "So, what we learned:" | Card "WHAT WE LEARNED", two mini panels: "BEFORE": robot reading, the mascot typing in the tracker, meter one icon; "NOW": the change card with "ALLOW ONCE", badge "SIGNED IN AS YOU", meter empty with "NO SWITCH: DONE IN CHAT" (same states and labels as shots 7-9 and 13-16, L38); grows slowly from its first frame | payoff | R |
| 19 | 40.4-42.6 | "like a cheque, Copilot changes only as you," | Takeaway card, a small signed cheque beside it; line one off-white "COPILOT CHANGES ONLY AS YOU" | payoff | S |
| 20 | 42.6-44.6 | "after your yes, by default." | Line two amber "AFTER YOUR YES", small "BY DEFAULT" under it (one entrance) | payoff | T |
| 21 | 46.0-49.5 | "Want more? Subscribe, and comment what we should explain next." | Red "SUBSCRIBE" button and a comment button; nothing under them (L24) | close | U |

## The parts, in one line each
- The robot: Microsoft 365 Copilot in Copilot Chat (rows 3, 17); the cables: the federated connectors (row 1), shown only to apps as tiles, never naming an app as able to write (row 4c).
- The badge "SIGNED IN AS YOU": "using the user's own account and permissions" (row 5).
- The padlocked ticket: "Copilot can change only what the user is already permitted to change" (row 6).
- The change card: "Copilot displays the action and the parameters" (row 9); "ALLOW ONCE" / "CANCEL" (rows 11-12); the menu "ALWAYS ALLOW", per tool (rows 14, 14b), said as "don't ask again for that kind of change" (which also covers Allow for conversation, row 13, named in the description only).
- "NOTHING SENT YET": "nothing is sent to the connected system until the user responds" (row 10).
- The cheque: printed name and account (S2), written details then the signature (S3), the signature authorises it (S4), pays from your account (S1).
