# chatgpt-shared-usage-allowance progress

## Status
not ready: content gate (3 rounds failed; round 3 on sweep-record bookkeeping only); words ready for a re-gate, nothing voiced or drawn

## Next
1. Owner decides: allow a 4th gate round, or approve the words as they are. The round-3 must-fix (sweep record in `lesson.md`) was fixed after the round, and no fresh gate has checked it: the opening note no longer exempts files, the commands are pasted, and reasons are per hit. Re-run `$RUNNER_TEMP/chatgpt-shared-usage-allowance/sweep.py` (scratch: rebuild it from the record's pasted commands if the scratch folder is gone), then run a fresh student (Sonnet) on `viewer.md` and a fresh critic (Opus) in re-gate mode with `gate_round3.md`.
2. Open should-fix (`gate_round3.md` 2): "rolling out" without "to Plus". Its shortest form is "rolling out to Plus" in the takeaway (+2). The critic's paired cut is "even" in line 6 (-1), so 121 words; the voice would have about 0.3 s of margin under 60 s. Decide before the claim check.
3. After a gate pass: step 3b claim check (fresh Sonnet). It reads `script.md`, `beats.md` ON SCREEN, `package.md`'s title and thumbnail, and writes `claims.md`. Then steps 4-5 on a Sonnet maker, with the beat holds at 1.35 s (draft 4: voice 57.07 s with 0.95 s gaps), and step 6 judge (fresh Opus).

## Blockers
- The content gate failed its 3 allowed rounds (daily-run rule); the owner decides.

## Decisions
- 2026-12-19: story = a shared phone plan (Verizon Share Everything, 2012: unlimited texts, one data allowance for up to 10 devices; AP: before, separate data plans for each device; AT&T: video uses the most data). The reason: its mechanism matches the tech's: one allowance shared across devices or apps, texts that don't count, and bigger uses that cost more.
- 2026-12-19: calls are left out of the story, because ChatGPT's Voice counts (stop X1). Row 11 (a percentage, not a fixed number) is not a stop: a data allowance is no fixed number of videos either.
- 2026-12-19: the now is Codex sharing one allowance. Instant text chats being unlimited "remains" (row 2), so it is said with "still" and never set against the before (gate round 1).
- 2026-12-19: line 1 stays at 15 words (7.04 s in the draft voicing; the cap is 7.5 s). The hook scores 50 WEAK as spoken; the reasons are in `beats.md`. No word payment comes from line 1 (L108, L128).
- 2026-12-19: should-fixes dropped for the 60 s cap, each with its shortest form recorded in `lesson.md`: "tier" for Plus, and "to Plus" after "rolling out".

## Log
- 2026-12-19 daily run: steps 1-3 done (`research.md`, `brief.json`, `package.md`, `lesson.md`, `beats.md`, `script.md`, `film/script.txt`, `viewer.md`). Four draft voicings on Sonnet (scratch only) timed line 1 and the voice. Content gate rounds 1-3 (Sonnet students, Opus critics) failed: 4, 3, then 1 must-fix, the last one bookkeeping only. `evaluation.md` says `not ready: content gate`. Round-3 bookkeeping was fixed after the round, without a fresh gate. `mistakes.md` holds every redo.
