gate: fail (4 must-fix, 2 should-fix)

# Content gate, round 1: gpt-6-3-astra-persistent-mode

Critic: a fresh agent that did not write the episode. Inputs: `lesson.md`, `viewer.md`, `research.md`, `film/script.txt`, `beats.md`, `package.md`, `gate_student1.md`, every open `check: gate` lesson in `docs/lessons.md`.

G0: pass. `viewer.md` holds only the spoken script and the on-screen words and pictures, and its spoken lines are the same as `film/script.txt` (checked with `diff`: no difference).

Word budget: style A (the episode has no `style.md`), 120-125 spoken words, at most 5% over, so 131 at most. Now: `wc -w < film/script.txt` = 130 (per line: 17 12 26 24 15 26 10). The fixes below come to a net +1, so the script ends at 131 (line 1: 17, line 2: 12, line 3: 27, line 4: 23, line 5: 15, line 6: 27, line 7: 10).

## Student (verbatim, from gate_student1.md)

## 1 Main idea
Astra, OpenAI's model, has a "persistent mode" in paid Codex agents that lets it spend hours retrying and testing its work, and on hard math problems it scored better than its top "max effort" setting.

## 2 What I learned
- Persistent mode: it's a setting in paid Codex agents that gives Astra hours to try something, test it, and retry. The video showed a robot with a switch flipping on, with "retry" and "test" arrows and a clock reading "hours".
- Chef comparison: a good chef tastes the food as they cook (stir, taste, add salt, taste again) instead of adding all the salt at the end and hoping. Persistent mode works the same way: test as you go.
- Max effort versus persistent mode: max effort is Astra's top thinking level, but it is one long think and then an answer. Persistent mode is a much longer stretch of try, test, fail, try again until a test passes.
- Result: on OpenAI's hard math research problems, with up to 24 hours each, persistent mode scored about 79% and max effort about 67%.
- Caveat: it can cost more, and it helps most on work Astra can test (a task with a test sheet), not on work with no way to check it.

## 3 Gaps
- "Astra" and "Codex agents": I don't know what these are or how I'd get to them. "Paid" which plan, how much?
- "Max effort, Astra's top thinking level": I can't explain what a thinking level is or what the other levels are.
- "About seventy-nine percent" and "sixty-seven percent": percent of what? Problems solved? Solved correctly? Out of how many problems? Who graded them?
- "Hard math research problems": which ones, and how are they graded? I took on faith that they're a fair test.
- "Hours to retry and test": how many hours does it normally take? The 24 hours is a cap for the benchmark, not for normal use.
- "It can cost more": how much more? Taken on faith.
- Why is "more time" the cause of the higher score? The video says it but doesn't show why persistent mode beats max effort. The line "You'd think max effort must be the most time it spends" is confusing; I'm not sure what the point is.
- "Unlike a chef, Astra helps most on work it can test": this line is rushed and I'd have been confused. A chef can taste anything, but what is "work it can test" for a normal person (code with tests?)?
- Scroll-away moments: the opening line, which is a dense sentence of product names, and the "You'd think max effort... must be the most time it spends" line, which is hard to follow. The wrap-up recap would also be skippable.

## 4 Questions
1. Persistent mode gives Astra much more time on one request than max effort: hours, versus max effort's one long think and then an answer. It spends the time on retrying and testing: trying, checking, failing, trying again until a test passes. Chefs do the same by testing the food as they go (taste, add salt, taste again) rather than once at the end.
2. About 79% for persistent mode versus about 67% for max effort, so roughly 12 percentage points better, with up to 24 hours per problem.
3. It can cost more, since it runs for hours. And it helps most on work Astra can test; where there's no way to test the result, it helps less. The chef comparison stops there: a chef can taste anything, but Astra only benefits when it has a way to check its work.

## G1-G13

| # | Check | Verdict | Note |
|---|---|---|---|
| G1 | Main idea is an insight | pass | "In paid Codex agents, giving Astra more time to retry and test can beat its top thinking level, max effort." 20 words (`wc -w`). It is a belief, not a headline or a mechanism. It is hedged with "can". "top" is the gloss of "max", not a superlative claim. |
| G2 | Deepest true idea | pass | The deeper candidate, rows 6 and 7 (the gain comes from checking each attempt, so it helps where work can be tested), is already in the main idea ("to retry and test") and in line 5. |
| G3 | The student got it | fail (must-fix 3; must-fix 1) | The main idea matches. Q1, Q2 and Q3 are all answered, and every key part is pasted from the script. But the student marked part of Q3's key, "It can cost more", as taken on faith ("how much more? Taken on faith"); the root is must-fix 3. Line 3 is one of its two scroll-away moments ("hard to follow", "I'm not sure what the point is"); the root is must-fix 1. |
| G4 | Questions worth asking | pass | Q1 is how plus the chefs' part, Q2 is how much (row 5), Q3 is why plus where it stops. Every key is pasted from the spoken lines, and no key holds a takeaway line or another question's answer. After the fixes, re-paste the Q1, Q2 and Q3 keys. |
| G5 | Shown, not asserted | pass | Q1: items 3 and 4 (ticks against one crossed pour) and item 6 (short bar against the long bar of tries). Q2: item 7. Q3: items 8 and 9 (a testable job ticked, an untestable one with a question mark). |
| G6 | Why it matters | pass | Copied word for word from lines 1 and 4. After fix 4's payment ("Max effort, about sixty-seven percent."), re-copy line 4's words into Why it matters (L72). |
| G7 | Misconception | fail (must-fix 1) | The belief is said out loud with "must" (L89), but its correction changes subject. The belief is about max effort; "OpenAI says persistent mode gives more time ..." never says what max effort really does (L120). The student called the line confusing. |
| G8 | No faith steps | fail (must-fix 3) | "It can cost more" gives no cause, though rows 8 and 8b give one. After "Max effort scored about sixty-seven percent." the "It" also reads as max effort. Other notes: "retry and test" is the spoken reason for the higher score, and the student repeated it, so the student's "why does more time win?" falls under the wish rule. "Astra helps most on work it can test" restates row 7's guidance, which is not a surprising result, so no credit is required. |
| G9 | Every line serves | fail (should-fix 2) | Line 1 has its kind words: "Codex agents" for the product, "Astra, OpenAI's model" for the model (L67, L115). Max effort is glossed. Cards match the voice. No sentence is over 20 words (longest 18). "Percent of what?": the line names the set it is scored on, and the source gives no other base ("scored 78.5% on a set of ..."), so this is not a fail. Should-fix 2: "work it can test" is never made concrete (the student: "code with tests?"). |
| G10 | True main idea | fail (must-fix 2) | The takeaway's second sentence puts its condition before the claim: "On OpenAI's hard math research problems, it beat max effort." This breaks L98 and G10's "each condition comes after the claim it limits". `lesson.md`'s L98 tick quotes only the first sentence. Everything else holds: "paid Codex agents" is kept whole (L66), and OpenAI is credited. A note, not a fail: OpenAI's post does not say the test ran in Codex. "persistent mode in paid Codex agents ... it beat" names the same mode, hedged by "OpenAI's", so it is acceptable. |
| G11 | Carry-over limits | fail (should-fix 1) | Both stop rows are said and drawn under "UNLIKE A CHEF:" (item 9) and "CAN COST MORE" (item 8). But item 6 draws max effort as "one long think and an answer at its end", and the story maps max effort to "one pour at the end". `research.md`'s premise check and narrowing 5 exclude this ("never 'max effort never tests' or 'thought once'"; row 14: Astra tests its changes at any setting). The student learned it: "max effort ... is one long think and then an answer". |
| G12 | Lessons | fail (must-fix 4; also L120 in 1, L98 in 2, L121 in 3) | L120, L98 and L121 are broken (see 1-3). L74/L122: the record holds a line that is not a command ("$ per-sentence word counts (split only on . ? !)"), and `research.md`'s stop 1 says it is drawn as "UNLIKE A CHEF: NOT EVERY JOB CAN BE TESTED", which is not `viewer.md` item 9's card. |
| G13 | A story everyone knows | pass | Chefs testing as they go (S1-S4) is everyday life. The before ("not once at the end") and the now ("test the food as they go") are both in the story's words, and the story comes back in line 5 and the takeaway. |

## Must-fix

### 1. The misconception's correction changes subject (G7, G3, G12/L120)
- **What** (must-fix): line 3 has "You'd think max effort, Astra's top thinking level, must be the most time it spends. OpenAI says persistent mode gives more time to retry and test." The belief's subject is max effort, but the correction's subject is persistent mode, so the line never says what max effort really does. This is L120's case: the student called the line confusing and listed it as a scroll-away moment.
- **Fix:** replace line 3 (26 words) with "You'd think max effort, Astra's top thinking level, must spend the most time. OpenAI says max effort spends less time than persistent mode, which retries and tests." (13 + 14 = 27 words, **net +1**). Both sentences use one verb, "spend", and "time" stays in so that "spends less" isn't heard as money next to the cost line.
  - Cards: item 5's bubble becomes "THE MOST TIME?". Item 6's words become "MAX EFFORT SPENDS LESS TIME" over the short bar and "RETRIES AND TESTS" over the long bar; "MORE TIME TO RETRY AND TEST" is no longer spoken there.
  - Files: re-paste Q1's key ("OpenAI says max effort spends less time than persistent mode, which retries and tests"; "hours to retry and test"; "Chefs test the food as they go, not once at the end."), the Misconception entry and the L63, L77, L89 and L120 ticks. Grep `lesson.md`, `beats.md`, `script.md`, `research.md` and `package.md` for "gives more time" and "most time it spends".
- **Rule:** Repeated: L120. The correcting sentence keeps the belief's subject and verb ("max effort must spend the most time" -> "max effort spends less time than ..."), never a new subject.

### 2. The takeaway's condition comes before its claim (G10, G12/L98, L66)
- **What** (must-fix): line 6's second sentence is "On OpenAI's hard math research problems, it beat max effort." The test's name, a condition, comes before the claim it limits, and the sentence's subject is "it". `lesson.md`'s L98 tick quotes only the first sentence.
- **Fix:** replace "On OpenAI's hard math research problems, it beat max effort." (10 words) with "Persistent mode beat max effort on OpenAI's hard math research problems." (11 words, **net +1**).
  - Card: item 10's amber line becomes "PERSISTENT MODE BEAT MAX EFFORT ON OPENAI'S HARD MATH RESEARCH PROBLEMS".
  - Files: update the condition list and the L66 and L98 ticks in `lesson.md`, and beats.md shot 17.
- **Rule:** Repeated: L98. Read every sentence of the takeaway, not only the first: each condition, a test's name too, comes after the claim it limits, and the sentence opens with its noun.

### 3. The cost limit line has no cause and opens with an ambiguous "It" (G8, G3, G12/L121)
- **What** (must-fix): line 5 opens with "It can cost more;". It never says what makes it cost more (rows 8 and 8b: more tokens on the extra tries), so the student took it on faith ("how much more?"). Right after "Max effort scored about sixty-seven percent.", the "It" can also be heard as max effort. L121: a limit line says what goes wrong and when it can happen.
- **Fix:** replace "It can cost more;" (4 words) with "Retrying can cost more;" (4 words, **net 0**). The line becomes "Retrying can cost more; unlike a chef, Astra helps most on work it can test." (15).
  - The fuller form, "Retrying for hours can cost more;", is +2 and does not fit with fixes 1 and 2. Use it only if the writer finds 2 more words to cut.
  - Card: item 8's chip becomes "RETRYING CAN COST MORE". Re-paste Q3's key and the L121 tick.
- **Rule:** Repeated: L121. A limit line names the cause of what goes wrong as its subject ("Retrying can cost more"), never a pronoun that can point back to the option named just before.

### 4. Bookkeeping not written from the current files (G12/L74, L122)
- **What** (must-fix): two records were not produced from the files they describe.
  - The `lesson.md` record holds "$ per-sentence word counts (split only on . ? !)". That is a label, not a command that ran, yet L117's tick ("see the record") rests on it.
  - `research.md`'s "Where the analogy stops" row 1 says it is drawn as "UNLIKE A CHEF: NOT EVERY JOB CAN BE TESTED", but `viewer.md` item 9 shows "UNLIKE A CHEF:" with "ASTRA HELPS MOST ON WORK IT CAN TEST".
- **Fix:** no spoken words (**net 0**).
  - Before the sweep, cut the old record (L122). Paste the real per-sentence command with its output, for example `python3 -I -c "import re;t=open('film/script.txt').read();[print(len(s.split()),s.strip()) for s in re.split(r'(?<=[.?!])\s+',t) if s.strip()]"`.
  - Run `grep -rinE` over the whole folder with one pattern per removed span: "gives more time", "most time it spends", "It can cost more", "it beat max effort", "Max effort scored".
  - Re-quote research.md's stop rows (and its mapping line, see should-fix 1) from `viewer.md`'s current cards.
  - Payment for fixes 1 and 2: in line 4, replace "Max effort scored about sixty-seven percent." (6 words) with "Max effort, about sixty-seven percent." (5 words, **net -1**). This matches item 7's card "MAX EFFORT: ABOUT 67%", and each number keeps its unit (L81). Re-copy it into Q2's key and Why it matters (L72).
- **Rule:** Repeated: L74. Every line of the sweep record is a command that ran, followed by its own output, and every record of a card in `research.md` or `lesson.md` is re-quoted from `viewer.md`.

Net words for all fixes: +1 (fix 1), +1 (fix 2), 0 (fix 3), -1 (fix 4's payment) = +1, so 131 words. That is inside 131.25 (125 + 5%).

## Should-fix

### 1. Max effort is drawn as "one long think", which the sources exclude (G11)
- **What** (should-fix): item 6 draws the MAX EFFORT bar as "one long think and an answer at its end". `research.md`/`beats.md` map max effort to the single pour ("one pour at the end = one long think"). But `research.md`'s own premise check and narrowing 5 say no source says max effort "thought once" or never tests (row 14: Astra tests the changes it makes at any setting). The student repeated it as a fact.
- **Fix:** no spoken words (**net 0**). In item 6, draw the MAX EFFORT bar with the same try-and-test marks as the persistent bar but fewer and shorter (one try, one test, then the answer), under "MAX EFFORT SPENDS LESS TIME" (fix 1's card). The contrast then becomes less time to retry and test (row 1), not "no tests". In `research.md`'s mapping line and `beats.md`, replace "one long think" with "less time to retry and test".
- **Rule:** Draw the before only as the sources word it: when the sources say "less time" (row 1), draw less of the same work, never a different kind of work (one long think) that no row states.

### 2. "Work it can test" is never made concrete (G9)
- **What** (should-fix): line 5 says "Astra helps most on work it can test". The student could not say what that is for a normal person ("code with tests?"), and the line felt rushed.
- **Fix:** no spoken words (**net 0**). In item 9, draw the testable job as a page of code whose tests run and tick, one by one, beside a page with no test to run (a grey question mark). Astra is OpenAI's model for coding, and row 7's example is "testing a solution against each constraint". Add no card words the voice doesn't say.
- **Rule:** When a limit line names a kind of work ("work it can test"), draw one concrete example of it with no new words.

## Checked and not failed (for the writer)
- "Percent of what?": the source unit is a score on the named set ("scored 78.5% on a set of difficult mathematical research problems"). "Solved" or "of the problems" would add a claim no row quotes, so no fix.
- The student's wishes about which plan, the price, the other thinking levels, who graded the problems and how much more it costs go beyond what 60 s can hold. They are not fails (overlaps paragraph); the plan list and "substantially more tokens" can go in the description.
