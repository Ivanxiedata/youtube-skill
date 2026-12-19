# Beats: chatgpt-shared-usage-allowance (workflow step 3)

Written 2026-12-19 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"ChatGPT Shared Usage: What Counts Since Dec 14, 2026"** + thumbnail **"LEARN OPENAI'S CHATGPT SHARED USAGE IN 60 SECONDS"**.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. Every claim traces to `research.md` / `brief.json`. The renderer times every cut from the real `vo_lines.json`.

## Per-beat word table (written before any body line, L21; sum target 115-120, cap 125; spoken counts are `awk 'NF{print NF}' film/script.txt`)
| Line | Beat | Budget | Spoken words |
|---|---|---|---|
| 1 | hook (maker, name, "is rolling out", your Instant text chats still never count) | 18 | 15 |
| 2 | turn ("A phone plan shows how.") | 5 | 5 |
| 3 | story before (each phone once had its own data plan, S1) | 8 | 8 |
| 4 | story now (one data allowance covers every phone; texts don't count, S2, S3) | 9 | 9 |
| 5 | tech before (ChatGPT Plus once counted Chat apart from Codex, kind word, rows 13-15, 17) | 12 | 11 |
| 6 | misconception (every chat counts, even on Instant, the default model, row 18) + correction on the counted example (like texts, our ten Instant text chats don't, row 8) | 17 | 19 |
| 7 | now (Voice, images, higher reasoning models and Codex share one allowance, rows 2, 9) | 8 | 10 |
| 8 | how (like video, bigger tasks use more: OpenAI counts what models read and write, S4, rows 6, 7) | 15 | 13 |
| 9 | takeaway, one sentence (story words first; before: Plus once counted Codex apart; now: Codex shares one allowance, rolling out) | 21 | 20 |
| 10 | close | 10 | 10 |
| | **total** (`wc -w film/script.txt`) | 123 | 120 |

Draft voicings (Sonnet worker, `tts.py` + `slow-lines.py`, scratch only): draft 1 (123 words) voiced line 1 (18 words) at 8.51 s and ended 58.66 s with 0.95 s beat gaps; cut to 115 words (line 1 to 15 words, Instant's gloss "on ChatGPT's default model" cut: it voiced 2.8 s with its commas). Draft 2 voiced line 1 (15 words) at 7.71 s, over 7.5 s, ending 54.76 s; line 1 cut to 13 words ("one allowance, but" out; "share one allowance" is said in line 7). Beat gaps go to 1.4 s in the make (+2.25 s).

Gate round 1 (`gate_round1.md`, 4 must-fix): line 1 and the takeaway had told a rule that "remains" (row 2) as the news; the now is Codex sharing one allowance. Line 1 became "OpenAI's ChatGPT shared usage is rolling out, but your Instant text chats still never count." (15 words); Instant and higher reasoning got kind words; the takeaway's now side is Codex. Draft 3 (121 words, with "ChatGPT's Plus tier") voiced line 1 at 7.04 s and ended 58.02 s with 0.95 s beat gaps, about 60.3 s with 1.4 s holds; "tier" (should-fix 5) came out again and "ChatGPT's default model" became "the default model" (120 words). Beat holds are set to 1.35 s in the make. Gate round 2 (`gate_round2.md`, 3 must-fix): the main idea was 26 words; the takeaway's before side had no time word ("once" added, paid by line 5's "used to count" -> "once counted"); the sweep record's allowed hits were not lines. Draft 4 (120 words) voiced line 1 at 7.04 s and ended 57.07 s with 0.95 s gaps: about 59.4 s with 1.35 s holds and the 0.3 s voice offset.

## The flow (lesson L25)
- **The story (`research.md` S1-S4):** a shared phone plan. Each phone once had its own data plan; now one data allowance covers every phone, texts don't count, and video uses the most data.
- **One example from first beat to last (our example):** one afternoon's ten Instant text chats beside one Codex task. The ten chats are drawn as chat bubbles from shot 2 on, numbered 1-10 and printed "10" only from shot 10, where it is spoken, always under "OUR EXAMPLE"; they still don't count (row 2's "remain"). The Codex task is the part that changed: its own bar before (shot 8), a slice of the one allowance now (shots 12, 16-18).
- **The meter** is ChatGPT's allowance bar, labelled "ONE ALLOWANCE · OUR EXAMPLE": a teal bar with no percentage or message count on it (`research.md` row 11, in "Left out"). Before (shots 7-8): two separate bars, "CHAT" and "CODEX", drawn plain, no fill claimed (L123: the sources say only that they were counted apart). Now: the ten chat bubbles pass the bar and it does not move (shot 10); Voice, an image, higher reasoning models and a Codex task each take a slice (shots 11-12); a big Codex task takes a bigger slice than a small one (shot 13).
- **The how on one scene that grows:** the bar -> chats pass, no change -> four kinds of work take slices -> a big task takes more -> words going into and out of a model box, the bar ticking down while they flow (shot 14).
- **Where the story stops** (`research.md` X1): the phone plan is drawn with texts only, never calls, and in shot 11 the Voice icon (a microphone) takes a slice of the bar beside the free chat bubbles. No bar ever shows a number (row 11, L71).
- **Colours** (`docs/brand.md`): ground dusk purple; teal for the allowance left in every bar; amber for the slices taken and for labels' accents; off-white text outlined in `#120A1C`; red only on the sticker and Subscribe.
- **Costume:** the mascot holds a phone (the story's phone) in the story and ChatGPT shots, same face and coral hoodie.
- **Cast:** the mascot alone and objects (phones, a laptop running Codex, a model box). Codex is drawn as a laptop with code lines and a small screen-headed figure beside it, tagged "CODEX".

## Hooks
Read `hookscore.py`'s lists first (L33): you (first 6 words), a digit, stakes (lose, waste, cost, risk, before, stop, never), curiosity (why, how, what, until, before, but, actually).
Line 1 opens with the maker and the topic's name as the title card reads ("LEARN OPENAI'S CHATGPT SHARED USAGE", L14), then the condition ("is rolling out", rows 3-5).
The topic has no number of its own; scored as spoken, three rounds (9 drafts, 6, then 3 after gate round 1), then stopped (L33).

### 1 (chosen) 50 WEAK as spoken (`hookscore.py --hook`; formula: the outcome itself)
"OpenAI's ChatGPT shared usage is rolling out, but your Instant text chats still never count." (15 spoken words; rows 2 and 8: "remain unlimited", "don't count toward your allowance"; voiced 7.04 s in drafts 3 and 4)
Scorer groups: you in first 6 ✗ ("your" is word 10, after the maker, name and condition); digit ✗; stakes ✓ (never); curiosity ✓ (but).
Why below 72: the topic has no digit, and "you" cannot come before the maker, the topic's name and its condition (L14, L67) inside the 7.5 s cap (L46); among hooks under 7.5 s and true to row 2's "remain", 50 is the best score. Gate round 2 suggested paying the takeaway's "once" with line 1's "but" (41); the writer misread it as "your" (42) and, by L108 and L128 (no payment from line 1), paid with line 5 instead: "used to count" became "once counted". Gate round 1's own fix ("... is rolling out; your Instant text chats still don't count.") scored 37.

### 2 (runner-up) 44 WEAK
"OpenAI's ChatGPT shared usage, rolling out, means Instant text chats never cost you." (13 words; gate round 1 ruled it out: "means" makes the rule that remains read as the news, and "cost" is a second verb for "count".)

## Shots
Times come from `vo_lines.json` at build. Shot 0 cuts on the measured pause after "usage" inside line 1 (L16); a voice line over about 4 s gets two or three shots (L1). Each beat change holds about 1.35 s while the voice pauses (L94).

| # | Line | Spoken line (part) | ON SCREEN | Purpose |
|---|---|---|---|---|
| 0 | 1a | "OpenAI's ChatGPT shared usage" | Full-screen title card: "LEARN OPENAI'S" small, "CHATGPT SHARED USAGE" huge in amber, red tilted sticker "IN 60 SECONDS"; corner tag "ChatGPT Shared Usage · 60s" on every frame | hook |
| 1 | 1b | "is rolling out," | The mascot (holding a phone) beside a chat window; chip "ROLLING OUT" (rows 3-5); linear push to 1.1 | hook |
| 2 | 1c | "but your Instant text chats still never count." | Cut: chat bubbles rise from the mascot's phone past a teal bar beside it; the bar stays full; label "YOUR INSTANT TEXT CHATS STILL NEVER COUNT" (rows 2, 8) | hook |
| 3 | 2 | "A phone plan shows how." | Cut: card "A PHONE PLAN SHOWS HOW" above three phones; push to 1.1 | turn |
| 4 | 3 | "Each phone once had its own data plan." | Cut: three phones on a table, each with its own small teal data bar under it; label "EACH PHONE: ITS OWN DATA PLAN" (S1) | before (story) |
| 5 | 4a | "One data allowance covers every phone." | Cut: one wide teal data bar above the same three phones, a line from each phone to it; label "ONE DATA ALLOWANCE" (S2, S3) | now (story) |
| 6 | 4b | "Texts don't count." | Text bubbles hop from the phones; the bar does not move; label "TEXTS DON'T COUNT" (S2) | now (story) |
| 7 | 5a | "ChatGPT Plus once counted Chat" | Cut: BEFORE tab; a chat window with its own bar under it tagged "CHAT"; label "CHATGPT PLUS ONCE COUNTED CHAT" (rows 13, 14) | before |
| 8 | 5b | "apart from Codex, OpenAI's coding agent." | Beside it, a laptop with code lines and a small screen-headed figure tagged "CODEX", with its own separate bar tagged "CODEX"; a gap between the two bars; label "APART FROM CODEX, OPENAI'S CODING AGENT" (rows 15, 17) | before |
| 9 | 6a | "You'd think every chat counts, even on Instant, the default model." | Cut: NOW tab; card "EVERY CHAT COUNTS, EVEN ON INSTANT?" over the dimmed new bar, a small chip under it "INSTANT: THE DEFAULT MODEL" (row 18); linear push 1.03 | misconception |
| 10 | 6b | "Like texts, our ten Instant text chats don't." | Cut: one wide teal bar "ONE ALLOWANCE · OUR EXAMPLE"; ten chat bubbles numbered 1-10 rise past it; it does not move; counter "OUR EXAMPLE: 10 INSTANT TEXT CHATS" and label "LIKE TEXTS: DON'T COUNT" (label, counter and "OUR EXAMPLE" enter together; row 8) | now |
| 11 | 7a | "Voice, images," | A microphone icon and a picture icon each take an amber slice off the bar (each slice cross-fades over 0.5 s on the frame its icon arrives); the chat bubbles stay beside it; tags "VOICE", "IMAGES" (row 9; stop X1) | now |
| 12 | 7b | "higher reasoning models and Codex share one allowance." | Cut: a thinking bubble tagged "HIGHER REASONING MODELS" and the Codex laptop each take a slice off the same bar; label "SHARE ONE ALLOWANCE" (rows 2, 9) | now |
| 13 | 8a | "Like video, bigger tasks use more:" | Cut: split frame: top, the phone plan's data bar with a video play icon taking a large slice, beside a text bubble taking none; bottom, the ChatGPT bar with a big Codex task taking a large slice beside a small task taking a thin one; label "LIKE VIDEO, BIGGER TASKS USE MORE" (S4, rows 7, 16) | how |
| 14 | 8b | "OpenAI counts what models read and write." | Cut: a box tagged "MODEL"; word tiles flow in (tag "READ") and out (tag "WRITE"); the bar under it shrinks as each tile passes; label "OPENAI COUNTS WHAT MODELS READ AND WRITE" (row 6) | how |
| 15 | 9a | "So, what we learned:" | Cut: "WHAT WE LEARNED" card eases in (linear push 1.03) | payoff |
| 16 | 9b | "like separate data plans, Plus once counted Codex apart;" | Cut: both recalls whole, BEFORE above NOW: top, shots 7-8's own drawing scaled whole (CHAT and CODEX bars apart, tags, label "CHATGPT PLUS ONCE COUNTED CHAT APART FROM CODEX"), lit; bottom, shot 12's own drawing scaled whole (the one bar "ONE ALLOWANCE · OUR EXAMPLE", the Codex laptop taking its slice, the ten chat bubbles beside it, label "SHARE ONE ALLOWANCE"), dimmed | payoff |
| 17 | 9c | "now Codex shares one allowance, rolling out." | The same two recalls; the highlight moves to the NOW panel (cross-fade 0.5 s) | payoff |
| 18 | hold | (pause) | Cut: the takeaway card: "LIKE SEPARATE DATA PLANS, PLUS ONCE COUNTED CODEX APART;" then in amber "NOW CODEX SHARES ONE ALLOWANCE, ROLLING OUT." (linear push 1.03) | payoff |
| 19 | 10a | "Want more?" | The mascot (holding his phone) waves | close |
| 20 | 10b | "Subscribe," | Red Subscribe button grows in (button shape scales; text at 1.0 from its first frame, at least 44 px, no pulse) | close |
| 21 | 10c | "and comment what we should explain next." | Cut at the measured gap after "Subscribe,": the comment button joins it (shape scales, text at 1.0); nothing under them (L24) | close |
