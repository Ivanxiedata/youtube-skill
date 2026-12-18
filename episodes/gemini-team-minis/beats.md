# Beats: gemini-team-minis (workflow step 3)

Written 2026-12-18 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"Gemini Team Minis Start With 0 Access to Your Private Data"** + thumbnail **"LEARN GOOGLE'S GEMINI TEAM MINIS IN 60 SECONDS"**.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. Every claim traces to `research.md` / `brief.json`. The renderer times every cut from the real `vo_lines.json`.

## Per-beat word table (written before any body line, L21; sum target 115-120, cap 125; spoken counts are `awk 'NF{print NF}' film/script.txt`)
| Line | Beat | Budget | Spoken words |
|---|---|---|---|
| 1 | hook (maker, name, "in preview", kind word "coworker agents", start with zero access to your private data) | 18 | 18 |
| 2 | turn ("A new hire's badge shows how.") | 6 | 6 |
| 3 | story before (a new hire, lent your badge, opens your doors) | 9 | 9 |
| 4 | story now (their own badge, only their doors) | 7 | 7 |
| 5 | tech before (your Gemini agent, Google's personal agent, works as you, like a lent badge) | 13 | 13 |
| 6 | misconception + correction + reason (a team mini must too; Google says, like the new hire, its own account, for its job) | 23 | 23 |
| 7 | how + counted example (Google says it opens only what you share; one folder of twenty) | 14 | 14 |
| 8 | takeaway, one sentence (story words first; before on the example; the team mini, the folder) | 25 | 25 |
| 9 | close | 10 | 10 |
| | **total** (`wc -w film/script.txt`) | 125 | 125 |

## The flow (lesson L25)
- **The story (`research.md` S1-S3):** a new hire's badge. A badge opens doors by its holder's own permissions, so a new hire carrying your badge opens your doors; their own badge opens only their doors.
- **One example from first beat to last (our example):** your Drive's twenty folders. Drawn as a shelf of 20 folder icons (4 rows of 5) from shot 2 on; the number "20" is printed only from shot 15, where it is spoken, always under "OUR EXAMPLE".
- **The meter** is that shelf, labelled "FOLDERS IT OPENS · OUR EXAMPLE": before (your Gemini agent, working as you) all 20 icons light amber one after another; now (the team mini) one icon lights teal and 19 stay dark.
- **The how on one scene that grows:** the shelf -> the agent, lent your badge, lights all of it -> the team mini with its own badge -> your hand shares one folder -> it lights one.
- **Where the story stops** (`research.md` X1, X2): the new hire's own badge comes from an office desk (an administrator sets its doors), the team mini's folder comes from your own hand under the chip "YOU SHARE" (shot 15); the team mini has a screen for a head (shots 1, 11-15).
- **Colours** (`docs/brand.md`): ground dusk purple; amber for your badge, your Gemini agent and its lit folders; teal for the new hire's own badge, the team mini and its one folder; off-white text outlined in `#120A1C`; red only on the sticker and Subscribe.
- **Costume:** the mascot wears an office lanyard with an amber ID badge (the story's badge), same face and coral hoodie.
- **Cast:** the new hire is a second stickman with the same cream skin tone as the mascot (no rank mapped to tone); the AIs are figures with a screen for a head (amber screen: your Gemini agent; teal screen: the team mini).

## Hooks
Read `hookscore.py`'s lists first (L33): you (first 6 words), a digit, stakes (before, never, stop, cost, risk), curiosity (but, until, before, how, what).
Line 1 opens with the maker and the topic's name as the title card reads ("LEARN GOOGLE'S GEMINI TEAM MINIS", L14), then the kind word ("coworker agents", row 2).
The topic has no number of its own except "zero", which is spoken as a word; scored as spoken, two rounds, then stopped (L33).

### 1 (chosen) 37 WEAK as spoken (`hookscore.py --hook`, re-scored after the line-1 time cut; formula: the outcome itself)
"Google's Gemini team minis, in preview, are coworker agents that start with zero access to your private data." (18 spoken words; row 4's own words and the title's)
History: drafted as "... give you coworker agents that start with zero access ..." (20 words; the draft voicing timed it at 7.69 s, over 7.5 s, L46; "that start" cut, 45). The claim check (`claims.md` row 4) ruled the hook narrower without "in preview"; "in preview," went in and "give you" became "are" to keep line 1 at 19 words. Re-scored after that fix: 41. The make's voicing timed that 19-word line at 7.74 s and three trims at 7.57-7.70 s (over 7.5 s, L46); line 1 became Google's own sentence, "... that start with zero access to your private data." ("until you share" is said in line 7 as "Google says it opens only what you share"). Re-scored: 37.
Scorer groups: you in first 6 ✗ (only "your", word 16, after the maker, name, status and kind word); digit ✗ ("zero" as a word); stakes ✗; curiosity ✗.
Why below 72: the title's promise is row 4's words ("starts with zero access to your private data") and the claim check asks for "in preview"; stakes words ("never", "risk") either broke that wording or pushed line 1 over 20 words. Kept for truth and the 3-second test.

### 2 (runner-up) 58 WORKABLE (before the claim check)
"Google's Gemini team minis give you coworker agents that never open your private data, but only what you share." (19 spoken words; "never open" is stronger than row 4's "starts with", and it lacks "in preview", so not chosen.)

## Shots
Times come from `vo_lines.json` at build. Shot 0 cuts on the measured pause after "minis" inside line 1 (L16); a voice line over about 4 s gets two or three shots (L1). Each beat change holds about 1.4 s while the voice pauses (L94).

| # | Line | Spoken line (part) | ON SCREEN | Purpose |
|---|---|---|---|---|
| 0 | 1a | "Google's Gemini team minis," | Full-screen title card: "LEARN GOOGLE'S" small, "GEMINI TEAM MINIS" huge in amber, red tilted sticker "IN 60 SECONDS"; corner tag "Gemini Team Minis · 60s" on every frame | hook |
| 1 | 1b | "in preview, are coworker agents" | An office: the mascot (lanyard, amber badge) beside the team mini, a figure with a teal screen for a head, tagged "TEAM MINI"; label "IN PREVIEW: COWORKER AGENTS" (rows 2, 6); linear push to 1.1 | hook |
| 2 | 1c | "that start with zero access" | The team mini alone beside a shelf of 20 dark folder icons (4 x 5); none lit; label "START WITH ZERO ACCESS" (row 4); push to 1.1 | hook |
| 3 | 1d | "to your private data." | Cut: closer on the shelf behind the mascot, tagged "YOUR PRIVATE DATA", all 20 icons dark; the team mini outside it; label "TO YOUR PRIVATE DATA" (row 4) | hook |
| 4 | 2 | "A new hire's badge shows how." | Cut: card "A NEW HIRE'S BADGE SHOWS HOW" above an ID badge on a lanyard; push to 1.1 | turn |
| 5 | 3a | "A new hire, lent your badge," | Cut: an office corridor with 5 doors; the mascot hands his amber badge to the new hire (a second stickman); amber tag on the badge "YOUR BADGE"; label "A NEW HIRE, LENT YOUR BADGE" (S2) | before (story) |
| 6 | 3b | "opens your doors." | The new hire holds up the amber badge; a ring pulses on each reader in turn, each door's light changes to amber and the door swings open; label "OPENS YOUR DOORS" (S2, S3) | before (story) |
| 7 | 4 | "Their own badge opens only their doors." | Cut: the same corridor, doors shut; a person at an office desk hands the new hire a teal badge tagged "THEIR OWN BADGE"; they tap it: one door opens (light cross-fades teal), the other 4 stay shut with dim lights; label "ONLY THEIR DOORS" (S1, S2, S3) | now (story) |
| 8 | 5a | "Your Gemini agent, Google's personal agent," | Cut: a figure with an amber screen for a head, tagged "YOUR GEMINI AGENT", beside the mascot; label "GOOGLE'S PERSONAL AGENT" (rows 7, 8) | before |
| 9 | 5b | "works as you, like a lent badge." | The mascot's amber badge is clipped onto the Gemini agent (the badge drawn on its chest once the arm is down); behind it the shelf labelled "FOLDERS IT OPENS · OUR EXAMPLE": all 20 icons cross-fade amber one after another; label "WORKS AS YOU, LIKE A LENT BADGE" (rows 7, 8) | before |
| 10 | 6a | "You'd think a team mini must too." | Cut: card "A TEAM MINI MUST TOO?" over the dimmed shelf; linear push 1.03 | misconception |
| 11 | 6b | "Google says a team mini," | Cut: the team mini (teal screen head) tagged "TEAM MINI"; label "GOOGLE SAYS" (row 3) | now |
| 12 | 6c | "like the new hire," | Cut: split frame: top, the person at the office desk hands the new hire the teal badge (shot 7's drawing); bottom, the team mini; label "LIKE THE NEW HIRE" (S2, stop X1: the desk sets the badge) | now / stop X1 |
| 13 | 6d | "gets its own account," | Cut: a teal badge tagged "ITS OWN ACCOUNT" grows onto the team mini's chest (scale only, drawn at full alpha); label "ITS OWN ACCOUNT" (row 3) | now |
| 14 | 6e | "for its job." | Cut: the team mini at a table with two stickmen of the mascot's team (same cream tone); label "FOR ITS JOB" (rows 2, 16) | now |
| 15 | 7a | "It opens only what you share:" | Cut: the shelf "FOLDERS IT OPENS · OUR EXAMPLE", all dark; the mascot's own hand passes one folder to the team mini under the chip "YOU SHARE"; that icon cross-fades teal on the frame the hand arrives; 19 stay dark; label "GOOGLE SAYS: OPENS ONLY WHAT YOU SHARE" (rows 4, 5; stop X1) | now |
| 16 | 7b | "our example, one folder of twenty." | The counter under the shelf: "OUR EXAMPLE: 1 FOLDER OF 20" (label and number enter together); push 1.1 | now |
| 17 | 8a | "So, what we learned:" | Cut: "WHAT WE LEARNED" card eases in over the corridor (linear push 1.03) | payoff |
| 18 | 8b | "like a lent badge, your Gemini agent can open all twenty folders;" | Cut: shot 9's own drawing, scaled whole, in an amber-edged panel: the shelf "FOLDERS IT OPENS · OUR EXAMPLE" with 20 amber icons, the mascot (empty lanyard) beside the amber-headed agent wearing his badge, the label "WORKS AS YOU, LIKE A LENT BADGE", counter "OUR EXAMPLE: 20 OF 20 FOLDERS" | payoff |
| 19 | 8c | "a team mini, only the one folder you share." | Cut: shot 15's own drawing, scaled whole, in a teal-edged panel: the shelf header, 1 teal icon of 20, the "YOU SHARE" chip, the mascot handing the teal folder to the teal-headed mini, the label "GOOGLE SAYS: OPENS ONLY WHAT YOU SHARE", counter "OUR EXAMPLE: 1 OF 20 FOLDERS"; under it the takeaway card tagged "OUR EXAMPLE": "LIKE A LENT BADGE, YOUR GEMINI AGENT CAN OPEN ALL 20 FOLDERS; A TEAM MINI, ONLY THE ONE FOLDER YOU SHARE." (both panels at once do not fit with text at 44 px; the card carries both sides) | payoff |
| 20 | 9a | "Want more?" | The mascot (lanyard badge) waves | close |
| 21 | 9b | "Subscribe," | Red Subscribe button grows in (button shape scales; text at 1.0 from its first frame, at least 44 px, no pulse) | close |
| 22 | 9c | "and comment what we should explain next." | Cut: the comment button joins it (shape scales, text at 1.0); nothing under them (L24) | close |
