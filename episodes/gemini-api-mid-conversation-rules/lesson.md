# Lesson: gemini-api-mid-conversation-rules

Main idea (one sentence, at most about 25 words: what the viewer will think differently; not the headline, not the mechanism):
In the Gemini API, in preview, a rule added at the end, like an amendment, leaves the start whole, so earlier turns aren't reread.

Why it matters (to the viewer or the field, with the research.md row; every part spoken, L72):
"Until now, you had to weave that into the opening rules: the start changes, so forty turns get reread: more cost, more waiting" (rows 4, 5, 10); "Now, in preview, your system input step adds the rule at the end, like an amendment. The start stays whole: earlier turns aren't reread. Google says the rule keeps full weight." (rows 1, 7, 8, 9).

Misconception it corrects:
"A rule change halfway through must be woven into the agent's opening rules, so the turns before it must be reread." Said (as the before): "Until now, you had to weave that into the opening rules: the start changes, so forty turns get reread". Corrected in the next line: "Now, in preview, your system input step adds the rule at the end, like an amendment. The start stays whole: earlier turns aren't reread." Worded as the step the main idea changes (where the rule goes), with "must" in the belief and "had to" in the voice (L89, G7; gate round 1 M2); no wider than the correction (the reread).

The 3 questions a viewer can answer afterwards (how / why / what changes, never "what happened"), each with its full answer and the picture that shows it working:
1. Q: Until now, why did a rule change mid-conversation mean a reread, what did that cost, and what did Congress do with amendments rather than weave them in? / A: "Until now, you had to weave that into the opening rules: the start changes, so forty turns get reread: more cost, more waiting"; "Congress put amendments at the end, not woven in" / Picture: viewer.md items 6 (the sheet crossed out in the middle of the text, "NOT WOVEN IN", beside "AT THE END"), 9-11 (the rule inside the amber opening block, "THE START CHANGES", the scan lighting all 40 bubbles, the meter 0 -> 40, "MORE COST", "MORE WAITING"). [rows 4, 5, 10; S1-S4, S6]
2. Q: How does your system input step change where the rule goes and what gets reread, and how is that like an amendment? / A: "your system input step adds the rule at the end, like an amendment. The start stays whole: earlier turns aren't reread."; like the amendments: "the original stays whole" / Picture: items 12-14 (the step card attached after turn 40, the parchment with its amendment, "THE START STAYS WHOLE", the meter staying at 0, "EARLIER TURNS AREN'T REREAD") against items 9-10 (the meter at 40). [rows 7, 9, 10; S2, S4]
3. Q: How much does the rule count when it is added at the end, and who says so? / A: "Google says the rule keeps full weight." / Picture: item 15 (the step card and the "OPENING RULES" block with the same teal border and the same wax seal, "GOOGLE SAYS THE RULE KEEPS FULL WEIGHT"). [row 8]

The counted example: our example, a support agent's chat at turn 40 when refunds pause (row 14 is Google's own refunds example; 40 is ours, row 3 says "dozens, if not hundreds, of turns"); the meter "TURNS REREAD · OUR EXAMPLE" goes 0 -> 40 in the before (item 10) and stays at 0 in the now (items 14, 16); both recalled in WHAT WE LEARNED (items 17-18). "OUR EXAMPLE" is drawn with the meter every time.

The story (S1-S6): Madison wanted each amendment woven into the Constitution's text (S1); Sherman argued the original "ought to remain entire" (S2); Congress put the amendments at the end (S4, S6) = the rule added at the end in a system input step; the original stays whole = the start stays whole, so earlier turns aren't reread.
Where it stops (`research.md`): 1. for the Constitution the gain of an untouched original was keeping it whole, not a saved reread; drawn as the difference "UNLIKE THE CONSTITUTION:" over "EARLIER TURNS AREN'T REREAD", the chat beside the parchment with the meter at 0 and the parchment with none (viewer.md item 16).

What we leave out on purpose (and why):
- The user-message workaround (row 6): a second before; its contrast is kept as "Google says the rule keeps full weight" (row 8). In the description.
- Tool changes, function tools only, not M C P server tools (row 13): a second change type; in the description.
- Newest rule wins (row 12; the story's Prohibition repeal, S5): a second idea; in the description.
- One step per turn, the backend check, price details, Gemini 4 models only (rows 11, 15, 16, 17): in the description.
- How an amendment is passed and when (S4): the story is used only for where a change goes.

Lesson check (before every student run; quoted from the current `film/script.txt`, round 3, after gate round 1 fixes M1-M4 and S1 and gate round 2 fixes M1-M3): each open `check: gate` lesson, then the line that meets it, or "n/a" and why.
- L3 / G13 (a story everyone knows, carrying before -> now): story before: "not woven in"; story now: "Congress put amendments at the end ... the original stays whole"; the tech before in the story's word: "you had to weave that into the opening rules"; the now: "like an amendment"; takeaway: "now it's an amendment at the end". Facts: S1-S4, S6.
- L58 (belief, at most 25 words, no who/when/how many): 24 words by `wc -w` (pasted below: `sed -n 4p lesson.md | wc -w` -> 24; after gate round 3 M1); no date or count; "in preview" is the condition.
- L59 (a "done, not yet final" gap): "in preview" (rows 1, 16, 19), said in line 5 and the takeaway, glossed on screen "IN PREVIEW: STILL A BETA" (item 12; gate round 1 M4).
- L60 (how/why/what-changes questions; each asks for its story part; every key part spoken): Q1 key "Until now, you had to weave that into the opening rules: the start changes, so forty turns get reread: more cost, more waiting" / "Congress put amendments at the end, not woven in"; Q2 key "your system input step adds the rule at the end, like an amendment. The start stays whole: earlier turns aren't reread." / "the original stays whole"; Q3 key "Google says the rule keeps full weight." (Q3 compares nothing with the story; it asks who says so, gate round 1 M3).
- L61 (contrast or caught case): the meter at 40 (item 10) against 0 (items 14, 16); the sheet woven in and crossed out beside the sheet at the end (item 6); the amber changing start (item 9) against the start that stays whole (item 14).
- L62 (why it matters names what changes): "forty turns get reread: more cost, more waiting" -> "earlier turns aren't reread".
- L63 (wrong belief said, then corrected): "Until now, you had to weave that into the opening rules: the start changes, so forty turns get reread" then "Now, in preview, your system input step adds the rule at the end".
- L64 (reason in the same breath): why the reread: "the start changes, so forty turns get reread"; why no reread now: "The start stays whole: earlier turns aren't reread."; why the original stays whole: "at the end, not woven in".
- L65 (lines serving no question): line 1 (hook), line 2 (turn) and the close are exempt; lines 3-5 are Q1-Q3 keys; the takeaway restates Q1 and Q2.
- L66 (takeaway keeps every condition, before word first): "until now, our turn-forty rule meant a forty-turn reread; now it's an amendment at the end, in preview" ("until now" opens the before side, line 4's own words; "our" names whose example, gate round 2 M1; "in preview" right after the now claim; gate round 1 M2).
- L67 (say what a label or stand-in is): line 1 "Gemini A P I mid-conversation instructions, Google's developer tool" (maker and kind word, gate round 1 M1); "the opening rules" is drawn as the "OPENING RULES" block at the chat's top; "your system input step" names whose step it is and is drawn as a card holding the rule ("SYSTEM INPUT STEP: REFUNDS PAUSE"); "in preview" glossed "IN PREVIEW: STILL A BETA" (item 12, M4); "turn forty" is drawn as the 40th bubble; "full weight" is drawn as the same seal as the opening rules.
- L68 (absolute words need a row): none in the main idea.
- L69 (say whose claim): "Google's developer tool" (line 1); "Google says the rule keeps full weight." (line 5, row 8; gate round 1 M3; "the rule", not a pronoun after the split, gate round 2 M2); the rest of line 5 is the API's documented behaviour (rows 7, 9).
- L70 (show what happens without): the reread of all 40 bubbles and the meter at 40 (item 10).
- L71 (every number on screen said): "TURN 40" ("turn forty"), "40" on the meter ("forty turns"), "TURN-40" and "40-TURN" on the takeaway card ("turn-forty", "forty-turn"); "0" on the meter is drawn as "EARLIER TURNS AREN'T REREAD" beside it; no year on screen (gate round 1 M2); the brand's "60s" and "IN 60 SECONDS" are exempt.
- L72 (every part of why it matters spoken): both quotes above are lines 4 and 5 word for word.
- L74 (re-quote before each student run; grep the cut words): every quote here re-pasted from round 3's `film/script.txt`; the sweep below has one pattern per word or pair cut in rounds 1 and 2, as gate round 2 M3 listed them; it runs over the whole folder with `lesson.md` included, and its filter drops only `gate*.md` (gate rounds and student notes), `mistakes.md` and `trace.md` (the run's own log), by file name; every other hit is named under "Allowed hits".
- L76 (one word for one thing): "rule"/"rules": the agent's rules ("change agent rules", "opening rules", "the rule"); "opening rules" always the agent's rules at the start; "start" always the opening rules' place; "reread" always the model reading turns again (meter "TURNS REREAD"); "at the end" always where the amendment / step goes; "whole" for the original and the start; "weave"/"woven" for putting a change inside the text; cards use the voice's words ("CHANGE AGENT RULES", "THE START CHANGES", "GOOGLE SAYS THE RULE KEEPS FULL WEIGHT", "UNTIL NOW, OUR TURN-40 RULE MEANT A 40-TURN REREAD").
- L77 (say what the before withheld): the now line says what is spared: "earlier turns aren't reread".
- L78, L84, L92, L97, L102: n/a (no safeguard number; the example's unit is turns, and the maker's word for what is reprocessed is "the entire conversation history", row 5; no test result; no check board; no option list).
- L81 (a long line as sentences): line 5 is three sentences (gate round 1 M3), counted by `sed -n 9p film/script.txt | tr '.' '\n' | awk 'NF{print NF}'`: 16, 8, 7; line 4 is two.
- L89 (misconception as the step, with "must"): the belief "must be woven into the agent's opening rules"; the voice "you had to weave that into the opening rules" (M2); the hook read against the narrowing list: "no reread cost" asks about the reread's cost, not a free turn (narrowing 4).
- L93 (a cost or speed win says it is as good): "Google says the rule keeps full weight." (row 8: "the same authority as your top-level system instruction").
- L95: the counted thing keeps its noun: "forty turns", "turn forty".
- L96 (the story's before carries the tech's risk, no thief): the cost is an original rewritten / a reread, no threat.
- L98 (story words first, condition right after its claim): "until now, our turn-forty rule meant ...; now it's an amendment at the end, in preview".
- L100 (present tense for what still exists; past with its time word for what is past): "Until now, you had to weave that" (the "had to" is past, with "until now"); "the start changes, so forty turns get reread" (still true when you weave it in, present; M2); the takeaway's "until now, our turn-forty rule meant"; "the original stays whole" in the present.
- L101 (every "where it stops" row in the picture): stop 1, viewer.md item 16 ("UNLIKE THE CONSTITUTION:" over "EARLIER TURNS AREN'T REREAD"; S1).
- L103 (a plain word for a source's unit on the example's label): "opening rules" for the top-level system instruction, on the block "OPENING RULES" (items 8, 9, 12, 14, 15); "turns" on each bubble and "TURN 40".
- L108 (gate fixes never cut brand-fixed words): round 1 paid with "give your agent a rule" -> "change agent rules" and "but" (line 1) and "In seventeen eighty nine, the House" -> "Congress" (line 3); round 2 changed "a turn-forty" -> "our turn-forty" (line 6) and "says it keeps" -> "says the rule keeps" (line 5, +1); "you" in line 1, the topic's name, "So, what we learned:" and the close are kept.
- L109 (tick before the run, `wc -w` and grep): pasted below.
- L114 (the counted example's first card names what one item holds): "OUR EXAMPLE: TURN 40, REFUNDS PAUSE" (item 8), in the voice's words "Our example: turn forty, refunds pause"; later cards repeat "OUR EXAMPLE" on the meter and "OUR TURN-40 RULE" on the takeaway card (item 18).
- L115 (each part its own kind word): "Gemini A P I mid-conversation instructions, Google's developer tool" (line 1), "agent rules" (line 1) and "your system input step" (line 5); the model is only "the model" in the description, not in the voice.
- L116 (draw someone doing the effort the before costs): the scan line rereading every bubble, one by one, with the meter counting (item 10).

For the takeaway, the conditions the main idea's trust rests on (words that limit the claim): "in preview" (rows 1, 16). In the takeaway: "now it's an amendment at the end, in preview".

research.md's "Left out" and analogy-stop rows re-read against viewer.md: stop 1 -> item 16; the user-message workaround, tool changes, newest-wins, one per turn, the vote: none in viewer.md.

Bookkeeping record, after gate round 3 (written by $RUNNER_TEMP/gemini-api-mid-conversation-rules/sweep3.sh, unedited; run before this block was appended):
```
$ sed -n 4p lesson.md | wc -w
24
$ wc -w film/script.txt
130 film/script.txt
$ awk 'NF{print NF}' film/script.txt
20
5
13
29
31
22
10
$ sed -n 9p film/script.txt | tr '.' '\n' | awk 'NF{print NF}'
16
8
7
$ grep -rinE '\bgive\b' . | grep -vE '^\./(gate[^:]*|mistakes|trace)\.md:' | cut -c1-150
./research.md:12:Holds in the maker's own post [BLOG]: "Today, mid-conversation system instruction and tool changes are available in preview in the Ge
./research.md:20:| 4 | The before (time word "until now") | "Until now, you couldn't give the model a new system instruction or update tools without i
./lesson.md:59:- L108 (gate fixes never cut brand-fixed words): round 1 paid with "give your agent a rule" -> "change agent rules" and "but" (line 1) 
./beats.md:31:Gate round 1 moved words: M1 added the kind word "Google's developer tool" to line 1 (paid by "give your agent a rule" -> "change agent 
./beats.md:43:"Gemini API mid-conversation instructions: you give your agent a rule at turn 40, but why no reread cost?" No maker or kind word (gate r
./beats.md:48:| 72 | ... instructions: you give your agent a rule at turn 40, but why no reread cost? | round 1; no kind word (M1) |
./beats.md:50:| 70 | ... instructions: give your agent a rule at turn 40, but why no reread cost? | |
$ grep -rinE 'your agent' . | grep -vE '^\./(gate[^:]*|mistakes|trace)\.md:' | cut -c1-150
./lesson.md:59:- L108 (gate fixes never cut brand-fixed words): round 1 paid with "give your agent a rule" -> "change agent rules" and "but" (line 1) 
./beats.md:31:Gate round 1 moved words: M1 added the kind word "Google's developer tool" to line 1 (paid by "give your agent a rule" -> "change agent 
./beats.md:43:"Gemini API mid-conversation instructions: you give your agent a rule at turn 40, but why no reread cost?" No maker or kind word (gate r
./beats.md:48:| 72 | ... instructions: you give your agent a rule at turn 40, but why no reread cost? | round 1; no kind word (M1) |
./beats.md:50:| 70 | ... instructions: give your agent a rule at turn 40, but why no reread cost? | |
./beats.md:51:| 69 | ... instructions: you change your agent's rules at turn 40, but never pay to reread it all? | "never pay" overclaims row 15 (cach
$ grep -rinE '\bbut\b' . | grep -vE '^\./(gate[^:]*|mistakes|trace)\.md:' | cut -c1-150
./lesson.md:59:- L108 (gate fixes never cut brand-fixed words): round 1 paid with "give your agent a rule" -> "change agent rules" and "but" (line 1) 
./beats.md:31:Gate round 1 moved words: M1 added the kind word "Google's developer tool" to line 1 (paid by "give your agent a rule" -> "change agent 
./beats.md:34:Scored with `python3 .claude/skills/yt-script/hookscore.py` (digits in `hooks.txt`, L33). Each draft ticked for the four groups before s
./beats.md:43:"Gemini API mid-conversation instructions: you give your agent a rule at turn 40, but why no reread cost?" No maker or kind word (gate r
./beats.md:48:| 72 | ... instructions: you give your agent a rule at turn 40, but why no reread cost? | round 1; no kind word (M1) |
./beats.md:49:| 72 | ... instructions: you add a rule at turn 40, but why doesn't it cost you a reread? | 21 words |
./beats.md:50:| 70 | ... instructions: give your agent a rule at turn 40, but why no reread cost? | |
./beats.md:51:| 69 | ... instructions: you change your agent's rules at turn 40, but never pay to reread it all? | "never pay" overclaims row 15 (cach
./beats.md:52:| 61 | ... instructions, Google's developer tool: you add a rule at turn 40, but why no reread cost? | 21 words |
./beats.md:54:| 57 | ... instructions: you change an agent's rules at turn 40, but it won't cost a full reread. | no question |
$ grep -rinE 'eighty' . | grep -vE '^\./(gate[^:]*|mistakes|trace)\.md:' | cut -c1-150
./lesson.md:59:- L108 (gate fixes never cut brand-fixed words): round 1 paid with "give your agent a rule" -> "change agent rules" and "but" (line 1) 
./beats.md:31:Gate round 1 moved words: M1 added the kind word "Google's developer tool" to line 1 (paid by "give your agent a rule" -> "change agent 
$ grep -rinE 'House' . | grep -vE '^\./(gate[^:]*|mistakes|trace)\.md:' | cut -c1-150
./research.md:9:- [TAH] Teaching American History, "House Debates Select Committee Report" (House debate record, August 13 and 19, 1789): https://teac
./research.md:44:| S4 | Sherman won, in 1789; every amendment since goes at the end | "It, however, was recorded that the motion to place the amendmen
./research.md:45:| S6 | Congress (the House and Senate) placed them; the story says "Congress" (gate round 1 M2) | Title: "Locating the Bill of Rights
./research.md:70:- How an amendment is passed (two-thirds of the House, then three-fourths of the states, S4): the story is used only for where a chan
./lesson.md:59:- L108 (gate fixes never cut brand-fixed words): round 1 paid with "give your agent a rule" -> "change agent rules" and "but" (line 1) 
./beats.md:31:Gate round 1 moved words: M1 added the kind word "Google's developer tool" to line 1 (paid by "give your agent a rule" -> "change agent 
$ grep -rinE '1789' . | grep -vE '^\./(gate[^:]*|mistakes|trace)\.md:' | cut -c1-150
./package.md:24:| 9 | Gemini API Mid-Conversation Instructions, Explained in 1789 Terms | 65 | 80 | length; the year is no longer said (gate round 1 M
./package.md:25:| 10 | Gemini API Mid-Conversation Instructions Like 1789 Amendments | 61 | 80 | length; the year is no longer said (gate round 1 M2) 
./research.md:9:- [TAH] Teaching American History, "House Debates Select Committee Report" (House debate record, August 13 and 19, 1789): https://teac
./research.md:44:| S4 | Sherman won, in 1789; every amendment since goes at the end | "It, however, was recorded that the motion to place the amendmen
./research.md:73:1. In 1789 nobody saved reading time: the amendments went at the end so the original "ought to remain entire" (S2). In Gemini the poi
$ grep -rinE 'weaving' . | grep -vE '^\./(gate[^:]*|mistakes|trace)\.md:' | cut -c1-150
(no output)
$ grep -rinE '\bchanged\b' . | grep -vE '^\./(gate[^:]*|mistakes|trace)\.md:' | cut -c1-150
./lesson.md:59:- L108 (gate fixes never cut brand-fixed words): round 1 paid with "give your agent a rule" -> "change agent rules" and "but" (line 1) 
$ grep -rinE 'got reread' . | grep -vE '^\./(gate[^:]*|mistakes|trace)\.md:' | cut -c1-150
(no output)
$ grep -rinE 'used to' . | grep -vE '^\./(gate[^:]*|mistakes|trace)\.md:' | cut -c1-150
(no output)
$ grep -rinE 'new rule' . | grep -vE '^\./(gate[^:]*|mistakes|trace)\.md:' | cut -c1-150
./package.md:16:| 1 | Gemini API Mid-Conversation Instructions: Turn 40, No Reread | 60 | 98 | mobile; "No Reread" says more than row 2 (the new rule 
./package.md:23:| 8 | Gemini API Mid-Conversation Instructions: New Rule at Turn 40 | 61 | 80 | length; the voice says "change agent rules" (gate roun
./research.md:18:| 2 | The aha, Google's words | "This lets agents adapt to new rules and tools mid-session without re-reading the entire conversation
./research.md:57:4. Earlier turns "stay cached" (row 8) / "remain eligible for cached-token rates" (row 15): never "free"; the new rule's own tokens a
$ grep -rinE 'a turn-forty' . | grep -vE '^\./(gate[^:]*|mistakes|trace)\.md:' | cut -c1-150
./lesson.md:59:- L108 (gate fixes never cut brand-fixed words): round 1 paid with "give your agent a rule" -> "change agent rules" and "but" (line 1) 
$ grep -rinE 'A TURN-40' . | grep -vE '^\./(gate[^:]*|mistakes|trace)\.md:' | cut -c1-150
(no output)
$ grep -rinE 'says it keeps' . | grep -vE '^\./(gate[^:]*|mistakes|trace)\.md:' | cut -c1-150
./lesson.md:59:- L108 (gate fixes never cut brand-fixed words): round 1 paid with "give your agent a rule" -> "change agent rules" and "but" (line 1) 
```
Allowed hits, by file and line (each is history, a rejected draft with its note, the scorer's word list or a source quote; none is a script or screen word):
- lesson.md:59: the L108 entry, which names the words each round cut (L74 allows the L74/L108 entries).
- beats.md:31: the round-1 note naming the cut words; beats.md:43, 48-52, 54: the hook score table and the round-1 hook, quoted as history; beats.md:34: the scorer's curiosity-word list ("but, why").
- research.md:12, 20 ("give"): Google's own sentence, "Until now, you couldn't give the model a new system instruction ..." (row 4).
- research.md:9, 44, 45, 70, 73 ("House", "1789"): the source list, the story's quoted facts (S4, S6), the "Left out" row and the analogy stop's history; the voice says "Congress" and no year.
- research.md:18, 57 ("new rule"): Google's own quote (row 2) and the narrowing note on the rule's own tokens.
- package.md:16, 23, 24, 25: rejected-title rows, each with its note.
- This record's own lines were not in lesson.md when the commands ran.

research.md's "Left out" and analogy-stop rows re-read against viewer.md: stop 1 -> item 16; the user-message workaround, tool changes, newest-wins, one per turn, the vote: none in viewer.md.
