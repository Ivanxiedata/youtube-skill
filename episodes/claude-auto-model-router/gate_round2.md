gate: fail (2 must-fix, 1 should-fix)

## Student notes (verbatim, gate round 2)

# Student notes

## 1. Main idea
Claude has a feature called Auto that chooses which of three AI models handles your chat based on your first message, much like a phone help line routes you, and it usually sticks with that model afterward.

## 2. Ideas, explained to a friend
**Auto picks the model.** Claude has three models: Haiku, Sonnet and Opus. Auto reads your first message and lights up one of them. It works like calling a help line: the line asks how it can help, you explain, and it sends your call to one of three desks.

**Without Auto you pick.** You choose Haiku, Sonnet or Opus yourself. The video compared it to an old phone menu where you press 1, 2 or 3.

**Admin turns Auto on.** Your Claude Enterprise admin can switch Auto on. It is in beta testing.

**Auto generally keeps one model.** You might expect Auto to swap models as the chat goes on. Anthropic says it generally keeps one model unless you switch yourself.

**Why switching is costly.** A switch costs more money. On a help line, a transfer makes many callers repeat their story to the new desk. With a model switch, you don't repeat anything. The new model rereads the whole chat itself, and that rereading is the cost.

## 3. What I can't explain or had to take on faith
- "Model router": never explained. I guessed it means the thing that picks.
- Haiku, Sonnet, Opus: no word on how they differ (smarter? cheaper? faster?). I don't know why Auto would choose one over another. In the video it picked Opus, and I don't know why.
- "Claude Enterprise": I don't know if my own plan counts. It's unclear whether regular users can get Auto.
- "Beta testing": I'm not sure what that means for me or whether it's usable now.
- "Generally keeps one model": what are the exceptions? The video says "generally" but never says when it does switch.
- "A switch costs more money": taken on faith. Why would rereading cost more? It was not explained (tokens, etc.). I also don't know how much more.
- "Rereads the whole chat": taken on faith. I don't know why a new model can't just continue.
- "Anthropic says": no source or link.
- How Auto reads the first message to decide: taken on faith. I don't know what makes it choose a model.
- Scroll-away moments: the opening "phone help line shows how" is vague. The "many callers repeat their story" line is confusing because the phone analogy gets tangled with the cost point. The "You'd think Auto must switch..." line is okay. The repeated recap near the end ("So, what we learned...") feels like a repeat of what I just heard.
- I couldn't tell who pays when a switch costs more: me, my company or Anthropic.

## Answers from memory
**Q1.** Auto looks at your first message and picks one of the three models (Haiku, Sonnet or Opus) for the chat. A help line works the same way. It asks how it can help, you tell it your problem, and it routes your call to one of three desks.

**Q2.** Anthropic says Auto generally keeps one model for the whole chat, because switching costs more money. A transfer makes many callers repeat their story to the new person. With a model switch you don't repeat anything. The new model rereads the whole chat for you.

**Q3.** Your Claude Enterprise admin can turn Auto on, and it's in beta testing. After that, Auto picks the model from your first message and generally keeps it, unless you switch it yourself. Without Auto you pick the model yourself, like pressing 1, 2 or 3 on a phone menu.

## Critic (round 2, re-gate)

Budget: style A, about 120-125 spoken words, ceiling 131. `wc -w film/script.txt` = 131. The fixes below net 0 spoken words; the script stays at 131.
G0: `viewer.md` holds only what the viewer hears and sees; its spoken block diffs against `film/script.txt` with only a trailing blank line. Graded.
Round-1 fails re-checked: must-fix 1 (cost word and meter base) met by "a switch costs more money." and item 13's two meters, but the added "money" opened a new break in the same line (must-fix 1 below); must-fix 2 ("in beta testing", item 6) met; must-fix 3 (item 14 "UNLIKE A TRANSFER: ...") met; must-fix 4 (Q2 and Q3 keys hold only asked-for clauses) met; should-fix 1 still open (should-fix 1 below).
Student wishes not graded as fails (wish rule): why rereading costs more and how much (tokens; row 11's 5-10% left out on purpose), why a new model can't just continue (cache internals), how Auto reads the first message, whether "beta testing" is usable now ("can turn on Auto" says it is), "Anthropic says" with no link, who pays (the meters give the base; billing, row 15, is left out on purpose). "Model router": the student explained it right ("the thing that picks"), glossed by line 1's verb. "Generally": its other case is spoken ("unless you switch."); the sources name no other.

| # | Check | Result |
|---|---|---|
| G0 | viewer.md matches the voice | pass |
| G1 | Main idea is an insight | pass: unchanged; subject "Claude's Auto" by name; `sed -n 's/^Main idea: //p' lesson.md \| wc -w` = 25; no absolute word ("generally", row 10); a belief (it keeps one model, since a switch costs more), not a headline |
| G2 | Deepest true idea | pass: the cache reason (rows 10-12) is the deepest idea that fits and it is spoken; row 21 (match model to task) is broader, not deeper |
| G3 | The student got it | pass: main idea matches in its core (picks from the first message, generally keeps it; the reason is in its Q2); Q1, Q2, Q3 answered in full. Every key part re-ticked against the current script: Q1 "picks one of three models from your first message." (line 1), "Auto picks like a help line asking how it can help." (line 5); Q2 "Like a transfer, where many callers repeat their story, a switch costs more money." / "The new model, not you, rereads the whole chat." (line 8); Q3 "Without Auto, you pick Haiku, Sonnet or Opus, like pressing one, two or three." (line 4), "picks one of three models from your first message." (line 1). "Taken on faith: why rereading costs more" follows a correct repeat of the spoken reason ("that rereading is the cost"): wish rule wins. Must-fix 1 changes Q2's key; re-paste it |
| G4 | Questions worth asking | pass: round-1 must-fix 4 met; each key part matches a word of its question (Q2: "why" -> the cost and the reread, "a transfer make many callers do" -> "repeat their story", "doesn't make you do" -> "not you") |
| G5 | Shown, not asserted | pass: item 13 now draws both sides ("KEEPS ONE MODEL" short, "A SWITCH" filling); Q1 items 2, 7, 8; Q3 items 4, 5 against 2 |
| G6 | Why it matters | pass now (quotes lines 4, 5, 8 whole, word for word); re-copy line 8 after must-fix 1 (L72) |
| G7 | Misconception | pass: unchanged, "You'd think Auto must switch models mid-chat. Anthropic says Auto generally keeps one model, unless you switch." |
| G8 | No faith steps | fail (must-fix 1): every "like" printed with what follows: "like pressing one, two or three." (story act = your pick, ok); "like a help line asking how it can help." (ok); "like a help line, Auto picks from your first message" (ok); "Like a transfer, where many callers repeat their story, a switch costs more money." fails: what follows the story is "costs more money", an act the transfer does not share (S3 says a transfer makes callers repeat, not that it costs money). The student: "the phone analogy gets tangled with the cost point" (round 1: "dense and confusing") |
| G9 | Every line serves | pass with should-fix 1 (the lit OPUS tile still reads as random; the student asks again). Status "in beta testing" glossed; meter base drawn; body scroll-aways 2 (line 8, the recap), not over 2 |
| G10 | True main idea | pass: takeaway unchanged, "like pressing one, you pick without Auto; like a help line, Auto picks from your first message, then generally keeps it." keeps "from your first message" and "generally" after the claim; before side named, present tense (L100); card 16 carries the same words; round 1's paid "then" was not a condition |
| G11 | Carry-over limits | pass: X1 drawn side by side in item 14 under "UNLIKE A TRANSFER:" (round-1 must-fix 3 met). L93: staying is not offered as a win the viewer turns up; it is the reason for a design, so no "as good" line is owed |
| G12 | Lessons | fail (must-fix 1 for L64/L98; must-fix 2 for L74): the sweep record lists an allowed hit that its pasted output does not hold ("lesson.md:45" under the `COSTS MORE"` grep, whose output is only `./mistakes.md:8`; L74 repeated 2026-12-18: allowed hits are copied from that run's output, never typed), and the L117 entry states typed counts ("25 words", "14 words or fewer") instead of printed ones (L74 repeated 2026-12-11) |
| G13 | A story everyone knows | pass: phone menu (before), help line (now), transfer (why it stays), rows S1-S3 |

### Must-fix 1: "Like a transfer ..., a switch costs more money" likens the transfer to a money cost it does not have
- **What** (must-fix; G8, G12 L64, L98 repeated 2026-12-17: "'like X' sits right before the act the story shares"): line 8 "Like a transfer, where many callers repeat their story, a switch costs more money." Round 1's "+money" made the act after "like a transfer" one only the tech has (money, row 12); the transfer's own cost is the retelling (S3). The student flags this line in both rounds ("tangled with the cost point").
- **Fix**: line 8, replace "Like a transfer, where many callers repeat their story, a switch costs more money. The new model, not you, rereads the whole chat." (23 words) with "A switch costs more money. Like a transfer, where many callers repeat their story, the new model, not you, rereads the whole chat." (5 + 18 = 23 words, `wc -w`). Net 0; total 131. Now "like a transfer" sits right before the act both share (the whole story gone over again), "not you" keeps X1's difference in the same sentence, the cost line opens with its cause as subject (L121), and both sentences stay under 20 words (L117). Same edit (L12 L74 repeated 2026-12-20, reorder): `viewer.md` moves item 13 (meters, "A SWITCH COSTS MORE MONEY") before item 12 (the transfer), then item 14, and renumbers; `beats.md` shots 12-14 become "A switch costs more money." / "Like a transfer, where many callers repeat their story," / "the new model, not you, rereads the whole chat." with their pictures moved with them; `script.md` takes the line; Q2's key becomes "A switch costs more money." / "Like a transfer, where many callers repeat their story, the new model, not you, rereads the whole chat." (question unchanged: it still asks why and what a transfer makes callers do); Why it matters re-copies the new line 8; re-quote the L3, L62, L64, L67, L101, L117, L121 entries and research.md X1's "said:" cell. Cut list for the sweep: the removed spans "Like a transfer, where many callers repeat their story, a switch costs more money." and "a switch costs more money. The new model" whole (no content word leaves the script).
- **Rule**: A "like" comparison is followed by the act the story really shares; a unit added in a fix (money) goes in its own sentence when the story doesn't spend it.

### Must-fix 2: the Lesson check states hits and counts the commands never printed
- **What** (must-fix; G12, L74 repeated 2026-12-18 and 2026-12-11): the sweep record's allowed hits name "lesson.md:45 (the current line quoted, "costs more money.")" under the `grep -rinF -e 'COSTS MORE"' .` run, whose pasted output holds only `./mistakes.md:8`; the L117 entry types "25 words" and "14 words or fewer" with no command output.
- **Fix** (0 spoken words): after must-fix 1, rerun the sweep for round 2 from the episode folder with its cut list (above), paste command and output as run, and copy each allowed hit from that output only, each with its own reason; drop "lesson.md:45". Make the sweep script also print the per-sentence counts (`tr '\n' ' ' < film/script.txt | sed 's/\([.?!]\) /\1\n/g' | while read -r s; do [ -n "$s" ] && echo "$(echo "$s" | wc -w) $s"; done`) and the L58 count, and have the L117 and L58 entries say "see the record" (after must-fix 1: takeaway 25, longest other 18). Relabel the record "round 2 fixes, before student round 3".
- **Rule**: none (L74 already says it; mark it `Repeated:`).

### Should-fix 1 (carried from round 1): nothing shows why Auto lights one model over another
- **What** (should-fix; G9, G3 partial): the student again: "In the video it picked Opus, and I don't know why." Item 2's first message is grey lines, so OPUS lights for nothing the viewer can see. Rows 6-8, 21: Haiku short simple tasks, Opus multi-step or high-stakes work, "so complex work gets a more capable model". The writer's not-taken record is valid for the spoken form ("smallest to strongest", +3, over 131; cuts tried "So," and "then"), and it rejected a worded bubble ("PLAN OUR STRATEGY") as screen words the voice never says.
- **Fix** (0 spoken words, no screen words): items 2 and 8 (and their `beats.md` shots 2, 8): draw the three tiles in rising size, HAIKU small, SONNET medium, OPUS large (row 21 "a more capable model"), and draw the first message bubble as a long one with three bulleted rows of grey lines (row 8 "multi-step"), so the large tile lights for a visibly bigger task. Shortest spoken form, recorded: none under 3 words fits; the 131 ceiling binds.
- **Rule**: When the tech picks between named options, draw the input that decides the pick and the options' difference, in pictures when the words don't fit.
