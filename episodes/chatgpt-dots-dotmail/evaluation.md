not ready: content gate

# Evaluation: chatgpt-dots-dotmail

The content gate (step 3a, `docs/roles/content-gate.md`) failed all 3 rounds allowed, so the episode stopped before the claim check: nothing was voiced, drawn or built, and there is no `video.mp4` or `thumbnail.png`. The owner decides (workflow 3a: "at most 3 rounds, then the owner decides").

- Premise: **holds** (`research.md`, premise check: OpenAI's help article "Set up and use your dot's email").
- Round 1 (`gate_round1.md`): fail, 7 must-fix, 2 should-fix (hook wider than row 2, line 1 order, missing "without connecting your inbox", takeaway condition, meter label, Why it matters, stale support files).
- Round 2 (`gate_round2.md`): fail, 4 must-fix, 4 should-fix (line 5 had no cause, line 8 as the before side, support-file verbs, sweep record).
- Round 3 (`gate_round3.md` = `gate.md`): fail, 3 must-fix, 2 should-fix:
  1. Line 6 "But unlike a carbon copy, a C C'd dot normally replies to all." never says what can go wrong; the critic's 0-net fix: "Unlike a carbon copy, a C C'd dot normally replies to all, outsiders too." paid by line 3 "a dot can search" -> "a dot searches" (row 10, "even people outside your workspace"); item 13 and Q3 follow.
  2. `lesson.md`: the takeaway condition list holds before-side words; the L66 entry ticks a condition on line 5; the L98 entry quotes only the first takeaway sentence (0 spoken words).
  3. The sweep's cut list was not built from a per-file diff of every edited file (0 spoken words; the critic found no leftover wording).
  Should-fix: "normally" missing in `research.md` row 10's Fact cell and `brief.json`; draw OpenAI's reminder note (the task's result) in item 10.

Every round's fails are in `mistakes.md` (step `gate`). Student answers were right in all 3 rounds (main idea and all 3 questions); the fails are wording, a missing consequence on the limit line, and bookkeeping.
