# copilot-connectors-write-actions progress

## Status
ready to publish (re-judge 2026-12-02, 0 must-fix, 6 should-fix); owner watches and approves (step 7)

## Next
1. Owner: watch `video.mp4` (54.3 s) and look at `thumbnail.png`; listen to line 1 (voiced alone and spliced, atempo 1.04) against the rest, and to "Microsoft's A I" and "cheque".
2. Owner decides the open should-fix rows in `evaluation.md`: S1 hook 56 (below the 72 check, forced by topic-first + kind word + 7.5 s), S2 the spoken conclusion states only the now side, S3 the WHAT WE LEARNED mini panels are labels only, S4 derived (non-red) shades in `film.js`, S8 a 0.3 s overlap of "NO SWITCH: DONE IN CHAT" with the growing meter panel in shot 16 (a one-shot `build.py --shots` fix by a Sonnet maker if wanted; check the 0-based index with `--help`).
3. Then `yt upload episodes/copilot-connectors-write-actions` (dry run first, then `--confirm`).

## Blockers
none

## Decisions
- 2026-12-02: story = a cheque: a helper who only reads your bills and says who to pay (Copilot before, read-only) vs the helper filling in the cheque, which pays only from your account (as you: only what you may change) and only once you sign (nothing sent before your yes), because the mechanism matches the docs (research.md rows 5-10, S1-S4). Not the garage (used in gemini-tasks-free) or the bank card (google-workspace-mcp-agents). Where it stops is drawn: the padlocked ticket, the button, "FOR THIS KIND OF CHANGE ONLY".
- 2026-12-02: counted example = our one ticket and one comment ("CUSTOMER CALLED BACK"), Microsoft's own example kind ("add a comment to a ticket"); meter "APPS YOU SWITCH TO" in Microsoft's own unit (row 2b), icons and no digits so no number has to be spoken.
- 2026-12-02: "don't ask again for that kind of change" covers Always allow and Allow for conversation (both per tool); only "ALWAYS ALLOW" is drawn (gate round 1 D); Allow for conversation is in the description.
- 2026-12-02: line 1 went through four wordings: gate rounds 1-2 asked for Copilot's kind word right after its name; the claim check asked for "some" (where a connector provides the tools); the draft voice put the 20-word "365" version at 8.8 s, so "365" was cut; the judge (M1, L14) asked for "Copilot connectors" first; "but" was cut to fit 7.5 s. The hook score fell from 69 to 56: the must-fix rules outrank the 72 check.
- 2026-12-02: no apps named as able to write (Jira, Asana, HubSpot, Notion): the docs say the actions depend on each publisher's tools (row 4c), and Jira is reached through Atlassian Rovo.

## Log
- 2026-12-02 daily run: research (Microsoft Learn overview and release notes, MC1476316, Wikipedia Cheque and Standing order; premise holds), brief.json (33 claims), package (title "Copilot Connectors 2026: Changes Wait for a Yes by Default"), lesson, beats (word table first), script 122 words. Content gate: round 1 fail (3 must, 1 should), round 2 fail (2 must, 1 should), round 3 pass (1 should, applied). Claim check: 51 holds, 2 narrower (line 1 "some", description line 2), both fixed. Draft voicing: line 1 8.8 s -> "365" cut. Make and finish by a Sonnet maker (23 shots, 3 builds, ISSUES 0, -17.0 LUFS, every cut with a sound, MUSIC_DB -15.4), a Sonnet layout fix round from the writer's stills review (ALLOW ONCE pill, jar text, bubble over the robot, the helper's sunglasses removed, L96). Judge round 1: not ready, 2 must-fix (M1 topic not first, M2 a status caption before its action) + 6 should-fix; fix round by Sonnet (line 1 re-voiced alone and spliced at 7.46 s, every cut re-placed on measured pauses, full build, ISSUES 0; upload.json bullets; film/build.log). Re-judge: ready to publish, 6 should-fix; S7 (stale line-1 quotes) fixed by the writer. Stem sweep after the fixes: `grep -rn "but never before\|changes apps through\|grey cardigan" viewer.md lesson.md beats.md script.md film/script.txt upload.json captions.srt` -> one hit, beats.md's runner-up hook (history). Every mistake is in mistakes.md.
