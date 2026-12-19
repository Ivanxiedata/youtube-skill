gate: fail (3 must-fix, 1 should-fix)

(Critic, round 2, re-gate. G0: pass. `viewer.md` holds only the spoken lines and what is on screen. Its spoken block equals `film/script.txt` line for line: `diff` shows only the blank line before "## On screen". `wc -w film/script.txt` = 120; `awk 'NF{print NF}'` = 15 5 8 9 12 19 10 13 19 10, which matches `beats.md`'s word table.)

---
# Student notes (round 2)

## Main idea
ChatGPT is moving from separate counters for chat and the coding agent Codex to one shared allowance, and plain text chats on the default model still don't use any of it.

## What I learned
1. Plain Instant text chats are free of the allowance. The video compares this to a phone plan where texts don't count against data. Its example was ten Instant text chats, and the bar stayed full.
2. One allowance now covers several things. Voice, images, higher reasoning models and Codex all draw from the same bar. On the phone plan, one data allowance covers every phone, where each phone used to have its own plan.
3. Before, ChatGPT Plus counted Chat and Codex apart, each with its own bar. This matches each phone having its own data plan. Now Codex shares the single allowance, and this is rolling out.
4. Bigger tasks use more. Video eats lots of data and a text eats none, and a big Codex task eats a big slice while a small one eats a thin slice. OpenAI counts what the models read and write.

## Unclear, on faith, scroll-away
- "Instant": the video says it is the default model. I can't tell what the other models are or how I'd know which one I'm on.
- "Higher reasoning models": not explained. I don't know what makes a model "higher reasoning", or how to tell.
- "Codex": called a coding agent, but I don't know what it does or why someone would use it.
- "Rolling out": I don't know when it reaches me, or whether it has already.
- On faith: "Instant text chats never count." It gives no reason why they are free, and "ten chats" is only an example. Is there a limit?
- On faith: "OpenAI counts what models read and write." The video doesn't say how that turns into slices of the allowance, or what the allowance is measured in. No number is given for the allowance, and none for how much voice, images or Codex use.
- On faith: "Plus used to count Codex apart." I don't know what Plus costs or what other plans there are.
- Unclear: the phone comparison "each phone once had its own data plan" is an odd past-tense claim. I don't know what real situation it refers to.
- Scroll-away: the opening line, "OpenAI's ChatGPT shared usage is rolling out, but your Instant text chats still never count." It is dense with jargon. The line "Each phone once had its own data plan. One data allowance covers every phone." is also a quick jump.
- Scroll-away: the recap, "So, what we learned: like separate data plans, Plus counted Codex apart; now Codex shares one allowance, rolling out." It repeats earlier points and the sentence is clumsy. The subscribe and comment ask at the end also gets skipped.

## Answers
Q1. Our ten Instant text chats use none of the allowance. The bar doesn't move. On the phone plan, texts work the same way, because they don't count against data.

Q2. Voice, images, higher reasoning models and Codex now share ChatGPT's one allowance. Before, ChatGPT Plus counted Chat apart from Codex, each with its own bar. On the phone plan, each phone once had its own data plan, and now one data allowance covers every phone.

Q3. Bigger tasks use more because OpenAI counts what the models read and write, so a big task means more reading and writing. On the phone plan, video works the same way: it takes a large slice of data, and a text takes none.

---

# Critic (round 2)

## Round-1 fails, now
| Round 1 | Status now |
|---|---|
| 1 (must): the "now" was a rule that remained | **Fixed.** Line 1 says "still never count" (row 2 "remain", row 8 "don't count"). The verb is "count" everywhere, "means" and "cost" are gone, and the takeaway's now side is Codex ("now Codex shares one allowance, rolling out."). The student's main idea puts Codex in the change and Instant in "still". Two follow-ons from the same rewrite are new fails here: the main idea is 26 words (fix 1 below), and the takeaway's before side has no time word (fix 2). The student asks about "rolling out" again (fix 4, should). |
| 2 (must): "Instant" had no kind word | **Fixed.** "even on Instant, the default model." (row 18), with the chip "INSTANT: THE DEFAULT MODEL" on item 10. The student: "the video says it is the default model". Asking what the other models are is a wish for more detail. |
| 3 (must): "higher reasoning" had no kind word | **Fixed.** "higher reasoning models" (row 9), tagged on item 13, and in the Q2 key and Why it matters. Asking "what makes a model higher reasoning" is a wish for more detail. |
| 4 (must): Q1 asked "what changes" (L118) | **Fixed.** Q1 now asks "How much of the allowance do our ten Instant text chats use, ...", and the L118 entry is correct. |
| 5 (should): "Plus" had no kind word | **Dropped for the 60 s cap, with the L92 record.** `lesson.md` "What we leave out" gives the shortest form ("ChatGPT's Plus tier", +1), says it was voiced in draft 3, and names the paired cut it tried. The student now reads Plus as a plan ("what other plans there are"). Not counted again. |
| 6 (should): stop X2 drawn on neither side | **Dropped for the 60 s cap, with the L92 record** (shortest form "..., shown as a percentage", +4; no paired cut left). The number is in the description (row 11). Not counted again. If a round 3 runs, this should-fix has been open three rounds, and L92 then says any line outside the brand's fixed words pays for it. |

## G1-G13
| # | Check | Result | Fix |
|---|---|---|---|
| G0 | Viewer file | pass | - |
| G1 | Main idea is an insight (full) | **fail, must**: 26 words by the record's own `wc -w` (over 25; L58) | 1 |
| G2 | Deepest true idea (full) | pass. The main idea now holds row 2's change (Codex joins the one allowance). Row 10 (a switch from Instant to higher reasoning counts) is a narrower caveat. Line 10 covers it ("higher reasoning models ... share one allowance") and `lesson.md` leaves the switch out with a reason. | - |
| G3 | The student got it (full) | pass. The main idea matches `lesson.md`'s core: separate becomes one shared allowance, and Instant text chats still don't count. Q1, Q2 and Q3 are each answered whole, story part included. Every key part is ticked against `film/script.txt` below. "Why are they free?" is no faith step: no row gives a reason (row 8 states it), and Q1 asks how much, not why. "How read and write turns into slices" repeats the spoken reason and then asks how it works inside, so the wish rule wins. | - |
| G4 | Questions worth asking | pass (Q1 asks how much, per L118; each question asks for its story part; no key holds the takeaway) | - |
| G5 | Shown, not asserted | pass (unchanged: items 8-9 against 12-13, item 11 against 12, items 14-15) | - |
| G6 | Why it matters | pass (four quoted spoken lines, opening with one; still current) | - |
| G7 | Misconception | pass. "You'd think every chat counts, even on Instant, the default model." is corrected with the believed subject kept: "Like texts, our ten Instant text chats don't." The case where the belief still holds comes in the next line (L120, L89). | - |
| G8 | No faith steps | pass. Every "like" is followed by the act the story shares (the record prints them). Line 11 keeps its reason, "OpenAI counts what models read and write." | - |
| G9 | Every line serves | pass on the changed lines: line 1 has the maker and the product before the feature, the item 3 and 10 cards are the voice's own words, and item 13 carries its tag. Body scroll-aways: 2 (lines 4-5, the recap), not over 2. | - |
| G10 | True main idea (full) | **fail, must** (L100, L66): the takeaway's before side "Plus counted Codex apart" has no time word, and the L100 and L66 entries tick it anyway | 2 |
| G11 | Carry-over limits | pass (X1 drawn; X2 dropped with the L92 record) | - |
| G12 | Lessons | **fail, must**: (a) L58 is broken (fix 1). (b) L100 and L66 have wrong entries (fix 2). (c) L74: the sweep record's allowed hits are whole files and typed categories, and some printed hits are covered by none of them (fix 3). | 1, 2, 3 |
| G13 | A story everyone knows | pass (shared phone plan, S1-S4, carries before, now and "bigger uses more"). Note: the student calls "Each phone once had its own data plan" an odd past claim, but answers Q2's story part right. No fix asked: the shortest gloss needs a word no quoted row holds ("family"). | - |
| - | "rolling out" to whom | **should** (new, G9/G10 wording; student, both rounds) | 4 |

Key re-tick against `film/script.txt` (round 2):
- Q1: "Like texts, our ten Instant text chats don't." (line 9), "Texts don't count." (line 5).
- Q2: "Voice, images, higher reasoning models and Codex share one allowance." (line 10), "ChatGPT Plus used to count Chat apart from Codex" (line 7), "Each phone once had its own data plan." (line 4), "One data allowance covers every phone." (line 5).
- Q3: "bigger tasks use more: OpenAI counts what models read and write." and "Like video," (line 11).
- All are spoken, and the record's `qcheck.py` found 81 of 81 quotes. Fixes 1-3 change no key line.

Word budget: 120 words now. Fix 1: 0 spoken words. Fix 2: net 0 (+1 "once", -1 "but"). Fix 3: 0. Total stays 120, and line 1 goes from 15 to 14 words, so it voices shorter than its 7.04 s. Fix 4 is +2 and cannot fit (see its entry).

## Fix 1 (must-fix): the main idea is 26 words
- **What:** `lesson.md`'s main idea: "In ChatGPT shared usage, Codex now shares one allowance with Voice, images and higher reasoning models, bigger tasks using more; Instant text chats still don't count."
  - The record's own `sed -n 's/^Main idea: //p' ... | wc -w` prints 26. G1 and L58 cap the main idea at 25.
  - Round 1's 25-word main idea took fix 3's "models" without a paired cut.
  - The L58 entry says "the record prints its `wc -w`" but never reads the number it prints.
  - Rows: G1, G12 (L58).
- **Fix:** Main idea (replaces the whole sentence; 26 -> 25 words by `wc -w`; no spoken change): "In ChatGPT shared usage, Codex, Voice, images and higher reasoning models now share one allowance, bigger tasks using more; Instant text chats still don't count."
  - It takes line 10's verb "share" (L76). It keeps "In ChatGPT shared usage" as the scope, so the rollout condition stays (rows 4, 5).
  - Codex stays first in the list as the part that changed (row 2: "ChatGPT and Codex now share one usage allowance").
  - Re-run the record's `wc -w` line and make the L58 entry quote its result.
- **Rule:** After a fix adds a word to a sentence with a cap (the main idea, line 1, the takeaway), re-run its `wc -w` in the same edit and pay for the word inside that sentence.

## Fix 2 (must-fix): the takeaway's before side has no time word
- **What:** "So, what we learned: like separate data plans, Plus counted Codex apart; now Codex shares one allowance, rolling out."
  - The before side changed and so takes the past tense, but it carries no time word. L100 (repeated 2026-12-11): "the takeaway's before side carries its time word" ('until now, our turn-forty rule'). L66 (repeated 2026-12-08): "the takeaway's before word opens the before side".
  - Line 7 has "used to" and the story line has "once", but neither reaches the takeaway. The card on item 19 has the same gap.
  - The L100 entry ("'Plus counted Codex apart' in the past against its 'now'") and the L66 entry tick the takeaway as met.
  - Rows: G10, G12 (L100, L66).
- **Fix:**
  - Takeaway (19 -> 20 words, +1; one sentence, not over 20, L117): "So, what we learned: like separate data plans, Plus once counted Codex apart; now Codex shares one allowance, rolling out."
    - "once" is the story's own time word (line 4, "Each phone once had its own data plan."), so the before word sits on the before side. Its rows are rows 13-15, the before ("On Plus with separate Chat limits").
  - Payment (-1), line 1 (15 -> 14 words): "OpenAI's ChatGPT shared usage is rolling out; your Instant text chats still never count."
    - It cuts "but" and replaces the comma with ';'. No word a key, the narrowing list or the brand needs is cut.
    - The hook loses its curiosity word, which is hook craft and outside the gate's scope. If the writer would rather keep "but", the paired cut must be one other word outside the brand's fixed words and outside every key and gloss, with net 0.
  - Item 19's card: "LIKE SEPARATE DATA PLANS, PLUS ONCE COUNTED CODEX APART;" and, in amber, "NOW CODEX SHARES ONE ALLOWANCE, ROLLING OUT." Update `beats.md` shot 18's card and its hook section (line 1's text, word count and score) in the same edit.
  - Re-tick the condition list and every Lesson check entry that quotes the takeaway or line 1 against the new sentences: L3, L59, L64, L66, L89, L98, L100, L117.
  - Net: 0 spoken words.
- **Rule:** The takeaway's before side carries its own time word ("once", "used to"); a time word said in an earlier line does not carry over into the recap.

## Fix 3 (must-fix): the sweep record's allowed hits are files and typed categories
- **What:** The record's "Allowed hits" breaks L74 (repeated 2026-12-17, 2026-12-18): "an allowed hit is a line, never a file" and "allowed hits are copied from that run's output, never typed".
  - It exempts whole files and categories in prose: "`mistakes.md`", "the gate history files `gate_round*.md` and `gate_student*.md`", and "lines inside this record".
  - Several printed hits fall under none of its typed exemptions:
    - `beats.md:37` (the hookscore stakes list, "cost")
    - `trace.md:11` (the "cost" column)
    - `lesson.md:54` (the L93 entry, "cost")
    - the `viewer.md`, `beats.md`, `lesson.md` and `package.md` lines hit by "bubble", "bubbles", "counter", "EXAMPLE", "card" and "tagged"
  - It also misses stale names the diff could not catch, because round 1's fix 3 only inserted a word. `beats.md:29` still says "Voice, an image, higher reasoning and a Codex task each take a slice", and `package.md:41` (description line 2) still says "higher reasoning,". Both are the old name without "models" (L76).
  - Rows: G12 (L74, L76).
- **Fix:**
  - Change "higher reasoning" to "higher reasoning models" in `beats.md:29` and in `package.md:41`, the description draft's "higher reasoning, ..." (L76: a word swap goes into `package.md`'s description in the same edit).
    - `grep -rniE 'higher reasoning( and|,| or)' beats.md script.md research.md package.md viewer.md` finds only those two lines and `research.md` rows 9 and 10. The rows are verbatim source quotes, so they stay.
  - Then re-run `sweep.py` unedited, after this round's edits including fixes 1 and 2, and add the old takeaway span "Plus counted Codex apart" and the old line 1 span ", but your" to the cut list.
  - Replace the "Allowed hits" prose with the run's own hit lines, `path:line` copied from its output, each followed by why it is allowed: a gate-history quote, a lesson name, the hookscore word list, a table column, or a current picture line using the word in its present sense. Exempt no file as a whole.
  - Net: 0 spoken words.
- **Rule:** none (L74 already says it).

## Fix 4 (should-fix): "rolling out" never says to whom
- **What:** Line 1 and the takeaway say "rolling out", but the voice never says that Plus is the plan it is still reaching (rows 4, 5).
  - The student asked in both rounds ("I don't know when it reaches me, or whether it has already"). The "when" is a wish: the title has the date. The "whether" is the condition the takeaway's before side (Plus) needs.
  - Round 1's fix 1 had proposed "rolling out to Plus" in the takeaway. The writer kept "rolling out" alone.
  - Rows: G9 (a hedge without its other case), G10 wording.
- **Fix:** Shortest form, takeaway (+2): "... now Codex shares one allowance, rolling out to Plus." Source: row 4 "Shared usage is rolling out to Plus."
  - With fix 2 the takeaway reaches 22 words (`wc -w`), over L117's 20, so it would need a split and more words. Line 1 cannot hold it either: the 15-word cap and 7.5 s.
  - Paired cut tried: no 2 words outside the brand's fixed words ("So, what we learned:", the turn, the close), every key and every gloss.
  - If it does not fit after voicing, drop it and write the shortest form and this cut in `lesson.md` "What we leave out" (L92). `package.md` description line 1 already says "on Pro and Business now and rolling out to Plus".
- **Rule:** none (L67's "every hedge says its other case" already covers it).
