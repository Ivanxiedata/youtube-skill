# Beats: aws-greenlight-agent-rules (workflow step 3)

Written 2026-12-07 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"AWS Greenlight 2026: AI Agent Rules as a Lock, Not a Note"** + thumbnail **"LEARN AMAZON'S AWS GREENLIGHT IN 60 SECONDS"**. The hook sells the viewer's moment (rules you confirm stop your AI agent breaking them); the how (outside the agent, every action, checked by math before switch-on) comes after. Every claim traces to `research.md` / `brief.json`.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. The renderer times every cut from the real `vo_lines.json` and the measured pauses; the film ends at 60.0 s at most.

**The story everyone knows (lesson L3, gate G13): a shop till's refund limit** (`research.md` S1-S6). A note by the till says big refunds need a manager, and rushed cashiers can skip it (our scene); now the till itself locks a big refund (over its refund maximum) until a manager approves with a PIN (S5, S6).
The mascot is the shop manager (coral hoodie, costume: an amber shop apron with a manager's badge and a PIN card on a lanyard). The cashier is a stick figure in a grey-violet coat (a person, story only). The agent is a robot with a teal screen for a head (visibly AI, brand casting).
Where it stops (`research.md`): nothing in the story checks every order of button presses in advance; Greenlight's rule is checked by math across every order of actions in one task before it is enforced (drawn in the till scene: "UNLIKE THE TILL: CHECKED BY MATH FIRST"); the cashier is a person, the agent an AI (drawn as a robot).

The flow the owner chose (lesson L25): **one counted example, our example: one big refund** (AWS's own example, row 13, said as "big refunds"), from the hook's REFUND button to the close;
a **meter "BIG REFUNDS THAT SKIP THE MANAGER"** (words the voice says: "big refunds", "skip", "manager") with refund icons, no digits: one icon filled before (shots 6 and 8, as the note is skipped), empty now: "NONE SKIP THE MANAGER" in the till scene (shot 10), "OUR BIG REFUND: LOCKED" in the agent scenes (shots 13, 16; claims.md row 12: "none skip" would claim more than one enforced rule shows), as the lock holds, tied to the drawing it counts (the refund going through), never to the BEFORE/NOW tab (L34);
**the how on one diagram that grows** (the agent in its box -> the rule card outside it -> actions passing the rule card -> the ENFORCE switch -> the tree of action orders) with a highlight on what the voice names;
the proof is **AWS's own words** (rows 7, 8, 12, 13b).

Colours (`docs/brand.md`, lesson L88): ground dusk purple `#120C22` -> `#2A1C46`; the till `#2A1C46` body with an off-white `#F8E9CC` frame and keys; the sticky note amber `#FFC66E` with dark `#120A1C` text; the till screen and the rule card off-white `#F8E9CC` with dark text; the robot's screen, the padlock when locked, ticks, the ENFORCE switch when on and "MANAGER APPROVED" teal `#2DB2AE`; tabs, the apron, the PIN card, the meter icons amber `#FFC66E`; the skipped note, the agent's box line and the ENFORCE switch when off in a grey made from the ground with alpha over `#F8E9CC` (no computed shade); red `#E4493F` only on the sticker and Subscribe.

## Word table (per beat, written before the body, L21; budget 120, `wc -w`)
| Beat | Line(s) | Budget | Spoken words (`wc -w`) |
|---|---|---|---|
| hook | line 1 (name + hook) | 19 | 17 ("A W S" 3, "A I" 2; claims.md row 2: "agent" -> "agent's actions", +1; line-1 timing 7.90 s: "agent's actions before they break them" -> "agent breaking them", -3; `sed -n 1p draft.txt | wc -w` -> 17) |
| turn | line 2 | 8 | 7 (claim-fix payment: "Here's why" -> "Why", -1) |
| before (story, tech) | lines 3-4 | 26 | 13 + 13 = 26 (gate round 1: "a rushed cashier" -> "rushed cashiers", -1) |
| now (story, tech) | lines 5-6 | 27 | 10 + 15 = 25 ("out of its reach" cut before the gate, -4; gate round 1 A: "once switched on" -> "once you switch it on", +2; claims.md row 8: "once you switch it on" -> "once you enforce it", -1) |
| how (the check before enforcing) | line 7 | 13 | 14 (gate round 1 B: "against it" -> "for any skip", +1; claims.md row 20: "Before switch-on" -> "Before enforcing", 0) |
| takeaway | line 8 | 18 | 23 ("the agent" for "it": +1; gate round 1 D: "switched on, a lock" -> "now, an outside lock you switch on", +3; claims.md row 10: "-> now, Amazon says, an outside lock you enforce", +1) |
| close | line 9 | 10 | 10 |
| total | | 121 | 122 (round 1: 120; 125 after the gate round 1 fixes; 125 after the claim fixes; 122 after the line-1 timing cut: `wc -w draft.txt` -> 122) |

## Hooks
Written against `.claude/skills/yt-script/hooks.json` after reading `hookscore.py`'s word lists (lesson L33): every draft has "you/your", a stakes word ("stop", "before"), a curiosity word ("before", "but"); a digit only where it fits 20 spoken words. Every one opens with the topic's name (L14) in one sentence with the hook (L16), the kind word as an apposition.

### 1 (chosen) 44 WEAK (formula: The Outcome; re-scored after the line-1 timing cut)
Line-1 timing (L46): the 20-word post-claim line ("... stop your AI agent's actions before they break them.") voiced at 7.90 s in the draft voicing (`$RUNNER_TEMP/aws-greenlight-agent-rules/line1/vo_lines.json`), over 7.5 s; "agent's actions before they break them" (6 spoken) became "agent breaking them" (3): `sed -n 1p draft.txt | wc -w` -> 17 (spoken 17). The meaning claims.md row 2 asked for is kept: the rules stop the agent breaking them, not the agent. Why below 72: every version that keeps the kind word, "you confirm" (gate H) and the claim fix under 7.5 s lost the curiosity word "before"; the 7.5 s limit and the claim outrank the 72 check (should-fix at the judge).
Earlier (kept as history):
"AWS Greenlight, Amazon's service, lets rules you confirm stop your AI agent breaking them." (20 spoken words by `sed -n 1p draft.txt | wc -w` -> 20, after claims.md row 2 ("stop your AI agent before it breaks them" -> "stop your AI agent's actions before they break them": the gateway or box blocks the call, not the agent); "A W S" 3, "A I" 2; scored alone with `--hook`; no digit in it, so scored as spoken.)
Gate round 1 must-fix A (L67): "your approved rules" became "rules you approve" (who approves), 60 -> 56; gate round 2 must-fix H (L76): "approve" belongs to the manager only, so "rules you confirm" (AWS's word, row 6 "confirm the change"). The 60 variant "lets you approve rules that stop your AI agent ..." is 20 spoken words and would put the script at 126.
Why below 72: the 73 STRONG draft ("AWS Greenlight, Amazon's service, lets you stop your AI agent's 500 dollar refund before a manager's yes, but once on.") is 24 spoken words, over the 20-word cap (L46); the digit costs 3 spoken words ("five hundred dollar") and the kind word 2. The condition "you confirm" (row 6) and the kind word outrank the 72 check (should-fix at the judge).
3-second test: someone who knows no AI tech hears "Amazon has a service where the rules I confirm stop my AI agent breaking them". The topic is the first words; no architecture word; it ends on the outcome, not "but how?" (L31).
Panels: title card; the robot reaching for a "REFUND" button with the rule card "YOUR RULE" with "CONFIRMED" in its way; the button locked, "STOPPED BEFORE".

### 2 (runner-up) 66 WORKABLE
"AWS Greenlight, Amazon's service, lets your rules stop your AI agent before it breaks them, but once switched on." (21 spoken words, over the cap; "but" reads as a contradiction. Written before gate round 1, which replaced "once switched on" with "once you switch it on".)

## Shots (one per `viewer.md` item; every shot 1.5-3.5 s at about 3 words a second, none over 5 s; PLACE letters: a new letter after every cut, L47)
| # | time (est.) | spoken line (span) | ON SCREEN | purpose | place |
|---|---|---|---|---|---|
| 1 | 0.0-2.6 | "AWS Greenlight, Amazon's service," | Full-screen title card from frame 0: small "LEARN AMAZON'S", huge amber "AWS GREENLIGHT", red tilted sticker "IN 60 SECONDS"; cut on the measured pause inside line 1 (L16) | hook | A |
| 2 | 2.6-5.0 | "lets rules you confirm stop your AI agent" | The robot (teal screen head) reaches for a big "REFUND" button; between them a rule card "YOUR RULE" with a teal tick "CONFIRMED" (gate round 2 H); slow linear push to 1.1 | hook | B |
| 3 | 5.0-6.6 | "breaking them." | The REFUND button gets a teal padlock (0.5 s cross-fade), the robot's hand stops at the rule card; tag "ACTION STOPPED BEFORE IT BREAKS THE RULE" (claims.md row 13) | hook | C |
| 4 | 6.6-9.4 | "Why instructions aren't enough: a shop till." | The mascot (manager's apron, badge "MANAGER") beside a shop till; label "A SHOP TILL" | turn | D |
| 5 | 10.8-12.8 | "A note says big refunds need a manager;" | Tab "BEFORE"; the till with an amber sticky note "BIG REFUNDS NEED A MANAGER"; meter "BIG REFUNDS THAT SKIP THE MANAGER" at the bottom with the tag "OUR EXAMPLE" (drawn with the meter in every shot that shows it), empty | beat (before, story) | E |
| 6 | 12.8-15.0 | "rushed cashiers can skip it." | The rushed cashier (grey-violet coat) with a queue of three behind; taps "REFUND"; the note flaps unread; the cash drawer opens; one meter icon fills as the drawer opens | beat (before, story) | F |
| 7 | 15.4-17.4 | "Your agent's instructions are that note:" | Tab "BEFORE"; the robot holds a scroll "ITS INSTRUCTIONS" with the same amber note pinned on it "BIG REFUNDS NEED A MANAGER", tag "OUR EXAMPLE" (one entrance) | beat (before) | G |
| 8 | 17.4-19.8 | "chasing its task, it can skip them." | A flag "ITS TASK: REFUND THE CUSTOMER" ahead; the robot runs to "REFUND", the note left behind; the refund goes through; the meter's icon fills as it goes | beat (before) | H |
| 9 | 21.2-23.0 | "Now the till locks big refunds" | Tab "NOW"; the till screen "BIG REFUND: LOCKED" with a teal padlock (gate round 1 F); the cashier's tap does nothing | beat (now, story) | I |
| 10 | 23.0-24.8 | "until a manager approves." | The mascot taps a PIN on the till; screen cross-fades to "MANAGER APPROVED" (teal); the drawer opens; meter empty, "NONE SKIP THE MANAGER" | beat (now, story) | J |
| 11 | 25.2-27.0 | "Greenlight puts your rule outside the agent," | Tab "NOW"; the robot inside a grey box "THE AGENT"; outside it the rule card "YOUR RULE: BIG REFUNDS NEED A MANAGER" on a post between the box and the tools | beat (now) | K |
| 12 | 27.0-29.0 | "checked on every action" | "LOOK UP ORDER" and "SEND EMAIL" leave the box and pass the rule card with a teal tick (judge round 1 M1: the BIG REFUND chip waits for the switch) | beat (now) | L |
| 13 | 29.0-30.6 | "once you enforce it." | A switch "ENFORCE" on the rule card flips from grey to teal (0.5 s cross-fade); after it, the "BIG REFUND" chip reaches the rule card and stops, and on that frame "WAITS FOR A MANAGER" and the meter caption "OUR BIG REFUND: LOCKED" enter (claims.md rows 12, 20; judge round 1 M1, L34) | beat (now) | M |
| 14 | 32.0-34.0 | "Before enforcing, math checks every order of actions" | The "ENFORCE" switch grey, with "BEFORE YOU ENFORCE IT"; rows of action chips in different orders ("LOOK UP", "EMAIL", "ASK MANAGER", "REFUND"), a highlight sweeps each row; label "EVERY ORDER OF ACTIONS"; rows with "ASK MANAGER" before "REFUND" ticked; the one row with "REFUND" and no "ASK MANAGER" amber, "A SKIP: CAUGHT" (gate round 1 B; judge round 1 S3) | how | N |
| 15 | 34.0-36.0 | "in a task for any skip." | The same rows, the caught one still amber with "A SKIP: CAUGHT"; label "IN ONE TASK"; beside, a small till with "UNLIKE THE TILL: CHECKED BY MATH FIRST" (the analogy's stop, L101) | how | O |
| 16 | 37.4-39.0 | "So, what we learned:" | Card "WHAT WE LEARNED", two mini panels: "BEFORE": the scroll "ITS INSTRUCTIONS" with the note "BIG REFUNDS NEED A MANAGER" greyed as skipped, meter one icon, "OUR EXAMPLE"; "NOW": the box "THE AGENT", the rule card "YOUR RULE" with the "ENFORCE" switch teal, the "BIG REFUND" chip stopped with "WAITS FOR A MANAGER" (judge round 1 M2), meter empty with "OUR BIG REFUND: LOCKED", "OUR EXAMPLE" (same states and labels as shots 7-8 and 11-13, L38); grows slowly from its first frame | payoff | P |
| 17 | 39.0-41.6 | "before, the refund rule was a note the agent could skip;" | Takeaway card, a small amber note beside it; line one off-white "BEFORE: A NOTE IT COULD SKIP" | payoff | Q |
| 18 | 41.6-44.0 | "now, Amazon says, an outside lock you enforce." | Line two amber "NOW: AN OUTSIDE LOCK YOU ENFORCE" with "AMAZON SAYS" above it (one entrance; claims.md row 10), a small teal padlock (gate round 1 D) | payoff | R |
| 19 | 44.8-48.4 | "Want more? Subscribe, and comment what we should explain next." | Red "SUBSCRIBE" button and a comment button; nothing under them (L24) | close | S |

## The parts, in one line each
- The robot: an AI agent (row 4: "an artificial intelligence (AI) agent"); its tools as buttons ("REFUND"); its "INSTRUCTIONS" scroll = rules inside the agent's reasoning (row 2).
- The rule card "YOUR RULE" outside the agent's box: the policy, "enforced ... outside your agent's harness where your agent can't change or bypass them" (row 7), checked on every action (row 8), once you confirm it and enforce it (rows 6, 10).
- The switch "ENFORCE": "until you approve a policy set and confirm the change" (row 6); on a gateway, log only vs enforce (row 10): only enforce blocks (claims.md rows 8, 20).
- The tree of action orders: "a solver searches every possible sequence of calls in a session for one that breaks a rule" (row 12); one task = a session (row 14).
- The till's lock: over the refund limit, "supervisor approval is needed ... enter a manager PIN and tap Override" (S5, S6).
