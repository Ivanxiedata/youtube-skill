# agent-sign-in-without-password progress

## Status
not ready: 3 must-fix after the re-judge (shot 19 over 5 s, a pill ahead of its tick, a phone drawn before the arm); video.mp4 built, ISSUES 0

## Next
1. Owner decides (the daily run allows 1 judge fix round, used). To finish, a Sonnet worker, picture and sound only, no re-voice: add a cut on the measured pause after "like the doorman," (42.31-42.45 s) so shot 19 is under 5 s; bring "SAME LOGIN: NO NEW YES" in with the second tick (shot 17); draw the mascot's arm on the phone from the first frame in shots 2 and 13 (cut indices); set MUSIC_DB to about -14.1 (as-mixed gap 14.9 dB measured by the judge, target 16); keep APPROVE at 44 px or more during the tap; hold WHAT WE LEARNED longer if a cut allows. Then `build.py --shots` for those cut indices, an audio remix, `earshot timeline`, and a fresh re-judge.
2. Optional word fixes (need a re-voice): a turn sentence by 10 s; a hook nearer 72 (56 now, limited by the topic-first name and the 20-word cap).
3. Owner watches and listens (pronunciation of "One Password", "Chat G P T").

## Blockers
none

## Decisions
- 2026-12-06: story = a doorman who keeps your key (Wikipedia "Doorman (profession)": opening doors and screening visitors; Brick Underground: a key left with the doorman "could also be used for ... the dog walker"). The dog walker = your AI at a login; before you run home or hand him a key = type it or paste it; now the doorman opens after your yes = 1Password fills after your approval, out of the AI's view.
- 2026-12-06: "never sees" is said only as OpenAI's claim ("OpenAI says its model never sees it", ChatGPT being named in line 1), because 1Password's security page says whether a model could see a credential depends on the agent developer (research.md row 3c).
- 2026-12-06: the before line says "AI apps", not "your AI": ChatGPT's own secure form already hid typed passwords from the model (row 13); the pasting risk is 1Password's blog about browser-use AI apps (rows 14-15) (claims.md row 10).
- 2026-12-06: the 30-day approval is said in line 6 ("out of the AI's view, up to thirty days"; in line 1 until judge round 1) and drawn as a 30-day strip; the doorman difference is a card "UNLIKE THE DOORMAN:" (gate rounds 1-2).
- 2026-12-06: line 1 is "1Password in ChatGPT: a password manager signs your AI in, never before your yes." (56 WORKABLE, 19 spoken words), because judge round 1 required the topic's name first and at most 20 spoken words (M1, M2), which outrank the 72 check; the 30 days moved to line 6.
- 2026-12-06: topic renamed from "1Password Sign-In" to "1Password in ChatGPT" on the title card, corner tag and thumbnail, so the topic's name is line 1's first words and matches the title.

## Log
<!-- append at the bottom, oldest first: - YYYY-MM-DD <branch>: what was done -->
- 2026-12-06 daily run: research (OpenAI release notes Dec 2, 2026 and cloud browser article; 1Password support pages for Dots, ChatGPT Work, Agents, security; partner page; blog; Wikipedia Doorman; Brick Underground), premise holds; brief.json, package.md (title "1Password in ChatGPT 2026: Your AI Signs In After Your Yes"), lesson.md, beats.md, script.md, viewer.md, film scaffold (new_film.py, film-9x16.sh). Gate: round 1 fail (3 must-fix), round 2 fail (3 must-fix, 1 should-fix), round 3 pass (2 should-fix, both applied). Claim check: 47 rows, 3 narrower, all fixed (sweep grep empty). Script 123 words.
- 2026-12-06 daily run: make + finish by a Sonnet worker (build 1, two audio-only remixes); judge round 1 not ready (7 must-fix: line 1 topic/length, conclusion now-only, key fade, two cut sounds, palette). Fix round: words rewritten by the writer (125 words), changed lines claim-rechecked by Sonnet (1 narrower, fixed), full re-voice and re-render by a Sonnet worker (53.05 s, ISSUES 0, -17.0 LUFS, 81% cut sounds within 1 frame). Re-judge: all 7 fixed, 3 new must-fix (shot 19 5.23 s, pill before its tick, phone before arm); rounds used up, evaluation.md "not ready: 3 must-fix". Sweep for the ruled-out phrases: `grep -rinE "chat ?g ?p ?t never|chatgpt never|your a ?i stopped|chat with your ai|typed or pasted|for up to thirty"` outside the gate, claims, evaluation and mistakes files: empty.
