# Mistakes: gemini-tasks-free

| when (min into the run) | step | what went wrong | cause | minutes lost | lesson it broke (L-id) or new |
|---|---|---|---|---|---|
| 8 | research | Two story pages (California BAR, FTC auto-repair) returned an error or 404; found the rule on a California court's page instead | guessed URLs before searching | 2 | L51 |
| 20 | script | Hook drafts 1-3 scored 55-71 before one reached 72; the first two drafts were 21 and 22 words | drafted before checking all four scorer groups and the 20-word cap together | 4 | L33, L46 |
| 25 | script | First body draft 157, then 136, 126 words before 123 | drafted the whole body before the per-beat table | 4 | L21 |
| 35 | gate | Round 1 must-fix M1: hook stated Google's design ("built to stop") with no maker, and "Gemini" had no kind word/maker in line 1 | wrote "your free errand mode" for address score, dropping the maker | 3 | L69, L67 (G8, G9, G12) |
| 35 | gate | Round 1 must-fix M2: "Task mode cost a subscription." read as contradicting "free"; Q2 key had a price part Q2 never asked for | before line about price had no time word; question not widened to its key | 3 | L60, L77 (G3, G4) |
| 35 | gate | Round 1 must-fix M3: "built to stop" hedge without its documented other case (pre-approval, row 7) | dropped "or pre-approval" from row 7 to save words | 2 | L67 (G9, G11) |
| 35 | gate | Round 1 should-fix S1: "Chat mode was that manual" past tense for a mode that still exists | past tense used for the before scene | 1 | new: present tense for what still exists |
| 35 | gate | Round 1 should-fix S2: misconception "doing means deciding" broader than its correction (paying only) | worded the belief wider than the fix | 1 | L89 |
| 45 | gate | Round 2 must-fix M1: line 1 got the maker ("Google's") but Gemini still had no kind word ("app"); lesson.md's L67 entry marked it met | applied half of round 1's M1 and ticked the lesson check without re-reading the fix | 2 | L67 (G9, G12), repeated |
| 45 | gate | Round 2 must-fix M2: Q3's key held the garage's call but Q3 never asked for it | widened Q2 for its story part in round 1 but not Q3 | 1 | L60 (G4), repeated |
| 45 | gate | Round 2 must-fix M3: lesson.md Picture lines quoted old labels ("PAID SUBSCRIBERS ONLY", "WAITS FOR YOUR YES") after viewer.md changed them | re-ticked keys and Lesson check but not Picture lines | 1 | L74 (G12), repeated |
| 45 | gate | Round 2 should-fix S1: "pre-approval" never explained | added a source word without a gloss | 1 | L67 |
| 55 | gate | Round 3 should-fix S1: line 1 "built to stop before paying for your yes" heard as paying for a yes; reordered to "stop for your yes before paying" | word order put "paying" next to "for your yes" | 1 | new: read each line for a second meaning |
| 62 | claims | claims.md row 2/20 narrower: "free in six countries" (hook, label, title) where Google says "rolling out free of charge" | took Android Authority's "now free" wording for Google's | 2 | L26, repeated |
| 62 | claims | claims.md row 3 narrower: "free errand mode" — no source says "errand"; reads as a feature name | gate's kind word chosen without a source word | 1 | L26 |
| 62 | claims | claims.md row 8 narrower: "Chat mode is that manual", "CHAT MODE: IT ANSWERS" — no source calls Chat a mode; "simply answers" is about Gemini before Tasks | wrote the toggle side as a mode name | 1 | L26 |
| 62 | claims | claims.md row 10 narrower: "OUR EXAMPLE" not stated under the meter in shots 10, 15, 18 | listed the label only at the meter's first shot | 1 | L26, repeated |
| 62 | claims | claims.md row 13 narrower: "must call you" where the court page says "must contact you" | paraphrased the story's quoted row | 1 | L26, repeated |
| 62 | claims | claims.md row 15 narrower: "fills the checkout itself" where Google says "helped me check out" / "stages the checkout" (Google Pay checkout U.S. only) | stretched the example's verb | 1 | L26 |
| 62 | claims | claims.md row 16 narrower: chip "WAITS FOR YOUR YES OR PRE-APPROVAL" drops "designed to" | condition only in the voice, not on the card | 1 | L26, repeated |
| 62 | claims | claims.md row 18 narrower: takeaway "one yes before paying, Google says" states the design as fact | takeaway dropped "built to" | 1 | L66, L26 |
| 62 | script | Draft voice line 1 ran 8.17 s (limit 7.5 s) at 20 words | gate fixes kept line 1 at the 20-word cap; 20 words with commas ran 2.45 words/s | 2 | L46, repeated |
| 75 | claims | Spoken takeaway "three steps yours" stated our example's number without "our" (both claim checkers passed it) | the card carried OUR EXAMPLE, the voice did not | 1 | L26, repeated |
| 80 | make | Build 1 audit ISSUES 168: hero.r out of reach by up to 38.8 (shot idx13 phone hold), robot.l by up to 8.1 (idx15), robot.r by up to 76.8 (idx16 thought bubble); my reach() warnings only ran at draw time, and the measure script ran before those shots were sampled for the arm | hand targets chosen by eye before measuring rig distance from the shoulder | 3 | L52 (repeated) |
| 83 | make | Build 2 (--shots 13 15 16) after the reach fixes: ISSUES 0 | fix round for the 3 shots above | 1 | L86 |
| 90 | make | Build 3 (--shots 6 8 12 16): a car tail light in red-ish #C94F4F (L88) and the robot in the thought bubble faded with globalAlpha (L44), both caught in the maker's own sweep; ISSUES 0 | prop colour copied from memory; the bubble group faded with its panel | 2 | L88, L44 (repeated) |
| 70 | make | First tts gap script bug: the beat-gap padding read already-shifted line ends (gaps 1.85, 2.75, 4.55 s), so the voice was re-run (cached parts) and slow-lines.py re-applied | scratch script compared a shifted end with an unshifted start | 2 | L94 |
| 75 | make | Chip names (Impact, falls back to a wider face here) overlapped the state text in the first stills ("COMPAREOU"): nameW typed from an estimate | measured widths were not used for the chip's text start | 1 | L22 (repeated) |
| 125 | judge | Round 1 must-fix 1: "errand" (ruled out, claims.md row 3) left in upload.json line 1, brief.json, package.md, beats.md, and lesson.md's L74 list quoted every ruled-out phrase | the claim-fix sweep grepped "free errand mode", not the stem "errand", and missed the support files | 5 | L17, L26, repeated |
| 125 | judge | Round 1 must-fix 2: "call"/"must call" (claims.md row 13: "must contact") left in research.md item 8 and analogy line, lesson.md Q3 and story | swept "must call" only, not the stem "call" | 3 | L17, repeated |
| 125 | judge | Round 1 must-fix 3: "fills the checkout itself" (claims.md row 15) left in research.md "Our example" | research.md not swept after the claim fix | 1 | L17, L26, repeated |
| 125 | judge | Round 1 must-fix 4: description line 2 "routine steps can be set to Always allow" dropped Google's condition "you already trust" (also brief.json) | shortened the quoted sentence | 2 | L17, repeated |
| 125 | judge | Round 1 should-fix: hook score 54 (below 72) | gate kind word + claim fixes + 7.5 s cap | 0 | L33 (left open, progress.md Decisions) |
| 125 | judge | Round 1 should-fix: turn "Here's how, with a car repair." starts at 11.2 s, not by about 10 s | line 2 holds "Once paid-only, ... six countries" before the turn | 0 | L46 (left open: a re-voice and rebuild for a should-fix) |
| 125 | judge | Round 1 should-fix: bare "WAITS" badge on BUY in shot 3 vs claims.md row 16 | the hook shot's badge was not re-read after the claim fix | 0 | L26 (left open: picture change; noted) |
| 140 | judge | Re-judge must-fix 1: research.md "Our example" and brief.json one_line said "gets the checkout ready" without "the Google Pay checkout is U.S. only for now" (round 1 M3 half fixed) | fixed the phrase, not the condition the fix text named | 2 | L17, L26, repeated |
| 140 | judge | Re-judge must-fix 2: package.md rejected-title rows 1, 6, 7 and a Top-3 row kept ruled-out wording ("mode", "Free for 6 Countries") with no note | noted only the rows the round-1 judge quoted | 1 | L17, L26, repeated |
| 140 | judge | Re-judge should-fix carried: hook 54 (L33), turn at 11.2 s (L46) | words fixed earlier for the gate, claims and the 7.5 s cap | 0 | L33, L46 |
| 141 | judge | The one fix round was used up, so the episode ends "not ready: 2 must-fix"; both re-judge rows were fixed in the text afterwards (research.md, brief.json, package.md) but not re-judged | support-file sweep in round 1 checked phrases, not every condition of the fix text | 0 | L17 |
