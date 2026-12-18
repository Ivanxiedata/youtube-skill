not ready: 2 must-fix

# Evaluation: gemini-team-minis (step 6, round 2: re-judge)

Re-judged 2026-12-18 by a fresh agent that did not make the episode and has not seen how it was made, following `docs/roles/evaluator.md` (rows 1-20 and "Re-judge").
Rubric: `.claude/skills/yt-package`, `yt-script` and `yt-seo` SKILL.md, `docs/brand.md`, `docs/lessons.md` and `docs/workflow.md`. Each row quotes its rule from `docs/roles/evaluator.md`.
Last scorecard: `evaluation_round1.md` (7 must-fix, 4 should-fix).

All tools ran on copies in `$RUNNER_TEMP/judge2-gemini-team-minis/`:
- `title.py` and `hookscore.py`
- `earshot measure`, `describe` and `timeline video.mp4 --video video.mp4`, run from the scratch folder
- `ffprobe`
- `ffmpeg silencedetect` on `film/vo.wav` at -40 and -30 dB against `CUTV` in `film/film.js` and the cuts in `film/film.json`
- words a second and the last 50 ms RMS of every line in `vo.wav` (from `film/vo_lines.json`)
- mid-shot stills of all 23 shots
- frame stills of shot 5 (frames 311-326, every 3), shot 7 (429-444 and 477-525), shot 9 (638-700), shot 15 (976-1003), the card entrances in shots 16 and 17 (1083-1088, 1187-1192), the buttons in shots 21-22 (1543-1562), and the recalls (1300, 1430) beside their sources (700, 1060)
- a 160 px thumbnail: `ffmpeg -v error -i thumbnail.png -vf scale=160:-1 -y thumb160.png`
- greps over the folder and `film/film.js`

## Must fix
| # | Row and rule | Evidence | Fix |
|---|---|---|---|
| M1 | 13. "Must-fix (L25, repeated 2026-12-16, chatgpt-skydive-live-screen): the recap never shows the BEFORE and NOW panels on screen together." | This is new in this round. Round 1's shot 19 showed both panels; the fix for round-1 M5 split them.<br>- **Shot 18** (41.30-45.97 s, still 1300): only the BEFORE recall (amber panel, 20 of 20).<br>- **Shot 19** (45.97-49.80 s, still 1430): only the NOW recall (teal panel, 1 of 20) and the takeaway card.<br><br>The card is text. It is not the BEFORE panel. `mistakes.md` (min 130) and the note in `beats.md` row 19 confirm it: "both panels at once do not fit with text at 44 px; the card carries both sides". | Show both recall panels (each shot 9's or shot 15's own drawing, scaled whole) in one shot, BEFORE above NOW. Two ways to make room at 44 px:<br>- Move the takeaway card to its own shot in the 1.4 s hold after line 8 (48.79-50.19 voice), or<br>- Keep shot 18's BEFORE panel on screen and slide it up into a smaller whole scale while the NOW panel enters under it in shot 19, then put the card after.<br><br>Put each recall still beside its source still, and keep every text at 44 px or more and inside y 100-1536. |
| M2 | 12. "Must-fix (L17, repeated 2026-12-07, aws-greenlight-agent-rules): a `lesson.md` Picture line, `viewer.md` item or `beats.md` row promising a drawing the final film does not draw (simplified in the make ...); read each against the final stills" | Round-1 M7 was fixed for shot 6 only: `viewer.md` item 7 and `beats.md` row 6 now say what the film draws. The same gap is still in shot 7:<br>- `viewer.md` item 8 says "The new hire taps it: one door opens with a teal light".<br>- `beats.md` row 7 says "they tap it: one door opens".<br><br>In the film (stills 477, 485, 500 and 525), the new hire stays at the desk with both hands on the badge, still joined to the desk person's hand. A teal ring pulses on door 2's reader, about 500 px away, and the door opens. Nobody taps. `lesson.md`'s sweep copies of `beats.md:57` repeat the same wording. | Do one of these:<br>- Draw the tap: the new hire walks or reaches the teal badge to door 2's reader, and the ring and the opening start on that frame.<br>- Rewrite `viewer.md` item 8 and `beats.md` row 7 to what is drawn: "the new hire holds up the teal badge; one reader rings teal and that door swings open; the other 4 stay shut".<br><br>Then re-tick `lesson.md`'s Picture lines against the final `viewer.md`, and check every other `viewer.md` item against the stills too. |

## Should fix
| # | Row and rule | Evidence | Fix |
|---|---|---|---|
| S1 | 5. "`hookscore.py --hook "<first spoken sentence>"`: should-fix below 72" (carried over; line 1 is unchanged) | `hookscore.py` gives SPECIFICITY 40, ADDRESS 46, STAKES 22, CURIOSITY 24, BREVITY 100: VERDICT 37 WEAK. The weakest is STAKES. | Optional. Line 1 is 18 words at 6.92 s, so any word added must be paid with a word cut. |
| S2 | 13. Before -> after "shown". Round-1 S3 (the lent badge as the story's picture) is only partly fixed. | The mascot now hands over his own badge, not a second one: `mascot(...,lent=true)` leaves his lanyard empty. But `lent` is true from frame 0 of each shot, so the badge vanishes from his chest before he takes it off:<br>- **Shot 5** (frames 311-323): his lanyard is empty, his hand rises empty, and the badge appears from nothing in his hand at frame 326. The "YOUR BADGE" tag now enters with it (fixed).<br>- **Shot 9** (frames 638-650): his chest is empty, his hand reaches the agent empty, and the badge grows on the agent's lanyard from 35%. | Keep the badge on his lanyard until his hand reaches it. Then draw it at the hand (`hw()`), as shot 5 already does once the hand holds it. |
| S3 | 9 and L22 (layout): "keep 40 px from the frame edge and from other labels ... anchor figures". Round-1 S4, partly fixed. | Fixed:<br>- Shot 15's "YOU SHARE" chip now sits under the shelf, off the figures, with a solid PANEL fill.<br>- `glasses:true` is gone.<br><br>Still open: shot 9's figures moved only from 120 to 170 px apart (`AGM=410`, `AGX=580`). In stills 650-700 the mascot's shoulder and arm still touch the Gemini agent's body, and the same shows in shot 18's recall. | Space them about 200-240 px apart. Check that the clip arm can still reach (REACH under 199). |

## Passed
| # | Row | Result | Evidence |
|---|---|---|---|
| 1 | Title | pass (re-checked) | `title.py --title "Gemini Team Minis Start With 0 Access to Your Private Data"` gives "58 chars", "ok 58 characters, inside the 60-character desktop cut" and "carries a concrete figure (0)". Score 66: the mobile, duplicate and thumb-length notes all come from the brand card's topic. The subject is at characters 1-17. `upload.json` is unchanged. |
| 2 | Title + thumbnail; L54 stems | pass (re-checked) | The drawn words are "LEARN GOOGLE'S", "GEMINI TEAM MINIS" and "IN 60 SECONDS". The only stems shared with the title are the topic name. The thumbnail is unchanged. |
| 3 | Thumbnail at 160 px | pass (re-checked) | Made with `ffmpeg -v error -i thumbnail.png -vf scale=160:-1 -y thumb160.png` and looked at. "LEARN GOOGLE'S", "GEMINI TEAM MINIS" and the red "IN 60 SECONDS" are readable. The mascot with the lanyard and the teal mini with the shelf are recognisable. It uses the brand template. |
| 4 | The 3 searches | pass (re-checked) | `upload.json` is unchanged (3540 bytes).<br>- **"gemini team minis":** in the title and line 1.<br>- **"gemini agent own account":** line 1 has "Gemini", "own" and "account"; line 2 has "AI agent".<br>- **"ai agent private data access":** line 2 has "AI agent", "private data" and "access". |
| 5 | Hook, the 3-second test | pass (score is S1) | Line 1 is unchanged: "Google's Gemini team minis, in preview, are coworker agents that start with zero access to your private data." It names the topic, paints the viewer's moment and uses no architecture terms. "Zero" is Google's figure. |
| 6 | First seconds confirm the title | pass (re-checked) | "start with zero access to your private data" is spoken by 7.22 s (captions 3-4). The turn follows at 7.72 s. |
| 7 | Topic first | pass (re-checked) | The title card runs from frame 0 to 2.233 s and cuts in the measured dip after "minis," (cut +0 ms in `earshot timeline`). The corner tag is on every still. |
| 8 | Turn (L46, L16) | pass (re-checked) | `sed -n 1p film/script.txt \| wc -w` gives 18. Line 1 runs 6.92 s (`vo_lines.json` n 0). The turn "A new hire's badge shows how." starts at 7.42 s voice (7.72 s film). |
| 9 | Beats, shots, fades | pass, except S3 | **Shot lengths:** 23 shots from the final `film/film.json` cuts, average 2.43 s. The longest is 4.67 s (shot 18), so none is over 5 s.<br>**L1 closing split:** shot 18 carries "like a lent badge, your Gemini agent can open all twenty folders;" and shot 19 carries "a team mini, only the one folder you share." Shot 21 (0.43 s) carries "Subscribe," and shot 22 carries "and comment ...". The 51.867 s cut sits in the measured -30 dB gap at 51.534-51.586 voice (round-1 S2 fixed).<br>**Fades (round-1 M1 fixed):** `boxIn()` now scales only the box shape and draws the text afterwards with no alpha. The shot 16 and 17 card stills at frames 1083-1088 and 1187-1192 are opaque from their first frame, with no doors or floor showing through.<br>**`globalAlpha`:** it is read only by `reg()` and set only in `tapRing` (one stroke).<br>**Colour turns:** folder, door-light and chip turns are a palette colour at alpha over PANEL, on one path. |
| 10 | Payoff | pass | "Google says it opens only what you share: our example, one folder of twenty." Shot 15 turns one icon teal as the folder arrives, and shot 16 shows "OUR EXAMPLE: 1 FOLDER OF 20". |
| 11 | Close, ask (L32) | pass (re-checked; round-1 M6 fixed) | Line 8 is one sentence: "So, what we learned: like a lent badge, your Gemini agent can open all twenty folders; a team mini, only the one folder you share." The before ("your Gemini agent", "lent badge") and the now are named as the body named them, and the counted noun ("folders" / "folder") is on both sides. The ask "Want more? Subscribe, and comment what we should explain next." is spoken with both buttons.<br><br>There is no "before"/"used to" word. That is the owner's call, as in round 1 (`progress.md` decision 2: the Gemini agent is current, not past). |
| 12 | Claims | pass, except M2 | `claims.md` "Re-check 3" (a fresh worker, with the source opened and quoted sentences) holds all 3 changed items: line 8's two halves and the takeaway card. The new line 8 is the same in `script.md`, `film/script.txt`, `viewer.md`, `brief.json` and `captions.srt` (125 words in each count), and `lesson.md` line 72 notes the change.<br><br>The ruled-out stems ("job's", "assistant", "serves", "every door", "permitted", "until you share", "give you") are found only in `lesson.md`'s noted sweep record and gate history, and in the eWeek quote in `research.md`/`brief.json`, as in round 1.<br><br>"GOOGLE SAYS" is back in the recap (shot 19 recall, still 1430), so the round-1 M5 credit is restored. |
| 13 | Before -> after, recalls (L38) | pass, except M1 and S2 | **Round-1 M5 fixed:** `recall()` now calls `scene9` and `scene15` themselves at a scale, whole. Stills 1300 and 1430 beside sources 700 and 1060 show the same parts in each:<br>- the shelf header "FOLDERS IT OPENS · OUR EXAMPLE"<br>- the figures<br>- the badge on the agent<br>- the "YOU SHARE" chip and the passed teal folder<br>- the labels "WORKS AS YOU, LIKE A LENT BADGE" and "GOOGLE SAYS: OPENS ONLY WHAT YOU SHARE"<br>- each counter's "OUR EXAMPLE"<br><br>**Event timing:** the shot 15 folder turns teal and "YOU SHARE" lights from the same `arr` variable. The shot 7 door opens with its ring at `tap`. |
| 13b | Teaches `lesson.md` | pass (re-checked) | Q1 is answered in lines 4 and 6 (shots 7, 11-14), Q2 in line 7 (shots 15-16), and Q3 in lines 3 and 5 (shots 5-6, 9). The only change after the gate is line 8, which recaps them, and it carries a claim check. |
| 14 | Brand elements | pass (re-checked) | - **Format:** 1080x1920, 55.8 s.<br>- **Title card:** with the red sticker.<br>- **Corner tag:** on every frame, inside the safe area.<br>- **Mascot:** in the story costume, the office lanyard. The badge is worn in shots 1, 3, 8 and 20-22, and the lanyard hangs empty while the badge is lent (5, 6, 9, 15).<br>- **AI characters:** screen-headed.<br>- **Close:** the WHAT WE LEARNED card, the takeaway card, then Subscribe + COMMENT.<br>- **Voice and music:** am_michael, and credited music. |
| 15 | Open `check: evaluate` lessons | see table below | |
| 16 | Loudness | pass (re-checked) | `earshot measure`: -17.0 LUFS, true peak -3.8 dBTP, LRA 2.5 LU. |
| 17 | Noise, voice, music | pass (re-checked) | `earshot describe`: no noise or hum tag. "a voice-over narration (+3.5)", AudioSet Speech 0.87 and Music 0.78. The knock and wooden-block tags are the cut brushes and ticks. |
| 18 | Sound on cuts | pass (re-checked) | `earshot timeline`: "Sync to 23 cuts: 87% have an onset within 1 frame (chance 40%), 100% within 100 ms, median \|offset\| 11 ms". Every `CUTV` is in a measured silence or the onset after one.<br><br>Every cut checked against every line start (start + 0.3 s): only 2 cut sounds fall 0-200 ms before a line, 26.533 (134 ms before line 6) and 51.433 (165 ms before line 10). Both are full `cutL` brushes (LOUD indices 11 and 21). All other cuts are 240 ms or more before a line start, or mid-line in a measured gap. |
| 19 | Audit, length, pace, tails, held props | pass (re-checked; round-1 M2 fixed) | `film/build.log` (last build): "ISSUES 0", "max hand step 30.2 foot skate max 0". Length is 55.8 s and the voice ends at 54.2 s (+0.3).<br>- **Words:** `wc -w film/script.txt` gives 125.<br>- **Pace:** the fastest line is 3.10 words a second. Line 8 is 25 words in 9.02 s, 2.77 words a second.<br>- **Holds:** beat-change holds are all 1.400 s.<br>- **Tails:** the last 50 ms of each line is -37.9 dB or quieter.<br>- **Held props:** `heldBadge()` draws the badge only once the giver's arm is fully up (`e>=.995`) and at the hand from `hw()`. Shot 15's folder is drawn the same way. Frames 0, 3, 6 and 9 of shots 5, 7 and 15 show no badge or folder ahead of a hand. Shot 5 frame 326 and shot 15 frame 1003 show the prop in the hand. |
| 20 | Format, text, colours | pass (re-checked; round-1 M3 and M4 fixed) | - **Format:** `ffprobe` gives 1080x1920, 30 fps. `upload.json` has no chapters and is 3540 bytes.<br>- **Buttons (M3):** `buttons()` scales only the shapes (from 0.94, no pulse). "Subscribe" and "COMMENT" are drawn after `restore()` at 84 and 56 px, scale 1.0. Stills 1543-1562 show the same text size on every frame.<br>- **Colours (M4):** `mixc` is gone (0 hits). `grep -oiE '#[0-9a-f]{6}'` gives only the 7 palette values, and every `rgba()` is a palette RGB (18,10,28; 18,12,34; 248,233,204; 255,198,110; 45,178,174) at an alpha.<br>- **Text size:** recall text is divided by `RQ`, so it draws at 44 px on screen.<br>- **Safe area:** the shot 19 card ends at about y 1500, inside y 1536. |

## Row 15: open `check: evaluate` lessons
| Lesson | Followed? |
|---|---|
| L1 (Repeated) | followed: no shot over 5 s, and the closing clauses are on their own shots |
| L2, L7, L11, L12, L14, L16, L31, L36, L37, L46, L54, L57 (n/a), L79, L83, L90 | followed (rows 1-8, 16-18, 20) |
| L9 (Repeated) | followed: the story costume, a lanyard and badge |
| L17 (Repeated) | **broken**: `viewer.md` item 8 and `beats.md` row 7 promise a tap the film doesn't draw (M2) |
| L25 (Repeated) | **broken**: the BEFORE and NOW recall panels are never on screen together (M1) |
| L32 (Repeated) | followed: one sentence, the before and the now on the counted folders (the before word is the owner's call) |
| L34 (Repeated) | followed: states are tied to their event variables |
| L38 (Repeated) | followed: the recalls are the source scenes, scaled whole |
| L44 (Repeated) | followed: no alpha fade on cards, figures or props |
| L47 (Repeated) | followed: 100% of cuts within 100 ms, and full brushes before line starts |
| L48 (Repeated) | followed: button text at 1.0, and text at 44 px or more |
| L88 (Repeated) | followed: palette values only, alpha over palette |
| L91, L94 | followed: am_michael, 125 words, 1.4 s holds, at most 3.10 words a second |
| L52 (row 19) | followed: held props drawn at the hand only |

## Not evaluated
- **Pronunciation** ("Gemini", "minis", "coworker"): earshot does not transcribe, so this is for the owner's ears.
- **Voice speed setting:** no file records it. The 2.5-3.1 words a second are consistent with 1.0.
- **Music level under the voice:** the maker reports a 16.0 dB gap (`progress.md`). I did not re-measure it.
- **Motion in real time:** judged from stills and the audit.
- **The mascot's engine colours** (`chars.js` HERO): the brand mascot's own hoodie, out of scope for L88 as in round 1.
- **Retention, CTR, audience fit:** these need the video to be public.

## Rows re-checked in round 2
- Every row 1-20 and 13b. Words changed (`script.md`, `beats.md`, `brief.json`), so rows 1-15. Picture and sound changed (`film/`, `video.mp4`), so rows 3, 9 and 14-19. `captions.srt` changed, so rows 1, 2, 4 and 20.
- Every round-1 must-fix and should-fix:
  - fixed: M1, M2, M3, M4, M5, M6, M7 (shot 6), S2
  - partly fixed: S3 and S4 (now S2 and S3)
  - not changed: S1
- New this round: M1 (recap panels split apart by the M5 fix) and M2 (shot 7's tap, the same class as round-1 M7).
- None carried over unchecked.
