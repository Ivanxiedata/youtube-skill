gate: fail (2 must-fix, 4 should-fix)

# Student notes and answers (verbatim, gate_student2.md)

# Student notes, gate round 2

## Main idea
OpenAI's new model, GPT-6.3 Astra, can take in recordings directly, so it can pick up the tone of how something is said, not just the words a transcript keeps.

## What I learned
- Transcripts lose tone. Federal criminal trials ban cameras, so people outside get typed transcripts and courtroom sketches. Only the trial judge, in the room, hears the tone (the video says the Supreme Court says so).
- Older OpenAI models didn't hear recordings. A recording went into "tools" that produced a transcript and a few still frames, and the model read those. Example: a customer says "fine" in a flat, low voice. The transcript shows only "fine", so the word survives and the tone doesn't.
- Astra takes in sound and motion directly, with no tools step, in paid ChatGPT Work and Codex agents. It is like the judge, because it gets the tone, so the flat "fine" can now be caught. Unlike the judge, it works on uploaded recordings, not a live room.

## Can't explain / on faith / scroll-away
- "GPT-6.3 Astra", "ChatGPT Work", "Codex agents": I don't know what these are or what "paid" tier means. Line 6.
- "The Supreme Court says only the trial judge hears tone": taken on faith, no explanation of what ruling that is. Line 3.
- "Tools, like transcripts and still frames": I don't know why tools were used, or why three still frames. Line 4.
- "Sound and motion": no detail on how well it works, how it reads tone, or how accurate it is. I just have to believe it catches the flat "fine". Line 8.
- Why does the courtroom matter to my work? The analogy is long (lines 2-3, about a third of the video), and I'd drift here.
- "Unlike the judge, it gets uploaded recordings": I don't see why that matters or whether it's a limit. Line 7.
- No numbers, price, or how to try it. The "60 seconds" label is the only number.
- The ending subscribe line is a scroll-away moment.

## Answers
Q1. Earlier OpenAI models didn't hear recordings. They used tools that turned them into transcripts and still frames, and those keep the words but not the tone. People outside a federal criminal trial get transcripts and sketches instead of the room, because cameras are banned.

Q2. Astra takes in sound and motion directly from the recording, with no tools step. This is in paid ChatGPT Work and Codex agents. It's like the trial judge, who hears the tone.

Q3. The flat "fine" keeps its tone, so Astra can catch it, where before only the word survived. Unlike the judge, Astra works on uploaded recordings, not a live courtroom.

# Critic, gate round 2 (re-gate)

G0: pass. `viewer.md`'s 9 spoken lines match `film/script.txt` word for word (`diff` of the two: no output). No lesson ids, rows or shot numbers. Round 1's nit is still open, but it is not graded: item 5's "(the mascot, ...)" and item 11's "(from item 7)" / "(from item 9)" read like production notes. Write "a cartoon judge" and drop the cross-references.

Word budget: style A, 125 spoken words now (`wc -w film/script.txt`: 125, the cap). `awk 'NF{print NF}'`: `17 12 10 16 12 17 7 24 10`. Line 1 is 17. The must-fixes below are **net 0**: the script stays at 125, line 1 stays at 17, and line 8 stays at 24 (sentences 11 and 13, all under 20; L117).

Round 1's fails, re-checked:
- **M1** (paid in the takeaway and the main idea): fixed. Takeaway: "in paid ChatGPT Work and Codex". Main idea: "in paid ChatGPT Work and Codex". Card item 11 and the condition list match.
- **M2** (a kind word for ChatGPT Work and Codex): fixed. Line 6: "in paid ChatGPT Work and Codex agents", from rows 14 and 15 ("ChatGPT Work is an agent", "Codex agents"). Item 8's chip, item 2's caption and item 10's label are re-pasted. Hook re-scored. beats.md's word table is the `awk` output.
- **M3** (Q3's key held Q2's clauses): fixed. Q3's key is "before, our flat "fine" lost its tone"; "Astra can catch it"; "Unlike the judge, it gets uploaded recordings.". Q2's key is the new line 6 and asks "in which paid agents".
- **S4** (the research.md stop row): fixed ("UPLOADED RECORDINGS").
- **S1, S2, S3**: still open, carried below. If any of them is still open after round 3, that makes three rounds, and L92 then says to pay for it with any line outside the brand's fixed words.

| # | Check | Result | Note |
|---|---|---|---|
| G1 | Main idea is an insight | pass | "GPT-6.3 Astra can take in a recording's sound and motion in paid ChatGPT Work and Codex, so the tone transcripts lose can reach it." 24 words (`sed -n 4p lesson.md \| wc -w`). The subject is the product. No absolute word. The condition comes after the claim it limits |
| G2 | Deepest true idea | pass | Row 9 ("Analysis can be incomplete or inaccurate") is still the "done, not yet" candidate. "Can hear the tone a transcript loses" is the bigger shift for this viewer, and it fits. Row 9 stays S2 |
| G3 | The student got it | pass | The student's main idea matches lesson.md's core claim. Q1, Q2 and Q3 are each answered in full. I ticked every key part against `film/script.txt`, and all are spoken. "Supreme Court ... on faith": credited (L69), a wish for the ruling's name. "I just have to believe it catches the flat fine": the student repeats the spoken reason ("takes in sound and motion directly"), so the wish rule wins, and the accuracy gap is S2. "Unlike the judge ... I don't see why that matters": S4 |
| G4 | Questions worth asking | pass | Q1 asks why and what (story part included), Q2 asks how, where and who, Q3 asks what changes and how unlike. Each key holds only its own clauses. After M1, Q3's key must be re-pasted from the new takeaway |
| G5 | Shown, not asserted | pass | Unchanged: THE TONE goes from cross to tick (items 7, 9). The TOOLS box is there, then gone (items 6, 8) |
| G6 | Why it matters | pass | The quotes are lines 4, 5, 6 and 8 word for word (checked by grep). After M1, re-copy line 8's part |
| G7 | Misconception | pass | Unchanged. Said and corrected in line 4 |
| G8 | No faith steps | should-fix (S1) | Carried: "until now, they used tools" is OpenAI's account (row 1), with no credit |
| G9 | Every line serves | pass; should-fix (S3) | Line 6 is re-read for a second meaning: "Astra, in paid ChatGPT Work and Codex agents, takes in" reads as intended. The kind word comes from rows 14 and 15. The student still can't say what an agent does: a wish beyond the length. S3 is carried |
| G10 | True main idea | **must-fix (M1)** | The takeaway's before side, "before, our flat "fine" lost its tone.", is in the past tense and names no before product. The consequence is still true of transcripts (line 5 says it in the present: "transcripts keep the word, not the tone"). L100, repeated 2026-12-10 and 2026-12-11. The rest holds: the now line's condition "paid ChatGPT Work and Codex" is kept in the takeaway, after its claim, and so is "can" |
| G11 | Carry-over limits | should-fix (S2, S4) | S2 is carried (row 9 never said). S4 is new: the stop is said and drawn (item 10), but the student can't tell it is a limit |
| G12 | Lessons | **must-fix (M2)**; M1 (L100) | M2: the L3 entry quotes "Astra takes in sound and motion, like the judge", which is no longer in the script since line 6 was reworded (L74). I ticked every other entry against `film/script.txt` with a grep of each quoted phrase: L59, L63, L64, L66, L67 ("in paid ChatGPT Work and Codex agents"), L69, L72, L77, L89, L95, L98, L100's first two quotes, and L101 (item 10). L58 and L117 say "see the record", and the record's numbers match my `wc -w` and `awk`. The sweep is over the whole folder, with one pattern per cut word, and every hit is in the allowed list |
| G13 | A story everyone knows | pass | Unchanged. The trial carries the before (line 2), the now (line 6, "like the judge") and the takeaway |

## Must-fix

### M1: the takeaway's before side is in the past tense and names no before product (G10, G12 L100)
- **What** (must-fix): line 8, "So, what we learned: before, our flat "fine" lost its tone." Transcripts still lose that tone today: line 5 says so in the present tense ("transcripts keep the word, not the tone"). Yet the takeaway puts the loss in the past, with no owner, so it can be heard as the tone no longer being lost anywhere. G10 (L100, repeated 2026-12-10) asks for the before side in the present tense, naming the before product ("as before, one-maker apps mean a second app"). L100 (repeated 2026-12-11) asks for the time word and whose example it is ("until now, our turn-forty rule"). This line was there in round 1 too. It is new in this round, but it breaks an open `check: gate` lesson, so it is a must-fix.
- **Fix**: in line 8, replace "before, our flat "fine" lost its tone." with "as before, transcripts lose our "fine"'s tone." (**0 net**: the sentence is 11 words before and after, by `wc -w`).
  - "as before" opens the before side. "transcripts" names the before product, the same word as lines 1 and 5. "lose" is line 1's verb, in the present. "our" names whose example. "Like the judge, Astra can catch it" now has "tone" right before "it".
  - "flat" is dropped to pay for "as before" and "transcripts". The counted noun "fine" and its owner "our" are kept (L95, L114).
  - If the writer finds 1 word elsewhere in the body (no brand word, L108), keep "flat" instead: "as before, transcripts lose our flat "fine"'s tone." (**+1**).
  - Voice-test the `"fine"'s` possessive in a draft voicing.
- In the same edit:
  - viewer.md: line 8, and item 11's card "AS BEFORE, TRANSCRIPTS LOSE OUR "FINE"'S TONE."
  - script.md.
  - beats.md: shot 16's spoken words and card.
  - lesson.md: Q3's key ("as before, transcripts lose our "fine"'s tone"; "Astra can catch it"; "Unlike the judge, it gets uploaded recordings."), Why it matters (line 8's part), and the L66, L98 and L100 entries (L100: "as before, transcripts lose" is present, with its time word).
  - lesson.md record: re-run the sweep with "lost its tone" and "flat "fine" lost" as cut words.
- **Rule**: none new (L100 as written, repeated: the takeaway's before side says "as before", names the before product, and keeps a consequence that still holds in the present).

### M2: the L3 Lesson check entry quotes a line that is gone (G12, L74)
- **What** (must-fix): lesson.md's L3 entry quotes the tech now as "Astra takes in sound and motion, like the judge". Line 6 now reads "Now Astra, in paid ChatGPT Work and Codex agents, takes in sound and motion, like the judge.", so that phrase is no longer in `film/script.txt`. A stale quote is a must-fix (L74, repeated 2026-11-25 and 2026-12-02).
- **Fix** (lesson.md only, **0 words**): in the L3 entry, replace "Astra takes in sound and motion, like the judge" with "takes in sound and motion, like the judge" (line 6). After M1, grep every quoted phrase of lesson.md against `film/script.txt` before the next student run. I used this:
  `python3 -c` over `re.findall(r'"([^"]{6,})"', ...)`. Every miss must be a research quote or a card label, never a script quote.
- **Rule**: none new (L74 as written: after any line is reworded, grep every Lesson check quote against the script, not only the entries the fix names).

## Should-fix (none fits at 125 after the must-fixes; the writer names the cut tried for each, L92)

### S1 (carried from round 1): the before is not credited to OpenAI (G8, L69)
- **What**: line 4, "until now, they used tools ...", is OpenAI's own account (row 1). The line never says so.
- **Fix**: in line 4, replace "until now, they used tools," with "until now, OpenAI says, they used tools," (**+2**). No words to pay with at 125.
- **Rule**: When the before is the maker's own account of its past, say "<maker> says" in that line.

### S2 (carried from round 1): row 9's limit is never said (G11)
- **What**: line 8, "Astra can catch it". Only "can" carries "Analysis can be incomplete or inaccurate" (row 9). The student: "no detail on ... how accurate it is. I just have to believe it catches the flat "fine"."
- **Fix**: in line 8, replace "Astra can catch it" with "Astra can catch it, or miss it," (**+3**). This does not fit. Row 9 is already in description line 2 ("OpenAI says analysis can be incomplete or inaccurate"), so keep it there.
- **Rule**: When an analogy gives the tech a person's authority (a judge), say once where the tech can still be wrong, with its row.

### S3 (carried from round 1): "tools, like transcripts and still frames" names the outputs as the tools (G9)
- **What**: line 4. The student again: "I don't know why tools were used".
- **Fix**: as in round 1, replace "until now, they used tools, like transcripts and still frames." with "until now, tools turned them into transcripts and still frames." (**0 net**). Only if the claim check accepts dropping "like" (row 1's "for example", narrowing 4). Otherwise leave the line as it is.
- **Rule**: Name a tool by what it does to the input ("turned them into transcripts"), never by its output.

### S4 (new): the stop line doesn't say why it matters (G11, G3 partial)
- **What**: line 7, "Unlike the judge, it gets uploaded recordings." The student: "I don't see why that matters or whether it's a limit." The student answered Q3 correctly, so this is a should-fix.
- **Fix**: in line 7, replace "it gets uploaded recordings." with "it gets uploaded recordings, not the live room." (**+3**; narrowing 5, rows 5 and 8). This does not fit at 125. Item 10 already draws the live courtroom beside the upload.
- **Rule**: A "where the analogy stops" line names the side the tech lacks ("not the live room"), not only what it has.
