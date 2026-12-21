gate: fail (4 must-fix, 1 should-fix)

## Student notes (verbatim, gate round 1)

# Student notes

## 1. Main idea
Claude has a feature called Auto that chooses which of its three models answers you, based on your first message, instead of you choosing, and it usually sticks with that choice for the whole chat.

## 2. Ideas, explained to a friend
**Auto picks the model.** Claude has three models: Haiku, Sonnet, Opus. Normally you choose one yourself. If your company's admin turns on Auto (it's in beta), Auto reads your first message and picks one for you. The video compared it to calling a help line: they ask "how can I help?", you explain, and you get sent to one of three desks.

**Without Auto you pick, like a phone menu.** You tap Haiku, Sonnet or Opus yourself, like pressing 1, 2 or 3 on an old phone menu.

**Auto generally keeps one model.** You'd expect it to swap models as the chat goes on, but Anthropic says it generally keeps one model unless you switch it yourself. Switching costs more. The video compared it to being transferred to a second desk, where many callers have to repeat their story. With a model switch you don't repeat anything; the new model rereads the whole chat itself.

## 3. Things I couldn't explain, took on faith, or would scroll away from
- "Model router": I get the gist, but the term wasn't really explained.
- "Haiku, Sonnet, Opus": no word on how they differ (smaller or bigger? cheaper?), so I have no idea why Auto would pick one over another. The screen lit up Opus for the first message but the video never said why. Taken on faith.
- "Claude Enterprise admin": I don't know if this applies to me, or whether regular users can get Auto. I'd scroll away if I'm not on an enterprise plan.
- "In beta": not explained.
- "A switch costs more": costs what? Money, time, quality? Taken on faith, with no number.
- "Generally keeps one model": "generally" is vague. When does it not?
- "Rereads the whole chat": why does a new model need to reread everything? Said, not explained.
- "One of three" and "first message": what if my first message is just "hi"? Unanswered.
- "Many callers repeat their story": the phone analogy took a while and the "transfer" comparison felt a bit stretched.
- I'd scroll away during the "what we learned" recap and the card repeating the same sentence, because it's repeated. Also at the subscribe and comment ending.
- Lines I'd most likely skim: "Like a transfer, where many callers repeat their story, a switch costs more." This is dense and confusing as a sentence.

## Answers from memory
**Q1.** Auto reads your first message and chooses one of the three models (Haiku, Sonnet or Opus) for the chat. A help line does the same: it asks how it can help, you explain your problem, and it sends your call to one of three desks based on what you said.

**Q2.** Because a switch costs more, so Auto generally keeps one model for the whole chat unless you change it yourself. A transfer makes many callers repeat their story to the new desk. A model switch doesn't make you repeat anything: the new model, not you, rereads the whole chat.

**Q3.** Once your admin turns on Auto (in beta), you no longer pick the model: Auto picks from your first message and then generally keeps it. Without Auto, you pick yourself, like pressing 1, 2 or 3 on a phone menu.

## Critic (round 1)

Budget: style A, about 120-125 spoken words, ceiling 131 (5% over 125). `wc -w film/script.txt` = 130. The fixes below net +1, so the script ends at 131.
G0: `viewer.md` holds only what the viewer hears and sees; its spoken lines `diff` clean against `film/script.txt`. Graded.

| # | Check | Result |
|---|---|---|
| G0 | viewer.md matches the voice | pass |
| G1 | Main idea is an insight | pass: a belief (Auto picks once and generally keeps it, because a switch costs more), subject "Claude's Auto", 25 words by `sed -n 's/^Main idea: //p' lesson.md \| wc -w`, no absolute word ("generally", row 10) |
| G2 | Deepest true idea | pass: the cache reason (rows 10-12) is the deepest idea the 60 s holds, and it is spoken ("The new model, not you, rereads the whole chat.") |
| G3 | The student got it | fail (must-fix 1, 2): main idea matches; Q1-Q3 answered; but the student marks Q2's "a switch costs more" as taken on faith ("costs what? Money, time, quality?") and "in beta" (line 5) as unexplained. "Why rereads" and "what if my first message is just hi" are wishes (the wish rule; row 9 is left out on purpose) |
| G4 | Questions worth asking | fail (must-fix 4): Q2's key part "Anthropic says Auto generally keeps one model, unless you switch." and Q3's key part "Your Claude Enterprise admin can turn on Auto, in beta." match no word of their questions (each is the question's own premise) |
| G5 | Shown, not asserted | fail (must-fix 1): item 13 shows "costs more" as one meter with nothing to be more than; the contrast (staying vs a switch) is not drawn. Q1 (items 4 vs 2) and Q3 (items 4, 5 vs 2, 6) show their contrasts |
| G6 | Why it matters | pass now (quotes lines 4, 5, 8 whole); re-copy it after must-fix 1 and 2 change lines 5 and 8 (L72) |
| G7 | Misconception | pass: "You'd think Auto must switch models mid-chat. Anthropic says Auto generally keeps one model, unless you switch." (believed subject and maker named, the true case kept, L89, L120) |
| G8 | No faith steps | fail (must-fix 1): "a switch costs more" never says what it costs; the reason (the reread) follows in the next sentence and is fine |
| G9 | Every line serves | fail (must-fix 1, 2; should-fix 1): the "A SWITCH" meter states no base (L67, 2026-12-13); the status "in beta" is not glossed where it is said (L67, 2026-12-11); the three models' difference is never said or shown, so the lit OPUS tile in item 2 reads as random (should-fix). Kind words for Auto ("Anthropic's model router") and the models ("one of three models") pass |
| G10 | True main idea | pass: "Auto picks from your first message, then generally keeps it." keeps both conditions after the claim; its before side "like pressing one, you pick without Auto" is present tense and named (L100) |
| G11 | Carry-over limits | fail (must-fix 3): X1 is drawn side by side in item 14, but its card opens with the tech ("THE NEW MODEL, NOT YOU, ...") instead of where the story stops (L101, 2026-12-11 and 2026-12-06) |
| G12 | Lessons | fail (folded into must-fix 1-4): the Lesson check's L101 entry calls item 14 "a difference" without the stop heading; L67 (status gloss, meter base) and L60/L118 (key parts asked for) are broken as above. Every other entry ticks against the current script (L3, L58, L59, L61-L66, L68, L69, L71, L76, L89, L98, L100, L102, L115-L117, L120, L121, L123, L125, L130 checked) |
| G13 | A story everyone knows | pass: the phone menu (before), the help line's "how can I help?" (now) and the transfer (why it stays) carry the contrast, rows S1-S3 |

### Must-fix 1: "a switch costs more" says neither what nor than what
- **What** (must-fix; G3, G5, G8, G9, G12 L67): line 8 "Like a transfer, where many callers repeat their story, a switch costs more." The student took it on faith ("costs what? Money, time, quality?"), and item 13 draws one meter "A SWITCH" with no base, so "more" has nothing to be more than. Rows 11-12: staying reuses the chat at a fraction of the standard input cost; a switch reprocesses it "at a higher cost".
- **Fix**: line 8, replace "a switch costs more." with "a switch costs more money." (+1). Pay in line 5: "Auto then picks like a help line asking how it can help." becomes "Auto picks like a help line asking how it can help." (-1). Net 0. Item 13: two meters side by side, a short fill tagged "KEEPS ONE MODEL" and a full fill tagged "A SWITCH"; words "A SWITCH COSTS MORE MONEY". Re-copy Q1's and Q2's keys and Why it matters from the new lines 5 and 8; the cut word "then" still has an allowed hit in the takeaway ("then generally keeps it").
- **Rule**: A cost line says what is spent (money, time) and its picture draws the cheaper side beside it, never one meter alone.

### Must-fix 2: "in beta" is never glossed
- **What** (must-fix; G3, G9, G12 L67 repeated 2026-12-11: "a status ('in preview') is glossed where it is said"): line 5 "Your Claude Enterprise admin can turn on Auto, in beta." The student: "In beta: not explained."
- **Fix**: line 5, replace "can turn on Auto, in beta." with "can turn on Auto, in beta testing." (+1). Item 6: chip "IN BETA TESTING", words "CAN TURN ON AUTO, IN BETA TESTING". Net +1; script total 131.
- **Rule**: none (L67 already says it; mark it `Repeated:`).

### Must-fix 3: the stop card does not open with where the story stops
- **What** (must-fix; G11 L101 repeated 2026-12-11 and 2026-12-06; G12, the Lesson check's L101 entry): item 14's words "THE NEW MODEL, NOT YOU, REREADS THE WHOLE CHAT" open with the tech, so the side-by-side reads as two parallel facts, not a difference.
- **Fix**: item 14's words become "UNLIKE A TRANSFER: THE NEW MODEL, NOT YOU, REREADS THE WHOLE CHAT" (the heading form the G11 row itself gives; "transfer" is the voice's word). 0 spoken words. Re-quote the L101 entry with the new item 14 words.
- **Rule**: none (L101 already says it; mark it `Repeated:`).

### Must-fix 4: two answer keys hold a premise their question never asks for
- **What** (must-fix; G4 L118, L60 repeated 2026-12-20: "each key part is matched to a word of its question that asks for it"): Q2 asks why Auto keeps one model and what a transfer makes callers do; its key part "Anthropic says Auto generally keeps one model, unless you switch." answers neither. Q3 asks what changes once your admin turns on Auto and how picking is like a phone menu; its key part "Your Claude Enterprise admin can turn on Auto, in beta." is the question's own premise.
- **Fix**: `lesson.md` only, 0 spoken words. Q2's key: "Like a transfer, where many callers repeat their story, a switch costs more money." / "The new model, not you, rereads the whole chat." (drop the "Anthropic says ..." part; keep item 10 in its Picture). Q3's key: "Without Auto, you pick Haiku, Sonnet or Opus, like pressing one, two or three." / "picks one of three models from your first message." (drop the admin part; keep item 6 in its Picture). Questions unchanged.
- **Rule**: A key holds only the clauses its question's words ask for; the question's own premise is never a key part.

### Should-fix 1: nothing says or shows why Auto lights one model over another
- **What** (should-fix; G9, G3 partial): the student: "no word on how they differ ... The screen lit up Opus for the first message but the video never said why." Item 2's first message is a bubble of grey lines, so the pick looks random. Rows 6-8 and 21: Haiku takes short simple tasks, Opus multi-step or high-stakes work such as strategy and planning.
- **Fix** (0 spoken words): items 2 and 8, the narrator's first message bubble reads "PLAN OUR STRATEGY" (row 8's "strategy and planning") instead of grey lines, so the OPUS tile lights for a task the viewer can see. Its voice form, "Haiku, Sonnet or Opus, smallest to strongest," (+3, `echo smallest to strongest | wc -w` = 3), was tried and dropped: it takes the script to 134, over the 131 ceiling; the cuts tried were "So," (brand-fixed, `docs/brand.md` line 21) and line 5's "then" (already spent by must-fix 1).
- **Rule**: When the tech picks between named options, draw the input that decides the pick, so the picked option reads as earned.
