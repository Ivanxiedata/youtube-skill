# Package: gemini-tasks-free (workflow step 2)

Made 2026-11-30 with `/yt-package` and `/yt-seo`, before the script. Facts: `research.md`.

## The viewer's moment (lesson L16)
- **Who** (`docs/voice.md`): someone who asks Gemini or another chatbot things at work and at home, hears "AI agents" every week, and wants to know if this one will actually do the steps of a task for them, free; curious, not an engineer.
- **The pain today (before):** like fixing your car from a repair manual (S1, S1b): you ask Gemini in Chat, it "simply answers your questions" (Google, row 10), and then you do every step yourself; in our example, buying a phone charger, you compare, check out and pay, 3 steps (our example, row 5); and Tasks, which does the steps, was only for paid subscribers (row 11).
- **The moment they're paying for:** like a California garage that does the work and must contact you before going past its estimate (S2, S3): flip the toggle from Chat to Task (row 3), rolling out free in six countries (rows 1, 1b), Gemini compares and gets the checkout ready (rows 4, 5: "helped me check out", "stages the checkout"), and, Google says, is designed to pause before "Buy" for your confirmation or pre-approval (row 7): your one step is the yes (our example).

## The 10 titles
Thumbnail words: LEARN, TASKS, IN, GEMINI, 60, SECONDS; so no "learn", "60" or "seconds" in the title besides the topic's name ("Tasks in Gemini", whose "in" is part of the name).
Every title carries a digit (lesson L21). `python3 .claude/skills/yt-package/title.py titles.txt` (alone).

| # | Title | Chars | Alone | Issues |
|---|---|---|---|---|
| 1 | Tasks in Gemini, Free for 6 Countries: It Asks Before Paying | 60 | 94 | mobile; "asks before paying" drops "designed to" and "pre-approval" (row 7) (rejected; claims.md rows 2, 20 later ruled "free" without "now"/"rolling out" narrower) |
| 2 | Tasks in Gemini Is Free (Nov 2026): It Does the Steps, You Say Yes | 66 | 76 | over 60 characters |
| 3 | Tasks in Gemini 2026: Your AI Does the Job, Asks Before Paying (first written with a word claims.md row 3 later ruled out) | 65 | 76 | over 60 characters |
| 4 | Tasks in Gemini, Now Free: 3 Steps Become 1 Yes (Our Example) | 61 | 76 | over 60 characters |
| 5 | Tasks in Gemini 2026: From Answers to Actions, Free for 6 Countries (first written with a word claims.md row 3 later ruled out) | 67 | 76 | over 60 characters |
| 6 | Tasks in Gemini Free for 6 Countries: Chat Answers, Task Does It | 64 | 76 | over 60 characters (rejected; claims.md rows 2, 20 later ruled "free" without "now"/"rolling out" narrower) |
| 7 | Tasks in Gemini 2026: The Free Mode That Pauses Before Paying | 61 | 76 | over 60 characters (rejected; claims.md rows 3, 8 later ruled out naming it a mode, and row 2 "free" without "rolling out") |
| 8 | Tasks in Gemini (Nov 17, 2026): Your Job Becomes Saying Yes | 59 | 94 | mobile; no "free", the search word |
| 9 | Tasks in Gemini 2026: Chat Is a Manual, Task Is a Garage | 56 | 94 | mobile; the story needs the video to make sense |
| 10 | Tasks in Gemini, Free for 6 Countries: Your Job Is the Yes | 58 | 94 | mobile; first pick, dropped by the claim check (claims.md rows 2, 20: "free" without "now"/"rolling out") |
| 11 | **Tasks in Gemini, Now Free for 6 Countries: You Say the Yes** | 58 | 94 | mobile (subject survives: "Tasks in Gemini, Now Free for 6..."); added after the claim check |

## Top 3 (with the thumbnail, `title.py --title "..." --thumb "LEARN TASKS IN GEMINI IN 60 SECONDS"`)
| Title | Alone | Pair | Pair issues |
|---|---|---|---|
| Tasks in Gemini, Now Free for 6 Countries: You Say the Yes | 94 | 66 | mobile, duplicate (gemini, tasks), thumb-length 7 (by design) |
| Tasks in Gemini, Free for 6 Countries: Your Job Is the Yes | 94 | 66 | same; dropped by the claim check |
| Tasks in Gemini (Nov 17, 2026): Your Job Becomes Saying Yes | 94 | about 66 | same; no "free" |
| Tasks in Gemini, Free for 6 Countries: It Asks Before Paying | 94 | about 66 | same; drops "designed to" (rejected; claims.md rows 2, 20 later ruled "free" without "now"/"rolling out" narrower) |

The duplicate and thumb-length issues are on purpose (`docs/workflow.md`, deviations): the brand card repeats the topic's name, which search needs in the title.

## Chosen
**Tasks in Gemini, Now Free for 6 Countries: You Say the Yes** (58 characters; the subject at character 1; the digit 6, the six countries of rows 1, 1b; no thumbnail word besides the topic's name; 94 alone, 66 with the thumbnail, by design).
It replaced "Tasks in Gemini, Free for 6 Countries: Your Job Is the Yes" after the claim check (claims.md rows 2, 20: "free" needs its time and Google's "rolling out"); "Now Free" is the press's words, "Tasks is now free for everyone in the US, Japan, Korea, Canada, Australia, and India" (row 11's source [A]), and description line 1 carries Google's "rolling out" (row 1).
"You Say the Yes" holds as Google's design: "designed to ask for your confirmation or pre-approval before clicking "Buy,"" (row 7); pre-approval is also your yes, given ahead.
The first seconds confirm it: the hook names Tasks in Gemini, Google's AI app, doing the steps, built to stop for your yes before paying, over the toggle flipping to TASK and a checkout whose BUY waits until the mascot taps YES; line 2 says "rolling out free in six countries" over the padlock opening.

## Thumbnail text
`film/thumb.json`: learn **"LEARN"**, topic **"TASKS IN GEMINI"**, read as **LEARN TASKS IN GEMINI IN 60 SECONDS** (brand card).
Picture: a car on a garage lift with a wrench beside it, and in front a phone showing a teal tick button drawn as a shape (no words or digits, lesson L54).
The mascot, left, wears the story's costume: an amber mechanic's cap with a dusk-purple brim (palette, lesson L88).

## The 3 searches this video should win (`/yt-seo`; picked after the title, from words it and description lines 1-2 hold, lesson L37)
| Search | Words in the title | Words in the first two description lines |
|---|---|---|
| tasks in gemini | Tasks, in, Gemini | line 1 ("Tasks in Gemini") |
| gemini tasks free | Tasks, Gemini, Free | line 1 ("Tasks in Gemini", "free") |
| tasks in gemini free countries | Tasks, in, Gemini, Free, Countries | line 1 ("Tasks in Gemini", "free", "6 countries") |

Proposed first two description lines (step 5; every condition from `research.md`'s narrowing list, re-read after the claim check):
1. `Tasks in Gemini, explained in 60 seconds with a car repair: once only for paid subscribers, it is rolling out free from Nov 17, 2026 in 6 countries (the U.S., Japan, Korea, Canada, Australia and India), and it does the steps itself.`
2. `Google says Gemini is designed to pause and check with you before critical steps, such as asking for your confirmation or pre-approval before clicking Buy; for routine stuff you already trust, you can set Always allow.`
