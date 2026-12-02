# Lesson: copilot-connectors-write-actions

Main idea (one sentence, at most about 25 words: what the viewer will think differently; not the headline, not the mechanism):
When Copilot changes your apps, it acts like your cheque: only as you, within what you may change, and only after your yes, by default. (25 words by `wc -w`)

Why it matters (to the viewer or the field, with the research.md row; every part spoken, L72):
Before, Copilot only read your ticket and said what to change; you switched apps and changed it (rows 2, 2b). Copilot fills in the change (rows 3, 4b), not with its own access: only what you may change (rows 5-7); and nothing's sent before your yes, unless you say don't ask again for that kind of change (rows 10, 13-14b).

Misconception it corrects:
"An AI that changes my apps gets its own access to them." Said and corrected in one line: "Copilot fills in the change, not with its own access: only what you may change." Worded as the step the main idea changes (whose access the change uses), not an end state (safe, trusted) (L89).

The 3 questions a viewer can answer afterwards (how / why / what changes, never "what happened"), each with its full answer and the picture that shows it working:
1. Q: How did Copilot help with your ticket before, and how is that like a helper with your bills? / A: Copilot only read your ticket and said what to change; you switched apps and changed it; like a helper who reads your bills and says who to pay, while you write each cheque. / Picture: viewer.md items 5-6, the helper "ONLY READS" pointing at "PLUMBER", the stick figure writing and signing the cheque himself; items 7-9, the robot reading "OUR EXAMPLE: YOUR TICKET", "ONLY READS", its bubble "ADD THIS COMMENT: CUSTOMER CALLED BACK", the stick figure typing in the "PROJECT TRACKER" window, the meter "APPS YOU SWITCH TO" with one icon filled. [rows 2, 2b]
2. Q: What can Copilot change now, and why is that like a cheque the helper fills in? / A: It fills in the change, not with its own access, so only what you may change; like a cheque the helper fills in, which pays only from your account. / Picture: items 10-11, "YOUR NAME · YOUR ACCOUNT" lit, "ONLY FROM YOUR ACCOUNT", the neighbour's jar grey "NOT YOURS"; items 13-15, the change card, the crossed-out "COPILOT'S OWN ACCESS", the badge "SIGNED IN AS YOU", "YOUR TICKET" with "YOU CAN CHANGE IT" beside the padlocked "YOU CAN'T: LOCKED" that gets no change. [rows 5-7, S1, S2]
3. Q: When does Copilot's change actually go through, and how is that like signing the cheque? / A: Only after your yes: nothing's sent before it, unless you say don't ask again for that kind of change; like a cheque that pays only once you sign. / Picture: item 12, "NOT PAID YET" until the signature, then "PAID"; item 16, "NOTHING SENT YET", the dot paused until "ALLOW ONCE" is tapped, the comment then in the ticket, "NO SWITCH: DONE IN CHAT"; item 17, the menu "DON'T ASK AGAIN:", "ALWAYS ALLOW: ADD COMMENT" (the change card's own label), "FOR THIS KIND OF CHANGE ONLY". [rows 10, 12-14b, S3, S4]

The counted example: our example, your one ticket and one comment on it ("CUSTOMER CALLED BACK"), from the change card in item 3 to the takeaway; meter "APPS YOU SWITCH TO" (Microsoft's own unit, "switching between Copilot and third-party services", row 2b), said as "you switched apps": one icon filled before (item 9), empty now with "NO SWITCH: DONE IN CHAT" (items 16, 18).

The story (rows S1-S5): a cheque. A helper reads your bills and says who to pay (our scene) = Copilot before, read only; the helper fills in the cheque = Copilot fills in the change; it pays only from your account (S1, S2) = only what you may change (row 6); it pays only once you sign (S3, S4) = nothing's sent before your yes (row 10). Where it stops (`research.md`): a cheque's limit is the money in your account, Copilot's is what your account may change (drawn: the padlocked ticket, item 15); the signature is by hand, Copilot's yes is a button (item 16); "don't ask again" covers one kind of change (item 17 "FOR THIS KIND OF CHANGE ONLY"), while a cheque is signed each time; the helper is a person, Copilot is drawn as a robot.

What we leave out on purpose (and why):
- Admin controls (turning connectors off, the Tools list): another idea; in the description.
- Which apps can change things: the docs say it depends on the tools each connector's publisher provides (row 4c); line 1 says only "change some apps" (never every app; claims.md row 2), and the description says "where a connector provides the tools".
- "Allow for conversation" (the other way to stop the asking, for the rest of one chat): covered by "don't ask again"; named in the description, not drawn (gate round 1 should-fix D).
- A changed tool asks again (row 14c), and reading never asks (row 15): in the description.
- The Researcher agent stays read-only (row 17): in the description.

Lesson check (before every student run; quoted from the current `film/script.txt` and `viewer.md`, round 3, after rounds 1 and 2's fixes; words cut in rounds 1-2 and grepped in `lesson.md`, `beats.md`, `script.md` and `viewer.md`: round 1 "Until now", "you changed it.", "Copilot's A I connectors", "can change apps", "with a cheque", "FOR THIS ACTION ONLY", "ALLOW FOR CONVERSATION" (only in "What we leave out", by design), "CRM", "Now Copilot fills"; round 2 "let Microsoft", "change apps as you" ("Copilot connectors let" was cut in round 2 and came back in judge round 1, M1, to put the topic's name first); hits only in this list and in `beats.md`'s round notes, which quote the old lines as history): each open `check: gate` lesson, then the line that meets it, or "n/a" and why.
- L3 / G13 (a story everyone knows, carrying before -> now): before: "A helper reads your bills, says who to pay; you write each cheque."; now: "Now the helper fills it in; it pays only from your account, once you sign."; takeaway: "like a cheque". Facts: S1-S4.
- L58 (belief, at most 25 words, no who/when/how many): 25 words by `wc -w`; no date or count.
- L59 (test a "done but not yet" gap): the gap is "nothing's sent" while it waits (row 10) and "by default" (row 8b); both spoken.
- L60 (how/why/what-changes questions; each asks for its story part; every key part spoken): Q1 "Before, Copilot only read your ticket, said what to change; you switched apps, changed it." / "A helper reads your bills, says who to pay; you write each cheque."; Q2 "Copilot fills in the change, not with its own access: only what you may change." / "Now the helper fills it in; it pays only from your account"; Q3 "Nothing's sent before your yes, unless you say don't ask again for that kind of change." / "once you sign".
- L61 (contrast or caught mistake; an unmarked item beside the marked): the padlocked ticket that gets no change beside "YOUR TICKET" (item 15); the neighbour's jar "NOT YOURS" (item 11); "NOT PAID YET" before the signature (item 12); "NOTHING SENT YET" before the yes (item 16).
- L62 (why it matters names what changes): "you switched apps, changed it" -> "Copilot fills in the change".
- L63 (misconception said, then corrected): "not with its own access: only what you may change".
- L64 (reason in the same breath): why it is limited: "not with its own access: only what you may change" (it uses yours); why the cheque pays only from your account: your name and account are printed on it (item 4, S2).
- L65 (cut lines that answer no question): every body line serves Q1, Q2 or Q3.
- L66 (takeaway keeps every condition): "only as you", "after your yes", "by default", spoken and on the card (items 19-20).
- L67 (say what a label is): line 1 "Copilot connectors let Copilot, Microsoft's AI, change some apps" (the topic's name first, judge round 1 M1; the kind word "AI" and the maker right after the product's name; "connectors let ... change some apps" says what a connector is: its route into your apps); "kind of change" shown on the example's own label "ALWAYS ALLOW: ADD COMMENT" (item 17); the hedge's other case "unless you say don't ask again for that kind of change"; "ONLY READS" said as "only read"; the meter said as "you switched apps", its empty end "NO SWITCH: DONE IN CHAT".
- L68 (absolute words need a row): line 1 "never before your yes, by default" (rows 8b, 10); "only what you may change" (row 6: "only what the user is already permitted to change").
- L69 (say whose claim): the lines state Microsoft's documented behaviour; no estimate or result is claimed.
- L70 (show what slips through without the check): "NOTHING SENT YET" before the yes; "NOT PAID YET" before the signature.
- L71 (every number on screen is said, every card condition said): no digits on screen but the brand's "60s" and "IN 60 SECONDS"; "365" is neither on screen nor said (cut from line 1 by the claim check's narrower row 2 and the 8.8 s draft timing); "FOR THIS KIND OF CHANGE ONLY" said ("for that kind of change").
- L72 (every part of "why it matters" spoken): each part above is quoted from lines 4, 6 and 7.
- L74 (re-quote before each student run): every quote above taken from the round-3 `film/script.txt`; rounds 1-2 cut words grepped (list above): no hits in `lesson.md` outside that list and the "Allow for conversation" bullet of "What we leave out"; in `beats.md` only its round notes quoting the old lines.
- L76 (one word for one thing): "change" always the edit in the app (a "kind of change" = one tool); "account" only the bank account in the story; "access" Copilot's; "your yes" always the approval ("ALLOW ONCE"); "sign" only the cheque.
- L77 (say what the before withheld): "only read ... you switched apps, changed it".
- L78, L81, L84, L92, L93: n/a (no number, safeguard rate, proof line, advice or cost win).
- L89 (misconception as the step): whose access, not "safe".
- L95: the ticket keeps its noun in every line.
- L96 (the story's before carries the tech's own risk, no thief): no stranger is drawn; the neighbour's jar is only "NOT YOURS".
- L97 (a check acts on the example's own steps): the approval card acts on our ticket's comment.
- L98 (story words first, condition right after its claim): "like a cheque, Copilot changes only as you, after your yes, by default".
- L100 (present tense for what still exists): the helper and the cheque in the present; Copilot's old read-only in the past with "Before,".
- L101 (every "where it stops" row in the picture): the padlocked ticket (item 15), the button (item 16), "FOR THIS KIND OF CHANGE ONLY" (item 17), the robot.

For the takeaway, the conditions the main idea rests on: "only as you" (rows 5-7), "after your yes" (row 10), "by default" (rows 8b, 13-14); on the card: "COPILOT CHANGES ONLY AS YOU", "AFTER YOUR YES", "BY DEFAULT" (items 19-20).
