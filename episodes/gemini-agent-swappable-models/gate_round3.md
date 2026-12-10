gate: fail (1 must-fix, 0 should-fix)

Round 3, re-gate. Critic: a fresh agent that did not write the episode. Script graded: `film/script.txt` at 130 words (`wc -w`, "A I" = 2). Budget: style A, about 120-125, cap 131 (125 + 5%). The one fix below costs 0 spoken words, so the script stays at 130.

```
$ wc -w film/script.txt
130 film/script.txt
$ awk 'NF{print NF}' film/script.txt
20 10 11 20 14 22 23 10   (one per line in the real output)
```

G0: `viewer.md` holds only the spoken lines, the on-screen words and plain pictures. Its spoken lines equal `film/script.txt` once "A I" is written as "AI" (`diff` of the two, blank lines dropped: no difference). Graded.

---

# Student, round 3

## Part 1: Main idea
Gemini agent works like a system camera: you can plug other AI models (like Claude) into it, once your company's admin allows it, and your work stays in place instead of being copied to another app.

## Part 2: Ideas, explained to a friend
**Compact camera vs one-maker apps.** A compact camera has its lens built in, so if you want a different lens you need a second camera. A one-maker app only has its maker's AI, so if you want Claude to do a task step, you need Claude's own app and have to copy your folder of work over to it. Then your work lives in two apps.

**System camera vs Gemini agent.** A system camera's lens comes off, even lenses from other makers, and the photos stay in the body (on the memory card). Gemini agent is the body and AI models are the lenses. Swap in Claude and your work (files, note card, how-to card) stays put. The example task was "one task step", and the app count stays at one.

**How Claude gets in.** Your company's admin has to allow Claude first (they unlock a padlocked Claude lens). After that it plugs into Gemini agent. Unlike a real camera, you can't just click it on yourself.

## Part 3: Things I can't explain, took on faith, or would scroll away from
- "Gemini agent, Google's work agent": what is it exactly, where do I open it? Not shown beyond a robot.
- "One task step": what is a task step? The blank job cards are never explained, and I don't know what Claude actually did in it (just "lines of writing").
- "Your work": files, note card, how-to card. I can't say what these are in real life.
- "Why you never copy your work" in the opening is a hook that sounds odd; "one-maker app" is a made-up term. Which real apps? Never named.
- Taken on faith: that the admin can allow Claude, and why an admin is needed (security? cost? contract?). "Unlike a camera" is stated, not explained.
- Taken on faith: that the work "stays", meaning where it is stored and how Claude sees it without a copy. Not explained.
- Does it cost extra? Is it available to everyone, or only company accounts? Unknown.
- "Lenses = AI models" and "photos stay in the body" is a stretch to me; the memory card detail is visual only.
- Scroll-away moments: the opening "Here's why: a camera" feels like a detour; the compact camera section (lines 7-8, twisting the lens, a second camera) is slow; "So, what we learned: as before... now..." is a dense, abstract recap line; "Want more? Subscribe".
- The meter "APPS WITH YOUR WORK" is shown on screen but not spoken, so I only half understood it.

## Answers from memory
**Q1.** A one-maker app only has its own maker's AI built in. To get Claude to do a task step, you need a second app (Claude's own), and you copy your work into it. That is like a compact camera, whose lens is built in: to get a different lens you need a second camera.

**Q2.** What changes is the AI model doing the step (the lens), and Claude takes the task step. What stays is your work: it stays in Gemini agent, no copy and no second app. Like a system camera, where you swap the lens (even another maker's) and the photos stay in the body.

**Q3.** Your company's admin has to allow Claude first. Once they allow it, Claude plugs into the Gemini agent as another model. You can't add it yourself.

---

# Critic, round 3

## Re-check of every round-1 fail (M1-M9, S1)

| Round 1 | Now | Evidence |
|---|---|---|
| M1: one kind word, "A I", for both the agent and the model | **fixed** | Line 1 "Gemini agent, Google's work agent,"; line 2 "Claude is Anthropic's A I model."; item 4 "CLAUDE: ANTHROPIC'S AI MODEL". `package.md:48` now says "Google's work agent". `research.md` row 2 and `brief.json` row 2 read "kind word: Google's work agent". The brief's tech name "Gemini for business" is a source term (`cloud.txt`, `blog.txt`: "Gemini for business"), and the viewer never sees it. The student's "what is it exactly, where do I open it?" is a wish. |
| M2: "one step" never says of what | **fixed** | Line 1 "one task step"; items 2 and 14. The student's "what is a task step?" asks what Claude did inside it: a wish. |
| M3: the hook "never move" overclaims | **fixed** | The hook is "why do you never copy your work?", resting on row 7 ("you should not have to switch tools or copy drafts across apps"). `grep -rinE "never move"` finds it only in history (`beats.md:42,55`) and in `lesson.md`'s own entries and sweep. |
| M4: the takeaway's before has no owner and is in the past tense | **fixed** | Line 7 "as before, one-maker apps mean a second app for Claude"; card 16 matches. The student ties the before to one-maker apps, not to Gemini agent's past. |
| M5: "your work" is never shown | **fixed** | Items 2, 7, 12 and 14 draw the open folder with files, a note card and a how-to card. The student repeats it. "What these are in real life" is a wish (row 6: context, skills, governance, which the description holds). |
| M6: analogy stop 2 is not drawn | **fixed** | Item 14: "lights amber; the job card 'ONE TASK STEP' fills with lines of writing". `research.md` stop 2 and `lesson.md`'s L101 entry quote it. |
| M7: whose admin | **fixed** | Line 6 "once your company's admin allows Claude"; item 13. The student answers Q3 whole ("Your company's admin has to allow Claude first"). |
| M8: the support files kept old words; paste the sweep | **fixed in content** | `grep -rinE "admin-allowed"` and `"switches"` find nothing outside history. Every "switch" hit is Google's row-7 quote or the brief's paraphrase of it. The sweep record is under round 2's M1. |
| M9: cards use words the voice never says | **fixed** | "APPS WITH YOUR WORK" and "EVEN OTHER MAKERS' LENSES". I re-read cards 1-18 against the voice: nothing changed since round 2, and none fails. |
| S1: the cost of copying is never shown | **fixed** | Item 8: the mascot drags a copy of the folder across by hand. The student: "have to copy your folder of work over to it". |

## Re-check of every round-2 fail (M1, M2)

| Round 2 | Now | Evidence |
|---|---|---|
| M1: the sweep was typed, not pasted, and missed `package.md:48` | **content fixed; the record still fails, see M1 below** | `package.md:48` now reads "Gemini agent, Google's work agent, takes ...". `grep -rinE "AI agent for work"` finds only `lesson.md:88`, the sweep's own command. The patterns now come one per cut word, `-i`, over the whole folder, and the filter drops only gate files and `mistakes.md`. I re-ran every pattern: the same file:line hits come back. Two problems remain. (a) The pasted output is clipped at 160 characters, a `cut` the pasted commands don't show: `lesson.md:82` ends "the photos staying o", while `research.md:55` is 214 characters long. So the output is not what the pasted command prints. (b) The L74 Lesson check entry (`lesson.md:51`) still says "the hook score table rows and this sweep's own lines are filtered in the command". The command filters neither: the output shows `beats.md:54,55,58,60,61` and `lesson.md`'s own lines. It also says "re-pasted from round 2's `film/script.txt`" in a round-3 check. |
| M2: Q2's key held Q3's admin clause | **fixed** | Q2's key is now "Gemini agent is that body, AI models its lenses: ... it plugs in; your work stays." plus line 5. It is pasted from lines 6 and 5, and the admin clause is left to Q3. Q2 asks for every part of it ("what changes and what stays ... how is that like a system camera"). The L60 entry is re-quoted to match. |

## G1-G13

| # | Verdict | Note |
|---|---|---|
| G1 | pass | Run in full. "In the Gemini agent, the AI model is a lens: once your company's admin allows Claude, it takes a task step; your work stays." That is 24 words (`wc -w` pasted). It is what the viewer will think differently: the model is a part you change, and the work stays. It is not a headline or a mechanism. It has no absolute word or superlative, and its subject is the product. |
| G2 | pass | Run in full. Row 12 ("the model underneath it is a separate choice") is the idea. Rows 11 and 18 (no single model fits every job; accuracy and cost per step) give a motive, not a deeper idea, and they would need a line the 131 cap can't hold (130 now). The done-but-not-yet gap (OpenAI in preview, rows 3 and 15) is in the description. The done-but-conditional gap, the admin's yes, is spoken. |
| G3 | pass | Run in full. The student's main idea ("plug other AI models (like Claude) into it, once your company's admin allows it, and your work stays in place instead of being copied") is `lesson.md`'s. Every key part is re-ticked against `film/script.txt`. Q1: line 4 "A one-maker app, with only its maker's A I, is that camera: Claude means a second app, your work copied." and line 3 "A compact camera's lens is built in: new lens, second camera.": the student's answer has both, whole. Q2: line 6 "Gemini agent is that body, A I models its lenses: ... it plugs in; your work stays." and line 5 "A system camera's lens comes off, even other makers'; photos stay in the body.": whole ("the AI model doing the step (the lens)", "it stays in Gemini agent", "swap the lens (even another maker's) and the photos stay in the body"). Q3: line 6 "once your company's admin allows Claude, it plugs in" and line 7 "a lens your admin allows on Gemini agent": whole. Faith marks: the student takes on faith "why an admin is needed (security? cost? contract?)" and "where [the work] is stored and how Claude sees it without a copy". In both, the student first repeats the spoken claim correctly. No `research.md` row gives a reason for the opt-in beyond "controlled through administrator opt-in" (row 5). So both are the wish rule, not a gap in a key. |
| G4 | pass | Q1 asks why and how-like. Q2 asks what changes and what stays, and how-like. Q3 asks how, and who does what first. Each asks for every part of its key, and Q1 and Q2 ask for their story parts. Every key is pasted from the spoken lines (Q2 after round 2's M2). |
| G5 | pass | Not changed. Two tiles against one (items 8, 14, 15). The lens that won't come off against the one that does (6, 9). The locked lens before the key (13). The blank job cards beside the lit one (2). |
| G6 | pass | Not changed. Every quoted part of Why it matters is spoken (lines 1, 4, 6). |
| G7 | pass | Not changed. The belief carries "must". Line 4 says it with "only", and line 6 corrects it. |
| G8 | pass | Not changed. The student's faith marks are wishes (see G3). |
| G9 | pass | No spoken line or card changed. Body scroll-aways: the compact-camera stretch and the recap make 2, which is not more than 2. Line 2's "Here's why: a camera" is the announcement, and the close is the ask: both are exempt. The meter "APPS WITH YOUR WORK" is said in the voice's words ("a second app", "your work"), and the student's Q1 answer doesn't need it. Not failed (round 2 ruled the same). |
| G10 | pass | Run in full. The main idea is no wider than rows 3, 5, 6 and 13, and its subject is the product. The takeaway: "as before, one-maker apps mean a second app for Claude" opens the before side, names whose before it is and stays in the present tense. "now, a lens your admin allows on Gemini agent" keeps the one condition, right after the claim it limits. Its unit (apps) matches the meter it closes on (items 14, 15). The condition list holds only "your admin allows". |
| G11 | pass | Not changed. Stop 1 is item 13, under "UNLIKE A CAMERA:". Stop 2 is item 14. Stop 3 is items 2 and 14. There is no speed or cost win (L93 n/a). |
| G12 | **fail: M1** | L74: the Lesson check's L74 entry is wrong about what the sweep filters, and the pasted output is clipped by a step the pasted command doesn't show. A wrong entry is the lesson it claims to meet, broken. Every other entry was re-ticked against the current script, `viewer.md` and the lesson rules (L3 through L114), and each matches. |
| G13 | pass | Not changed. The compact camera against the system camera (S1-S5) carries the before (line 3) and the now (line 5) in the story's own words, and the takeaway ("a lens") brings it back. |

## Must-fix

**M1. The sweep record doesn't match what ran, and the L74 Lesson check entry describes a filter that is gone (G12: L74, repeated 2026-12-06, 2026-12-02 and 2026-11-29). Must-fix, 0 spoken words.**
- What: `lesson.md:51` (L74 entry) says "every quote above re-pasted from round 2's `film/script.txt`; ... the history files (gate files, `mistakes.md`), the hook score table rows and this sweep's own lines are filtered in the command". The command (`lesson.md:80` onward) filters only by file name. Its own output lists the hook score rows (`beats.md:54, 55, 58, 60, 61`) and `lesson.md`'s own lines. So the entry claims the whole-row filter that round 2's M1 removed. It also carries a stale round label. Second, every pasted output line is clipped at 160 characters (`lesson.md:82` ends "the photos staying o"; `research.md:55` is 214 characters), but no pasted command shows a `cut`. So the block is not the pasted command and its output. The file:line hits are complete; I re-ran every pattern.
- Fix (0 spoken words, `lesson.md` only):
  1. Replace the L74 entry's text after "(re-quote before each student run; grep the cut words):" with: "every quote above re-pasted from the current `film/script.txt` (round 3; unchanged since round 2); the cut-word sweep is below, one pattern per cut word, `-i` over the whole folder; only the gate history files and `mistakes.md` are filtered, by file name; every other hit, the hook score rows and this sweep's own lines included, is named under 'Allowed hits'."
  2. Re-run the sweep exactly as written and paste it. Either add `| cut -c1-160` to every pasted command, or paste the full lines. Drop the unused `X=` line, or use `$X` in the commands.
  3. In "Allowed hits", add the sweep block's own lines by their line range in `lesson.md`, plus `lesson.md:46` (the L68 entry quoting row 7), named by line.
- Rule: none (L74 already says it: every grep in `lesson.md` is the pasted command and its unedited output, and every Lesson check entry is re-read after the sweep changes).

## Not failed (student's notes)
- Wishes beyond 60 s (the wish rule): what Gemini agent is and where to open it; what Claude did in its task step; what the files and cards are in real life; why an admin is needed (no row gives the reason); where the work is stored and how Claude sees it; cost and availability (pricing is left out on purpose in `lesson.md`).
- "One-maker app is a made-up term; which real apps?" `research.md`'s narrowing says the before is told generically, because naming Gemini's own past is forbidden (rows 12, 13).
- The camera mapping "is a stretch" and the memory card is "visual only". The student still mapped it right in Part 2 and Q2.
- Scroll-away moments: line 2 (the announcement) and the close are exempt. The compact-camera stretch and the recap make 2 in the body, which is not more than 2. Pacing is the judge's.

## Word budget
M1 costs 0 spoken words. `film/script.txt` stays at 130, under the 131 cap. Copy M1 to `mistakes.md` (step `gate`, round 3). Round 3 is the last round: the owner decides after the writer applies M1.
