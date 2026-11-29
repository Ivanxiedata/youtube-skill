# Lesson: google-workspace-mcp-agents

Main idea (one sentence, at most about 25 words: what the viewer will think differently; not the headline, not the mechanism):
At your AI agent's door, a Gmail key given at sign-in is no longer your OK to send; by default, your yes is. (23 words)

Why it matters (to the viewer or the field, with the research.md row; every part spoken, L72):
Before, an agent's Gmail key, given at sign-in, implied your OK, which fit apps moving at your pace, not agents acting alone (row 2). Now, at that door, Google checks each step against your company's rules (row 5); your private draft runs alone (row 8b); and sending to others waits for your yes, unless you always allow (rows 6, 8, 8c, 8d).

Misconception it corrects:
"An agent I signed in to my Gmail has my OK for every step it takes." Said as the before: "An agent's Gmail key, given at sign-in, Google says, implied your OK too." Corrected by the now line ("Your private draft runs alone; sending to others waits for your yes, unless you always allow.") and the takeaway ("a key isn't your OK to send at your agent's door; by default, your yes is"). Worded as the step the main idea changes (who gives the OK to send), not an end state (safe, trusted) (L89).

The 3 questions a viewer can answer afterwards (how / why / what changes, never "what happened"), each with its full answer and the picture that shows it working:
1. Q: How was an AI agent's Gmail key like card details online, before? / A: In Europe, card details alone often paid online, with no second check; an agent's Gmail key, given at sign-in, Google says, implied your OK too. / Picture: viewer.md items 6-7, a checkout page where typed card details alone turn "PAY" into "PAID", the phone dark, "NO SECOND CHECK" (story) and "THE KEY WAS ENOUGH" (agent); items 8-9, the key handed over at sign-in turning in the door, the stamp "IMPLIED YOUR OK · GOOGLE SAYS", and the strip "OUR EXAMPLE: 1 REPLY" where both "DRAFT" and "SEND" go grey "RAN". [rows S1, 2]
2. Q: What changes now for your agent's one reply, its draft and its send, and how is that like paying online today? / A: Many banks there now ask you first, before some payments; likewise, at that door, Google checks each step against your company's rules, your private draft runs alone, and sending to others waits for your yes, unless you always allow. / Picture: items 12-13, the phone "CONFIRM THIS PAYMENT" with a fingerprint mark, "PAY" waiting; items 14-15, both chips passing the door's scanner under the board "YOUR COMPANY'S RULES"; items 16-18, the same strip: "DRAFT" teal "RAN ALONE · PRIVATE", "SEND" amber "WAITS FOR YOUR YES · BY DEFAULT", the envelope held at the gate until "ALLOW ONCE" is tapped, "UNLESS YOU ALWAYS ALLOW". [rows 5, 6, 7b, 8, 8b, 8c, 8d, S2]
3. Q: Why does a key given at sign-in no longer count as your OK? / A: Google says it implied your OK in apps moving at your pace, not agents acting alone. / Picture: item 10, the mascot clicking one button at a time, "APPS AT YOUR PACE"; item 11, the robot alone, envelopes leaving, the chair beside it empty, "AGENTS ACTING ALONE". [row 2]

The counted example: one reply to a client, in two steps (draft, send), from the hook ("one reply, but never sent before your yes, by default") to the takeaway ("a key isn't your OK to send at your agent's door; by default, your yes is"). The label "OUR EXAMPLE: 1 REPLY" (item 3) and the strip (items 9, 16-17, 19) shows the two chips before (both "RAN", "THE KEY WAS ENOUGH") and now ("RAN ALONE · PRIVATE" vs "WAITS FOR YOUR YES").

The story (rows S1-S3): paying online with a bank card. Before = card details alone often paid online, with no second check (S1); now = many banks there ask you first, before some payments (S2, S3). The card details stand for the key given at sign-in; the bank app's ask stands for the send waiting for your yes; "some payments" stands for some steps (the private draft runs alone). Where it stops (`research.md`): the bank decides by amount and risk, Google by the kind of step and the settings; the bank rule is the EU's and UK's; a card story is about strangers, ours about your own agent (so no stranger is drawn); "always allow" can be chosen by you, an admin can set Allow,, and the admin can turn it off; your yes can't override a company block.

What we leave out on purpose (and why):
- The requirement (MCP servers or the Workspace CLI, enforced from February 1, 2027): news, not the idea; in the description, with both items.
- The full rules list (permissions, DLP rules, classification labels): said as "your company's rules"; the list is drawn on the board and in the description.
- Admin Allow and Block, and that a yes can't override a company block: "unless you always allow" carries the other case; the details go in the description.
- Google Cloud Agent Gateway, Agent Identity, Model Armor, quotas, the Addendum's data rules: another idea.

Lesson check (before every student run; quoted from the current `film/script.txt` and `viewer.md`, round 3, after round 2's fixes): each open `check: gate` lesson, then the line that meets it, or "n/a" and why.
- L3 / G13 (a story everyone knows, carrying before -> now): before: "In Europe, card details alone often paid online, with no second check." then "An agent's Gmail key, given at sign-in, Google says, implied your OK too."; now: "Now many banks there ask you first, before some payments." then "Your private draft runs alone; sending to others waits for your yes, unless you always allow."; takeaway: "like card details, a key isn't your OK to send at your agent's door". Facts: rows S1-S3.
- L58 (belief, at most 25 words, no who/when/how many): 23 words; no name, date or count.
- L59 (test a "done but not yet" gap): the sources' gaps are "by default" (rows 8, 8d, 8e) and the place, the door (row 10: the prompts don't cover the REST APIs); both in the main idea and the takeaway ("at your agent's door", "by default").
- L60 (how/why/what-changes questions, each key part spoken): Q1: "In Europe, card details alone often paid online, with no second check." / "An agent's Gmail key, given at sign-in, Google says, implied your OK too."; Q2: "Now many banks there ask you first, before some payments." / "At that door, Google checks each step against your company's rules." / "Your private draft runs alone; sending to others waits for your yes, unless you always allow."; Q3: "Google says, implied your OK too." / "That fit apps moving at your pace, not agents acting alone."
- L61 (contrast or caught mistake): the same strip before (both "RAN", "NO SECOND CHECK" (story) and "THE KEY WAS ENOUGH" (agent)) vs now ("RAN ALONE · PRIVATE" vs "WAITS FOR YOUR YES"); apps at your pace vs agents acting alone.
- L62 (why it matters names what changes): "sending to others waits for your yes".
- L63 (misconception said, then corrected): "implied your OK too" -> "a key isn't your OK to send".
- L64 (reason in the same breath): why the key implied your OK: "That fit apps moving at your pace, not agents acting alone."; why the draft runs and the send waits: "Your private draft runs alone; sending to others waits for your yes".
- L65 (cut lines that answer no question): every body line serves Q1, Q2 or Q3.
- L66 (takeaway keeps every condition): "at your agent's door", "to send", "by default", spoken and on the takeaway card (item 20 "AT YOUR AGENT'S DOOR", item 21 "BY DEFAULT").
- L67 (say what a label is): "Google Workspace M C P" = "your AI agent's door" (line 1); the key = "Gmail key, given at sign-in"; "your company's rules" on the board with its full list; the hedge's other case: "unless you always allow".
- L68 (absolute words need a row): "never sent before your yes" carries "by default" (rows 6, 8c); "each step" (row 5: "Every call is checked").
- L69 (say whose claim): "Google says" in the key line; the reason line is the next sentence of the same claim.
- L70 (show what slips through without the check): the before strip: the reply sent, "NO SECOND CHECK" (story) and "THE KEY WAS ENOUGH" (agent).
- L71 (every number on screen is said): "1 REPLY" ("one reply"); no other digits; "60s" and "IN 60 SECONDS" brand.
- L72 (every part of "why it matters" spoken): each part above is quoted from lines 4, 5, 7 and 8.
- L74 (re-quote before each student run): every quote above re-taken from the `film/script.txt` gated in round 3; every word cut in rounds 1 and 2 (round 2: "always allowed", "at your agent's door, like card details") grepped in this file, no hits (list in `progress.md`'s Log).
- L76 (one word for one thing): "door" always the MCP servers ("your AI agent's door", "that door", "your agent's door"); "key" always the key given at sign-in; "draft" always the draft; "send/sent/sending" always sending; "your yes" always your approval (the phone's "ALLOW ONCE"); "OK" only what the key implied.
- L77 (say what the before withheld): "with no second check" (story); "implied your OK too" (agent).
- L78: n/a (no number for a safeguard). L81: n/a (no proof line with numbers).
- L82: viewer.md and script.txt are frozen between student and critic.
- L84 (count in the maker's unit): the strip counts steps (draft, send), Google's own unit ("before agents send email", "creating drafts", row 6).
- L89 (misconception as the step): the OK to send, not "safe" or "trusted".
- L92, L93: n/a (no advice beyond what the servers do, no cost or speed win).
- L95 (a fix cutting a counted thing's noun): "one reply" kept in line 1.

For the takeaway, the conditions the main idea rests on: "at your agent's door" (the prompts cover the MCP servers, not the REST APIs, row 10); "to send" (the private draft runs alone, row 8b); "by default" (unless you always allow, rows 8, 8d); the card carries "AT YOUR AGENT'S DOOR" and "BY DEFAULT" (items 20-21).
