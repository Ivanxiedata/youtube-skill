gate: fail (9 must-fix, 1 should-fix)

Round 1. Critic: a fresh agent that did not write the episode. Script graded: `film/script.txt` at 123 words (`wc -w`, "A I" = 2). Budget: style A, about 120-125, cap 131 (125 + 5%). All fixes below together: 130 words (pasted check at the end).

---

# Student, round 1

## Part 1: Main idea
Google's Gemini agent now lets an admin allow Anthropic's Claude as a swappable AI model, so you can hand Claude a step without moving your work to a second app, much like swapping lenses on a system camera.

## Part 2: Ideas learned
**Idea 1: Before, using Claude meant a second app and copying your work.**
If an app only has its own maker's AI, it is like a compact camera with the lens built in. To get a different lens you have to buy a second camera. In the same way, to use Claude you open Claude's own app and copy your work folder into it.

**Idea 2: Gemini agent works like a system camera.**
In a system camera the lens comes off, even lenses from other makers, and the photos stay on the memory card in the body. Gemini agent is the body, the AI models are the lenses, and your work stays inside the body. When Claude takes the one step (the example job card), your work doesn't move.

**Idea 3: Your admin has to allow Claude first.**
Claude's lens sits behind a padlock until your admin unlocks it. After that it clicks onto Gemini agent. The video says this is where the camera comparison breaks down: a real camera has no admin.

## Part 3: What I can't explain, took on faith, or would scroll away from
- "Gemini agent": I don't know what it is. The video never says what it does beyond having "steps" or "jobs". I'd guess it is a Google tool that runs tasks, but that is a guess.
- "Give Claude one step" (opening line) and the three blank job cards: what is a "step"? What kind of work is "your work"? A folder is a vague picture of it.
- "Why does your work never move?": the hook is confusing. I didn't know yet what moving would mean.
- "Admin": which admin? A company IT person? Not explained. Also taken on faith that an admin can allow Claude.
- "Once your admin allows Claude, it plugs in": there is no explanation of how, or where the admin does it.
- Why can't Gemini agent just copy the work itself? Taken on faith that other apps cannot do this.
- "Apps holding your work" meter, with "our example" tags: the meter goes from 1 to 2, but I don't know why more copies of my work is bad (privacy? mess? sync?). It is never stated.
- "Other makers' lenses fit": taken on faith that this is real for Gemini agent. Is it only Claude, or other models too? The video says "AI models = its lenses" but names only Claude.
- Dense spoken lines such as "A compact camera's lens is built in: new lens, second camera" are very compressed. I'd scroll away around the two camera segments, because it is a long analogy for a short point.
- The opening 4 seconds: "Claude is Anthropic's AI. Here's why, with a camera." is filler before the answer.
- The closing "Want more? Subscribe" is a scroll-away moment.
- No dates or availability: is this live now? Is it for everyone, or only some plans? ("now" is not explained).

## Answers from memory

**Q1.** In an app with only its maker's AI, the AI is built in, like the lens on a compact camera. If you want Claude, you can't swap it in. You need a second app that has Claude, and you have to copy your work into it. With a compact camera you would need a second camera for a new lens.

**Q2.** The AI model changes (Claude takes the step), but your work stays where it was, inside Gemini agent. This is like a system camera, where the lens comes off and any maker's lens fits, but the photos stay in the body (on the memory card).

**Q3.** Your admin has to allow Claude first, and that unlocks it like a key on a padlock. Then Claude plugs into Gemini agent like a lens clicking onto the body, and the step gets done while your work stays put.

---

# Critic, round 1

G0: `viewer.md` holds only spoken lines, on-screen words and plain pictures; its spoken lines equal `film/script.txt` (only "AI" for the spelled "A I"). Graded.

## G1-G13

| # | Verdict | Note |
|---|---|---|
| G1 | pass | 25 words (`wc -w` pasted in `lesson.md`); what the viewer thinks differently (the model is a part you change, your work stays); no absolute word; subject is the product. |
| G2 | pass | Row 12 ("the model underneath it is a separate choice") is already the idea. Row 11/18 (no single model fits every job) is the motive for a step, not a deeper insight; it would need its own line. |
| G3 | **fail: M1, M2, M5, M7** | Main idea matches; Q1-Q3 answered. But the notes mark "Gemini agent" (M1), "one step" (M2), "your work" (M5) and "admin ... taken on faith" (M7) as words the student can't explain; three of them sit inside answer keys. |
| G4 | pass | Q1, Q2 how/why/what-changes and ask for the story part; Q3 compares nothing. Keys pasted from spoken lines (Q3's key must be re-quoted after M7 and M4). |
| G5 | pass | Contrasts drawn: two tiles vs one (items 8, 14), the lens that can't come off vs the one that does (6, 9), the locked lens before the key (13), blank job cards beside the lit one (2). |
| G6 | pass | Why it matters quotes spoken lines (second app + copy -> your work stays). Re-copy after M1-M4, M7. |
| G7 | pass | Belief carries "must" in `lesson.md`; line 4 says the before with "only", line 6 corrects it. |
| G8 | **should-fix: S1** | Why a second app and a copy are a cost is never shown ("I don't know why more copies of my work is bad"). |
| G9 | **fail: M1, M2, M7, M9** | "A I" names both the agent and the model; "one step" of what; "your admin" whose; card words the voice never says. |
| G10 | **fail: M3, M4** | The hook's "never move" overclaims row 6 against `research.md`'s narrowing; the takeaway's "before" names no owner and is in the past tense, so it reads as Gemini agent's own past, which the narrowing forbids. |
| G11 | **fail: M6** | Analogy stop 2 (a lens only shapes light, the model does the work) is not in `viewer.md`; `lesson.md` ticks a glow item 14 doesn't have. |
| G12 | **fail: M1-M9** | Every must-fix is an open `check: gate` lesson: L67, L76, L89, L68, L66, L98, L100, L103, L101, L74, L114. |
| G13 | pass | Compact vs system camera, rows S1-S5, carries the before in its own words (line 3) and the now (line 5), and comes back in the takeaway ("a lens"). |

## Must-fix

**M1. "A I" names both the agent and the model (G3, G9, G12: L67, L76).**
- What: line 1 "Gemini agent, Google's A I," and line 2 "Claude is Anthropic's A I." The episode's whole point is that the agent (body) and the model (lens) are separate, but the kind word calls both "A I", and line 6 calls the lenses "A I models". Student: "'Gemini agent': I don't know what it is." Must-fix.
- Fix: line 1 "Google's A I" -> "Google's work agent" (row 2: "a single, universal agent for work"; net 0). Line 2 "Claude is Anthropic's A I." -> "Claude is Anthropic's A I model." (net +1). Card item 4 "CLAUDE: ANTHROPIC'S AI" -> "CLAUDE: ANTHROPIC'S AI MODEL". Net **+1**.
- Rule: When the lesson separates two parts (a tool and the model inside it), give each its own kind word; never one word for both.

**M2. "one step" says no "of what" (G3, G9, G12: L67 repeated 2026-12-06, L114).**
- What: line 1 "lets you give Claude one step"; card "OUR EXAMPLE: ONE STEP". Student: "what is a 'step'?" Must-fix.
- Fix: line 1 "one step" -> "one task step" (row 6 "each step of a job", row 14 "based on the task"; net +1). Cards item 2 "OUR EXAMPLE: ONE TASK STEP", item 14 "ONE TASK STEP". Net **+1**.
- Rule: The counted example's unit says what it is a part of, in the line that first says it and on its first card.

**M3. Hook "why does your work never move?" overclaims (G10, G12: L89 "read every hook against `research.md`'s narrowing list", L68).**
- What: line 1, must-fix. Row 6 says "stay intact"; the narrowing list forbids "your data never leaves". "Never move" is that claim (and Claude does get the step's work), and `lesson.md`'s L68 entry excuses it with row 6, which doesn't say it.
- Fix: line 1 "never move" -> "stay put" (Google's own words, [OCT]: "your context, your skills, and your data stay put when it does"; add it as a `research.md` row). Net **0**. Line 1 becomes: "Gemini agent, Google's work agent, lets you give Claude one task step, but why does your work stay put?" (19 words; time it in a draft voice before the full voicing, L46.)
- Rule: none (L89 already says it).

**M4. Takeaway's before has no owner and the wrong tense (G10, G12: L66/L98 repeated 2026-12-08, L100).**
- What: line 7 "before, Claude meant a second app". Whose before? Said in the past tense right before "Gemini agent", it reads as Gemini agent used to need a second app, which `research.md` forbids (Claude was in the agent in October, rows 12-13). One-maker apps still exist (L100). Must-fix.
- Fix: line 4 "An app with only its maker's A I is that camera" -> "A one-maker app, with only its maker's A I, is that camera" (net +1); line 7 "before, Claude meant a second app;" -> "as before, one-maker apps mean a second app for Claude;" (net +4). Line 7 becomes: "So, what we learned: as before, one-maker apps mean a second app for Claude; now, a lens your admin allows on Gemini agent." (23 words). Cards: item 7 "ONE-MAKER APP: ONLY ITS MAKER'S AI"; item 16 "AS BEFORE: ONE-MAKER APPS MEAN A SECOND APP FOR CLAUDE"; re-quote Q1's key, the Misconception and the Lesson check. Net **+5**.
- Rule: In the takeaway, the before side names whose before it is and stays in the present tense while that before still exists.

**M5. "your work" is a stand-in never shown (G3, G12: L103).**
- What: "your work" stands for the source's "context, skills, memory" (rows 6, 16), drawn only as a folder labelled "YOUR WORK". Student: "What kind of work is 'your work'? A folder is a vague picture of it." `lesson.md`'s L103 tick is wrong: the label repeats the plain word. Must-fix.
- Fix (0 words, picture): in item 2 the folder "YOUR WORK" is drawn open, showing what is inside it with no new words: a page of the task's files, a note card (memory) and a how-to card (a skill). The same open folder is drawn in items 7, 8, 12, 14. Re-tick L103 with the item. Net **0**.
- Rule: none (L103 already says it).

**M6. Analogy stop 2 not drawn; `lesson.md` ticks a picture that isn't there (G11, G12: L101 repeated 2026-12-09, L74).**
- What: `research.md`'s stop 2 (a lens only shapes light, the model does the thinking) and `lesson.md`'s L101 entry say "the lens glowing while it works (item 14)"; `viewer.md` item 14 has no glow and nothing showing the lens doing the step. Must-fix.
- Fix (0 words): `viewer.md` item 14: "The Claude lens lights amber and the job card 'ONE TASK STEP' fills with lines of writing, then turns teal." Quote that item in `lesson.md`'s L101 entry. Net **0**.
- Rule: none (L101 already says it).

**M7. "your admin": whose admin? (G3, G9, G12: L67).**
- What: line 6 "once your admin allows Claude". Student: "'Admin': which admin? A company IT person? Not explained. Also taken on faith that an admin can allow Claude." Must-fix.
- Fix: line 6 "once your admin allows Claude" -> "once your company's admin allows Claude" (row 3: "Your administrators can opt in"; net +1). The takeaway keeps "your admin" (already introduced). Pay: line 5 "even other makers', and photos stay in the body." -> "even other makers'; photos stay in the body." (net -1). Net **0**. Re-quote Q3's key.
- Rule: A person who has to act (an admin, a manager) is named with whose they are the first time ("your company's admin").

**M8. `research.md` and `package.md` still use the old words for the admin's yes (G12: L74 repeated 2026-12-09, L76 repeated 2026-12-07).**
- What: the voice and cards say "allows" (`lesson.md`'s L76 entry: never "switches on"), but `research.md` lines 60, 64 and 79 say "switches Claude on", "admin-allowed", the card "UNLIKE A CAMERA: YOUR ADMIN SWITCHES LENSES ON", and "said in line 2 ('your admin switches it on') and the takeaway ('admin-allowed')"; `package.md` lines 8 and 48 say "switches ... on". Must-fix.
- Fix (0 spoken words): rewrite those lines with "allows" and the current line numbers and card; add the [OCT] "stay put" row (M3); then run and paste `grep -rinE "switch" .`, `grep -rinE "never move" .`, `grep -rinE "meant" .`, `grep -rinE "Google's A" .` over the episode folder (one pattern per cut word).
- Rule: none (L74, L76 already say it).

**M9. Cards carry words the voice never says (G9, G12: L76 repeated 2026-12-08).**
- What: the meter "APPS HOLDING YOUR WORK" (items 7, 8, 14, 15): the voice never says "holding"; item 10 "OTHER MAKERS' LENSES FIT": the voice never says "fit". Must-fix. ("UNLIKE A CAMERA:" is the stop-row heading L101 asks for; "OUR EXAMPLE" is L26's tag.)
- Fix (0 spoken words): meter "APPS WITH YOUR WORK"; item 10 "EVEN OTHER MAKERS' LENSES". After M1-M4 and M7, re-read every card against the new lines (items 4, 7, 14, 16, 17).
- Rule: none (L76 already says it).

## Should-fix

**S1. The cost of the second app and the copy is never shown (G8, side step).**
- What: lines 4 and 7 say "a second app, your work copied" as the cost; the student: "I don't know why more copies of my work is bad (privacy? mess? sync?)". Row 7 makes the copying itself the cost ("you should not have to switch tools or copy drafts across apps").
- Fix (0 words, picture): item 8, the mascot drags the copy of the folder across to "CLAUDE'S APP" by hand, pages spilling, before the second tile fills. Net **0**.
- Rule: When the before's cost is effort, draw someone doing that effort.

## Not failed (student's notes)
- "How, or where the admin does it", "why can't Gemini agent copy the work itself", "only Claude, or other models too?", "is it live now, for which plans?": wishes beyond 60 s (the wish rule); OpenAI's preview is rightly left for the description.
- Scroll-away moments: the camera segments (one body moment), line 2 and the close (exempt). Not more than 2 in the body; hook and pacing belong to the judge.

## Word budget (all fixes applied)

```
$ wc -w new.txt   # film/script.txt with M1-M4, M7 applied
130 new.txt
$ awk 'NF{print NF}' new.txt
19 11 11 20 14 22 23 10
```
130 <= 131 (125 + 5%). Lines as fixed:
1. Gemini agent, Google's work agent, lets you give Claude one task step, but why does your work stay put?
2. Claude is Anthropic's A I model. Here's why, with a camera.
3. A compact camera's lens is built in: new lens, second camera.
4. A one-maker app, with only its maker's A I, is that camera: Claude means a second app, your work copied.
5. A system camera's lens comes off, even other makers'; photos stay in the body.
6. Gemini agent is that body, A I models its lenses: once your company's admin allows Claude, it plugs in; your work stays.
7. So, what we learned: as before, one-maker apps mean a second app for Claude; now, a lens your admin allows on Gemini agent.
8. Want more? Subscribe, and comment what we should explain next.

Before the next student run: re-quote every key, Why it matters, the Misconception and every Lesson check entry from the new `film/script.txt` (L74); update `viewer.md`, `beats.md`'s word table (pasted `awk` output) and `script.md`; copy M1-M9 and S1 to `mistakes.md` (step `gate`).
