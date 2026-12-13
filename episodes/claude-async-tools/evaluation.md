not ready: content gate

# Evaluation: claude-async-tools

The content gate (step 3a, `docs/roles/content-gate.md`) failed all three rounds allowed. Round 3 ended `gate: fail (4 must-fix, 2 should-fix)` (`gate.md`, kept as `gate_round3.md`). Following the daily run's rule, the episode stopped there. There was no claim check, voicing, film, thumbnail or judge, so there is no `video.mp4` and no `thumbnail.png`.

The premise holds in Anthropic's own docs (`research.md`, "Premise check"). Async tools have been generally available in the Messages API since December 9, 2026, and are a public beta in Claude Managed Agents. The story is a restaurant pager against waiting by the host's stand to hear your name.

All three students got the main idea and answered all 3 questions. The failures were about wording and bookkeeping, not understanding. Round 3's must-fix items, with the critic's fixes:
1. Line 6 should say when a fake result gets in: "Unlike a pager, a fake result can fool Claude mid-test, Anthropic warns." (net +1). Also update item 11's caption, Q3 and research stop 1.
2. The sweep record must grep each removed word alone ("before", "ends") and the removed span "through Anthropic's twenty-minute test".
3. The description draft on `package.md` line 55 should say "code test" and "fake result", as the voice does.
4. `lesson.md`'s takeaway condition list should hold only "if your app allows". Slowness is not a condition.

Should-fix items: cut the "CLAUDE WAITS" meter, which has no base, and move research stop 2, which is a mapping rather than a stop, into the mapping paragraph.

To finish the episode: apply the four fixes above, run one fresh gate round, then continue from step 3b (claim check). The script is at 130 words, and line 1 is 20 words with a hook score of 46 (WEAK; the reason is in `beats.md`).
