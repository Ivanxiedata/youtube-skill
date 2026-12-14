# Beats: gpt-6-3-astra-persistent-mode (workflow step 3)

Written 2026-12-14 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"GPT-6.3 Astra Persistent Mode: Retry and Test for Hours"** + thumbnail **"LEARN OPENAI'S PERSISTENT MODE IN 60 SECONDS"**. Every claim traces to `research.md` / `brief.json`.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. The renderer times every cut from the real `vo_lines.json` and the measured pauses; the film ends at 60.0 s at most.

**The story everyone knows (lesson L3, gate G13): chefs test the food as they go, not once at the end** (`research.md` S1-S4). One pour of salt at the end = less time to retry and test, at max effort (row 1); test, adjust, test again = persistent mode's retry and test. The verb "test" is shared by the chef and Astra (L76).
Cast: the mascot is the chef (round cream face, coral hoodie, a white chef's hat in off-white `#F8E9CC`: the costume). The AI is a robot with a teal `#2DB2AE` screen for a head (visibly AI, brand casting), labelled "ASTRA · OPENAI'S MODEL".
Where it stops (`research.md`): 1. a chef can test any dish; Astra helps most on work it can test: shot 14, "UNLIKE A CHEF:" with a page of code whose tests tick and a page with no test to run (grey question mark). 2. "Retrying can cost more": shot 13, "RETRYING CAN COST MORE" with coins.

The flow the owner chose (lesson L25): **one counted example, OpenAI's own: its hard math research problems** (row 5), from shot 10 to the close;
the **scoreboard "OPENAI'S HARD MATH RESEARCH PROBLEMS"** with "UP TO 24 HOURS EACH" and two bars, "MAX EFFORT: ABOUT 67%" (amber outline) and "PERSISTENT MODE: ABOUT 79%" (teal); the cost is the "RETRYING CAN COST MORE" chip, honest that it goes up (rows 8, 8b);
the how on one picture that grows: two time bars (shot 8), the short MAX EFFORT bar (one try, one test, then the answer) and the long PERSISTENT MODE bar where tries and tests appear one by one (shot 9).

Colours (`docs/brand.md`, L88): ground dusk purple `#120C22` -> `#2A1C46`; text off-white `#F8E9CC` outlined `#120A1C`; topic, labels' accents, MAX EFFORT bar amber `#FFC66E`; ticks, the robot's screen, the switch on, PERSISTENT MODE bar teal `#2DB2AE`; crosses and question marks off-white at 40% alpha over the ground (no grey hex); the pot `#120A1C` with an off-white rim; coins amber; red `#E4493F` only on the sticker and Subscribe.

## Word table (per beat, written before the body, L21; budget sums to 120; spoken words pasted from `awk 'NF{print NF}' film/script.txt`)
| Beat | Line | Budget | Spoken words (awk) |
|---|---|---|---|
| hook | 1 | 18 | 17 |
| story: before and now | 2 | 12 | 12 |
| misconception + now | 3 | 24 | 27 |
| proof (OpenAI's counted example) | 4 | 22 | 23 |
| cost + where the story stops | 5 | 14 | 15 |
| takeaway | 6 | 20 | 27 |
| close | 7 | 10 | 10 |
| total | | 120 | 131 (`wc -w`; gate round 1: line 3 +1 (M1, correction keeps max effort as subject), takeaway +1 (M2, condition after the claim), line 5 0 ("It" -> "Retrying", M3), line 4 -1 ("scored" cut, M4's payment)) |

## Hooks
Written against `.claude/skills/yt-script/hooks.json` after reading `hookscore.py`'s word lists (L33). Every draft opens with the topic's full name, "Persistent mode", and the kind words for where it lives and what Astra is ("in paid Codex agents", "Astra, OpenAI's model", L14, L67, L115), which take 11 spoken words of the 20-word cap (L46): no room is left for a digit (none is true for Codex: the 24 hours belongs to the API and the test, narrowing 6), and the stakes and curiosity words cost 3 more. Scores of the sentence (`--hook`):
| Draft | Spoken words | you / digit / stakes / curiosity | Score |
|---|---|---|---|
| Persistent mode in paid Codex agents lets you give Astra, OpenAI's model, hours to retry and test. (chosen) | 17 | yes / no / no / no | 38 WEAK |
| Persistent mode in paid Codex agents lets you give Astra, OpenAI's model, hours to retry and test before it answers. | 20 | yes / no / "before" / "before" | 51 WEAK |
| Persistent mode in paid Codex, OpenAI's coding agent, lets you give GPT-6.3 Astra hours to retry and test before it answers. | 25 spoken ("G P T six point three") | yes / yes / "before" / "before" | 55 WORKABLE |
| Persistent mode in paid Codex, OpenAI's coding agent, gives you hours of retries, but not max effort. | 17 | yes / no / no / "but" | 39 WEAK |

### 1 (chosen) 38 WEAK (formula: The Outcome; the 3-second test: "the AI can now take hours to try again and test" in plain words)
"Persistent mode in paid Codex agents lets you give Astra, OpenAI's model, hours to retry and test."
Panel: the robot in the PAID CODEX AGENTS frame; the PERSISTENT MODE switch flips on; RETRY and TEST arrows circle; a clock reads HOURS.
Below 72: the reason is above (name + two kind words + the condition fill the cap); "before it answers" (51) buys 3 words of line 1 that the body needs for its conditions.
### 2 (kept) 51 WEAK
"Persistent mode in paid Codex agents lets you give Astra, OpenAI's model, hours to retry and test before it answers." 20 spoken words, at the cap.

## Shots (9:16, 1080 x 1920; pictures in the top ~60%, words under them, all inside x 60-918, y 100-1536)
| # | Spoken | ON SCREEN | Purpose |
|---|---|---|---|
| 1 | "Persistent mode in paid Codex agents" | Title card: "PERSISTENT MODE" huge amber, red "IN 60 SECONDS" sticker; corner tag "Persistent mode · 60s" from frame 0 | hook |
| 2 | "lets you give Astra, OpenAI's model," | Robot (teal screen head) "ASTRA · OPENAI'S MODEL" inside a frame "PAID CODEX AGENTS"; switch "PERSISTENT MODE" flips on (0.5 s cross-fade) | hook |
| 3 | "hours to retry and test." | RETRY and TEST arrows circle over the robot; clock "HOURS" under it; slow push to 1.1 | hook |
| 4 | "Chefs test the food as they go," | Kitchen: mascot chef stirs, tests a spoonful (tick), adds a pinch, tests again (tick); "CHEFS TEST THE FOOD AS THEY GO" | story now |
| 5 | "not once at the end." | Same kitchen, a second pot gets one pour of salt at the end; "NOT ONCE AT THE END"; the pour gets a grey cross (0.5 s) | story before |
| 6 | "You'd think max effort, Astra's top thinking level," | Robot beside a slider pushed to the top: "MAX EFFORT: ASTRA'S TOP THINKING LEVEL"; next to it a separate "PERSISTENT MODE" switch, off (rows 11, 13: one or the other per request) | misconception |
| 7 | "must spend the most time." | Thought bubble "THE MOST TIME?" | misconception |
| 8 | "OpenAI says max effort spends less time than persistent mode," | Two time bars: "MAX EFFORT" short (one try, one test, then an answer) under "MAX EFFORT SPENDS LESS TIME"; "PERSISTENT MODE" much longer; "OPENAI SAYS" | before / now |
| 9 | "which retries and tests." | On the long bar: try, test (cross), try, test (cross), try, test (tick); "RETRIES AND TESTS"; the PERSISTENT MODE switch flips on (0.5 s cross-fade) as the long bar starts and the MAX EFFORT slider greys out (rows 11, 13: one or the other); the bubble gets a cross | now / how |
| 10 | "On OpenAI's hard math research problems, given up to twenty-four hours each," | Scoreboard "OPENAI'S HARD MATH RESEARCH PROBLEMS", note "UP TO 24 HOURS EACH", empty bars | proof |
| 11 | "persistent mode scored about seventy-nine percent." | "PERSISTENT MODE: ABOUT 79%" bar fills (teal) | proof |
| 12 | "Max effort, about sixty-seven percent." | "MAX EFFORT: ABOUT 67%" bar fills (amber), ends lower | proof |
| 13 | "Retrying can cost more." | Chip "RETRYING CAN COST MORE", a stack of coins grows beside the long bar | catch / stop 2 |
| 14 | "Unlike a chef, Astra helps most on work it can test." | "UNLIKE A CHEF:" left: chef tests the soup (tick); right: robot with two jobs, a page of code whose tests run and tick one by one, and a page with no test to run (grey question mark); "ASTRA HELPS MOST ON WORK IT CAN TEST" | stop 1 |
| 15 | "So, what we learned: like the chefs," | "WHAT WE LEARNED" card; mini panel: the chef testing (shot 4's state) | takeaway |
| 16 | "persistent mode in paid Codex agents retries and tests." | Line 1: "LIKE THE CHEFS, PERSISTENT MODE IN PAID CODEX AGENTS RETRIES AND TESTS" | takeaway |
| 17 | "Persistent mode beat max effort on OpenAI's hard math research problems." | Amber line 2: "PERSISTENT MODE BEAT MAX EFFORT ON OPENAI'S HARD MATH RESEARCH PROBLEMS"; mini scoreboard (shot 12's state: ABOUT 67%, ABOUT 79%) | takeaway / payoff |
| 18 | "Want more? Subscribe, and comment what we should explain next." | Red Subscribe button + comment button; nothing under them (L24) | close |
