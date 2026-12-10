not ready: content gate

# Evaluation: gemini-agent-swappable-models (daily run, stopped at step 3a)

The content gate (`docs/roles/content-gate.md`) failed its third and last allowed round: `gate.md` (= `gate_round3.md`) says `gate: fail (1 must-fix, 0 should-fix)`.
Per `docs/pipeline/episode.md` ("Fix and re-run fresh until `gate: pass`, at most 3 rounds; if it still fails, write `evaluation.md` with the first line `not ready: content gate` and stop"), nothing was voiced, drawn or built: no claim check (3b), no `video.mp4`, no `thumbnail.png`, no judge.

## Where the gate stands
- Round 1: `gate: fail (9 must-fix, 1 should-fix)` (`gate_round1.md`, student `gate_student1.md`): kind words ("A I" for both the agent and the model), "one step" of what, the hook's "never move" overclaim, the takeaway's before without an owner, "your admin" without whose, the open folder and the stop-2 picture, card words the voice never says, old words in support files. All fixed in the words and `viewer.md`.
- Round 2: `gate: fail (2 must-fix, 0 should-fix)` (`gate_round2.md`, student `gate_student2.md`): bookkeeping only (the cut-word sweep typed instead of pasted, which missed `package.md:48`; Q2's key held Q3's clause). Fixed.
- Round 3: `gate: fail (1 must-fix, 0 should-fix)` (`gate_round3.md`, student `gate_student3.md`). The critic: nothing the viewer hears or sees fails; G1, G2, G3 and G10 pass in full; every round-1 and round-2 fail is fixed in content.
  - M1 (must-fix, G12, L74): bookkeeping only, 0 spoken words: the L74 entry described a filter the sweep didn't run and said "round 2"; the pasted output was clipped by a `cut` not shown. **Fixed after round 3** (`lesson.md`: the L74 entry rewritten, the sweep re-run with `| cut -c1-160` in every command and re-pasted, the sweep block's own lines and `lesson.md:46` named), but not re-gated.

## For the owner
The words are ready for a claim check if you accept the post-round-3 bookkeeping fix: `film/script.txt` (130 words by `wc -w`, cap 131; line 1 is 20 spoken words, no spelled letters), `viewer.md` (18 items), `lesson.md`, `beats.md` (21 shots), `package.md` (title "Gemini Agent Takes Claude 5.5: No Second App for Your Work"), `research.md`, `brief.json`.
Story: a compact camera (lens built in: new lens, second camera) vs a system camera (lens comes off, even other makers'; photos stay in the body) for a one-maker AI app vs the Gemini agent with Claude plugged in once your company's admin allows it.
Decide: run a fresh gate round 4 or accept round 3 with the bookkeeping fix; then steps 3b-6 (`progress.md`, Next).
Known risks for the claim check and judge: the hook scores 72 STRONG (the minimum) and runs 20 spoken words (time it in a draft voicing, L46); the before is a generic one-maker app, since Claude was already offered in the agent in October (`research.md`, premise check); OpenAI's preview is only in the description.
