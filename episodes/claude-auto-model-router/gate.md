gate: fail (2 must-fix, 0 should-fix)

## Student notes (verbatim, gate round 3)

# Student notes

## 1. Main idea
Claude's Auto is a feature your company admin can turn on that picks which Claude model (Haiku, Sonnet or Opus) handles your chat based on your first message, like a help line routing you to the right desk, and then it mostly sticks with that model.

## 2. Ideas, explained to a friend
**Picking without Auto.** Normally you choose the model yourself from three: Haiku (small), Sonnet (medium), Opus (large). The video compared it to a phone menu: press 1, 2 or 3. You choose, and that's it.

**Auto picks from your first message.** If your admin turns Auto on (it's in beta testing), Auto reads your first message and lights up one of the three models for you. The video compared it to a help line that asks "how can I help?", listens to your answer, and sends your call to one of three desks.

**It generally keeps one model.** You might expect Auto to swap models as the chat goes on, but Anthropic says it generally keeps the same one, unless you switch yourself. The video showed the chat growing with the same tile lit the whole time.

**Switching costs more.** If the model changes mid-chat, it costs more money. The video compared it to a phone transfer where you repeat your story to the new person. The difference: with a model switch, the new model rereads the whole chat, not you.

## 3. Things I can't explain, took on faith, or would scroll away from
- "Haiku, Sonnet, Opus": I only know them as three sizes. I can't say what each is good at, so I can't tell why Auto would choose Opus for the first message shown.
- "Anthropic's model router": "router" is jargon. I get it only through the help-line picture.
- "Claude Enterprise admin": I don't know if I have one, or how to ask for Auto to be turned on.
- "In beta testing": I don't know what that means for me. Is it unreliable? Available to everyone?
- Took on faith: "Auto picks from your first message". How? What in the message makes it choose one model over another? The video never said. The long bubble with bullets just lit up Opus.
- Took on faith: "A switch costs more money." Whose money, mine or the company's? Why does rereading cost money? Not explained.
- "Generally keeps one model": "generally" is vague. When does it not?
- Number/label: "60s" corner tag and "three models" are fine. "Press 1, 2 or 3" is clear.
- Line "Unlike a transfer, the new model, not you, rereads the whole chat": confusing. The transfer comparison says callers repeat their story, then the video says it's unlike that. I had to work out that the comparison was about the cost.
- Scroll-away moments: the narration saying "A phone help line shows how" followed by the phone card (nothing explained yet). The "Without Auto, press 1, 2 or 3" section felt repeated, since it appears again in the recap. The flickering tiles card ("Auto must switch models mid-chat?") was dull.
- Missing: what changes for me day to day with Auto on, such as whether I still see or can change the model.

## Answers from memory
**Q1.** Auto reads your first message and picks one of the three models (Haiku, Sonnet or Opus). A help line works the same way: it asks "how can I help?", you describe the problem, and it sends your call to one of three desks, the one that fits.

**Q2.** Anthropic says Auto generally keeps the same model for the whole chat, unless you switch. Switching costs more money. A transfer makes many callers repeat their story to the new person. With a model switch you don't repeat anything. The new model rereads the whole chat for you.

**Q3.** Once your Claude Enterprise admin turns on Auto (in beta), the model gets picked for you from your first message, so you don't have to choose. Without Auto, you pick the model yourself, like pressing 1, 2 or 3 on a phone menu.

## Critic (round 3 of 3, re-gate)

Budget: style A, about 120-125 spoken words, ceiling 131. `wc -w film/script.txt` = 131; per line `awk 'NF{print NF}' film/script.txt` = 14 6 14 22 17 23 25 10. Both fixes below net 0 spoken words; the script stays at 131.
G0: `viewer.md` holds only what the viewer hears and sees; its spoken block diffs against `film/script.txt` with only a trailing blank line. Graded.
Round-2 fails re-checked: must-fix 1 (money after "like a transfer") met: line 8 is now "A switch costs more money." then the transfer sentence, and the takeaway's two "like"s are followed by acts the stories share; but the reorder put the spoken "Like a transfer" over item 14's card "UNLIKE A TRANSFER:" (must-fix 1 below). Must-fix 2 (sweep record) met: `sweep3.out` is byte-identical to the pasted block, allowed hits are copied from it, L58 (25) and the per-sentence counts are printed; but the round's item/shot swap was never grepped for its numbers (must-fix 2 below). Should-fix 1 (why OPUS lights) met in pictures (items 2, 8; beats.md shots 2, 8): the student now reads the tiles as "Haiku (small), Sonnet (medium), Opus (large)" and the bubble as "long ... with bullets"; the spoken form stays out, recorded with the 131 ceiling and the cuts tried (L92).
Student wishes not graded as fails (wish rule): what each model is good at and how Auto reads the message (Q1's key is "from your first message", answered in full); who has an Enterprise admin and what beta means for them ("can turn on Auto, in beta testing" is spoken and glossed); whose money and why rereading costs money (the student repeats both spoken parts, "costs more money" and "the new model rereads the whole chat, not you", then asks how it works inside; billing, row 15, and the 5-10% cache figure, row 11, are left out on purpose); when "generally" fails (its other case is spoken, "unless you switch."); day-to-day change ("unless you switch" and item 11 say you can still change it). Scroll-aways: line 2 is the hook's announcement (exempt); in the body, line 4 (repeated in the recap) and the flicker card (item 9): 2, not over 2.

| # | Check | Result |
|---|---|---|
| G0 | viewer.md matches the voice | pass |
| G1 | Main idea is an insight | pass: unchanged, "Claude's Auto picks the model from your first message and generally keeps it, since a switch costs more: the new model rereads the whole chat."; subject the product by name; `sed -n 's/^Main idea: //p' lesson.md \| wc -w` = 25; no absolute word ("generally", row 10); a belief, not a headline or a mechanism |
| G2 | Deepest true idea | pass: the cache reason (rows 10-12) is the deepest idea that fits, and it is spoken; row 21 (match model to task) is broader, not deeper |
| G3 | The student got it | pass: main idea's core matches (picks from the first message, "mostly sticks with that model"; the reason is in its "Switching costs more" paragraph and Q2). Keys re-ticked against the current script: Q1 "picks one of three models from your first message." (line 1), "Auto picks like a help line asking how it can help." (line 5); Q2 "A switch costs more money." / "Like a transfer, where many callers repeat their story, the new model, not you, rereads the whole chat." (line 8); Q3 "Without Auto, you pick Haiku, Sonnet or Opus, like pressing one, two or three." (line 4), "picks one of three models from your first message." (line 1). All three answered in full. The student's "I had to work out that the comparison was about the cost" on the transfer line is must-fix 1's |
| G4 | Questions worth asking | pass: each key part matches a word of its question (Q2: "why" -> the cost and the reread; "what does a transfer make many callers do" -> "repeat their story"; "that a switch doesn't make you do" -> "not you"). Must-fix 1 changes one word of Q2's key; the question already asks for the difference, so it stays |
| G5 | Shown, not asserted | pass: Q1 items 2, 7, 8; Q2 items 10, 12 (two meters), 13, 14; Q3 items 4, 5 against 2 |
| G6 | Why it matters | pass: quotes lines 4, 5 and 8 whole, word for word; re-copy line 8 after must-fix 1 (L72) |
| G7 | Misconception | pass: unchanged, "You'd think Auto must switch models mid-chat. Anthropic says Auto generally keeps one model, unless you switch." |
| G8 | No faith steps | fail (must-fix 1): every "like" printed with what follows: "like pressing one, two or three" (your pick, shared), "like a help line asking how it can help" (shared), "like pressing one, you pick without Auto" and "like a help line, Auto picks from your first message" (shared); "Like a transfer, where many callers repeat their story, the new model, not you, rereads the whole chat" is followed by the stop itself ("not you"), a clause about what only the tech does |
| G9 | Every line serves | pass apart from must-fix 1 (card word against the voice); kind words, status gloss, meter base and on-screen numbers unchanged and met |
| G10 | True main idea | pass: takeaway unchanged, "like pressing one, you pick without Auto; like a help line, Auto picks from your first message, then generally keeps it." keeps "from your first message" and "generally" after the claim; before side names the before in the present tense (L100); items 15 and 16 carry the same words; no claim beyond rows 1, 10, 13 |
| G11 | Carry-over limits | pass: X1 drawn side by side in item 14 under "UNLIKE A TRANSFER:"; the voice now contradicts that heading (must-fix 1) |
| G12 | Lessons | fail (must-fix 1 for L76, L98; must-fix 2 for L74 repeated 2026-12-17 and 2026-12-20): `beats.md` keeps the old shot numbers in three places after the shot 12/13 swap |
| G13 | A story everyone knows | pass: phone menu (before), help line (now), transfer (why it stays), rows S1-S3 |

### Must-fix 1: the voice says "Like a transfer" under the card "UNLIKE A TRANSFER"
- **What** (must-fix; changed line 8; G8, G9, G12: L98 repeated 2026-12-17 "a clause about what only the tech does never follows the story's noun", L76 repeated 2026-12-10 and 2026-12-08 "a card is the voice's own words cut down"; a card word the voice does not say fails): round 2's reorder made line 8 "Like a transfer, where many callers repeat their story, the new model, not you, rereads the whole chat." What follows the story's noun is the stop ("not you"), and item 14's card, required by L101, reads "UNLIKE A TRANSFER: THE NEW MODEL, NOT YOU, REREADS THE WHOLE CHAT" over the same words. The viewer hears "like" and reads "unlike" for one sentence. The student: "The transfer comparison says callers repeat their story, then the video says it's unlike that. I had to work out that the comparison was about the cost."
- **Fix**: line 8, replace "Like a transfer, where many callers repeat their story, the new model, not you, rereads the whole chat." (18 words) with "Unlike a transfer, where many callers repeat their story, the new model, not you, rereads the whole chat." (18 words). Net 0; total 131. The line now says the stop under the same word as its card (L101's "UNLIKE A TRANSFER:"), "A switch costs more money." stays its own 5-word sentence, and no card changes. Same edit: `film/script.txt`, `viewer.md` (spoken block), `script.md`; `beats.md` shot 13's spoken part ("Unlike a transfer, where many callers repeat their story,") and the line-6 row of the word table ("unlike a transfer"); `research.md` X1's "said:" cell; `lesson.md`: Why it matters (re-copy line 8), Q2's key (one word; Q2 stays, it already asks "what does a transfer make many callers do that a switch doesn't make you do?"), and the L3, L98 (the transfer sentence is no longer a "like": tick only the takeaway's two, and name line 8 as the stop line), L101 entries. Cut list for the sweep: the span "Like a transfer," grepped with `grep -rinwF` (`-w` so "Unlike a transfer" is not a hit), and the old line whole.
- **Rule**: When a line says where the story stops, the voice opens it with "Unlike", the same word as its card; "like" is kept for what the story shares.

### Must-fix 2: `beats.md` keeps the old shot numbers after the shot 12/13 swap
- **What** (must-fix; G12, L74 repeated 2026-12-17 "after a shot or item swap, every file is grepped for the swapped numbers", and 2026-12-20 "re-orders `viewer.md` items and `beats.md` shots in the same edit"): round 2 swapped the meters (now item/shot 12) and the transfer (now 13) in `viewer.md` and in `beats.md`'s shot table, but `beats.md` still says: line 24 "its bubbles stack as the chat grows (shots 2, 4, 8, 10, 11, 13, 14, 15)" (shot 13 is now the help line; the chat is shot 12); line 25 "**The meter** (shot 13 on)"; line 40 "Panel: shot 2, then the meter of shot 13." The sweep record greps no shot or item number.
- **Fix** (0 spoken words): `beats.md` line 24 "(shots 2, 4, 8, 10, 11, 13, 14, 15)" -> "(shots 2, 4, 8, 10, 11, 12, 14, 15)"; line 25 "(shot 13 on)" -> "(shot 12 on)"; line 40 "the meter of shot 13" -> "the meter of shot 12". Then rerun the sweep for round 3 with, besides must-fix 1's cut list, `grep -rinE -e 'shots? [0-9, and]*1[234]\b' -e 'items? [0-9, and]*1[234]\b' -e '\(1[234]\)' .` from the episode folder (no `--exclude`), paste the command and output as run, and give every hit a `path:line` reason (each must name the current item or shot it means); relabel the record "round 3 fixes".
- **Rule**: none (L74 already says it; mark it `Repeated:`).
