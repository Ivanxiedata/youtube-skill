gate: fail (4 must-fix, 2 should-fix)

(Critic, round 1, first gate. G0: pass. `viewer.md` holds only the spoken lines and what is on screen, and its spoken block equals `film/script.txt` line for line (`diff` shows only the blank line before "## On screen"). `wc -w film/script.txt` = 111.)

---
# Student notes (round 1)

## Main idea
ChatGPT used to count chat and Codex separately; now it has one shared allowance, and ordinary text chats (our ten Instant ones) don't use it up, while voice, images, deeper reasoning and Codex do.

## What I learned
1. Instant text chats don't cost you. The video compares this to a phone plan: when one data allowance covers every phone, texts don't count against it. In our example, ten Instant text chats leave the allowance bar untouched, like texts.

2. Plus used to count Chat apart from Codex. Like each phone having its own data plan, ChatGPT Plus had one bar for Chat and a separate bar for Codex, OpenAI's coding agent. Now it is one allowance, like one data plan for all phones.

3. Voice, images, higher reasoning and Codex share the one allowance. Each takes a slice off the same bar, while the ten chats stay beside it and take nothing.

4. Bigger tasks use more. On the phone plan, video takes a big slice and a text takes none. In ChatGPT, a big Codex task takes a big slice and a small task a thin one. OpenAI counts what models read and write.

## Unclear, on faith, scroll-away
- "Instant" text chats: I don't know what Instant means (a model? a mode?). The video never says. Line: "our ten Instant text chats don't."
- "Higher reasoning": unexplained. Line: "Voice, images, higher reasoning and Codex share one allowance."
- "Rolling out": to whom, and when? Line 1.
- "Plus": I'm not told what it is or costs. I assume a paid tier.
- No numbers: how big is the allowance? How many Codex tasks or voice minutes fit? Everything is "a slice", with no figure.
- On faith: "Instant text chats never cost you." It doesn't say why they're free. Is it free forever or only in this rollout? It also says "never" in the opening, then "our example", which feels hedged.
- "Counts what models read and write": I assume it means tokens, but that word isn't used. I can't tell how much "read and write" is, or why it matters to me.
- The sentence "You'd think every chat counts" seems to be answering a question I didn't ask.
- "Codex" appears without much setup beyond "OpenAI's coding agent". Why does Codex sharing matter to a non-coder?
- Scroll-away moments: the opening claim "never cost you" before I know any context, and the recap line, "like separate data plans, Plus counted Codex apart; now our ten Instant text chats don't," which is a tangled sentence. It repeats the before and after in a hard-to-follow order. Also the "Want more? Subscribe" ending.
- The phone analogy mixes two ideas (separate vs shared plans, and texts being free), so I had to hold both at once.

## Answers
Q1. When you send ten Instant text chats, the allowance doesn't change. The bar doesn't move. On the phone plan, texts work the same way: they don't count against the data allowance.

Q2. Voice, images, higher reasoning and Codex share ChatGPT's one allowance now. Before, ChatGPT Plus counted Chat apart from Codex, each with its own separate bar. On the phone plan, each phone once had its own data plan, and now one data allowance covers every phone.

Q3. Bigger tasks use more because OpenAI counts what the models read and write, so more reading and writing takes more of the allowance. On the phone plan, video takes a big slice of data while a text takes none.

---

# Critic (round 1)

| # | Check | Result | Fix |
|---|---|---|---|
| G1 | Main idea is an insight | **fail, must** | 1 |
| G2 | Deepest true idea | **fail, must** (same root) | 1 |
| G3 | The student got it | **fail** (rows caused by fixes 1 and 2) | 1, 2 |
| G4 | Questions worth asking | **fail, must** (L118) | 4 |
| G5 | Shown, not asserted | pass (items 8-9 vs 12-13, item 11 vs 12, item 14; items 17-19 are redrawn under fix 1) | - |
| G6 | Why it matters | pass (four quoted spoken lines; re-quote after fixes 1 and 3) | - |
| G7 | Misconception | pass ("You'd think every chat counts." corrected next by "Like texts, our ten Instant text chats don't.", with the case where it is still true in line 7) | - |
| G8 | No faith steps | pass (line 8 gives the reason "OpenAI counts what models read and write"; why Instant text chats are free has no source reason, row 8 states it, so it isn't a fail; every "like" is followed by the shared act) | - |
| G9 | Every line serves | **fail, must** (L67: "Instant", "higher reasoning"); should (Plus) | 2, 3, 5 |
| G10 | True main idea | **fail, must** | 1 |
| G11 | Carry-over limits | **should** (stop X2 drawn on neither side as a difference) | 6 |
| G12 | Lessons | **fail, must** (L66, L67, L76, L100, L118 broken; wrong Lesson check entries for L66, L67, L76, L118) | 1, 2, 3, 4 |
| G13 | A story everyone knows | pass (shared phone plan, S1-S4; before in story words, line 3; the story carries before, now and "bigger uses more") | - |

Lesson check, ticked against `film/script.txt`. Right: L3, L58, L59, L60 (keys are spoken clauses), L61, L62, L63, L64, L65, L68 (row 2 "remain unlimited, even if you reach your limit" supports line 1's "never"), L69, L71, L72, L74 (the record holds commands and their output), L84, L89, L95, L98, L102, L103, L108, L114, L117 (takeaway 19 words), L120, L123, L124; n/a is right for L70, L77, L78, L81, L92, L93, L96, L97, L115, L116, L121, L125.
Wrong:
- L118. The entry says "Q1 asks what changes when the ten chats are sent; its answer is that they don't count." That is the case L118 forbids (fix 4).
- L67. "Instant is said with 'text chats' each time" is not a kind word. Instant (a model) and "higher reasoning" are never said to be what they are (fixes 2, 3).
- L76. The entry says "count" is used "in every line", but line 1 says "never cost you" (fix 1).
- L66 / L100. The takeaway's "now our ten Instant text chats don't" sets a rule that did not change against the before (fix 1).

Word budget: the current script is 111 words. The four must-fixes add +9 (120). The two should-fixes add +1 and +4 (125, the top of style A). Line 1 goes from 13 to 14 words, within its 13-14 cap. It loses its two commas and gains one semicolon, so it should voice no slower than now; re-voice it to check it stays under 7.5 s.
Timing warning: `beats.md` says draft 1 (123 words) ended at 58.66 s with 0.95 s gaps, and the make's 1.4 s gaps add about 2.25 s. At 120-125 words the cut may pass 60 s. Voice the fixed script before building. If it runs long, drop fix 6 first, then fix 5, and write in `lesson.md` the shortest form and the cut you tried (L92).

## Fix 1 (must-fix): the "now" is a rule that was already true
- **What:** `research.md` row 2: "ChatGPT and Codex now share one usage allowance. Text chats on Instant remain unlimited, even if you reach your limit."
  The change is that Codex joins one shared allowance. Instant text chats not counting is a rule that carried over ("remain").
  The script presents the carried-over rule as the news:
  - Line 1 says "shared usage ... means Instant text chats never cost you", a causal link no row makes.
  - The takeaway sets "Plus counted Codex apart" against "now our ten Instant text chats don't", so the viewer hears that Instant text chats used to count. The student took it that way: its main idea lists "ordinary text chats ... don't use it up" as part of the new.
  - Line 1's "cost" is a second verb for the act every other line calls "count" (L76; a viewer can also hear "cost" as money).
  - The takeaway's now side is true on every plan, but its before side is Plus, where shared usage is still "rolling out" (rows 4, 5). That condition is missing (L66), and the student asked "Rolling out: to whom?".
  - `lesson.md`'s main idea is a list of rules led by the rule that did not change. That makes it a mechanism, not what the viewer will think differently (G1), and it misses the deeper true idea in row 2: Codex now draws on the allowance Voice and images use (G2).
  - Rows touched: G1, G2, G3, G10, G12 (L66, L76, L100).
- **Fix:**
  - Line 1 (13 -> 14 words, +1): "OpenAI's ChatGPT shared usage is rolling out; your Instant text chats still don't count." Sources: row 2 "remain unlimited", row 8 "don’t count toward your allowance", rows 3-5 "rolling out".
  - Takeaway (19 -> 20 words, +1, still one sentence and not over 20): "So, what we learned: like separate data plans, Plus counted Codex apart; now shared usage is rolling out to Plus." Source: row 4 "Shared usage is rolling out to Plus." It keeps line 1's verb "rolling out" and names who it is reaching.
  - Card 19: "LIKE SEPARATE DATA PLANS, PLUS COUNTED CODEX APART;" and, in amber, "NOW SHARED USAGE IS ROLLING OUT TO PLUS."
  - Items 17-18, bottom picture: the one bar with the Codex laptop taking its slice, the ten chat bubbles beside it.
  - Item 3: the words become "YOUR INSTANT TEXT CHATS STILL DON'T COUNT".
  - Main idea (25 words, `wc -w`): "In ChatGPT shared usage, Codex now shares one allowance with Voice, images and higher reasoning models, bigger tasks using more; Instant text chats still don't count."
  - Rewrite Why it matters and the L66, L76 and L100 Lesson check entries to the new lines.
  - Net: +2 words.
  - Note for the evaluator's close rule: the ten-chat example cannot carry a before -> after because it never changed. The takeaway's before -> after sits on Codex, the example that did change.
- **Rule:** The "now" side of the takeaway and the hook is only what the sources say changed; a rule the sources say "remains" is said with "still", never set against the before.

## Fix 2 (must-fix): "Instant" never gets its kind word
- **What:** The student: "I don't know what Instant means (a model? a mode?). The video never says." It is in the Q1 key and in every line about the free chats. Its gloss was cut to save time (`mistakes.md`, minute 25). Rows: G9, G3, G12 (L67).
- **Fix:** Line 6's first sentence, "You'd think every chat counts." (5 words), becomes "You'd think every chat counts, even on Instant, ChatGPT's default model." (11 words, +6). Source: row 18 "Instant, ChatGPT’s default model for everyday conversation". The believed subject is still "every chat" (L120). The correction, line 6's second sentence, stays as it is; line 6 goes from 13 to 19 words in two sentences, each under 20. Item 10's card becomes "EVERY CHAT COUNTS, EVEN ON INSTANT?"
- **Rule:** A word cut to save time never takes a named model's kind word; pay for the time elsewhere or let the line grow within the budget.

## Fix 3 (must-fix): "higher reasoning" never said to be what it is
- **What:** The student: "'Higher reasoning': unexplained." Line 7, the Q2 key and item 13 all name it. Item 13 also draws it as a thinking bubble with no tag, while Voice and images are tagged. Rows: G9, G12 (L67).
- **Fix:** Line 7, "Voice, images, higher reasoning and Codex share one allowance." (9 words), becomes "Voice, images, higher reasoning models and Codex share one allowance." (10 words, +1). Source: row 9 "using higher reasoning or advanced models". Item 13: tag the thinking bubble "HIGHER REASONING MODELS". Update the Q2 key and Why it matters in the same edit.
- **Rule:** Every option in a spoken list carries its kind word, and every icon drawn for it carries the voice's words as a tag.

## Fix 4 (must-fix): Q1 asks "what changes" when the answer is "nothing"
- **What:** Q1: "What changes in the allowance when you send our ten Instant text chats...?" Its key is that they don't count, an "it stays the same" answer, which L118 says is asked as "how much". The Lesson check entry for L118 claims this as met. Rows: G4, G12 (L118).
- **Fix:** Q1 becomes "How much of the allowance do our ten Instant text chats use, and what on the phone plan works the same way?" The key is unchanged: "Like texts, our ten Instant text chats don't." / "Texts don't count." Correct the L118 entry. Net: 0 spoken words.
- **Rule:** none (L118 already says it).

## Fix 5 (should-fix): "Plus" without a kind word
- **What:** The student: "'Plus': I'm not told what it is or costs. I assume a paid tier." The guess is right, but the word is never glossed. Row: G9.
- **Fix:** Line 5 (the before line), "ChatGPT Plus used to count Chat apart from Codex, OpenAI's coding agent." (12 words), becomes "ChatGPT's Plus tier used to count Chat apart from Codex, OpenAI's coding agent." (13 words, +1). Source: row 3 "ChatGPT Plus, Pro, and Business tiers". Line 1 can't hold the gloss: it is at 14 words and voices near 7.5 s. Item 8's words become "CHATGPT'S PLUS TIER USED TO COUNT CHAT".
- **Rule:** A plan name gets its kind word ("tier") the first time a line has room for it.

## Fix 6 (should-fix): stop X2 (no fixed number) is drawn on neither side
- **What:** `research.md` X2 says ChatGPT shows "a percentage left, not a fixed number of messages" (row 11). The episode "draws" it as bars with no number on both the phone plan and ChatGPT, so it never shows a difference. The student asked "how big is the allowance? ... no figure", and the phone plan's data allowance suggests a fixed amount. Row: G11.
- **Fix:** Shortest form, line 7, "... share one allowance." becomes "... share one allowance, shown as a percentage." (+4 words, 10 -> 14 with fix 3). Source: row 11 "The percentage left". Item 13's words become "SHARE ONE ALLOWANCE, SHOWN AS A PERCENTAGE". With fixes 1-5 the script reaches 125, the top of the budget.
  Paired cut tried: no line outside the brand's fixed words (line 1, the close, the outro) carries a word no key or question needs. If the voicing runs over 60 s, this is the first should-fix to drop. Record the drop and this shortest form in `lesson.md` (L92).
- **Rule:** A "where the analogy stops" row is drawn as a difference between the two sides, never as the same absence on both.
