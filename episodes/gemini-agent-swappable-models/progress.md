# gemini-agent-swappable-models progress

## Status
not ready: content gate failed round 3 of 3 on bookkeeping only (fixed after, not re-gated); words ready for the claim check if the owner accepts

## Next
1. Owner: accept round 3 with the post-round bookkeeping fix (`evaluation.md`), or run a fresh gate round 4 (student on `viewer.md`, critic in re-gate mode with `gate_round3.md`).
2. Step 3b: a fresh Sonnet claim check of `script.md`, `beats.md` ON SCREEN and `package.md` title/thumbnail -> `claims.md`; fix narrower rows in the words; re-score line 1 with `hookscore.py` (now 72) after any hook change.
3. Draft-voice line 1 alone (Sonnet subagent, `tts.py`); it is 20 spoken words: over 7.5 s, cut a word outside the scorer's lists.
4. Steps 4-6 per `docs/workflow.md` and `docs/pipeline/episode.md` (make on Sonnet, judge on a fresh strong agent).

## Blockers
- The content gate's round limit (3) was reached; the owner decides (`evaluation.md`).

## Decisions
- 2026-12-10: the before is a generic "one-maker app", not "Gemini used to run only Google's models", because Google's own October post already offered Claude in the agent ([OCT], [TC] in `research.md`).
- 2026-12-10: the story is a camera body and its lenses (compact vs system camera), because body/lens/mount maps the agent/model split, and Sigma lenses on Sony/Canon/Nikon mounts map another maker's model in Google's agent.
- 2026-12-10: OpenAI's models (preview next week) and Google's own per-step routing among Gemini models stay out of the spoken words (description only), to keep one idea within the word budget.
- 2026-12-10: hook "never copy your work" (row 7) instead of the critic's "stay put" (56, no stakes word), scored 72.
- 2026-12-10: stopped at the gate's round limit as `docs/pipeline/episode.md` says; nothing voiced, drawn or built.

## Log
- 2026-12-10 daily run: research (5 maker/press sources + 5 story sources), package, lesson, beats, script (123 -> 130 words), viewer; content gate rounds 1-3 failed (9, 2, 1 must-fix; rounds 2-3 bookkeeping only); round-3 bookkeeping fixed after; `evaluation.md` = not ready: content gate.
