gate: fail (2 must-fix, 0 should-fix)

Round 2, re-gate. Critic: a fresh agent that did not write the episode. Script graded: `film/script.txt` at 130 words (`wc -w`, "A I" = 2). Budget: style A, about 120-125, cap 131 (125 + 5%). Both fixes below are 0 spoken words: the script stays at 130.

```
$ wc -w film/script.txt
130 film/script.txt
$ awk 'NF{print NF}' film/script.txt
20 10 11 20 14 22 23 10   (one per line in the real output)
```

---

# Student, round 2

## Part 1: Main idea
Google's Gemini agent works like a system camera: your work stays put and you can plug in different AI models, including Claude, once your company's admin allows it. Before, one-maker apps meant a second app and copying your work.

## Part 2: Ideas, explained to a friend
1. Why one-maker apps are a pain. A compact camera has its lens built in. If you want a different lens you have to buy a second camera. Apps that only offer their own maker's AI work the same way. If you want Claude, you need Claude's app and you drag a copy of your files into it. The video showed this with a meter going from one app holding your work to two.
2. Gemini agent is the camera body. The body keeps your photos (your work) on its memory card. The AI models are lenses you swap, even ones from other makers. When Claude takes one task step, the Claude lens clicks on, the task card fills with writing, and your folder stays inside the body. The meter stays at one.
3. A catch. Unlike a real camera, you can't just snap the lens on. Your company's admin has to unlock Claude first (the padlock and key on the shelf).

## Part 3: Unclear, taken on faith, scroll-away moments
- "Gemini agent, Google's work agent": I don't know what it does or where I'd find it. It is never explained beyond "work agent".
- "Task step": I only get it from the lit job card. It is never defined, and I don't know what kind of step Claude does.
- "Your work" is shown as files, a note card and a how-to card. The spoken line never says what these are (documents? context?).
- "Why do you never copy your work?" is taken on faith. Why would copying be bad (security, mess, duplicates)? It isn't said.
- "One-maker app": an odd term. Which real apps does it mean? Not named.
- "Swappable models" / "once your company's admin allows Claude, it plugs in": I take on faith that this is real and how the admin does it (a setting? a plan?).
- Whether Claude's work is as good, or what it costs: not mentioned.
- "As before ... now": I'm not sure what "before" refers to in time. Was it before Gemini agent allowed Claude?
- The camera analogy is stretched in the "Photos stay in the body" part. "Photos" = my work, and I have to translate it myself.
- "Claude is Anthropic's AI model. Here's why: a camera." is a stiff line, and "Here's why" doesn't clearly follow. I'd start to drift here.
- Lines 7-8 are dense ("A one-maker app, with only its maker's AI, is that camera"). I'd want to rewind.
- The outro recap repeats the content in a clipped way ("as before ... now ..."). It is a moment I might scroll away.
- "Even other makers'" is a clipped fragment.
- Numbers: "60s" and "one task step" only. No numbers I can't explain, but the meter ("APPS WITH YOUR WORK") isn't spoken, only seen.

## Answers from memory
Q1. In a one-maker app, only the maker's own AI is built in, like a compact camera whose lens can't come off. To use Claude you need a second app (like buying a second camera for a new lens), and you have to copy your work into it. The meter goes to two apps holding your work.

Q2. The AI model changes: Claude clicks in as a lens on the Gemini agent. Your work stays, because it lives in the Gemini agent body, like photos on a system camera's memory card. The meter stays at one.

Q3. Your company's admin has to allow Claude first (unlock the padlock). After that it plugs into the Gemini agent like a lens.

---

# Critic, round 2

G0: `viewer.md` holds only the spoken lines, on-screen words and plain pictures; its spoken lines equal `film/script.txt` (only "AI" for the spelled "A I"). Graded.

## Re-check of every round-1 fail

| Round 1 | Now | Evidence |
|---|---|---|
| M1 one kind word "A I" for agent and model | **fixed** | Line 1 "Gemini agent, Google's work agent,"; line 2 "Claude is Anthropic's A I model."; item 4 "CLAUDE: ANTHROPIC'S AI MODEL"; line 6 "A I models its lenses" now matches line 2. The student's "never explained beyond 'work agent'" asks what it does and where to find it: a wish beyond 60 s. |
| M2 "one step" of what | **fixed** | Line 1 "one task step"; items 2 and 14 "OUR EXAMPLE: ONE TASK STEP", "ONE TASK STEP". The student learned it from the lit card and asks "what kind of step": a wish. |
| M3 hook "never move" overclaims | **fixed (writer's own rewrite)** | "why do you never copy your work?" The critic's "stay put" was not used. "never copy" rests on row 7 ("you should not have to switch tools or copy drafts across apps"); nothing in `research.md`'s narrowing list forbids it (L89 read). Whether the hook reads well is the judge's call. |
| M4 the takeaway's before had no owner and was in the past tense | **fixed** | Line 4 "A one-maker app, with only its maker's A I, is that camera"; line 7 "as before, one-maker apps mean a second app for Claude"; card 16 matches. The student asked "was it before Gemini agent allowed Claude?" but tied the past only to one-maker apps ("Before, one-maker apps meant a second app"). The script never says Gemini agent changed, and "as before" is the form L98 asks for. Not failed. |
| M5 "your work" never shown | **fixed** | Items 2, 7, 12, 14 draw the folder open (files, a note card, a how-to card). The student repeats it ("files, a note card and a how-to card"). Labels on those cards would be words the voice never says (L76), so the picture alone is right. |
| M6 stop 2 not drawn | **fixed** | Item 14: "lights amber; the job card 'ONE TASK STEP' fills with lines of writing, then turns teal", quoted in `lesson.md`'s L101 entry. The student repeats it ("the task card fills with writing"). |
| M7 whose admin | **fixed** | Line 6 "once your company's admin allows Claude"; items 13 "YOUR COMPANY'S ADMIN ALLOWS CLAUDE". The student gets Q3. "How the admin does it" is a wish. The payment ("makers';") left a clipped fragment, but the student understood it ("even ones from other makers"). |
| M8 support files kept old words; paste the sweep | **partly: content fixed, sweep not pasted, see M1 below** | "switches" and "admin-allowed" are gone from `research.md` and `package.md`. But `lesson.md`'s sweep is hand-written results behind a filter that drops whole rows, and its "Google's A I," pattern (with the comma) missed `package.md:48`. |
| M9 cards with unspoken words | **fixed** | "APPS WITH YOUR WORK", "EVEN OTHER MAKERS' LENSES". I re-read every card against the current voice (items 1-18): each card word is spoken, or it is the brand tag, a BEFORE/NOW tab, "OUR EXAMPLE" (L26) or the "UNLIKE A CAMERA:" heading (L101). "CLAUDE'S APP" uses spoken words for the voice's "a second app for Claude". |
| S1 the cost of copying never shown | **fixed (picture as given)** | Item 8: "The mascot drags a copy of the open folder across by hand, pages spilling". The student retells it ("you drag a copy of your files into it"). "Why would copying be bad (security, mess, duplicates)" asks for more than row 7 gives the viewer (effort; row 8's security perimeters are the buyer's cost, left out on purpose): a wish. |

## G1-G13

| # | Verdict | Note |
|---|---|---|
| G1 | pass | Run in full. "In the Gemini agent, the AI model is a lens: once your company's admin allows Claude, it takes a task step; your work stays." 24 words (`wc -w` pasted in `lesson.md`). What the viewer thinks differently: the model is a part you change, and your work stays. No absolute word or superlative. The subject is the product. |
| G2 | pass | Run in full. Row 12 ("the model underneath it is a separate choice") is the idea. Rows 11 and 18 (no single model fits every job; accuracy and cost per step) are why someone would give Claude a step, not a deeper idea, and they would need a line the 131 cap can't hold. The not-yet gap (OpenAI in preview, rows 3 and 15) is in the description; the admin's yes is the done-but-conditional gap, and it is spoken. |
| G3 | **fail: M2** | Run in full. The main idea matches `lesson.md`'s. Q1 is answered whole (built in, second app, copy, compact camera). Q3 is answered whole (company's admin, padlock, plugs in). Q2 is right on the model changing and the work staying in the body, but Q2's key also holds "once your company's admin allows Claude", which Q2 never asks for, and the student's Q2 answer leaves it out (it is in Part 2 and Q3). Every key part is pasted from `film/script.txt`: Q1 lines 4 and 3; Q2 lines 6 and 5; Q3 line 6 and the takeaway, re-ticked word for word. |
| G4 | **fail: M2** | Q2 does not ask for every part of its key (L60). Q1 and Q3 are fine. |
| G5 | pass | Two tiles against one (items 8, 14, 15). The lens that won't come off against the one that does (6, 9). The locked lens before the key (13). The blank job cards beside the lit one (2). The copy dragged across by hand (8). |
| G6 | pass | Why it matters is copied from spoken lines 1, 4 and 6 word for word ("lets you give Claude one task step", "never copy your work", "Claude means a second app, your work copied", "once your company's admin allows Claude, it plugs in; your work stays"). |
| G7 | pass | The belief carries "must". Line 4 holds "only" ("with only its maker's A I"); line 6 corrects it. |
| G8 | pass | The reasons are in the same breath: "with only its maker's A I" (why a second app), "in the body" (why the photos stay), "Gemini agent is that body" (why the work stays), "once your company's admin allows Claude" (when Claude can plug in). |
| G9 | pass | Changed lines re-read for a second meaning: none found. Kind words come as appositions after the names ("Gemini agent, Google's work agent"; "Claude is Anthropic's A I model"). The admin is named with whose admin the first time. "Agent" is only Gemini agent; "model" is only Claude and the lenses. Body scroll-aways: the dense line 4 and the recap, which is 2 at most. `package.md`'s description kind word is under M1. |
| G10 | pass | Run in full. The main idea is no wider than rows 3, 5, 6 and 13. In the takeaway, "as before, one-maker apps mean a second app for Claude" opens the before side, names whose before it is and is in the present tense (L98, L100). Its "now, a lens your admin allows on Gemini agent" keeps the only condition, "your admin allows", right after the claim it limits. Its unit (apps: a second app against one agent) matches the meter it closes on (items 14, 15). `lesson.md`'s condition list holds no before-side words. |
| G11 | pass | Stop 1 is drawn as a difference under a heading ("UNLIKE A CAMERA: YOUR ADMIN ALLOWS THE LENS", item 13). Stop 2 is item 14 (the lens lights, the card fills with writing). Stop 3 is items 2 and 14. L93 does not apply: there is no speed or cost win. |
| G12 | **fail: M1, M2** | M1 is L74 (repeated 2026-12-06: the sweep is a summary, not the pasted output; repeated 2026-12-02: a grep exemption covering whole rows) and L76 (repeated 2026-12-07: a word swap goes into `package.md`'s description drafts). M2 is L60. Every other Lesson check entry was re-quoted against the current script and matches. |
| G13 | pass | The compact camera against the system camera (rows S1-S5) carries the before (line 3) and the now (line 5) in the story's own words, and comes back in the takeaway ("a lens"). |

## Must-fix

**M1. `lesson.md`'s cut-word sweep is hand-written, not pasted, and it missed a hit (G12: L74 repeated 2026-12-06 and 2026-12-02; L76 repeated 2026-12-07). Must-fix, 0 spoken words.**
- What: `lesson.md` lines 81-95 write results by hand ("-> (no output)", "-> beats.md:42 (the round-1 note ..., history)"). They are not pasted output. The filter `F` drops whole hook-score rows of `beats.md` (`\| (74|82|56|65|57) `), not one phrase. The real output differs:
  - `grep -rinE "never move" .` also hits `beats.md:55` and `lesson.md:55`.
  - `grep -rinE "one step" .` also hits `lesson.md:52`.
  - The round-1 pattern `switch` was run as `switches`.
  - The pattern for the cut kind word carries a trailing comma (`"Google's A I,"`), so it misses `package.md:48`. That description draft still says "Gemini agent, Google's AI agent for work", where line 1 now says "Google's work agent". A word swap goes into the description drafts in the same edit (L76).
- Fix (0 spoken words):
  1. In `package.md` line 48, change "Google's AI agent for work" to "Google's work agent".
  2. Replace `lesson.md`'s sweep block with real runs, one pattern per cut word, each alone, with `-i` over the whole folder and no row filter, and paste their full output: `grep -rinE "Google's A ?I" .`, `grep -rinE "never move" .`, `grep -rinE "one step" .`, `grep -rinE "switch" .`, `grep -rinE "An app with" .`, `grep -rinE "makers', and" .`, `grep -rinE "meant" .`, `grep -rinE "why, with" .`, `grep -rinE "HOLDING" .`, `grep -rinE "LENSES FIT" .`, `grep -rinE "admin-allowed" .`.
  3. Under the output, name each allowed hit by file and line: the gate files, `mistakes.md`, `beats.md:42/54/55/60/61` (hook history), the `research.md` and `brief.json` rows quoting Google's "switch tools" or giving row 2's kind word, and `lesson.md`'s own grep lines.
- Rule: none (L74 and L76 already say it).

**M2. Q2's key holds a part Q2 never asks for (G3, G4, G12: L60). Must-fix, 0 spoken words.**
- What: Q2 asks "What changes and what stays when Claude takes a task step in the Gemini agent, and how is that like a system camera?", but its key pastes the whole of line 6, including "once your company's admin allows Claude", which is Q3's answer. The student's Q2 answer leaves it out, so the key would grade a correct answer as partial.
- Fix (0 spoken words, `lesson.md` only): trim Q2's key to the parts Q2 asks for, still pasted from the script: "Gemini agent is that body, A I models its lenses:" ... "it plugs in; your work stays."; like the system camera: "A system camera's lens comes off, even other makers'; photos stay in the body." Add a note that the admin clause of line 6 is Q3's key. Then re-quote the L60 Lesson check entry to match.
- Rule: A key quotes only the parts of a line its question asks for; a condition another question owns is left to that question's key.

## Not failed (student's notes)
- These are wishes beyond 60 s (the wish rule): what Gemini agent does and where to find it; what kind of step; which real one-maker apps; how the admin allows Claude; whether Claude's work is as good, or what it costs; why copying is bad beyond the effort drawn in item 8.
- Line 2's "Here's why" and the clipped "even other makers'" are hook and line craft, which the judge owns. The student understood both.
- "As before ... now" was read as time, but only about one-maker apps (see M4 above). The BEFORE/NOW tabs are the brand's structure.

## Word budget
Both fixes are 0 spoken words. `film/script.txt` stays at 130 words, under the 131 cap. Before the next student run: apply M1 and M2, re-paste the sweep and `wc -w`, and copy M1 and M2 to `mistakes.md` (step `gate`, round 2).
