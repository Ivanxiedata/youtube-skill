gate: fail (1 must-fix, 2 should-fix)

# Content gate, round 3 (re-gate, the last round): gpt-6-3-astra-persistent-mode

Critic: a fresh agent that did not write the episode. Inputs: `lesson.md`, `viewer.md`, `research.md`, `film/script.txt`, `beats.md`, `package.md`, `gate_round1.md`, `gate_round2.md`, `gate_student3.md`, `mistakes.md`, and every open `check: gate` lesson in `docs/lessons.md`. To find the round-2 edits, I also read the writer's own edit commands in the run's trace (`$RUNNER_TEMP/gpt-6-3-astra-persistent-mode/trace.jsonl`).
Mode: re-gate. I re-checked every earlier fail and every changed line, and ran G1, G2, G3 and G10 in full. Anything new elsewhere is a should-fix unless it breaks G1, G2, G10 or an open `check: gate` lesson.

G0: pass. `viewer.md` holds only what the viewer hears and sees. Its spoken lines are the same as `film/script.txt`: I diffed the two with blank lines dropped and found no difference. There is no `style.md`, so this is style A.

Word budget: style A, about 120-125 words, at most 5% over (131.25). `wc -w < film/script.txt` = 131. Per line (`awk 'NF{print NF}'`): 17 12 27 23 15 27 10. Spoken words are the same as in round 2. Every fix below is **net 0** spoken words, so the script stays at 131.

The record checks out. I re-ran every command in `lesson.md`'s record and compared its output line by line, leaving out the record's own lines. Every output matches. The only differences: `gate_student3.md`, which was written after the sweep, and a trailing space from `tr`. No stale word is left anywhere in the folder: I also grepped the round-2 spans the record misses (must-fix 1), and outside the history files they have no hits.

## Student (verbatim, from gate_student3.md)

## 1 Main idea
A setting called persistent mode lets OpenAI's Astra keep retrying and testing its work for hours, and on hard math problems it scored better than Astra's top "max effort" thinking level.

## 2 What I learned
- Persistent mode: In paid Codex agents, you can switch on persistent mode and give Astra hours to try something, test it, and try again. The video compared it to a chef who tastes the soup as they cook instead of only salting it once at the end.
- Max effort is not the same thing: I'd have guessed the top thinking level spends the most time, but OpenAI says max effort spends less time than persistent mode. In the video, max effort was a short bar with one try and one test. Persistent mode was a long bar of try, fail, try, fail, try, pass.
- Results: On OpenAI's hard math research problems, with up to 24 hours each, persistent mode scored about 79% and max effort about 67%.
- Caveat: Retrying can cost more. Unlike a chef, Astra helps most on work it can test, like code that has tests to run. It helps less on work with nothing to check.

## 3 Gaps
- "Astra" and "Codex agents": I don't know what they are beyond "OpenAI's model" and "paid agents". Is Astra a model, and are Codex agents a product?
- "About seventy-nine percent" and "about sixty-seven percent": percent of what? Problems solved? A score out of what? The video doesn't say.
- "Hard math research problems": which ones, and who graded them? I had to take OpenAI's word for it. It's their own test, and "OpenAI says" is the only source.
- "Hours" and "up to twenty-four hours": did max effort get the same 24 hours? The video says max effort spends less time, so was the comparison fair?
- Why persistent mode scores higher: I'm told it retries and tests, but not how it knows a try failed, particularly on math.
- "Retrying can cost more": how much more? No number.
- "Work it can test": the line "Retrying can cost more; unlike a chef, Astra helps most on work it can test" is cramped. I'd scroll away or lose the thread there. It's also unclear how the chef differs, since the chef can taste anything.
- The line "You'd think max effort, Astra's top thinking level, must spend the most time. OpenAI says max effort spends less time than persistent mode, which retries and tests." is dense, with a lot of terms packed in.
- The recap ("So, what we learned...") repeats what I just heard, so I'd scroll away there. The same goes for the subscribe ask.
- The math result seems to conflict with the "work it can test" caveat: is math testable? Not explained.

## 4 Questions
1. Persistent mode makes Astra spend much more time on one request than max effort does, which spends less. Persistent mode uses that time to retry and test: try something, check it, try again if it fails. Chefs do the same by tasting the food as they cook, instead of only once at the end.
2. On OpenAI's hard math research problems, persistent mode scored about 79% against about 67% for max effort, so about 12 points better. Each problem got up to 24 hours.
3. Retrying can cost more, so it isn't free to use on every job. The chef comparison stops because a chef can taste anything, while Astra helps most on work it can test, such as code whose tests run. On work with nothing to test, it helps less.

## Status of earlier fails

| Round | Fail | Status | Evidence |
|---|---|---|---|
| 1 | M1 (G7, L120): the correction changed subject | fixed | Line 3: "You'd think max effort, Astra's top thinking level, must spend the most time. OpenAI says max effort spends less time than persistent mode, which retries and tests." The student restates it correctly in Q1. |
| 1 | M2 (G10, L98): the takeaway's condition came before its claim | fixed | "Persistent mode beat max effort on OpenAI's hard math research problems." Item 10's amber line matches it word for word. |
| 1 | M3 (G8, L121): "It can cost more" | fixed | "Retrying can cost more;". The student repeats it with its cause, and "how much more?" is a wish (row 8b gives no number). |
| 1 | M4 (G12, L74): the record held a label; the stop card was stale | fixed | The per-sentence count is now a Python command with its output. `research.md`'s stop 1 quotes item 9's cards. |
| 1 | S1 (G11): max effort drawn as "one long think" | fixed | Item 6 shows the short bar with one try and one test. The student: "max effort was a short bar with one try and one test". |
| 1 | S2 (G9): "work it can test" not concrete | fixed | Item 9 shows a page of code whose tests tick. The student: "like code that has tests to run". |
| 2 | M1 (G12, L74): the sweep grepped round 1's cuts inside longer phrases or in part | **fixed for round 1's cuts; repeated for round 2's** | The record now greps "scored" alone (`-w`) and round 1's spans whole ("must be the most time it spends", "OpenAI says persistent mode gives more time to retry and test", "On OpenAI's hard math research problems, it beat max effort", "NOT EVERY JOB CAN BE TESTED", "It can cost more", "Max effort scored about sixty-seven percent"). Each allowed hit is named by its exact phrase. But the record never greps whole the spans that round 2's own fixes removed from `viewer.md` item 5 and `package.md` description 1. That is must-fix 1. |
| 2 | S1 (G8): why the top level spends less time is never shown | **partly fixed** | Item 5 now has the slider at max with a separate PERSISTENT MODE switch beside it, still off. In item 6 the switch flips on (`beats.md` shots 6 and 9 match). Still missing from the round-2 fix: in item 6 the slider stays at max while the switch is on, so the two read as running together (row 13 says not both). `lesson.md`'s Q1 Picture line still lists items 3, 4, 6, without 5. `research.md`'s mapping still lacks rows 11 and 13. That is should-fix 1. |

## G1-G13

| # | Check | Verdict | Note |
|---|---|---|---|
| G1 | Main idea is an insight (full) | pass | "In paid Codex agents, giving Astra more time to retry and test can beat its top thinking level, max effort." 20 words (the record's `sed -n 4p lesson.md \| wc -w`). It is a belief, not a headline or a mechanism, and it is hedged with "can" (row 7). "top" glosses "max" (rows 1 and 11: "even at max effort", the slider); it is not a superlative claim. No absolute word. |
| G2 | Deepest true idea (full) | pass | The deeper candidates are rows 6 and 7 (what pays off is time spent checking attempts, and only where progress can be checked) and rows 8 and 8b (cost). The first is in the main idea ("to retry and test"); line 5 says the other two. Row 16 (the safety note) is a second idea, not a deeper one. No row supports a deeper idea that fits 60 s. |
| G3 | The student got it (full) | pass | The student's main idea matches `lesson.md`'s core: retrying and testing for hours beat max effort on hard math. "paid Codex agents" is in the student's notes. I re-ticked every key part against `film/script.txt`. Q1: "OpenAI says max effort spends less time than persistent mode, which retries and tests" (line 3) and "Chefs test the food as they go, not once at the end." (line 2). Q2: "given up to twenty-four hours each, persistent mode scored about seventy-nine percent" and "Max effort, about sixty-seven percent." (line 4). Q3: "Retrying can cost more" and "unlike a chef, Astra helps most on work it can test." (line 5). All are spoken, and no key holds a takeaway line. The student answers every part of all three. Faith marks: "I had to take OpenAI's word" is about a claim already credited to OpenAI ("OpenAI's hard math research problems"), so it is a wish. "not how it knows a try failed" comes after the student repeats the spoken reason (retries and tests), so the wish rule wins. "Percent of what?" is the source's own unit, a score on the named set (row 5), as rounds 1 and 2 found. |
| G4 | Questions worth asking | pass | Q1 is how, with the chefs' part. Q2 is how much (L118). Q3 is why, plus where the story stops. Each question asks for every part of its key, and the keys are pasted from spoken lines. |
| G5 | Shown, not asserted | pass | Changed items 5 and 6 keep the contrast: a short bar (one try, one test) against a long bar (two crossed tests, then a ticked one). |
| G6 | Why it matters | pass | Lines 1 and 4, word for word. |
| G7 | Misconception | pass | The belief is said with "must" and corrected in the next sentence with the same subject and verb (L89, L120). |
| G8 | No faith steps | pass | No spoken line changed. The changed pictures add no claim. |
| G9 | Every line serves | pass (should-fix 2) | The changed cards use the voice's words: "MAX EFFORT: ASTRA'S TOP THINKING LEVEL", "PERSISTENT MODE". `package.md` description 1 now copies line 3's words ("OpenAI says max effort spends less time than persistent mode, which lets Astra, OpenAI's model, retry and test for hours"), so L76's description rule holds. The longest sentence is 18 words. Scroll-away moments in the body: the student names 3 (line 3, line 5 and the recap; the subscribe ask is exempt). That is more than 2, so should-fix 2. |
| G10 | True main idea (full) | pass | Takeaway: "like the chefs, persistent mode in paid Codex agents retries and tests. Persistent mode beat max effort on OpenAI's hard math research problems." It keeps line 1's whole condition ("in paid Codex agents", L66), and each condition comes after the claim it limits (L98). It credits OpenAI's test. "beat" is the past tense of a test result. It closes on the scoreboard in the same unit (item 10). `lesson.md`'s condition list holds only those two conditions. No word claims more than rows 1, 2, 5, 7 and 9. |
| G11 | Carry-over limits | pass (should-fix 1) | Both stops are said and drawn (items 8 and 9). New in items 5 and 6: the slider stays at max while the switch flips on, which implies both settings at once; row 13 says it is one or the other per request. |
| G12 | Lessons | **fail (must-fix 1)** | L74: the Lesson check entry says "each removed word alone (-w) and each removed span whole". The record does this for round 1's cuts but not for round 2's (see must-fix 1). I re-ticked every other entry against the current script and `viewer.md`: the quotes are current, the counts all say "see the record", the round label is "gate round 3", and the L108 entry holds no typed count. |
| G13 | A story everyone knows | pass | Chefs test the food as they go (S1-S4). The before and the now are in the story's words, and the story returns in line 5 and in the takeaway. |

## Must-fix

### 1. The sweep never greps round 2's own removed spans whole (G12, L74)
- **What** (must-fix): round 2's fixes reworded two lines. `viewer.md` item 5 lost "with a dial on its chest turned all the way up to". `package.md` description 1 lost "it gives Astra, OpenAI's model, more time than max effort to retry and test its work". The record greps only "dial" and "gives". The other removed words ("chest", "its work") are never grepped alone, and neither removed span is grepped whole. So the L74 entry's claim ("each removed word alone (-w) and each removed span whole") is wrong, and a wrong entry counts as the lesson it claims to meet, broken. L74 (2026-12-12): "the sweep greps each removed word or span alone". L74 (2026-12-13): "the removed span of every reordered line is grepped whole". This is bookkeeping only: I ran these greps, and outside the history files they have no hits.
- **Fix** (**net 0** spoken words): cut the old record block from `lesson.md` first (L122). Add these patterns to the sweep, each its own `grep -rinE` (`-rinwE` for single words) over the whole folder:
  - Whole spans: `"with a dial on its chest turned all the way up to"` and `"it gives Astra, OpenAI's model, more time than max effort to retry and test its work"`.
  - Single words: `"chest"`.
  - Phrases, alone: `"its work"`.

  Re-run the sweep and paste it whole. Add `gate_student3.md` to the history files in the allowed-hits list. Then add one line per new phrase, written from the output. Today the only hit outside the history files is "max effort never tested its work" (`research.md` premise check, a "Not claimed" note), so that is the one exact phrase to name. Name only phrases the output actually shows. In the L74 entry, name round 2's cut spans as well as round 1's.
- **Rule:** Repeated: L74. Every fix round adds its own removed spans to the sweep, from `viewer.md`, `beats.md` and `package.md` too, not only from the script. Each span goes in whole, and each removed word goes in alone.

## Should-fix

### 1. The slider stays at max while persistent mode is on (G11, round-2 S1 left unfinished)
- **What** (should-fix): item 6 flips the PERSISTENT MODE switch on but leaves the slider at "MAX EFFORT", so the picture says both run at once. Row 13: "You can use a fixed reasoning effort or persistent reasoning, but not both in the same request." `beats.md` shot 6 cites row 13 but does not draw it. The round-2 fix's bookkeeping is also missing: `lesson.md`'s Q1 Picture line has no item 5, and `research.md`'s mapping has no rows 11 and 13.
- **Fix** (**net 0** spoken words, no new card words): in `viewer.md` item 6, add "and the slider beside it greys out" after "flips on as the long bar starts", and make the same change in `beats.md` shot 9. In `lesson.md` Q1's Picture line, add "5 (the slider at MAX EFFORT, the PERSISTENT MODE switch beside it, off)" and change "[rows 1, 6, 9; S2, S3]" to "[rows 1, 6, 9, 11, 13; S2, S3]". In `research.md`'s Mapping line, add "; max effort is the top of the slider and persistent mode a separate switch beside it, one or the other per request (rows 11, 13)". Then grep the folder for the replaced phrase "flips on as the long bar starts," and re-run the sweep.
- **Rule:** When the before and the now are two settings a request picks between, draw the off one switching off as the other switches on.

### 2. Three scroll-away moments in the body (G9)
- **What** (should-fix): the student would scroll away at line 3 ("dense"), line 5 ("cramped ... I'd lose the thread") and the recap. That is 3 in the body; the limit is 2. Line 5 crams two limits into one sentence with a semicolon. Round 2's student flagged the same line.
- **Fix** (**net 0** spoken words): line 5 "Retrying can cost more; unlike a chef, Astra helps most on work it can test." (15) becomes "Retrying can cost more. Unlike a chef, Astra helps most on work it can test." (15), with a pause at the full stop. Make the same edit in `film/script.txt`, `viewer.md` and `script.md`. Re-paste Q3's key ("Unlike a chef, Astra helps most on work it can test."), the L121 and Q3 Picture quotes, and the record's per-sentence output (two sentences of 4 and 11). Grep the folder for the removed span "more; unlike". `beats.md`'s word table does not change (15). Line 3 can't be shortened without cutting a gloss that L67 needs, so it stays.
- **Rule:** none (a split at a semicolon is already L117's spirit; this case has no new general rule).

## Checked and not failed (for the writer)
- "Percent of what?" The source's unit is a score on the named set ("scored 78.5% on a set of difficult mathematical research problems", row 5). "solved" would claim something no row says, and a card word the voice doesn't say would break L76. Rounds 1 and 2 reached the same verdict.
- "Did max effort get the same 24 hours?" Row 5 gives the 24 hours to persistent mode only, and line 4 puts "given up to twenty-four hours each" in the persistent-mode sentence. That is accurate.
- "Is math testable?" No row says how Astra checks math. Row 2 says only that it questions its assumptions and learns from each attempt. Any line here would go past the sources, and the video never claims math is testable, so this is a wish, not a G10 fail.
- "Astra", "Codex agents": line 1 carries both kind words (L67, L115). More detail is a wish.
- `package.md` description 1 (reworded) traces to rows 1, 2 and 9, and keeps "in paid Codex agents".
