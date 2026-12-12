gate: fail (3 must-fix, 4 should-fix)

# Student notes and answers (verbatim, gate_student1.md)

# Student notes, gate round 1

## Main idea
OpenAI's new model, GPT-6.3 Astra, can take in a recording directly (sound and motion), so it can pick up tone of voice that older setups lost when they turned the recording into text.

## What I learned
- Tone gets lost in transcripts. A transcript keeps the words but not how they were said. The video's example is a customer saying "fine" in a flat, low voice. The transcript just shows "fine".
- Courtroom comparison. Federal criminal trials ban cameras, so people outside get transcripts and sketches. Only the trial judge hears the tone, and the video says the Supreme Court says so. The judge is in the room, so he or she gets the tone.
- Before Astra, OpenAI's models didn't hear recordings. They used tools that turned a recording into a transcript and a few still frames, and the model read those. So the flat "fine" lost its tone.
- Astra takes in sound and motion directly, with no tools step in between. It is available on paid ChatGPT Work and Codex plans. In that way it is like the judge, so the flat "fine" keeps its tone.
- Unlike the judge, Astra doesn't sit in the live room. It gets an uploaded recording.

## Can't explain / on faith / scroll-away
- "GPT-6.3 Astra" is a name I just have to accept. I don't know what is new under the hood, or how it differs from other GPT versions.
- "ChatGPT Work" and "Codex plans": I can't say what these are, what they cost, or which one I'd have. "Paid" is all I get.
- "Tools" and "still frames": it says the old models used them, but not which tools or why they couldn't just hear.
- Claim taken on faith: "You'd think OpenAI's models heard recordings; until now they used tools." It doesn't say how it is known, or whether other companies' models already did this.
- Claim taken on faith: the Supreme Court says only the judge hears tone. Which case, and why? Not said. The courtroom detour is also a stretch as a link to AI.
- Claim taken on faith: that Astra really catches a flat "fine". No demo, no evidence of how well. Is it correct about the tone, or does it guess? What does "catch" mean, e.g. does it say "this person is annoyed"?
- "Motion" (a hand moving): what use is that for the example? Not explained.
- Limits: a long recording, file size, privacy of uploading customer calls. None mentioned.
- Scroll-away moments: line 2 to 3, the courtroom setup, is a long way round before the point (the sketches and the cameras ban). Line 9, "Subscribe, and comment", is a standard outro.

## Answers
Q1. Their models used tools that turned a recording into a transcript and still frames, so the model only read those and the flat "fine" kept its word but lost its tone. People outside a federal criminal trial get transcripts and sketches instead of being in the room.

Q2. It takes in the recording directly, as sound and motion, without the tools step. It is on paid ChatGPT Work and Codex plans. It is like the trial judge, who hears the tone.

Q3. With Astra the tone of our flat "fine" can be caught, not lost. Astra is unlike the judge because it isn't in the live room: it gets an uploaded recording.

# Critic, gate round 1

G0: pass. `viewer.md`'s 9 spoken lines match `film/script.txt` word for word, and it holds no lesson ids, research rows or shot numbers. (Nit, not graded: "the mascot" in item 5 and "(from item 7)" / "(from item 9)" in item 11 read like production notes. Next round, write "a cartoon judge" and drop the cross-references.)

Word budget: style A, 125 spoken words now (`wc -w film/script.txt`, the cap); line 1 is 18. The three must-fixes below come to **net 0 together: 125 words, line 1 at 17**. I checked this by applying all of them to a scratch copy: `wc -w` gave 125 and `awk 'NF{print NF}'` gave `17 12 10 16 12 17 7 24 10`. Every sentence stays at 20 words or fewer (L117); the takeaway's second sentence is 13.

| # | Check | Result | Note |
|---|---|---|---|
| G1 | Main idea is an insight | pass | 23 words (`sed -n 4p lesson.md \| wc -w`), no absolute word, subject is the product. Its dropped "paid" condition is G10's (M1) |
| G2 | Deepest true idea | pass | Row 9 ("Analysis can be incomplete or inaccurate"; "check important details against the original recording") is the "done, not yet" candidate, but "can hear tone a transcript loses" is the bigger shift for this viewer and it fits. Row 9 is S2 |
| G3 | The student got it | pass | The student's main idea matches lesson.md's core claim, and Q1-Q3 are all answered. Every key part is pasted from `film/script.txt` (ticked). The student took "until now they used tools" on faith, but the answer was correct and only the reason was missing, so it goes to G8 (S1). "Does it guess?" is S2 |
| G4 | Questions worth asking | **must-fix (M3)** | Q3's key pastes the whole takeaway line, "Like the judge, Astra can catch it in Work and Codex.". "Like the judge" answers Q2 ("who in the trial is it like") and "in Work and Codex" answers Q2's "which plans and apps" (L60, repeated 2026-12-10) |
| G5 | Shown, not asserted | pass | THE TONE goes from cross to tick (items 7, 9); the TOOLS box is there, then gone (items 6, 8); tone lines reach only the judge (item 5). Every ticked row carries words |
| G6 | Why it matters | pass | It copies lines 4, 5, 6 and 8 word for word. After M1/M2 it must be re-copied from the new lines 6 and 8 (L72) |
| G7 | Misconception | pass | "You'd think OpenAI's models heard recordings" is said and corrected in the same line. It is about what the model takes in, no wider than its correction. The hook stays inside narrowing 2 and 6 ("can", "might") |
| G8 | No faith steps | should-fix (S1) | Line 4 states OpenAI's own account of its past ("until now, they used tools") without saying it is OpenAI's account. The student: "It doesn't say how it is known" |
| G9 | Every line serves | **must-fix (M2)**; should-fix (S3) | M2: "ChatGPT Work" and "Codex", the places the feature lives, get no kind word. "plans" is a price tier, not a kind word, so lesson.md's L67 tick is wrong (L67, repeated 2026-12-09). The student: "I can't say what these are". S3: "tools, like transcripts and still frames" names the tools' outputs as the tools |
| G10 | True main idea | **must-fix (M1)** | The now line's condition is "paid ... plans" (row 6: Plus, Pro, Business, Enterprise). The takeaway "in Work and Codex" and the main idea "In Work and Codex" both drop "paid", and the takeaway is shorter than the now line it restates (L66). Bare "in Work" can also be heard as "at work" (L98). Note for the claim check (3b), not graded here: audio alone is "rolling out" (row 7). Video, sound included, is available (rows 3, 6) |
| G11 | Carry-over limits | should-fix (S2, S4) | S2: "like the judge" lends Astra the judge's authority on tone, but row 9 says it "can be incomplete or inaccurate". The only sign of that is "can", and the student asks "does it guess?". The one stop (live room vs upload) is said and drawn (item 10). S4: research.md's stop row still reads "A RECORDING YOU UPLOAD", while item 10 draws "AN UPLOADED RECORDING" |
| G12 | Lessons | **must-fix (M1, M2, M3)** | Lesson check entries broken: L66 (its condition list lacks "paid"), L67 ("plans" counted as a kind word) and L60 (Q3's key holds Q2's clauses). The other entries tick against the current script: L3, L58 (23), L61, L63, L64, L69 (Supreme Court credited), L71, L72, L76, L89, L100, L101 (item 10), L114, L116, L117 |
| G13 | A story everyone knows | pass | A federal criminal trial with no cameras (S1, S3-S5): transcripts and sketches outside, tone only for the judge. The story carries the before (line 2, in its own words), the now (line 6) and the takeaway |

## Must-fix

### M1: "paid" is dropped from the takeaway and the main idea (G10, G12 L66, L98)
- **What** (must-fix): line 8's "Like the judge, Astra can catch it in Work and Codex." restates line 6 ("on paid ChatGPT Work and Codex plans") but drops "paid" and "ChatGPT". Bare "in Work" can be heard as "at work". lesson.md's main idea ("In Work and Codex, GPT-6.3 Astra ...") drops "paid" too, and its condition list names only "in Work and Codex" and "can".
- **Fix**: in line 8, replace "Like the judge, Astra can catch it in Work and Codex." with "Like the judge, Astra can catch it in paid ChatGPT Work and Codex." (**+2**, sentence 13 words, line 8 at 24). Pay for it with M2's payments.
  Apply it to the WHAT WE LEARNED card (item 11: "LIKE THE JUDGE, ASTRA CAN CATCH IT IN PAID CHATGPT WORK AND CODEX.") in the same edit.
  Main idea becomes "GPT-6.3 Astra can take in a recording's sound and motion in paid ChatGPT Work and Codex, so the tone a transcript loses can reach it." (25 by `wc -w`; the condition now comes after the claim it limits).
  Add to the condition list: `paid: "in paid ChatGPT Work and Codex" (takeaway)`.
- **Rule**: The takeaway and the main idea repeat every word of the now line's condition ("paid", the full product name), never a short form a viewer could hear as an ordinary word.

### M2: "ChatGPT Work" and "Codex" have no kind word (G9, G12 L67)
- **What** (must-fix): line 6, "Now, on paid ChatGPT Work and Codex plans, ...". Nothing says what ChatGPT Work and Codex are. The student: "'ChatGPT Work' and 'Codex plans': I can't say what these are ... 'Paid' is all I get." lesson.md's L67 entry counts "plans" as the kind word, but a plan is a price tier, not what the thing is. research.md has no row saying what either one is.
- **Fix**: first add a research.md row with OpenAI's own words for what ChatGPT Work and Codex are. Then replace line 6 with "Now, in paid ChatGPT Work and Codex apps, Astra takes in sound and motion, like the judge." (**0 net**, 17 words). If the row calls them something other than apps, use its word at the same count.
  Payments for M1's +2:
  - line 7: "Unlike the judge, it gets an uploaded recording." becomes "Unlike the judge, it gets uploaded recordings." (**-1**). It is plural like line 4's "recordings".
  - line 1: "... can hear tone you might lose in a transcript." becomes "... can hear tone you might lose in transcripts." (**-1**, line 1 at 17). It is plural like lines 2, 4 and 5. "you" and the topic's name are kept (L108).
  In the same edit:
  - item 8's chip becomes "IN PAID CHATGPT WORK AND CODEX APPS".
  - item 2's caption becomes "TONE YOU MIGHT LOSE IN TRANSCRIPTS".
  - item 10's file label becomes "UPLOADED RECORDINGS".
  - lesson.md: Q2's and Q3's keys, the stop tick and the L67 entry.
  - package.md: the description drafts.
  - beats.md: the word table, as pasted `awk` output.
  - re-score the hook.
  Net for M1 + M2 together: +2 -1 -1 = **0**, so the script stays at **125**.
- **Rule**: Each place a feature lives gets a kind word from a research row the first time it is said ("ChatGPT Work and Codex apps"); a price tier ("plans") is a condition, not a kind word.

### M3: Q3's key holds Q2's answer (G4, G12 L60)
- **What** (must-fix): Q3 asks "What changes for our flat "fine" with Astra, and how is Astra unlike the judge?". Its key pastes the whole takeaway line, including "Like the judge" (Q2's "who in the trial is it like") and the place (Q2's "which plans and apps").
- **Fix** (lesson.md only, **0 words**): Q3's key becomes only the clauses it asks for, pasted from the fixed script: "before, our flat "fine" lost its tone"; "Astra can catch it"; "Unlike the judge, it gets uploaded recordings." Re-paste Q2's key from the new line 6 ("Now, in paid ChatGPT Work and Codex apps, Astra takes in sound and motion, like the judge.").
- **Rule**: none new (L60 as written: paste only the clauses each question asks for).

## Should-fix (fix when it fits; none of them fits at 125 after the must-fixes unless the writer finds the words)

### S1: the before is not credited to OpenAI (G8)
- **What** (should-fix): line 4, "until now, they used tools ...", is OpenAI's own account (row 1), said with no source. The student: "It doesn't say how it is known."
- **Fix**: in line 4, replace "until now, they used tools, like transcripts and still frames." with "until now, OpenAI says, they used tools, like transcripts and still frames." (**+2**; line 4 at 18, sentence 18). I found nothing to pay with: "Here's how:" is the turn (L46), "So, what we learned:" and the close are brand-fixed, and "the trial", "like the judge" and "Our example" are each needed. The writer may pay with any 2 body words that carry no condition, no kind word and no counted noun (L95).
- **Rule**: When the before is the maker's own account of its past, say "<maker> says" in that line.

### S2: row 9's limit is never said; "like the judge" lends Astra the judge's authority (G11, G9 hedge)
- **What** (should-fix): line 8, "Astra can catch it". The sources say "Analysis can be incomplete or inaccurate" and "check important details against the original recording" (row 9); only "can" carries that. The student: "Is it correct about the tone, or does it guess?"
- **Fix**: in line 8, replace "Astra can catch it" with "Astra can catch it, or miss it," (**+3**). This does not fit at 125. If it stays out, keep row 9 in the description's first lines, and the writer names the cut tried (L92).
- **Rule**: When an analogy gives the tech a person's authority (a judge), say once where the tech can still be wrong, with its row.

### S3: "tools, like transcripts and still frames" names the outputs as the tools (G9)
- **What** (should-fix): line 4. A transcript is what a tool makes, not the tool. The student: "'Tools' and 'still frames': it says the old models used them, but not which tools". Item 6 draws it correctly (the TOOLS box makes the pages).
- **Fix**: in line 4, replace "until now, they used tools, like transcripts and still frames." with "until now, tools turned them into transcripts and still frames." (**0 net**, 10 words for 10). The claim check must accept dropping "like", because row 1 says "for example" (narrowing 4). If it does not, leave the line as it is.
- **Rule**: Name a tool by what it does to the input ("turned them into transcripts"), never by its output.

### S4: research.md's stop row does not match the picture (G11, bookkeeping)
- **What** (should-fix): research.md's "Where the analogy stops" row says "Said and drawn: 'UNLIKE THE JUDGE: A RECORDING YOU UPLOAD'", but viewer.md item 10 draws "AN UPLOADED RECORDING". After M2 it draws "UPLOADED RECORDINGS".
- **Fix** (**0 words**): re-paste the row from item 10's final label in the same edit as M2.
- **Rule**: none (L101/L74 as written).
