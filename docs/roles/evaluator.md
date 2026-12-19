# Role: evaluator (step 6 of `docs/workflow.md`)

You judge a finished episode before it is published. You did not make it: if you did, or you have seen the conversation that made it,
hand this role to another agent. You report; you fix nothing.

The rubric is not your taste. It is the published rules of the youtube-agent skills (`.claude/skills/yt-*/SKILL.md`),
`docs/brand.md`, `docs/lessons.md` and `docs/workflow.md`. Quote the rule a row is judged against.

## Inputs
- `episodes/<slug>/`: `video.mp4`, `thumbnail.png`, `research.md`, `brief.json`, `package.md`, `beats.md`, `script.md`,
  `captions.srt`, `upload.json`, `film/contact_sheet.jpg`, `film/vo_lines.json`
- The model scorecard: `episodes/deepseek-super-agent/evaluation.md`
- Tools after `make skills`, inside the venv `make skills` prints, with `EARSHOT_HOME` set.

## Checklist
Every row: result, evidence (the tool output or the quoted line), and the fix if it fails. Must-fix rows block publishing.

**Click (`/yt-package`, `/yt-seo`)**
1. Title: `title.py --title "..." --thumb "..."`. Must-fix: over 60 characters, or the subject not in the first 40.
2. Title and thumbnail as one promise: besides the topic's name, the title repeats no thumbnail word. Should-fix otherwise.
   Must-fix (L54, repeated 2026-12-07, aws-greenlight-agent-rules): a thumbnail label repeating a title word by its stem ("LOCKED" under "Lock"); run `title.py --thumb` with every drawn word and compare stems.
3. Thumbnail at 160 px wide (shrink it and look): topic and promise readable, brand card used. Must-fix if unreadable.
   Must-fix (L80, repeated 2026-12-06): the thumbnail not shrunk to 160 px and looked at; paste the command that made the 160 px copy.
4. The 3 searches in `package.md`: their words are in the title and the first two description lines. Should-fix otherwise.
   Must-fix (L37, repeated 2026-11-25): a search word (such as "vs") that is not in the title or description lines 1-2.
   Must-fix (L37, repeated 2026-11-27): a `package.md` note on where a search's words sit that misquotes the description ("price per token" where line 2 says "token prices"); re-read it after every claim fix.
   Must-fix (L37, repeated 2026-11-29): a search word that a claim fix moved out of description lines 1-2 ("agents"); re-read the search table word by word after the last description edit.
   Must-fix (L37, repeated 2026-12-16, chatgpt-skydive-live-screen): a claim fix that rewrites the description and drops the before's name ('computer use') a search carries; after every description edit, grep each search word in lines 1-2.

**Watch (`/yt-script`)**
5. Hook, the 3-second test (lesson L16): from the first spoken sentence alone, could someone who doesn't know the tech say what this video gives them?
   It must name the topic, paint the viewer's moment from `package.md`, and use no architecture terms (layers, weights, tokens, parameters, loops). Must-fix otherwise.
   Must-fix if any number in it is not true, or if it ends on "but how?" (lesson L31). `hookscore.py --hook "<first spoken sentence>"`: should-fix below 72.
6. The first seconds do three things: confirm the title's promise, open a question the viewer can't close, show the payoff exists. Must-fix if the title's promise isn't confirmed.
   Must-fix (L16, repeated 2026-12-16, chatgpt-skydive-live-screen): a title whose promise (a digit such as '2 Min vs 11') is first spoken after 10 s; the title sells the moment the hook paints.
7. Topic first: title card from frame 0 and the topic's name in the first spoken sentence (lessons L14, L16). Must-fix.
   Must-fix (L14, repeated): the topic's name is not the first spoken words (a hook opening "Before, you'd ..." and naming the topic later fails).
   Must-fix (L16, repeated 2026-11-25): the first spoken sentence is the topic's name alone (its own voice line); the name and the hook are one sentence, and the title card cuts on the measured pause inside it.
   Must-fix (L14, repeated 2026-12-02, copilot-connectors-write-actions): line 1 opening with the product and its kind word ("Copilot, Microsoft's A I, ...") when the topic is a feature of it ("Copilot connectors"); the full topic name comes first, then the kind word ("Copilot connectors let Copilot, Microsoft's A I, ...").
   Must-fix (L14, repeated 2026-12-06, agent-sign-in-without-password): line 1's first words differ from the topic name on the title card, corner tag and thumbnail ("1Password, a password manager" where the card says "1Password Sign-In"), or the product the story is about (ChatGPT) is missing from line 1.
8. Turn: by about 10 s, one sentence saying what the video will do. No channel intro or subscribe pitch before it. Should-fix.
   Must-fix (L46, repeated 2026-11-25): the first voice line runs past 8 s, or the turn sentence was cut for the word budget (cut words elsewhere, never the turn).
   Must-fix (L46, repeated 2026-11-26): line 1 in `film/vo_lines.json` over 8 s after gate or claim fixes added words to the hook; check the final take's length, not the draft's.
   Must-fix (L46, repeated 2026-11-27): line 1 over 20 spoken words (a gate's kind word such as "OpenAI's" added without a word dropped), whatever the draft timing said.
   Must-fix (L46, repeated 2026-11-29): line 1 with spelled letters ("M C P") over 7.5 s in the final `vo_lines.json`; each letter counts as a spoken word toward the 20.
   Must-fix (L46, repeated 2026-11-30): the turn sentence starting after 10.5 s in the final `vo_lines.json` because a news line (a price change, a country list) sits between the hook and the turn; the news goes after the turn.
   Must-fix (L46, repeated 2026-12-06): `sed -n 1p film/script.txt | wc -w` over 20, even when line 1 voices under 7.5 s; count, never judge by time alone.
   Must-fix (L46, repeated 2026-12-11): a gate or critic fix that adds a word to line 1 (a maker, a kind word) without dropping one in the same edit; recount `sed -n 1p film/script.txt | wc -w` after every fix, never the net count of the script.
   Must-fix (L46, repeated 2026-12-19): line 1 holding more than two commas or colons; each pause costs Kokoro about 0.3 s, so a 15-word line 1 with three commas voiced 7.71 s.
   Must-fix (L16, repeated 2026-12-06): no sentence starting by 10.5 s that says what the video will do (story lines after the hook are not a turn); should-fix twice in a row is now must-fix.
9. Beats: one idea per beat, and something to look at on every beat (contact sheet, `beats.md`). Should-fix for a beat with nothing to look at.
   Must-fix (L1, repeated 2026-11-25): a shot over 5 s; split it with cuts (a mid-shot highlight is not a new shot). Should-fix when shots average over 3 s.
   Must-fix (L1, repeated 2026-11-27): a shot spanning a voice span of two clauses; check every shot's length in the final `vo_lines.json` timing, not `beats.md`'s plan.
   Must-fix (L44, repeated 2026-11-24): a figure or multi-part prop that fades with `globalAlpha`, alone or inside an easing panel, so limbs or clothes show through each other.
   Must-fix (L44, repeated 2026-11-25): a panel-entrance helper (such as `withIn()`) that eases alpha on a panel holding a figure; check every figure shot's mid-entrance still.
   Must-fix (L44, repeated 2026-11-30): a figure inside a thought bubble, inset or panel that fades with its container; check every bubble's mid-entrance still.
   Must-fix (L1, repeated 2026-12-06): a shot over 5 s after a fix round lengthened its line; print every shot's length from the final `film/film.json` cuts, not the round-1 table.
   Must-fix (L44, repeated 2026-12-06): a multi-part prop (a key ring: ring plus keys) faded with `globalAlpha`; grep `film.js` for every `globalAlpha` and name what each one draws.
   Must-fix (L44, repeated 2026-12-07): a prop drawn with more than one fill or stroke call (padlock: shackle, body, keyhole; tick: disc and check; a button: fill and label) faded on `globalAlpha`, whatever the helper's comment says; count its draw calls.
   Must-fix (L1, repeated 2026-12-16, chatgpt-skydive-live-screen): a hook or closing line of two clauses ('watches your screen live' / 'and you steer it') on one shot; each clause gets its own shot showing its act.
   Must-fix (L44, repeated 2026-12-16, chatgpt-skydive-live-screen): any box with text or a tail (a speech bubble, a pill chip with its label) that `boxIn` or `globalAlpha` fades; grep `film.js` for every alpha ease and list the props it touches.
   Must-fix (L1, repeated 2026-12-18, gemini-team-minis): 'Subscribe,' and 'and comment' on one shot; a should-fix in two episodes running, so now a must-fix: cut at the measured gap after 'Subscribe,'.
   Must-fix (L44, repeated 2026-12-18, gemini-team-minis): a card helper (`boxIn`) whose ease touches alpha on any box that holds text; read the helper's body, not its name: only the shape scales, and the text draws after at full alpha.
10. Payoff: the thing the hook promised is delivered, out loud. Must-fix if missing.
11. Close (lesson L32): a "So, what we learned:" conclusion restating the before -> after on the counted example, then the ask to subscribe and comment what to explain next. Must-fix if there is no conclusion or no ask.
   Must-fix (L32, repeated 2026-12-02): a spoken conclusion naming only the now side; it says the before and the now on the counted example (the ticket) in one sentence.
   Must-fix (L32, repeated 2026-12-06, agent-sign-in-without-password): the conclusion line without a before word ("before", "used to") and the counted example's noun (the airline login) in the same sentence as the now.
   Must-fix (L32, repeated 2026-12-16, chatgpt-skydive-live-screen): a conclusion that does not name the counted example (the chart, the meter) and the before by the same name the body used.
   Must-fix (L32, L129, repeated 2026-12-18, gemini-team-minis): a conclusion split into two sentences to meet the gate's 20-word cap (L117); it is one sentence, the before and the now joined by a semicolon, cut to fit.

**Understand**
12. Every claim in `script.md` and on screen traces to a source in `research.md` or `brief.json` (start from `claims.md`, step 3b). Must-fix for an unsourced claim or a wrong one.
   Must-fix (L17, repeated): chapter titles, the `upload.json` description and the thumbnail text say more than a `claims.md` row ruled narrower (e.g. "plan ready" where the claim is "plan written"); and every narrower or wrong row in `claims.md` notes where it was fixed.
   Must-fix (L26, repeated): any on-screen line or `upload.json` description sentence (any line, not only 1-2) that states a number, default or rate without the condition `research.md`'s narrowing list gives it (for which models, by default, at least), whether or not it has a `claims.md` row.
   Must-fix (L26, repeated 2026-11-24): a chapter title, card, label or line that states the invented example's number without "our example" (or "our"), or a condition with its own date folded under another date; should-fix when a spoken number's condition shows on screen only after the number.
   Must-fix (L17, repeated 2026-11-24): an on-screen label naming a product or agent a `claims.md` row rules out (a robot labelled "COPILOT" where the maker names no Copilot agent), or a source line in `upload.json` (article title, author) that no file in the episode holds.
   Must-fix (L26, repeated 2026-11-24): an example from the docs (a policy value, a count) spoken or drawn as the rule without "example"; a source's list shortened (an item such as "meetings" dropped); a line in `research.md` or `upload.json` stating an inference no source says.
   Must-fix (L26, repeated 2026-11-25): a label or line added by a gate or claim fix (an inset, a stamp, a shortened line) that drops a list item, a condition or its date; and an "OUR EXAMPLE" label that appears after the numbers it marks.
   Must-fix (L17, repeated 2026-11-24): an `upload.json` sentence labelled "per <maker>" (or quoting the maker) that adds words the maker's quoted sentence in `research.md` lacks.
   Must-fix (L26, repeated 2026-11-25): a card or label stating a number without its condition (whose result, which test, on average) in the same shot; a condition on another shot's panel does not count. And a phrase a judge or `claims.md` ruled out still anywhere in the episode folder: `grep -rin "<phrase>"` the folder, never only the quoted line.
   Must-fix (L26, repeated 2026-11-26): a number on screen whose condition or "OUR EXAMPLE" label enters later than the number, even by a few frames; check the stills at the number's first frame.
   Must-fix (L17, repeated 2026-11-25): an `upload.json` sentence crediting the maker that drops any condition of the quoted sentence in `research.md` ("inside a single session", "with multiple parallel agents").
   Must-fix (L17, repeated 2026-11-26): a ruled-out phrase or its paraphrase in any other form (another tense, a summary list in `beats.md`, the writer's own words in `lesson.md`); grep the folder for the phrase's word stems, not its exact words.
   Must-fix (L17, L26, repeated 2026-11-26, claude-sheets): a ruled-out phrase or analogy, by any stem ("answers only", "handed in", "hands in"), left anywhere but `claims.md` and `mistakes.md`: `research.md` ("Where the analogy stops" too), `brief.json`, `viewer.md`, `beats.md` (intro and cast list), `upload.json`; a source's list in any file not copied word for word from `research.md`'s quote.
   Must-fix (L17, L26, repeated 2026-11-27, claude-sheets-v2): a ruled-out phrase left by its stem without a suffix ("your math teacher" from "your math teacher's", "totals are formulas" from "they're formulas"), or a summary carried from an earlier episode (`research.md`'s "Our example", `brief.json` one_line) that states our example as a general fact or drops a card's condition ("If it shows"); `gate.md` lines quoting pre-claim wording need a note.
   Must-fix (L17, L26, repeated 2026-11-27, gpt-6-2-cost-per-task): grep each ruled-out phrase by its bare stems ("know", "door"), not by the phrase ("knows the route", "door sign"); any hit outside `claims.md`, `mistakes.md`, `evaluation.md` and noted `gate*.md` fails.
   Must-fix (L17, L26, repeated 2026-11-29, google-workspace-mcp-agents): a single content word of a ruled-out phrase ("nobody", "click") left in `lesson.md` or `viewer.md`; grep each word of the phrase alone.
   Must-fix (L17, L26, repeated 2026-11-30, gemini-tasks-free): a support file (`research.md` "Our example", `brief.json` one_line, `package.md`'s title tables, `beats.md`, `lesson.md`) that keeps a ruled-out word without a note, or drops any condition a claim fix or judge fix names ("U.S. only for now"); a fix is met only when each named condition string is found in every file that states the claim, and every rejected-title row with a ruled-out word carries a note.
   Must-fix (L17, repeated 2026-12-02): an `upload.json` source line not starting with exactly one "- " (no "- - "); print the description and read it.
   Must-fix (L26, repeated 2026-12-06): a line whose subject is shorter than the source's ("ChatGPT never sees it" where OpenAI says "the AI model"), a source about one kind of product (browser-use AI apps) told as the viewer's own AI, or two options merged to save a word ("typed or pasted it where").
   Must-fix (L17, repeated 2026-12-07, aws-greenlight-agent-rules): a `lesson.md` Picture line, `viewer.md` item or `beats.md` row promising a drawing the final film does not draw (simplified in the make, or dropped by a `claims.md` row); read each against the final stills. And a `brief.json` older than `research.md`'s last row.
   Must-fix (L17, repeated 2026-12-18, gemini-team-minis): a support-file fix that rewords only the shot the scorecard named while another shot keeps the same dropped action; grep `viewer.md`, `beats.md` and `lesson.md` for the action's verb ('tap') and check every hit against the stills.
   Must-fix (L26, repeated 2026-12-16, chatgpt-skydive-live-screen): a line cut or reworded after `claims.md` (a time cut, a judge fix) with no fresh claim-check subagent's quoted source sentence beside it in `claims.md`; the writer's own re-read does not count.
13. Before -> after is stated plainly and shown side by side (diagram), and the body sells the outcome: before = the viewer's pain as a scene,
   Must-fix (L34, repeated 2026-12-02): a status caption ("DONE IN CHAT") on screen before the action it reports (the tap); it enters at that action's time. Must-fix (L38, repeated 2026-12-02): WHAT WE LEARNED mini panels with labels only; each recalls its shot's small drawing.
   now = the same scene with the new tech, then how, then why it helps them. Must-fix if the viewer can't say what is new or what it does for them;
   should-fix if the tech is explained before the viewer's pain is shown.
   Must-fix (L25, repeated): the NOW side does not show the same counted example reaching its outcome (an empty NOW panel beside a filled BEFORE one reads as "nothing happened").
   Must-fix (L34, repeated): in any shot, a meter's number counts something other than the unit its label names (a "YOUR WAITS" meter ticking on a test run).
   Must-fix (L34, repeated 2026-11-24): a meter's number that disagrees with what the shot draws (the route stops at 4, the meter shows 10), or a meter fix that hides the shot's point (a stall shown only by a tag, not on the picture).
   Must-fix (L34, repeated 2026-11-26): a meter that changes before or after the thing it counts changes in the picture (boxes empty while the totals still have no fx tag; the tick before the last tag lands); check the stills at each counted item's first frame.
   Must-fix (L34, repeated 2026-11-29): a status chip that keeps its old state after the action it describes happens ("WAITS FOR YOUR YES" after the send is approved); check the stills right after each action.
   Must-fix (L38, L26, repeated 2026-11-27): a WHAT WE LEARNED mini panel that recalls a meter without the labels, test and base the recalled shot gives it (a bare "under a third" bar reads as the viewer's own saving).
   Must-fix (L34, repeated 2026-12-06): a fix that moves a status pill ("SAME LOGIN: NO NEW YES") without moving the tick or action it reports; both enter on the same frame.
   Must-fix (L38, repeated 2026-12-06): a WHAT WE LEARNED recall that drops any label of the recalled panel ("CHAT WITH AN AI APP") or shows labels without the recalled picture.
   Must-fix (L34, repeated 2026-12-07, aws-greenlight-agent-rules): any state (a colour, tick, caption, stopped chip) timed to its shot's start instead of to the event that causes it (a switch flip, a sweep reaching the row); look at the still one frame before each event: nothing it causes is drawn yet. This left the episode not ready.
   Must-fix (L38, repeated 2026-12-07): a recall panel drawn from new code instead of the recalled shot's own drawing (the note on the scroll, the agent box, the waiting chip); put each mini panel's still beside the recalled shot's still.
   Must-fix (L34, repeated 2026-12-16, chatgpt-skydive-live-screen): a chip naming an event (ACT, SCREENSHOT) lighting more than 0.2 s from that event; its time comes from the event's own variable in `film.js`.
   Must-fix (L38, repeated 2026-12-16, chatgpt-skydive-live-screen): a recall panel shrunk to fit that drops a chip, label or figure of its source shot; scale the whole drawing, and put the recall still beside its source still.
   Must-fix (L25, repeated 2026-12-16, chatgpt-skydive-live-screen): the recap never shows the BEFORE and NOW panels on screen together.
   Must-fix (L25, L38, repeated 2026-12-18, gemini-team-minis): BEFORE and NOW recalls split over two shots because two whole recalls plus the takeaway card do not fit; the card gets its own shot in the hold, and both whole recalls stack in one shot, BEFORE above NOW.

**Learn**
13b. The video teaches `lesson.md`: its main idea is said out loud and each of the 3 questions is answered on screen and in words, as in the script that passed `gate.md`. Must-fix if a gate-passed answer was cut or changed in the make.

**Brand and lessons**
14. The elements of `docs/brand.md` "What repeats in every episode" are present: list each, present or missing.
   Must-fix (L9, repeated 2026-12-06): no story costume on the mascot in the story shots (`beats.md` names it, `film.js` draws it).
15. Each open lesson marked `check: evaluate` in `docs/lessons.md`: followed or not. Must-fix for a lesson broken again (its row says `Repeated:`).

**Sound and picture (earshot, stickman audit)**
16. `earshot measure video.mp4`: -17 LUFS within 1, true peak under -1 dBTP. Should-fix outside.
17. `earshot describe video.mp4`: a noise or hum tag is Must-fix; voice-over clear; music present.
18. `earshot timeline video.mp4 --video video.mp4`: share of picture cuts with a sound on them. Should-fix below 50%.
   Must-fix (L47, repeated 2026-11-25): a picture cut with no sound within 100 ms (shots sharing a PLACE letter still get a full cut brush).
   Must-fix (L47, repeated 2026-11-25): `earshot timeline` not re-run after a `MUSIC_DB` change; a cut in the last 200 ms of a pause needs a louder brush.
   Must-fix (L47, repeated 2026-11-27): a cut moved by arithmetic after a re-voice instead of placed on a measured pause or onset (more than 100 ms from one).
   Must-fix (L47, repeated 2026-11-27, gpt-6-2-cost-per-task): a cut within 150 ms of a voice-line start with the light brush; check `earshot timeline` on every cut near a line start.
   Must-fix (L47, repeated 2026-11-29): a cut under 200 ms before any voice line, the closing "Subscribe" line too, with the light brush.
   Must-fix (L47, repeated 2026-12-06): any cut the maker logged as NO HIT or without a sound within 100 ms and left; the handback pastes an `earshot timeline` with none.
   Must-fix (L47, repeated 2026-12-16, chatgpt-skydive-live-screen): any cut sound starting 0-200 ms before a voice line start; check every cut against every `vo_lines.json` start, not only the beat-gap cuts.
19. The stickman audit in the build log ends `ISSUES 0`; duration at most 60 s. Must-fix otherwise.
   Must-fix (L21, repeated): `film/vo_lines.json` or the voice runs past 60.0 s, or `script.md` is over about 125 words, or any line of `film/script.txt` is spoken faster than 3.2 words a second (measured in `vo_lines.json`; L94).
   Must-fix (L94, repeated 2026-11-29): a pause at a beat change under about 1.3 s in `film/vo_lines.json` (tts.py's default beat gap is about 0.95 s), or over 125 spoken words, which leaves no seconds for the holds.
   Must-fix (L73, repeated 2026-11-27): any voice line whose last 50 ms in `vo.wav` is louder than -28 dB (a stray tail), even if the maker logged the measurement.
   Must-fix (L52, L22, repeated 2026-11-27): a hand or held prop drawn before its arm is raised (a hand on the desk front at a shot's first frame); check every figure shot's first-frame still.
   Must-fix (L52, repeated 2026-12-06): a held prop (a phone) drawn from frame 0 while its arm is still lifting; check frames 0, 3 and 6 of every shot with a held prop.
   Must-fix (L94, repeated 2026-12-16, chatgpt-skydive-live-screen): beat-change pauses shortened (1.15 s) to fit 60 s; cut words, never the 1.3 s holds.
20. Format: `ffprobe video.mp4` is 1080x1920; every word and key drawing inside the safe area (`docs/brand.md`); `upload.json` has no chapters. Must-fix otherwise.
   Must-fix (L48, repeated 2026-11-25; L79): any label under 28 px at any frame (a ticket scaled down in flight counts), and the corner tag outside the safe area; should-fix for text under 44 px.
   Must-fix (L48, repeated 2026-11-25): a text helper whose default or `min:` is under 44 px (`lab()`, `fitSz`, `min:38`): set every minimum to 44 and cut words to fit.
   Must-fix (L48, repeated 2026-11-26): text that scales in from under 1.0 (a `panel(...,.8)` or `lab()` entrance easing the text); only the frame or card behind the text may scale.
   Must-fix (L83): the `upload.json` description over 5000 bytes (`len(description.encode())`); re-check after every edit, aim under 4900.
   Must-fix (L88): a prop, costume or label in red `#E4493F` other than the promise sticker and the Subscribe button.
   Must-fix (L88, repeated 2026-11-30): a red-ish prop colour not in `docs/brand.md`'s palette (a tail light in `#C94F4F`); every colour in `film.js` is a palette value.
   Must-fix (L88, repeated 2026-12-02): a shade computed from a palette colour (darkened or lightened in code) that is not itself a palette value; shade with palette values or alpha over them.
   Must-fix (L48, repeated 2026-12-06): text inside a button that scales on a tap (APPROVE to about 41 px); scale the button's fill only, keep its text at 44 px or more.
   Must-fix (L48, repeated 2026-12-16, chatgpt-skydive-live-screen): button text that scales with its button from any start under 1.0 (0.6, 0.85); the text draws at 1.0 from its first frame and only the button shape eases.
   Must-fix (L48, repeated 2026-12-18, gemini-team-minis): any button text that scales or pulses (from 0.85, or a Subscribe pulse); the example's button helper does this, so read the episode's own `buttons()` body every time.
   Must-fix (L88, repeated 2026-12-06): any hex in `film.js` outside `docs/brand.md`'s palette, blend helpers (mixC) included; print `grep -oiE '#[0-9a-f]{6}' film/film.js | sort -u` against the palette.
   Must-fix (L88, repeated 2026-12-18, gemini-team-minis): any colour-mixing helper (`mixc`, `mixC`, `lerpColor`) in `film.js`, whatever it blends; `grep -niE 'mix[cC]|lerp.*col' film/film.js` prints nothing.

## Output
`episodes/<slug>/evaluation.md`: the first line `ready to publish` or `not ready: N must-fix`, then Must fix, Should fix, Passed, Not evaluated.
Say plainly what you could not judge: earshot does not transcribe words, so pronunciation is for the owner's ears.

## Re-judge (after a fix round)
You get the last `evaluation.md` and the list of files the maker changed. You are still a fresh agent who did not make the episode.
Re-check every row that failed (must-fix or should-fix), every row whose inputs changed, and row 15 (lessons):
words (`script.md`, `beats.md`, `package.md`, `brief.json`, `research.md`) -> rows 1-15; picture or sound (`film/`, `video.mp4`, `thumbnail.png`) -> rows 3, 9, 14-19;
`upload.json` or `captions.srt` -> rows 1, 2, 4, 20. Carry every other row over as `passed in round N, inputs unchanged`.
Write a fresh `evaluation.md` with the same first-line rule, and list which rows you re-checked.
