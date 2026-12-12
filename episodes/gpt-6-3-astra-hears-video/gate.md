gate: fail (2 must-fix, 2 should-fix)

# Student notes and answers (verbatim, gate_student3.md)

# Student notes, gate round 3

## Main idea
OpenAI's new model, GPT-6.3 Astra, can take in the actual sound and motion of a recording, so it can pick up tone (like a flat "fine") that a transcript throws away.

## What I learned
- Transcripts lose tone. A customer says "fine" flatly; the transcript keeps the word "fine" but not how it was said.
- Courtroom comparison: federal criminal trials ban cameras, so the public gets transcripts and courtroom sketches. Only the trial judge hears the tone, the Supreme Court says. People outside the room get the words and a drawing, not the voice.
- Until now, OpenAI says, its models did not hear recordings. Tools first turned a recording into a transcript plus still frames, and the model read those.
- Astra, in paid ChatGPT Work and Codex agents, takes in sound and motion directly, with no tools step in between. In that way it is like the judge.
- Unlike the judge, Astra is not in the live room: it works from uploaded recordings.
- Takeaway: transcripts lose the tone of our "fine"; Astra can catch it, in those paid agents.

## Can't explain / on faith / scroll-away
- "ChatGPT Work" and "Codex agents": I don't know what these are or what a paid agent is (line 6).
- "Astra" and "GPT-6.3": no sense of how it differs from earlier models or how it does this.
- "It says X but not why": the claim that Astra catches the tone is stated, not shown. No example of what it actually says about the "fine", or how accurate it is. The tick on screen is just asserted.
- "OpenAI says" that tools made transcripts and still frames (line 4): I take that on faith. The "You'd think they heard recordings" line is confusing since I assumed that already.
- "The Supreme Court says" only the judge hears tone: I don't know what ruling or why. Also unclear why the courtroom is the comparison at all, and the opening courtroom detour (lines 2-3) is where I'd drift.
- "Like the judge" vs "unlike the judge": slightly muddled; the judge hears live, Astra hears uploads, but is "sound and motion" actually the same as hearing tone?
- "Still frames" is unexplained, I guessed it means video screenshots.
- Scroll-away moments: the long courtroom setup (lines 2-5) before the AI point arrives at line 4/6; and line 8, the recap, repeats what I just heard.

## Answers
Q1. OpenAI's models lost the tone because, until now, tools turned recordings into transcripts and still frames and the model read those, not the recording itself. People outside a federal criminal trial (cameras are banned) get transcripts and courtroom sketches instead of being in the room.

Q2. Astra takes in the recording directly, as sound and motion, with no transcript step. This is in paid ChatGPT Work and Codex agents. It is like the trial judge, who hears the tone.

Q3. With Astra, our flat "fine" can have its tone caught, not just the word. Astra is unlike the judge because the judge is in the live courtroom, while Astra works from uploaded recordings.

# Critic, gate round 3 (re-gate, the last)

G0: pass. `viewer.md`'s 9 spoken lines match `film/script.txt` word for word (`diff`: no output). Nit, still not graded, open since round 1: item 5's "(the mascot, ...)" and item 11's "(from item 7)" / "(from item 9)" read like production notes.

Word budget: style A, 125 spoken words now (`wc -w film/script.txt`). `awk 'NF{print NF}'` gives `17 12 10 16 12 17 7 24 10`, so line 1 is 17. Sentence counts are 17 12 10 16 12 17 7 11 13 2 8, all at 20 or fewer (L117). The two must-fixes are **net 0**, so the script stays at 125. The two should-fixes are +1 and +3, which takes it to 129. That is 3.2% over 125, inside the role's 5% margin. If the writer reads 125 as a hard cap, see S2.

Earlier fails, re-checked:
- **Round 2 M1** (the takeaway's before side): fixed. "as before, transcripts lose our "fine"'s tone." It is in the present tense, opens with "as before", names the before product ("transcripts") and whose example it is ("our"). Card item 11 and beats shot 16 match. The record shows "lost its tone" with no hits. "flat" was the payment. The counted noun "fine" and its owner "our" are kept (L95). Voice-test `"fine"'s` in the draft voicing (tone, not graded).
- **Round 2 M2** (the stale L3 quote): fixed. The L3 entry quotes "takes in sound and motion, like the judge", which is in line 6.
- **S1** (crediting the before to OpenAI): fixed. Line 4: "until now, OpenAI says, tools made transcripts and still frames". The student now repeats "OpenAI says". "I take that on faith" is a credited maker's claim, the same case as the Supreme Court in round 2 (L69).
- **S3** (tools named by their output): fixed. "tools made transcripts and still frames" says what the tools do. The student: "Tools first turned a recording into a transcript plus still frames". Note for the claim check (3b), not graded here: the line dropped "like", and research.md narrowing 4 says transcripts and frames were OpenAI's *examples* ("for example": say "like" or "such as"). The round 1 fix was made on that condition.
- **S4** (why the stop matters): closed. The student explains the stop unprompted, as a limit ("Astra is not in the live room: it works from uploaded recordings"), and Q3 says "the judge is in the live courtroom, while Astra works from uploaded recordings".
- **S2** (row 9 never said): still open. This is its third round, so L92 now requires it to be paid. See S2 below.

| # | Check | Result | Note |
|---|---|---|---|
| G1 | Main idea is an insight | pass | "GPT-6.3 Astra can take in a recording's sound and motion in paid ChatGPT Work and Codex, so the tone transcripts lose can reach it." 24 words (`sed -n 4p lesson.md \| wc -w`). Its subject is the product, it has no absolute word, and the condition comes after the claim. "the tone transcripts lose" is restrictive, so it is not "all tone" |
| G2 | Deepest true idea | pass | Row 9 ("Analysis can be incomplete or inaccurate") is still the "done, not yet" candidate. "Can hear the tone a transcript loses" is the bigger shift for this viewer. Row 9 stays S2 |
| G3 | The student got it | pass | The student's main idea matches lesson.md's. Q1, Q2 and Q3 are each answered in full. I ticked every key part against `film/script.txt`: "until now, OpenAI says, tools made transcripts and still frames", "transcripts keep the word, not the tone", "federal criminal trials ban cameras; you get transcripts and sketches", line 6 whole, "Only the trial judge hears tone, the Supreme Court says.", "as before, transcripts lose our "fine"'s tone", "Astra can catch it" and "Unlike the judge, it gets uploaded recordings." All are spoken. "OpenAI says ... on faith" is credited (L69). The accuracy wish is S2. "Is 'sound and motion' actually the same as hearing tone?" feeds M1 |
| G4 | Questions worth asking | pass | Each key holds only its own clauses. Q3 asks "what changes" and "how unlike", and its key is the before side, "can catch it" and the stop. Q2's "like the judge" is not in Q3's key. After M1, Q3's key becomes "Astra can hear it" |
| G5 | Shown, not asserted | pass | Unchanged: THE TONE goes from cross to tick (items 7, 9), and the TOOLS box is there, then gone (items 6, 8) |
| G6 | Why it matters | pass | All three quotes are in lines 4, 5, 6 and 8 word for word (grep). After M1, re-copy line 8's quote |
| G7 | Misconception | pass; should-fix (S1) | The belief is said and corrected in line 4, but the reworded correction's subject is now "tools", not the models. The student: "The 'You'd think they heard recordings' line is confusing since I assumed that already" |
| G8 | No faith steps | pass | Round 1-2 S1 is fixed ("OpenAI says") |
| G9 | Every line serves | pass | Line 4, which the payment touched, is re-read for a second meaning (L98): "tools made transcripts and still frames" reads as intended. The kind word "agents" is from rows 14 and 15. "What a paid agent is" is a wish beyond the length |
| G10 | True main idea | pass | Takeaway: the before side is present tense, opens with "as before", names "transcripts" and "our" (L100). The now side keeps "can" and "in paid ChatGPT Work and Codex" right after its claim (L66, L98). The card matches. Not shorter in condition than line 6 ("agents" is a kind word, not a condition). Audio "rolling out" (row 7) is for the claim check, as noted in round 1 |
| G11 | Carry-over limits | should-fix (S2) | The stop is said, drawn under "UNLIKE THE JUDGE:" (item 10) and now understood as a limit, so round 2's S4 is closed. Row 9's limit is still never said, which is S2 in its third round |
| G12 | Lessons | **must-fix (M1, M2)** | M1: L76. Astra's perceiving the tone is "hear" in line 1 (and the judge "hears" in line 3), but "catch" in the takeaway and its card. M2: L74. The L92 entry states hand-typed word counts, and one of them is wrong. The sweep wraps cut words in longer phrases. I ticked every other entry with a grep of each quote against `film/script.txt`: L3, L59, L60, L61, L62, L63, L64, L65, L66, L67, L69, L71, L72, L77, L89, L95, L98, L100, L101 (item 10), L108, L114 and L116. L58 and L117 say "see the record", and the record matches my `wc -w` (24, 125) and `awk` |
| G13 | A story everyone knows | pass | Unchanged. The trial carries the before (line 2), the now (line 6, "like the judge") and the takeaway |

## Must-fix

### M1: one action, two words: Astra "hears" tone in line 1, "catches" it in the takeaway (G12 L76, G3)
- **What** (must-fix; it was missed in rounds 1-2, but it breaks an open `check: gate` lesson):
  - The same act, Astra getting the tone, is "can hear tone" in line 1 and "Astra can catch it" in line 8.
  - The story's act is "Only the trial judge hears tone" (line 3), and the takeaway's "Like the judge, Astra can catch it" breaks that parallel.
  - The card (item 11) and package.md line 8 say "CATCH" / "catch".
  - L76 (repeated 2026-11-26, claude-sheets: "edit", then "change" for one action) says one action, one word.
  - The student: "is 'sound and motion' actually the same as hearing tone?"
- **Fix** (**0 net**; line 8 stays 24 words, sentence 13): in line 8, replace "Like the judge, Astra can catch it in paid ChatGPT Work and Codex." with "Like the judge, Astra can hear it in paid ChatGPT Work and Codex."
  In the same edit:
  - viewer.md: line 8 and item 11's card ("LIKE THE JUDGE, ASTRA CAN HEAR IT IN PAID CHATGPT WORK AND CODEX.").
  - script.md: the takeaway, and the "why" note.
  - beats.md: shot 17's words and card.
  - package.md line 8: "can hear that flat tone".
  - research.md narrowing 2: "Astra *can* hear tone".
  - lesson.md: Why it matters, the condition list (both lines), Q3's key, and the L3, L59, L62, L66 and L98 entries.
  - Add "catch" to the sweep as a cut word. The only allowed hit is the rejected hook draft (beats.md).
- **Rule**: Astra's act and the story person's act it is "like" share one verb ("the judge hears tone ... like the judge, Astra can hear it"), in the hook, the takeaway and every card.

### M2: lesson.md's Lesson check holds hand-typed counts (one wrong), and the sweep wraps cut words in longer phrases (G12 L74)
- **What** (must-fix):
  - (a) The L92 entry states word counts typed by hand: "(+3)" for "or miss it", "+3" for "not the live room", and "0 net". "not the live room" is **4** words (`echo "not the live room" | wc -w` gives 4), copied from round 2's slip. L74 (repeated 2026-12-11): every number a Lesson check entry states is printed by the sweep script, or the entry says "see the record" with no number. That episode's round 3 failed on one typed count.
  - (b) The record's cut-word patterns hold the cut words inside phrases with kept words: "they used tools" (cut: "they used"), "like transcripts" (cut: "like"), "lost its tone" (cut: "lost its") and "flat "fine" lost". L74 (repeated 2026-12-08, 2026-12-09) says one pattern per cut word, each alone.
  - I ran `grep -rniw` for "used", "lost", "they", "like", "flat" and "catch" over the folder. No stale script quote turned up outside history notes, so the content is clean. Only the form breaks the lesson.
- **Fix** (lesson.md and the sweep script only, **0 words**):
  - (a) Rewrite the L92 entry with no numbers: "S2: the cut tried: "or miss it" in the takeaway ... see the record". Or have `sweep.sh` print each tried fix's `wc -w` into the record.
  - (b) In `sweep.sh`, grep each removed span alone, with an allowed list for its legitimate hits: "they used", ", like", "lost its", "before, our", "used", "lost" and, after M1, "catch". Re-run it, and paste the printed record with the round label "gate round 3 fixes".
- **Rule**: none new (L74 as written: no typed number in a Lesson check entry; one grep per removed word or span, alone).

## Should-fix

### S1 (new, on a changed line): the correction in line 4 lost its subject, the models (G7, L63)
- **What**: line 4, "You'd think OpenAI's models heard recordings; until now, OpenAI says, tools made transcripts and still frames." In round 2 the correction's subject was the models ("they used tools"). Now it is "tools", so "the models didn't hear recordings" is only implied, and only item 6's picture ("the robot reads those") says the models read the outputs. The student: "The 'You'd think they heard recordings' line is confusing since I assumed that already". The student still answered Q1, so this is a should-fix.
- **Fix**: in line 4, replace "tools made transcripts and still frames." with "they read tools' transcripts and still frames." (**+1**, line 4 at 17, sentence 17). "tools" stays voiced for the TOOLS box (item 6), and "still frames" stays one term (L76). Re-paste Q1's key, the misconception, and the L3, L63, L64, L69 and L100 entries. Beats shot 8.
- **Rule**: A misconception's correction keeps the believed subject ("You'd think the models heard ...; they read ..."), so the line says what that subject really did.

### S2 (carried from rounds 1 and 2; the third round, so L92 says pay it): row 9's limit is never said (G11)
- **What**: Astra gets the judge's authority on tone, but only "can" carries "Analysis can be incomplete or inaccurate" (row 9). The student again: "No example ... or how accurate it is. The tick on screen is just asserted." The writer named the cut tried (lesson.md L92), but L92 also says a should-fix open three rounds is paid for.
- **Fix**: after M1, in line 8 replace "Astra can hear it in paid ChatGPT Work and Codex." with "Astra can hear it, or miss it, in paid ChatGPT Work and Codex." (**+3**: line 8 at 27, sentence 16 by `wc -w`).
  - With S1 the script is 129, 3.2% over 125, inside the role's 5% margin.
  - If 125 is a hard cap, there is no 3-word payment that keeps every key and the story; I checked lines 2-7. In that case the owner decides between 128-129 words and description line 2, where row 9 already is.
  - In the same edit: item 11's card line 2, beats shot 17, Q3's key ("Astra can hear it, or miss it"), the condition list ("a possibility, not a promise: "can ... or miss it"") and the L59 entry.
- **Rule**: When an analogy lends the tech a person's authority (a judge), say once where the tech can still be wrong, with its row.
