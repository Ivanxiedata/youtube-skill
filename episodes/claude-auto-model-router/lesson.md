# Lesson: claude-auto-model-router

Main idea: Claude's Auto picks the model from your first message and generally keeps it, since a switch costs more: the new model rereads the whole chat.

Why it matters (to the viewer or the field, with the research.md row):
"Without Auto, you pick Haiku, Sonnet or Opus, like pressing one, two or three." (rows 3, 5) "Your Claude Enterprise admin can turn on Auto, in beta testing. Auto picks like a help line asking how it can help." (rows 1, 2, S2) "A switch costs more money. Unlike a transfer, where many callers repeat their story, the new model, not you, rereads the whole chat." (rows 10, 12, S3)

Misconception it corrects:
That Auto must switch models mid-chat as the chat goes on. Said out loud: "You'd think Auto must switch models mid-chat.", corrected in the next sentence with the believed subject (Auto) and the maker each named: "Anthropic says Auto generally keeps one model, unless you switch." (rows 10, 13)

The 3 questions a viewer can answer afterwards (how / why / what changes, never "what happened"), each with its full answer and the picture that shows it working:
1. Q: How does Auto pick a chat's model, and how does a help line asking how it can help pick your desk the same way? / A: "picks one of three models from your first message." / "Auto picks like a help line asking how it can help." / Picture: viewer.md items 2 (Auto reads the first bubble, one of three tiles lights), 7 (the help line asks "HOW CAN I HELP?", the arrow carries the call to one desk) and 8 (Auto's arrow to one tile beside the help line's arrow to one desk). [rows 1, 2, S2]
2. Q: Why does Auto generally keep one model for the whole chat, and what does a transfer make many callers do that a switch doesn't make you do? / A: "A switch costs more money." / "Unlike a transfer, where many callers repeat their story, the new model, not you, rereads the whole chat." / Picture: viewer.md items 10 (the bubbles stack, the same tile stays lit), 12 (the chat moves to another tile; beside a short "KEEPS ONE MODEL" meter, the "A SWITCH" meter fills), 13 (the caller repeats his story at a second desk) and 14 (the caller repeating beside the new model's reading line sweeping the whole chat, the narrator still). [rows 10, 12, 13, S3, X1]
3. Q: What changes for you once your admin turns on Auto, and how is picking a model without Auto like a phone menu? / A: "Without Auto, you pick Haiku, Sonnet or Opus, like pressing one, two or three." / "picks one of three models from your first message." / Picture: viewer.md items 4 (your hand taps one tile), 5 (the phone menu "PRESS 1/2/3", one key pressed) and 2 (Auto lights a tile from the first bubble). [rows 1, 2, 3, 5, 16, S1]

What we leave out on purpose (and why):
- Effort level (rows 1, 2): a second dial; in the description.
- The company default and frontier limits (row 4) and the override of model limits (row 18): a second before; in the description.
- The greeting case (row 9), the matching may change (row 19), Efficient mode and the organizations it isn't available for (row 17), billing (row 15), cost neutral in Anthropic's testing (row 14): out of 60 s; in the description.
- The 5-10% cache figure (row 11): a second number; in the description.
- The survey percentages (S3, S4): "many callers" carries them.

Takeaway condition list (words without which the now claim is false, each after the claim it limits):
- "generally" (row 10): "then generally keeps it."
- "from your first message" (rows 1, 2): "Auto picks from your first message,"

Lesson check (before student round 3; quotes re-copied from the current `film/script.txt`): each open `check: gate` lesson, then the line that meets it, or "n/a" and why.
- L3 (a story everyone knows carries before -> now): a phone help line (S1-S3): before "like pressing one, two or three."; now "Auto picks like a help line asking how it can help."; the stay through it: "Unlike a transfer, where many callers repeat their story, the new model, not you, rereads the whole chat."; recap "like pressing one, you pick without Auto; like a help line, Auto picks from your first message,".
- L58 (main idea a belief, at most 25 words): see the record below (`sed -n 's/^Main idea: //p' lesson.md | wc -w`); no date, no count.
- L59 ("done but not yet" gap): the sources' "not yet" is availability (beta, not every organization, row 17); "in beta" is spoken in "Your Claude Enterprise admin can turn on Auto, in beta testing."
- L60 (questions ask how/why/what changes and for every part; keys pasted from the script): Q1 how + the story's part ("a help line asking how it can help"); Q2 why + the story's part (a transfer, repeat) + what you don't do ("not you"); Q3 what changes + the story's part (phone menu); every key is clauses of `film/script.txt`; no key holds a takeaway line.
- L61 (draw the contrast): "you pick Haiku, Sonnet or Opus" (item 4, your hand taps a tile) against "picks one of three models from your first message." (item 2, Auto lights a tile); a transfer's repeat (item 13) against the new model's reread with the narrator still (item 14).
- L62 (why it matters names what changes): "Without Auto, you pick" against "Auto picks like a help line"; "A switch costs more money."
- L63 (misconception said, then corrected): "You'd think Auto must switch models mid-chat. Anthropic says Auto generally keeps one model, unless you switch."
- L64 (reason in the same breath): why Auto keeps one model: "A switch costs more money." and "the new model, not you, rereads the whole chat."; what a transfer spends: "where many callers repeat their story"; what the before spends: "you pick Haiku, Sonnet or Opus".
- L65 (every line serves a question): line 1 hook (Q1, Q3); line 2 turn; line 3 Q3; line 4 Q3 and Q1; line 5 Q2 (misconception); line 6 Q2; line 7 recap of Q1-Q3.
- L66 (takeaway keeps every condition): "Auto picks from your first message, then generally keeps it." keeps "generally" and "from your first message"; its before side names the before: "you pick without Auto".
- L67 (kind words; hedges with their other case; who acts; a cost says what and than what): "Claude's Auto, Anthropic's model router,"; the three models named as models: "picks one of three models", "you pick Haiku, Sonnet or Opus"; who turns it on: "Your Claude Enterprise admin can turn on Auto,"; the cost: "A switch costs more money." beside the "KEEPS ONE MODEL" meter (item 12); the hedge "generally" with its other case: "unless you switch."; status glossed: "in beta testing."
- L68 (absolute words need a row): the main idea holds none ("generally", row 10).
- L69 (who a claim is from): "Anthropic's model router"; "Anthropic says Auto generally keeps one model,"; the story's facts: Wikipedia (S1, S2) and CMSWire (S3).
- L70 (show what slips through without the check): n/a, no check.
- L71 (every number on screen said): "PRESS 1/2/3" is said "pressing one, two or three."; "ONE OF THREE MODELS" is said "one of three models"; "60s" and "IN 60 SECONDS" are brand.
- L72 (every part of why it matters spoken): Why it matters quotes lines 3, 4 and 6 whole.
- L74 (re-quote after each fix round): before student round 3; every quote here is re-copied from the current `film/script.txt`; the cut-word sweep record is below.
- L76 (one word for one thing): "picks" for Auto's act and the help line's ("Auto picks like a help line", "Auto picks from your first message"), "pick" for yours ("you pick Haiku, Sonnet or Opus", "you pick without Auto"); "switch" for a model change ("must switch models mid-chat", "unless you switch", "A switch costs more money."); "rereads" only for the new model; "repeat" only for callers; "chat" for the conversation; cards use the same words.
- L77 (say what the before withheld): n/a, the before withholds nothing; you choose ("you pick Haiku, Sonnet or Opus").
- L78 (a safeguard that stops less): n/a.
- L81 (3+ numbers in one line): "like pressing one, two or three." is one menu, said once; no units.
- L84 (maker's unit): n/a, no counted unit; "one model" is Anthropic's ("stays on that model", row 10).
- L89 (misconception as the step): "You'd think Auto must switch models mid-chat." (switching is the step the main idea changes).
- L92 (viewer measures on own work): n/a, no test result spoken.
- L93 (a cost win says what it gets): n/a, no cost win is claimed; "A switch costs more money." states the cost of switching, row 12, and "unless you switch." keeps your choice.
- L95 (keep the counted thing's noun): "keeps one model", "rereads the whole chat."
- L96 (the before carries the tech's own risk): n/a, no risk; the before is your own pick.
- L97 (check board): n/a.
- L98 (recap: story words first, condition after the claim; "like X" before the shared act): "Unlike a transfer, where many callers repeat their story, the new model, not you, rereads the whole chat." (the act a transfer shares: the new one takes in the whole story; money is its own sentence); "like pressing one, you pick without Auto; like a help line, Auto picks from your first message, then generally keeps it."
- L100 (before in the present for what still exists): "Without Auto, you pick Haiku, Sonnet or Opus," (Auto is opt-in, row 16, so picking yourself still exists).
- L101 (every stop drawn in the story's scene, worded as a difference under the story's heading): X1, item 14: the caller repeating at the second desk beside the new model's reading line, the narrator still; card "UNLIKE A TRANSFER: THE NEW MODEL, NOT YOU, REREADS THE WHOLE CHAT"; spoken "Unlike a transfer, where many callers repeat their story, the new model, not you, rereads the whole chat." ("not you" is the difference).
- L102 (option list shows only options the voice names): the tiles are "HAIKU", "SONNET", "OPUS", all named in "you pick Haiku, Sonnet or Opus"; the menu shows only "PRESS 1/2/3", said "one, two or three."
- L103 (a plain word for a source unit shown on its label): n/a.
- L108 (a word payment never cuts a brand-fixed word): round 1's payment cut "then" from "Auto then picks like a help line asking how it can help." (now "Auto picks like a help line asking how it can help."), not a brand word, not line 1, not the turn, not a takeaway condition.
- L114 (counted example's first card names its owner): n/a, no counted example card.
- L115 (two parts, each its kind word): Auto ("Anthropic's model router") and the models ("one of three models", named "Haiku, Sonnet or Opus").
- L116 (draw someone doing the before's effort): item 4 (the narrator's hand moving over the tiles and tapping one), item 13 (the caller repeating at the second desk).
- L117 (split sentences over 20 words): see the record below (per-sentence counts printed by the sweep script); only the takeaway is over 20 (no 20-word cap there, L129).
- L118 (answer "it stays" asks how much/how well): Q2 asks "why does Auto generally keep one model", its answer a reason, not "it stays".
- L120 (correction keeps the believed subject): "You'd think Auto must switch ... Anthropic says Auto generally keeps one model,".
- L121 (a limit line says what goes wrong and when): "A switch costs more money." and "the new model, not you, rereads the whole chat." (when: a switch mid-chat).
- L123 (draw the before as the sources word it): item 4 draws only your pick of a tile (row 3: "which model to choose"; row 5 "choose a model for every chat").
- L124 (every kind of work a line names gets a drawn example): n/a, no kind of work named.
- L125 (two settings: the new mode beside the old, switching over): item 6, the AUTO switch flips from off to on.
- L130 (the now side says only what changed): "Auto picks from your first message, then generally keeps it." (both from rows 1, 10); "unless you switch" uses "still"-type wording from row 13 ("can still switch").


## Should-fixes
- Round 1 S1 / round 2 S1 (why Auto lights one model over another): taken in round 2 in pictures only, no words: items 2 and 8 draw the tiles in rising size (HAIKU small, SONNET medium, OPUS large; row 21 "a more capable model") and the first message as a long bubble with three bulleted rows (row 8 "multi-step"). The spoken form ("smallest to strongest", +3) stays out: the script is at the 131 ceiling; cuts tried: "So," (brand-fixed close) and line 4's "then" (paid for round 1's must-fix 1).

## Cut-word sweep record (round 2 fixes, before student round 3)
Cut list: each span the round-2 fixes removed (from `diff` of `film/script.txt`, `viewer.md`, `beats.md`, `research.md`, `lesson.md`, `script.md` against copies saved before the round) and the two record faults round 2 named. The script also prints the counts the Lesson check cites (L58, L117). Command, run from the episode folder: `python3 $RUNNER_TEMP/claude-auto-model-router/sweep3.py`; its output, pasted unedited:
```
$ sed -n 's/^Main idea: //p' lesson.md | wc -w
25
$ wc -w < film/script.txt
131
$ awk 'NF{print NF}' film/script.txt | tr '\n' ' '
14 6 14 22 17 23 25 10
$ per-sentence word counts (split on . ? ! then a space)
14 Claude's Auto, Anthropic's model router, picks one of three models from your first message.
6 A phone help line shows how.
14 Without Auto, you pick Haiku, Sonnet or Opus, like pressing one, two or three.
11 Your Claude Enterprise admin can turn on Auto, in beta testing.
11 Auto picks like a help line asking how it can help.
7 You'd think Auto must switch models mid-chat.
10 Anthropic says Auto generally keeps one model, unless you switch.
5 A switch costs more money.
18 Unlike a transfer, where many callers repeat their story, the new model, not you, rereads the whole chat.
25 So, what we learned: like pressing one, you pick without Auto; like a help line, Auto picks from your first message, then generally keeps it.
2 Want more?
8 Subscribe, and comment what we should explain next.
$ grep -rinF -e 'a switch costs more money. The new model' .
(no hits)
$ grep -rinF -e 'Like a transfer, where many callers repeat their story, a switch costs more money.' .
(no hits)
$ grep -rinF -e '"The new model, not you, rereads the whole chat."' .
./beats.md:58:| 14 | 35.0-37.9 | "the new model, not you, rereads the whole chat." | Left inset: caller repeating at desk 2; right: new tile's teal reading line sweeps every bubble; narrator still; words "UNLIKE A TRANSFER: THE NEW MODEL, NOT YOU, REREADS THE WHOLE CHAT" | A | why + stop (X1) |
./lesson.md:35:- L64 (reason in the same breath): why Auto keeps one model: "A switch costs more money." and "the new model, not you, rereads the whole chat."; what a transfer spends: "where many callers repeat their story"; what the before spends: "you pick Haiku, Sonnet or Opus".
./lesson.md:68:- L121 (a limit line says what goes wrong and when): "A switch costs more money." and "the new model, not you, rereads the whole chat." (when: a switch mid-chat).
$ grep -rinF -e 'a bubble with grey lines' .
(no hits)
$ grep -rinF -e 'three model tiles in a row, "HAIKU", "SONNET", "OPUS"' .
(no hits)
$ grep -rinF -e lesson.md:45 .
./mistakes.md:14:| 48 | gate | round 2 must-fix 2 (G12; L74): the sweep record listed an allowed hit ("lesson.md:45") its pasted output didn't hold, and the L117 entry typed its counts | allowed hits typed from an earlier run, counts typed by hand | 1 | L74 |
$ grep -rinF -e '25 words (`sed' .
(no hits)
$ grep -rinF -e '14 words or fewer' .
(no hits)
```
Allowed hits (copied from the output above; every other hit was fixed before this run):
- beats.md:58, lesson.md:35, lesson.md:68: each is the current lower-case "the new model, not you, rereads the whole chat." (the grep is `-i`), the end of the current sentence, not the removed sentence start.
- mistakes.md:14: the record of round 2's must-fix 2.
- this record's own lines.
