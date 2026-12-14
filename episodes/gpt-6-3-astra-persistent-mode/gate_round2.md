gate: fail (1 must-fix, 1 should-fix)

# Content gate, round 2 (re-gate): gpt-6-3-astra-persistent-mode

Critic: a fresh agent that did not write the episode. Inputs: `lesson.md`, `viewer.md`, `research.md`, `film/script.txt`, `beats.md`, `package.md`, `script.md`, `gate_round1.md`, `gate_student2.md`, `mistakes.md`, every open `check: gate` lesson in `docs/lessons.md`.
Mode: re-gate. Every round-1 fail and every changed line re-checked; G1, G2, G3 and G10 run in full; anything new elsewhere is a should-fix unless it breaks G1, G2, G10 or an open `check: gate` lesson.

G0: pass. `viewer.md` holds only the spoken script and what is seen; its spoken lines equal `film/script.txt` (`diff` of the two, blank lines dropped: no difference). `script.md` says the same words with digits.

Word budget: style A (no `style.md`), about 120-125, at most 5% over = 131.25. `wc -w < film/script.txt` = 131; per line (`awk 'NF{print NF}'`) 17 12 27 23 15 27 10. Inside. The fixes below are all net 0 spoken words.

## Student (verbatim, from gate_student2.md)

## 1 Main idea
A new "persistent mode" lets OpenAI's Astra keep retrying and testing its own work for hours, and on hard math problems that beat its "max effort" setting.

## 2 What I learned
- Persistent mode: In paid Codex agents you can switch on a mode where Astra, OpenAI's model, gets hours to try something, test it, and try again. The video showed a robot with a switch, a retry/test loop and a clock reading "hours".
- Chefs: Good chefs taste as they cook (stir, taste, add salt, taste again) instead of pouring all the salt at the end and hoping. Persistent mode works the same way, testing along the way.
- Max effort vs persistent: Max effort is Astra's top thinking level, and you'd expect it to take the longest. OpenAI says it actually takes less time than persistent mode, which spends the time on retries and tests. The time bars showed one try and one test versus a long bar of try, fail, try, fail, try, pass.
- Numbers: On OpenAI's hard math research problems, with up to 24 hours each, persistent mode scored about 79% and max effort about 67%.
- Caveat: Retrying can cost more, and unlike a chef, Astra helps most on work it can test, like code with tests, not work with nothing to check.

## 3 Gaps
- "about seventy-nine percent" and "sixty-seven percent": percent of what? Problems solved? Not said clearly.
- "Hard math research problems": which ones, how many, who chose them? Taken on faith. It's OpenAI's own test, so I take their word.
- "Persistent mode in paid Codex agents": what is Codex, what is an agent, which paid plan? Never explained.
- "Astra": I don't know what it is beyond "OpenAI's model". Nothing says how it differs from other models.
- "Max effort spends less time": why would the top setting take less time? Stated, not explained.
- "Hours" and "twenty-four hours": is persistent mode usually hours, and was the max effort run also given 24 hours? Unclear.
- "Retrying can cost more": more than what, how much? No number.
- "Work it can test": I'd want an everyday example beyond a vague "code". The no-test case was only a grey question mark.
- The chef comparison line "unlike a chef" is rushed; I'd scroll away around "Retrying can cost more; unlike a chef, Astra helps most on work it can test," because it packs three ideas into one line.
- The recap "So, what we learned..." repeats earlier lines, and I'd scroll away there.
- The subscribe pitch at the end, "Want more? Subscribe..."

## 4 Questions
1. Persistent mode makes Astra spend much more time on one request than max effort does. Max effort spends less time. It spends that time on retrying and testing its own work, trying, checking, and trying again. Chefs do the same by tasting as they cook, rather than once at the end.
2. Persistent mode scored about 79% and max effort about 67%, so roughly 12 percentage points better. Each problem got up to 24 hours.
3. Retrying can cost more, so it may not be worth it for every job. The chef comparison stops at testing: a chef can always taste the food, but Astra helps most on work it can test, such as code that has tests, and less on work with nothing to check.

## Status of round 1's fails

| Round 1 | Status | Evidence |
|---|---|---|
| M1 (G7, G3, L120): correction changed subject | **fixed** | Line 3: "You'd think max effort, Astra's top thinking level, must spend the most time. OpenAI says max effort spends less time than persistent mode, which retries and tests." Same subject and verb ("max effort ... spend"). Item 5 "THE MOST TIME?", item 6 "MAX EFFORT SPENDS LESS TIME" / "RETRIES AND TESTS". The student now restates it correctly ("OpenAI says it actually takes less time than persistent mode, which spends the time on retries and tests") and no longer calls line 3 a scroll-away. |
| M2 (G10, L98): takeaway condition before its claim | **fixed** | "Persistent mode beat max effort on OpenAI's hard math research problems." Opens with its noun; the test's name follows the claim. Item 10's amber line matches word for word; `lesson.md`'s condition list and L66/L98 ticks quote it. |
| M3 (G8, G3, L121): "It can cost more" | **fixed** | "Retrying can cost more;" names its cause as the subject (rows 8, 8b); item 8 "RETRYING CAN COST MORE". The student no longer marks it taken on faith; "how much?" is a wish (the sources give no number beyond "substantially more tokens", row 8b). |
| M4 (G12, L74): record held a label; research.md's stop card stale | **partly fixed** | The per-sentence count is now a command with its output, and `research.md`'s stops quote `viewer.md` items 8 and 9 exactly. But the new sweep breaks other parts of L74's written rule: see must-fix 1. |
| S1 (G11): max effort drawn as "one long think" | **fixed** | Item 6: "a short bar with one try and one test, then an answer". `research.md` mapping and `beats.md` say "less time to retry and test". The student describes it as "one try and one test versus a long bar of try, fail, ...". |
| S2 (G9): "work it can test" not concrete | **fixed** | Item 9: a page of code whose tests tick beside a page with no test (question mark). The student: "like code with tests". |

## G1-G13

| # | Check | Verdict | Note |
|---|---|---|---|
| G1 | Main idea is an insight (full) | pass | "In paid Codex agents, giving Astra more time to retry and test can beat its top thinking level, max effort." 20 words (`sed -n 4p lesson.md \| wc -w`). A belief, hedged with "can"; "top" glosses "max" (row 11's slider), not a superlative claim; no absolute word. |
| G2 | Deepest true idea (full) | pass | The deeper candidates are rows 6-7 (time spent checking attempts, not just thinking harder, is what pays, and only where work can be checked) and rows 8/8b (cost). Both are in the main idea ("to retry and test") and line 5. No row supports a deeper idea that fits 60 s. |
| G3 | The student got it (full) | pass | Main idea matches `lesson.md`'s. Every key part re-ticked against `film/script.txt`: Q1 "OpenAI says max effort spends less time than persistent mode, which retries and tests" (line 3) and "Chefs test the food as they go, not once at the end." (line 2); Q2 "given up to twenty-four hours each, persistent mode scored about seventy-nine percent" and "Max effort, about sixty-seven percent." (line 4); Q3 "Retrying can cost more" and "unlike a chef, Astra helps most on work it can test." (line 5). All spoken; no key holds a takeaway line. The student answers all three, every part. Faith marks: "hard math research problems ... I take their word" is the test's fairness, credited to OpenAI (a wish). "Max effort spends less time: why ...? Stated, not explained" is about Q1's key, but the student repeats the spoken reason ("spends the time on retries and tests") and asks how the product is built, so the wish rule wins; the picture can still answer it (should-fix 1). "Percent of what?": the source's unit is a score on the named set (row 5), as round 1 found. |
| G4 | Questions worth asking | pass | Q1 how plus the chefs' part, Q2 how much (L118), Q3 why plus where the story stops. Each asks for every part of its key; keys pasted from spoken lines. |
| G5 | Shown, not asserted | pass | Q1: items 3/4 (ticks vs one crossed pour) and 6 (short bar, one try and one test, vs long bar of crossed and ticked tests). Q2: item 7. Q3: items 8 and 9. |
| G6 | Why it matters | pass | Word for word from line 1 ("lets you give Astra, OpenAI's model, hours to retry and test") and line 4 (both sentences, with the new "Max effort, about sixty-seven percent."). |
| G7 | Misconception | pass | Belief with "must", said and corrected in the next sentence with the same subject and verb (L63, L89, L120). Not wider than its correction (time). |
| G8 | No faith steps | pass (should-fix 1 is a picture) | Changed lines: line 3's surprising claim is credited ("OpenAI says") and gives its cause ("which retries and tests"); line 5's cost names its cause ("Retrying"); the takeaway's result names the maker's test. |
| G9 | Every line serves | pass | Changed lines and cards re-read against the voice: items 5, 6, 8, 9, 10 use only the voice's words; "max effort" glossed in line 3; longest sentence 18 words (the record's per-sentence command); "test" is the one verb for chefs and Astra (L76); `package.md` description 2 took "retrying can cost more". Student scroll-aways in the body: line 5 and the recap (2, not more than 2); the close is exempt. |
| G10 | True main idea (full) | pass | Takeaway: "like the chefs, persistent mode in paid Codex agents retries and tests. Persistent mode beat max effort on OpenAI's hard math research problems." Keeps line 1's whole condition ("in paid Codex agents", L66), credits OpenAI's test after the claim (L98), and closes on the scoreboard picture it restates (item 10's mini scoreboard, same unit). "beat" is the past of the test's result, not max effort's own past (L100). The main idea hedges with "can" (row 7: not every task); its condition "In paid Codex agents" is the plan's, not added in a fix. No word claims more than rows 1, 2, 5, 7, 9. |
| G11 | Carry-over limits | pass | Stop 1 said (line 5) and drawn under "UNLIKE A CHEF:" (item 9); stop 2 said and drawn (item 8). Round 1's S1 is fixed. |
| G12 | Lessons | **fail (must-fix 1)** | L74's written sweep rules are broken by the new record; see must-fix 1. All other Lesson check entries re-ticked against the current script: quotes are current, the L108 entry carries no typed count, every count says "see the record", the round label is "gate round 2". |
| G13 | A story everyone knows | pass | Chefs test the food as they go (S1-S4); before and now in the story's words; the story returns in line 5 and the takeaway. |

## Must-fix

### 1. The sweep record does not grep what L74 says (G12/L74)
- **What** (must-fix): the record in `lesson.md` (round 2) breaks three of L74's written sweep rules (G12 rows "repeated 2026-12-12" and "2026-12-13"), although no stale word is actually left in the episode. I ran the whole-span greps below over the folder, and outside the history files (gate*, mistakes.md) the only hit is the main idea's phrase. So this is bookkeeping only. Round 1's fix text itself suggested the short patterns, so the writer followed it; the rule still applies.
  1. The word payment "scored" (round 1, line 4) is grepped only inside a longer phrase, `grep -rinE "Max effort scored"`. L74 (2026-12-12): "the sweep greps each removed word or span alone, never inside a longer phrase".
  2. The reworded lines' removed spans are grepped only in part: "it beat max effort" for the reordered takeaway sentence "On OpenAI's hard math research problems, it beat max effort"; "gives more time" for "OpenAI says persistent mode gives more time to retry and test"; "most time it spends" for "must be the most time it spends". L74 (2026-12-13): "the removed span of every reordered line is grepped whole".
  3. The removed card "NOT EVERY JOB CAN BE TESTED" is grepped as "NOT EVERY JOB". That pattern hits `lesson.md:35` and `:39` ("why not every job"), and the "Allowed hits" note names the wrong place for them ("lesson.md's Q3 ... not use persistent mode for every job"; Q3 is not a hit). L74 (2026-12-11): in `lesson.md`, only the record's own lines are allowed hits, so an exemption must name the exact phrase it allows (L74 2026-12-02).
- **Fix** (**net 0** spoken words): cut the old record block from `lesson.md` first (L122). Then run one `grep -rinE` over the whole folder per pattern and paste each command with its output. The patterns:
  - `"scored"` alone. Every hit is fine: persistent mode's score, source quotes and the description. Say so in one line, per phrase.
  - Whole removed spans: `"On OpenAI's hard math research problems, it beat max effort"`, `"OpenAI says persistent mode gives more time to retry and test"`, `"must be the most time it spends"`, `"NOT EVERY JOB CAN BE TESTED"`, `"MORE TIME TO RETRY AND TEST"`, `"It can cost more"`.

  Rewrite the allowed-hits line from the output, one phrase each: the history files, `package.md`'s rejected title 5, and the main idea's "more time to retry and test" (`lesson.md:4`, the plan's belief, not a quote). Then re-paste the record with round label "gate round 2 fixes".
- **Rule:** Repeated: L74. Grep the payment word alone and each removed span whole, even when the critic's fix text names a shorter pattern; write every allowed hit as the exact phrase and line the output shows.

## Should-fix

### 1. Why the top thinking level spends less time is never shown (G8, should-fix)
- **What:** the student: "'Max effort spends less time': why would the top setting take less time? Stated, not explained." The spoken reason ("which retries and tests") was repeated correctly, so the wish rule keeps this from being a must-fix. But the sources give the plain reason, and a picture can carry it for free. Max effort is the top of the thinking-level slider; persistent mode is a separate switch next to that slider (row 11: "select the infinity button (∞) next to the reasoning slider"), and a request uses one or the other (row 13: "a fixed reasoning effort or persistent reasoning, but not both").
- **Fix** (**net 0** spoken words): in item 5, draw max effort as a slider pushed to its top stop, not as an open-ended dial, with the PERSISTENT MODE switch from item 2 beside the slider, still off. In item 6, as "OpenAI says ..." is spoken, the switch flips on and the slider greys out while the long bar grows. Add no card words. In `lesson.md`, add item 5 to Q1's Picture line. In `research.md`, add rows 11 and 13 to the mapping.
- **Rule:** When the misconception is "the top setting must do the most", draw where the new mode sits next to that setting (a separate switch past the slider), using the maker's own interface row, with no new words.

## Checked and not failed (for the writer)
- "Retrying can cost more: more than what, how much?" The other side ("than without retrying") is in its subject. The only source amount is "substantially more tokens" (row 8b), which is fine for the description. Words are at 131 of 131.25, so "Retrying for hours can cost more" (+2) has no room.
- "Was the max effort run also given 24 hours?" Row 5 gives the 24 hours to persistent mode only ("Given up to 24 hours per problem, ... in persistent mode scored 78.5% ..., up from 67.3% at max effort"). Line 4 matches that: "given up to twenty-four hours each" sits in the persistent-mode sentence.
- Codex, agents, plans, and how Astra differs from other models: wishes beyond 60 s. Line 1 carries the kind words (L67, L115).
- `package.md` description 1, "it gives Astra ... more time than max effort to retry and test", uses line 1's verb "give" and row 1's comparison. It is not a stale swap of line 3.
- `beats.md` shot 8 lists an "OPENAI SAYS" card that `viewer.md` item 6 does not have. The voice says "OpenAI says", so either is allowed. Keep the film to `viewer.md`.
