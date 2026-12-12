# Beats: gpt-6-3-astra-hears-video (workflow step 3)

Written 2026-12-12 with `/yt-script`, scaled to 60 s, after `package.md` fixed the promise:
title **"GPT-6.3 Astra Can Hear the Tone a Transcript Might Miss"** + thumbnail **"LEARN OPENAI'S GPT-6.3 ASTRA IN 60 SECONDS"**. Every claim traces to `research.md` / `brief.json`.
Spoken text: `script.md`; as the voice says it: `film/script.txt`. The renderer times every cut from the real `vo_lines.json` and the measured pauses; the film ends at 60.0 s at most.

**The story everyone knows (lesson L3, gate G13): a U.S. federal criminal trial** (`research.md` S1-S5). Cameras are banned (S1), so outside you get the verbatim transcript (S3) and an artist's sketches (S4); only the trial judge in the room is aware of tone of voice (S5). Transcript = the tools' transcript; sketches = still frames; the judge = Astra taking in sound and motion.
Cast: the mascot is the trial judge (round cream face, coral hoodie under a black judge's robe with a white collar: the costume). The witness and the two people outside are stick figures drawn in off-white `#F8E9CC` lines on the dusk ground (no extra colours). The AI is a robot with a teal `#2DB2AE` screen for a head (visibly AI, brand casting); labelled "OPENAI'S MODELS · UNTIL NOW" before and "ASTRA" now.
Where it stops (`research.md`): the judge is in the live room; Astra gets uploaded recordings: shot 15, "UNLIKE THE JUDGE:" over "UPLOADED RECORDINGS".

The flow the owner chose (lesson L25): **one counted example, our example: a customer's flat "fine" on a recorded call**, from shot 9 to the close;
the **board "OUR EXAMPLE: A FLAT "FINE""** with two rows, THE WORD (teal tick in both) and THE TONE (grey cross before, shot 10; teal tick now, shot 14, cross-fading over 0.7 s when the tone line reaches Astra, L34);
the how on one picture that changes: the TOOLS box between the recording and the robot (shot 8) is gone now (shot 12).

Colours (`docs/brand.md`, L88): ground dusk purple `#120C22` -> `#2A1C46`; text off-white `#F8E9CC` outlined `#120A1C`; topic, tone lines, captions' accents and tabs amber `#FFC66E`; ticks, the robot's screen and Astra's parts teal `#2DB2AE`; crosses and the lost tone line drawn in off-white at 40% alpha over the ground (no grey hex); the judge's robe `#120A1C` with an off-white collar; red `#E4493F` only on the sticker and Subscribe.

## Word table (per beat, written before the body, L21; budget sums to 120; spoken words pasted from `awk 'NF{print NF}' film/script.txt`)
| Beat | Line | Budget | Spoken words (awk) |
|---|---|---|---|
| hook | 1 | 18 | 17 |
| turn + story before | 2 | 12 | 12 |
| story: the judge | 3 | 10 | 10 |
| tech before + misconception | 4 | 15 | 16 |
| our example, before | 5 | 12 | 12 |
| now | 6 | 16 | 17 |
| where the story stops | 7 | 8 | 7 |
| takeaway | 8 | 19 | 24 |
| close | 9 | 10 | 10 |
| total | | 120 | 125 (`wc -w`; gate round 2: takeaway "before, our flat "fine" lost" -> "as before, transcripts lose our "fine"'s" 0 net, line 4 "they used tools, like" -> "OpenAI says, tools made" 0 net; gate round 1: line 1 -1 "a", line 6 0 net ("on ... plans" -> "in ... agents"), line 7 -1 "an", takeaway +2 "paid ChatGPT") |

## Hooks
Written against `.claude/skills/yt-script/hooks.json` after reading `hookscore.py`'s word lists (L33). Every draft opens with the topic's full name and its kind word ("G P T six point three Astra, OpenAI's model", L14, L67), which takes 9 spoken words: "you" can't be in the first six words, and the 18-word cap for a line with spelled letters (L46) leaves no room for a curiosity word after the claim and its hedge. Scores of the sentence as spoken (`--hook`):
| Draft | Spoken words | you / digit / stakes / curiosity | Score |
|---|---|---|---|
| G P T six point three Astra, OpenAI's model, can hear tone you might lose in transcripts. (chosen after gate round 1, which cut "a") | 17 | yes / no (spoken in words) / "lose" / no | 42 WEAK (46 with "GPT-6.3" as digits) |
| G P T six point three Astra, OpenAI's model, can hear tone you might lose in a transcript. (round-1 draft) | 18 | yes / no / "lose" / no | 42 WEAK |
| GPT-6.3 Astra, OpenAI's model, can hear tone you'd lose in a transcript, but not before. | 20 | yes / yes / "lose", "before" / "but", "before" | 62 WORKABLE |
| GPT-6.3 Astra, OpenAI's model, can hear the tone your transcript might lose, but how? | 19 | yes / yes / "lose" / "but", "how" | 61 (ends on "but how?", L31: rejected) |
| GPT-6.3 Astra, OpenAI's model, can catch the tone you might lose in a transcript, but why? | 21 | yes / yes / "lose" / "but", "why" | 61 (over 18 words) |

### 1 (chosen) 42 WEAK (formula: The Problem; the 3-second test: "the AI can now hear tone transcripts lose" in plain words)
"G P T six point three Astra, OpenAI's model, can hear tone you might lose in transcripts." (re-scored after gate round 1: 42 as spoken, 46 with digits)
Panel: the phone's sound wave with its amber TONE line; the arrow to the TRANSCRIPTS page; the TONE line drops off and greys. Below 72: the reason is above (name + kind word + hedge in 18 words); the stronger drafts are over 18 spoken words or end on "but how?".
### 2 (kept) 62 WORKABLE
"G P T six point three Astra, OpenAI's model, can hear tone you'd lose in a transcript, but not before." 20 spoken words: over the 18 cap, and "you'd lose" is stronger than OpenAI's "might miss" (narrowing 6).

## Shots (9:16, 1080 x 1920; pictures in the top ~60%, words under them, all inside x 60-918, y 100-1536)
| # | Time (planned) | Spoken | ON SCREEN | Purpose |
|---|---|---|---|---|
| 1 | 0-2.8 | "G P T six point three Astra, OpenAI's model," | Title card: "GPT-6.3 ASTRA" huge amber, red "IN 60 SECONDS" sticker; corner tag "GPT-6.3 Astra · 60s" from frame 0 | hook |
| 2 | 2.8-6.3 | "can hear tone you might lose in transcripts." | Phone playing a recording: sound wave + amber TONE line; arrow to a page labelled TRANSCRIPTS; the TONE line drops off and greys; caption "TONE YOU MIGHT LOSE IN TRANSCRIPTS"; slow push to 1.1 | hook |
| 3 | 7.7-9.8 | "Here's how: federal criminal trials ban cameras;" | Courthouse front, camera icon crossed; "FEDERAL CRIMINAL TRIALS BAN CAMERAS" | turn / story before |
| 4 | 9.8-11.9 | "you get transcripts and sketches." | Outside: two people, one holding a typed page "TRANSCRIPTS", one a frozen pencil sketch of the courtroom "SKETCHES" | story before |
| 5 | 12.3-14.2 | "Only the trial judge hears tone," | Courtroom: witness speaks, amber tone lines reach the judge (mascot in robe) at the bench; "ONLY THE TRIAL JUDGE HEARS TONE" | story |
| 6 | 14.2-15.6 | "the Supreme Court says." | Same room wider: the door, the two people outside get no tone lines; "THE SUPREME COURT SAYS" under the caption | story / credit |
| 7 | 17.0-19.2 | "You'd think OpenAI's models heard recordings;" | Robot (teal screen head) "OPENAI'S MODELS · UNTIL NOW"; thought bubble with a speaker icon "HEARD RECORDINGS?" gets a cross (0.5 s cross-fade) | misconception |
| 8 | 19.2-22.6 | "until now, OpenAI says, tools made transcripts and still frames." | A play-button recording goes into a "TOOLS" box whose gears turn; out come a "TRANSCRIPTS" page and three frozen "STILL FRAMES"; the robot reads those | before |
| 9 | 22.9-24.6 | "Our example: a flat "fine";" | Card "OUR EXAMPLE: A FLAT "FINE""; a customer on a call says "fine", a flat low amber tone line | before / example |
| 10 | 24.6-27.0 | "transcripts keep the word, not the tone." | The card's transcript page shows only "fine"; rows "THE WORD" teal tick, "THE TONE" cross; "NOT THE TONE" | before |
| 11 | 28.4-30.6 | "Now Astra, in paid ChatGPT Work and Codex agents," | Chip "IN PAID CHATGPT WORK AND CODEX AGENTS"; robot relabelled "ASTRA" | now |
| 12 | 30.6-32.3 | "takes in sound and motion," | The recording's sound wave + tone line and a moving hand go straight into Astra's screen, no TOOLS box; "SOUND AND MOTION" | now / how |
| 13 | 32.3-33.6 | "like the judge." | Small picture of the judge at the bench beside Astra, "LIKE THE JUDGE" | now / story |
| 14 | 33.6-34.8 | (pause) | The example card again: the tone line reaches Astra; THE TONE cross cross-fades to a teal tick (0.7 s) | now / example |
| 15 | 34.8-37.5 | "Unlike the judge, it gets uploaded recordings." | "UNLIKE THE JUDGE:" heading; left the judge in the live courtroom, right Astra with an upload arrow and a file "UPLOADED RECORDINGS" | where the story stops |
| 16 | 38.9-42.6 | "So, what we learned: as before, transcripts lose our "fine"'s tone." | WHAT WE LEARNED card, line 1 off-white "AS BEFORE, TRANSCRIPTS LOSE OUR "FINE"'S TONE." + mini panel recalling shot 10 (transcript "fine", THE TONE cross, "OUR EXAMPLE") | takeaway |
| 17 | 42.6-46.3 | "Like the judge, Astra can catch it in paid ChatGPT Work and Codex." | Line 2 amber "LIKE THE JUDGE, ASTRA CAN CATCH IT IN PAID CHATGPT WORK AND CODEX." + mini panel recalling shot 14 (Astra, THE TONE tick, "OUR EXAMPLE"); push 1.03+ | takeaway / payoff |
| 18 | 47.7-51.5 | "Want more? Subscribe, and comment what we should explain next." | Red Subscribe button + comment button; nothing under them (L24) | close |
