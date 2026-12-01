# google-workspace-mcp-agents progress

## Status
published https://youtu.be/JDdz4C12VM4 (2026-12-01, uploaded by hand: the daily run's upload failed on an expired YouTube sign-in)

## Next
1. If `evaluation.md` says `ready to publish`: the owner watches `video.mp4` and approves (workflow step 7); then `yt upload episodes/google-workspace-mcp-agents` (dry run first).
2. If not ready: fix the re-judge's must-fix rows (words: the writer; picture and sound: a Sonnet maker, `film/film.js` and `film/audio_mix.py`), then a fresh re-judge.
3. Owner's open question: the voice is 131 spoken words (the gate's 5% headroom), so the beat holds are 1.40 s, not 1.5 s; a remake at about 120 words would give the full holds.

## Blockers
none

## Decisions
- 2026-11-29: the story is paying online with a bank card (EU strong customer authentication): card details alone often paid with no second check, now many banks ask you first; it maps the OAuth token ("implied user intent", Google) to card details and the send's approval prompt to the bank's check (research.md rows S1-S3).
- 2026-11-29: the counted example is one reply in two steps (DRAFT runs alone, SEND waits for your yes by default), Google's own unit (steps), not a cost meter: the topic has no cost.
- 2026-11-29: the enforcement date (February 1, 2027) and "or the Workspace CLI" are in the description, not the voice: news, not the main idea (lesson.md "left out").
- 2026-11-29: the claim check's narrower rows were fixed in the words before voicing (claims.md "Fixed:" notes); the title gained "by default" (claims.md row 28).
- 2026-11-29: the judge's M1 (1.5 s beat holds) was fixed without re-voicing: vo.wav's gaps were set to 1.40 s between beats and 0.40 s inside a beat (1.45 s would have ended at 60.11 s).

## Log
- 2026-11-29 daily run: research (research.md, brief.json), package, lesson, script; gate rounds 1-3 (pass, 1 should-fix fixed); claim check (19 narrower, all fixed); make and finish by a Sonnet maker (video.mp4 57.9 s, ISSUES 0, thumbnail, captions, upload.json); judge round 1 not ready: 5 must-fix (beat holds, bank card past x 918, search 3's "agents", ruled-out stems, a light brush at 54.0 s); words fixed by the writer, picture and sound by a Sonnet maker (59.8 s, ISSUES 0). Stem sweep after the fix: `grep -rinE "nobody|clicking each|clicked each|counted as your|once paid" lesson.md viewer.md beats.md package.md research.md script.md upload.json brief.json captions.srt film/film.js` -> no hits.
- 2026-11-29 daily run: re-judge ready to publish (1 should-fix: the spoken hook scores 66); beats.md hook score and claims.md row 39 notes corrected.
- 2026-12-01 publish-gwmcp: the 2026-11-29 upload failed (invalid_grant, token expired); owner signed in again, uploaded from the Drive copy as JDdz4C12VM4, YOUTUBE_TOKEN_JSON secret refreshed.
