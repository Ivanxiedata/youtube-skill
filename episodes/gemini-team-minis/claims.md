# Claims: gemini-team-minis (workflow step 3b, claim checker; did not write the script)

Sources fetched 2026-12-18 with `curl -sL` (browser `-A`) into a scratch folder, HTML stripped, every quote found with `str.find` on letters/digits text (all hits, no -1 for quoted sentences). All four fetches succeeded.
G = Google Workspace blog (Dec 9, 2026). W = eWeek. D = Duke HR ID policy. A = Avigilon badge systems.
Key quotes:
- G4: "A new team mini always starts with zero access to your private data."
- G3: "Each team mini gets its own verified Workspace account, ..."
- G2: "Team minis are dedicated coworker agents that collaborate across your team on standing functions, roles, or projects."
- G5: "Share specific Drive folders, forward relevant email threads, or invite it into a Chat space, so it sees only the context required for its role."
- G7: "Your Gemini agent and personal minis operate under your individual Workspace identity for private, behind-the-scenes work."
- G8: "While the Gemini agent supports you across your entire Workspace, minis are specialized agents ..."
- G16: "matching each agent's identity and data boundary to the job it does."
- G6: "We are starting to roll out minis in preview, starting with team minis."
- W11: "A personal assistant works under an employee's account. A team mini has an account of its own, ..."
- D: "The Duke ID is not transferable to other individuals under any circumstances."
- A: "grant access according to individual permissions set up by an administrator"; "The door is unlocked or remains locked, depending on if the user has the proper credentials and permissions to enter."

| # | Claim (where) | Source and quoted sentence | Verdict | Suggested fix |
|---|---|---|---|---|
| 1 | "Google's Gemini team minis give you coworker agents" (script 1) | G2 "Team minis are dedicated coworker agents ..." | holds | |
| 2 | "coworker agents" as the kind word (script 1; shot 1 label COWORKER AGENTS) | G2, same sentence; Google's own term | holds | |
| 3 | "with zero access to your private data, until you share" (script 1) | G4 "A new team mini always starts with zero access to your private data." G5 share folders/threads/Chat space | holds | |
| 4 | Hook states the feature in the present tense with no "preview" (script 1) | G6 "We are starting to roll out minis in preview, starting with team minis." G13 creation off by default for enterprise orgs | narrower | Add "in preview": "Google's Gemini team minis, in preview, give you coworker agents with zero access to your private data, until you share." (20 words, within 18-20). Else leave to the description. FIXED (claim-fix pass): line 1 now "Google's Gemini team minis, in preview, are coworker agents ..."; shot 1 card "IN PREVIEW: COWORKER AGENTS"; re-check row holds. |
| 5 | "A new hire's badge shows how." / shot 4 card (script 2) | Framing line, no factual claim; the analogy is carried by rows 6-8 | holds | |
| 6 | "A new hire, lent your badge, opens every door you can." (script 3; shots 5, 6; label OPENS EVERY DOOR YOU CAN) | A "grant access according to individual permissions set up by an administrator"; A "The door is unlocked ... depending on if the user has the proper credentials and permissions". The badge carries its holder's permissions, so a lent badge opens the lender's doors. D says the ID "is not transferable", i.e. lending is against policy, which the line does not claim is allowed | holds | |
| 7 | "Their own badge opens only their job's doors." (script 4; shot 7 label ONLY THEIR JOB'S DOORS) | A "individual permissions set up by an administrator"; D "not transferable". Neither ties the permissions to the "job" | narrower | "Their own badge opens only their permitted doors." (same 8 words); shot 7 label "ONLY THEIR PERMITTED DOORS". FIXED: line 4 "Their own badge opens only their doors."; shot 7 card "ONLY THEIR DOORS"; "job's" removed from every file. |
| 8 | "THEIR OWN BADGE" tag, desk hands the badge (shot 7, shot 12) | D "not transferable to other individuals" (own badge); A "set up by an administrator" (desk) | holds | |
| 9 | "Your Gemini agent ... works as you" (script 5; shot 9 label WORKS AS YOU, LIKE A LENT BADGE) | G7 "operate under your individual Workspace identity"; W11 "works under an employee's account". "Works as you" paraphrases "operate under your identity" | holds | |
| 10 | "Google's assistant" as the kind word for the Gemini agent (script 5; shot 8 label GOOGLE'S ASSISTANT) | G never calls it an assistant (no hit for "assistant" in G). Only W11 says "A personal assistant works under an employee's account", and that is eWeek's word, not Google's | narrower | "Your Gemini agent, a personal assistant, works as you, like a lent badge." (+1 word) or "Your Gemini agent, the personal one, works as you ..." (+1). Shot 8 label "PERSONAL ASSISTANT" (eWeek's term). Do not credit it to Google. FIXED: line 5 "Your Gemini agent, Google's personal agent, ..." (G's "personal agents", research.md row 17); card "GOOGLE'S PERSONAL AGENT". |
| 11 | "like a lent badge" for the Gemini agent (script 5, 8) | Analogy. G7 identity is yours; no source says it is lent. Marked as a simile | holds | |
| 12 | "You'd think a team mini must too." / shot 10 card A TEAM MINI MUST TOO? (script 6) | Viewer assumption, no factual claim. W11 shows the contrast is real | holds | |
| 13 | "Google says a team mini ... gets its own account" (script 6; shot 11 GOOGLE SAYS, shot 13 ITS OWN ACCOUNT) | G3 "Each team mini gets its own verified Workspace account ..." | holds | |
| 14 | "like the new hire" (script 6; shot 12 LIKE THE NEW HIRE) | Analogy. Stops: desk sets the badge (X1), person vs AI (X2), both drawn | holds | |
| 15 | "since it serves your team" as Google's stated reason (script 6; shot 14 label SERVES YOUR TEAM) | G2 says team minis "collaborate across your team" (fact: holds). But the reason for the own account is G16 "matching each agent's identity and data boundary to the job it does". The "since" links two facts Google does not link this way, and it sits under "Google says" | narrower | "..., gets its own account, to fit its job." (4 words vs 5). Shot 14 label "SERVES YOUR TEAM" alone is fine as a fact (G2). FIXED: line 6 "... gets its own account, for its job." (G16 "matching each agent's identity ... to the job it does"); card "FOR ITS JOB". |
| 16 | "It opens only what you share" (script 7; shot 15 label OPENS ONLY WHAT YOU SHARE) | G5 "... so it sees only the context required for its role." G says what is shared gives it context; "only what you share" is a paraphrase, and it is Google's design, stated as fact with no credit in the line (line 6's "Google says" is a sentence before). It also has its own Drive, email, Calendar (G3) | narrower | "Google says it sees only what you share: our example, one folder of twenty." Word-neutral if "So, what we learned:" becomes "So we learned:" (-1) and the 3-word credit is paid for elsewhere; or "It sees only what you share, Google says: ..." (+2). Shot 15 label "SEES ONLY WHAT YOU SHARE". FIXED: line 7 "Google says it opens only what you share: ..."; card "GOOGLE SAYS: OPENS ONLY WHAT YOU SHARE". "opens" kept for one verb across story and tech (L76); the re-check rules it a fair paraphrase. |
| 17 | "our example, one folder of twenty" (script 7; shot 16 counter OUR EXAMPLE: 1 FOLDER OF 20) | Invented numbers, marked "our example" in the line and on the card | holds | |
| 18 | "your Gemini agent opens all twenty folders" (script 8; shot 9, 18, 19 icons 20 amber, counter OUR EXAMPLE: 20 OF 20 FOLDERS, takeaway card) | G8 "the Gemini agent supports you across your entire Workspace"; G7 works under your identity. The sources say reach and identity, not that it opens every folder. Marked "our example" on the cards (shots 9, 18, 19 counters/tag) but not in the spoken line | narrower | "like a lent badge, your Gemini agent can reach all twenty folders." (+1 word; offset "So, what we learned:" -> "So we learned:" -1). Card: "... YOUR GEMINI AGENT CAN REACH ALL 20 FOLDERS." Keep "OUR EXAMPLE" tag on the same card. FIXED: line 8 "... your Gemini agent can open all twenty folders." ("can open", not "can reach", keeps one verb, L76); takeaway card "... CAN OPEN ALL 20 FOLDERS." with "OUR EXAMPLE". |
| 19 | "A team mini, only the one you share." (script 8; card A TEAM MINI, ONLY THE ONE YOU SHARE; counter OUR EXAMPLE: 1 OF 20 FOLDERS) | G5 as row 16; same credit gap. Number marked "our example" on card | narrower | "A team mini, only the one you share, Google says." (+2) or keep and rely on row 16's credit in the previous line; card "A TEAM MINI SEES ONLY THE ONE YOU SHARE." FIXED: the credit is in line 7 ("Google says it opens only what you share"); the takeaway card restates the spoken takeaway word for word. |
| 20 | "Want more? Subscribe, and comment what we should explain next." (script 9; shots 20, 21) | Channel call to action, no claim | holds | |
| 21 | Title: "Gemini Team Minis Start With 0 Access to Your Private Data" | G4 "A new team mini always starts with zero access to your private data." Keeps "private data" and "start"; "0" for "zero" | holds | |
| 22 | Thumbnail "LEARN GOOGLE'S GEMINI TEAM MINIS IN 60 SECONDS" (package.md; shot 0) | G names "team minis"; "Google's" = the maker (G). "60 seconds" is the channel's format | holds | |
| 23 | Corner tag "Gemini Team Minis · 60s" (every frame) | Topic name from G; runtime is ours | holds | |
| 24 | Shot 2 label ZERO ACCESS TO YOUR PRIVATE DATA, tag YOUR PRIVATE DATA, 20 dark icons | G4; the label sits with UNTIL YOU SHARE (shot 3), so the "at the start" condition is carried. 20 icons are unnumbered and shown before OUR EXAMPLE appears | holds | |
| 25 | Shot 1 tag TEAM MINI beside the narrator; shot 8 tag YOUR GEMINI AGENT | G2, G7 | holds | |
| 26 | Shot 3, 15 chip YOU SHARE; hand passes a folder | G5 "Share specific Drive folders ..." | holds | |
| 27 | Shot 6 and 7: 5 doors, one opens vs all five (viewer.md items 6-8) | Invented story picture, not printed as a number; analogy only | holds | |
| 28 | viewer.md On screen 1-22 | Same cards as the shot table; same verdicts as rows 6-26 | holds | See rows 7, 10, 15, 16, 18, 19 for the cards that need changes. |
| 29 | Description 1: "Gemini team minis, in preview in Google Workspace since December 9, 2026, are coworker agents: each gets its own verified Workspace account, Google says." | G date Dec 9, 2026; G6 "starting to roll out minis in preview"; W "On Dec 9 Google began rolling out a preview"; G2; G3 | holds | Optional: "rolling out in preview since December 9" (G6 says rollout is gradual). |
| 30 | Description 2: "A new team mini starts with zero access to your private data." | G4 | holds | |
| 31 | Description 2: "You share Drive folders, forward email threads or invite it into a Chat space" | G5 | holds | |
| 32 | Description 2: "and the AI agent opens only what you share." | G5 "so it sees only the context required for its role"; W12 "Teams can supply context by sharing a Drive folder or forwarding a relevant email thread". Google's design as fact, "opens" vs "sees" | narrower | "..., so it sees only the context its role needs, Google says." FIXED: package.md description line 2 now ends "so the AI agent sees only the context its role needs, Google says." |

## Summary
Rows: 32. Holds: 24. Narrower: 8 (rows 4, 7, 10, 15, 16, 18, 19, 32). Wrong: 0.
Fetches: G, W, D, A all succeeded. Every quoted sentence was found.
"Google's assistant" is the clearest miss: G does not use the word; only eWeek says "personal assistant".

Our-example numbers (twenty, one, 5 doors): marked "our example" in the spoken line 7 and on the shot 9, 16, 18, 19 cards. Spoken line 8's "twenty folders" is not marked in the line; the same card carries "OUR EXAMPLE" (acceptable by the rule). The 5 doors are drawn, never printed.

Checked specifically:
- "works as you": holds (G7 identity; W11 account).
- "opens all twenty folders": narrower. Sources give identity and reach (G7, G8), not "opens every folder". Use "can reach".
- "since it serves your team" as Google's reason: narrower. G2 supports "serves your team"; the reason Google gives is G16, "matching each agent's identity ... to the job it does".
- "Google's assistant": narrower (eWeek's word, not Google's).
- "coworker agents": holds (G2, Google's own term).
- "zero access to your private data, until you share": holds. Preview and the enterprise admin switch are dropped from the spoken line (row 4).
- "opens only what you share": narrower (G says "sees only the context required for its role"; credit missing).
- Title "Start With 0 Access to Your Private Data": holds.

## Narrower rows with suggested wording
- Row 4 (script 1): add "in preview": "Google's Gemini team minis, in preview, give you coworker agents with zero access to your private data, until you share." (20 words, line 1 stays 18-20; total +2, so cut elsewhere).
- Row 7 (script 4, shot 7): "Their own badge opens only their permitted doors." Label "ONLY THEIR PERMITTED DOORS". (same count)
- Row 10 (script 5, shot 8): "Your Gemini agent, a personal assistant, works as you, like a lent badge." Label "PERSONAL ASSISTANT". (+1)
- Row 15 (script 6): "... gets its own account, to fit its job." (-1)
- Row 16 (script 7, shot 15): "Google says it sees only what you share: our example, one folder of twenty." Label "SEES ONLY WHAT YOU SHARE". (+3)
- Row 18 (script 8, shots 18, 19 card): "like a lent badge, your Gemini agent can reach all twenty folders." Card "... CAN REACH ALL 20 FOLDERS." (+1)
- Row 19 (script 8, card): "A team mini, only the one you share." fine if row 16 carries the credit; card "A TEAM MINI SEES ONLY THE ONE YOU SHARE."
- Row 32 (description): "..., so it sees only the context its role needs, Google says."
- Word budget: rows 4, 10, 16, 18 add 2+1+3+1 = 7 words; row 15 saves 1. Pay with "So, what we learned:" -> "So we learned:" (-1), and line 4/5 trims, or take only rows 10, 15, 16, 18 (+4, -1, -1 for "So") and keep the 125 cap by dropping "A new hire's badge shows how." to "A badge shows how." (-2) and "give you" etc. The owner or script writer picks.

## Re-check after the claim fixes (fresh worker)
Fetched G, W, D, A again into a temp folder; every quote below was located with `str.find` (not -1) unless noted.

| # | New line or card | Source and quoted sentence | Verdict (holds / narrower / wrong) | Suggested fix |
|---|---|---|---|---|
| 1 | Line 1: "Google's Gemini team minis, in preview, are coworker agents with zero access to your private data, until you share." | G: "Team minis are dedicated coworker agents"; "A new team mini always starts with zero access to your private data"; "We are starting to roll out minis in preview, starting with team minis". W: "Google began rolling out a preview of Gemini team minis" | holds | |
| 2 | Card "IN PREVIEW: COWORKER AGENTS" | Same G sentences as row 1 (preview, "coworker agents") | holds | |
| 3 | Line 3: "A new hire, lent your badge, opens your doors." | A: "grant access according to individual permissions set up by an administrator"; "proper credentials and permissions". A badge carries its holder's permissions, so a lent badge opens the lender's doors. D: ID "not transferable" (lending is against policy; the line does not say it is allowed) | holds | |
| 4 | Card "OPENS YOUR DOORS" | Same as row 3 | holds | |
| 5 | Line 4: "Their own badge opens only their doors." | A: "individual permissions set up by an administrator"; D: "not transferable to other individuals". "Their doors" = the ones their own badge is set to open; no "job" claim any more | holds | |
| 6 | Card "ONLY THEIR DOORS" | Same as row 5 | holds | |
| 7 | Line 5: "Your Gemini agent, Google's personal agent, works as you, like a lent badge." | G: "dual agent model ... between personal agents and coworker agents"; "Your Gemini agent and personal minis operate under your individual Workspace identity". W: "A personal assistant works under an employee's account". "Personal agent" is Google's own category word; "works as you" paraphrases "operate under your identity"; "like a lent badge" is a marked simile | holds | |
| 8 | Card "GOOGLE'S PERSONAL AGENT" | Same as row 7 | holds | |
| 9 | Line 6: "You'd think a team mini must too. Google says a team mini, like the new hire, gets its own account, for its job." | G: "Each team mini gets its own verified Workspace account"; "matching each agent's identity and data boundary to the job it does". First sentence is framing, not a claim | holds | |
| 10 | Card "FOR ITS JOB" (team mini at a table with two teammates) | G: "matching each agent's identity ... to the job it does"; "dedicated coworker agents that collaborate across your team". The table drawing is illustration | holds | |
| 11 | Line 7: "Google says it opens only what you share: our example, one folder of twenty." | G: "Share specific Drive folders, forward relevant email threads or invite it into a Chat space, so it sees only the context required for its role." "Opens only what you share" is a fair plain-word paraphrase (credited to Google); "one folder of twenty" carries "our example" in the line | holds | |
| 12 | Card "GOOGLE SAYS: OPENS ONLY WHAT YOU SHARE" | Same as row 11; credit is on the card | holds | |
| 13 | Line 8, first half: "like a lent badge, your Gemini agent can open all twenty folders." | G: "Your Gemini agent ... operate under your individual Workspace identity"; "supports you across your entire Workspace". Under your identity it can reach what you can; "can open" is a capability, inside the marked example ("twenty" is our number, and the card carries OUR EXAMPLE) | holds | Optional: "can reach" is the closer verb, but "opens" is the channel's verb and the claim is modest. |
| 14 | Line 8, second half: "A team mini, only the one you share." | G: "so it sees only the context required for its role" (after the share list); credit given in line 7 | holds | |
| 15 | Takeaway card "LIKE A LENT BADGE, YOUR GEMINI AGENT CAN OPEN ALL 20 FOLDERS." / "A TEAM MINI, ONLY THE ONE YOU SHARE." tagged "OUR EXAMPLE" | Same as rows 13-14; the invented 20 and 1 carry "OUR EXAMPLE" on the same card | holds | |
| 16 | Description line 2: "A new team mini starts with zero access to your private data. You share Drive folders, forward email threads or invite it into a Chat space, so the AI agent sees only the context its role needs, Google says." | G: "A new team mini always starts with zero access to your private data"; "Share specific Drive folders, forward relevant email threads or invite it into a Chat space, so it sees only the context required for its role." W: "Teams can supply context by sharing a Drive folder or forwarding a relevant email thread" | holds | |

Summary: 16 rows re-checked, 16 hold, 0 narrower, 0 wrong; all eight earlier narrower rows (4, 7, 10, 15, 16, 18, 19, 32) are now fixed. One optional note on row 13 ("can open" vs "can reach"), no change needed.

## Re-check 2: line 1 after the time cut (fresh worker)

Source opened: https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace (fetched with curl, HTML stripped, text collapsed to letters, digits and single spaces, `str.find`). Hits: "Team minis are dedicated coworker agents" at index 7238; "A new team mini always starts with zero access to your private data" at index 7473-7522; "We are starting to roll out minis in preview, starting with team minis" at index 7748.

| # | Line or card | Source and quoted sentence | Verdict (holds / narrower / wrong) | Suggested fix |
|---|---|---|---|---|
| 1 | Line 1: "Google's Gemini team minis, in preview, are coworker agents that start with zero access to your private data." | "Team minis are dedicated coworker agents that collaborate across your team"; "A new team mini always starts with zero access to your private data"; "We are starting to roll out minis in preview, starting with team minis". "Start with" matches "starts with"; "Gemini" and "Google" are the source's own framing. | holds | |
| 2 | Card (shot 2): "START WITH ZERO ACCESS" (team mini beside a shelf of dark folders) | Same sentence as row 1: "always starts with zero access to your private data". Dark folders illustrate the zero access. | holds | |
| 3 | Card (shot 3): "TO YOUR PRIVATE DATA" (shelf tagged "YOUR PRIVATE DATA", all dark) | Same sentence as row 1: "zero access to your private data". The two cards read as one phrase, as in the source. | holds | |

Summary: 3 rows re-checked, 3 hold, 0 narrower, 0 wrong; the cut line and both cards match the source's "always starts with zero access to your private data".

## Re-check 3: the conclusion after judge round 1 (fresh worker)

Source opened: https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace (curl, HTML stripped, text collapsed to letters, digits and single spaces, `str.find`). Hits: "supports you across your entire Workspace" at 6046; "operate under your individual Workspace identity" at 6792; "Share specific Drive folders" at 7570; "so it sees only the context required for its role" at 7661. Context read: research.md "Our example" and narrowing list; claims.md rows 18-19 and the earlier re-checks.

| # | Line or card | Source and quoted sentence | Verdict (holds / narrower / wrong) | Suggested fix |
|---|---|---|---|---|
| 1 | Line 8, first half: "So, what we learned: like a lent badge, your Gemini agent can open all twenty folders" | "While the Gemini agent supports you across your entire Workspace"; "Your Gemini agent and personal minis operate under your individual Workspace identity". Under your identity it reaches what you reach; "can open" states a capability, not that it does open them; "like a lent badge" is a marked simile; "twenty" is our invented number, said as "our example" in line 7 and tagged on the card. The source does not say "open every folder", so this rests on the identity sentence | holds | Optional: "can reach" is closer to the source; same as the earlier note on row 13, no change needed |
| 2 | Line 8, second half: "a team mini, only the one folder you share" | "Share specific Drive folders, forward relevant email threads or invite it into a Chat space, so it sees only the context required for its role"; "A new team mini always starts with zero access to your private data". Credit to Google is in line 7 ("Google says it opens only what you share"). In our example the role needs one folder and you share that one, so "only the one folder you share" follows | holds | |
| 3 | Takeaway card: "LIKE A LENT BADGE, YOUR GEMINI AGENT CAN OPEN ALL 20 FOLDERS;" / "A TEAM MINI, ONLY THE ONE FOLDER YOU SHARE." tagged "OUR EXAMPLE" | Same as rows 1-2. The invented 20 and 1 carry "OUR EXAMPLE" on the same card; the card restates the spoken line | holds | |

Summary: 3 rows re-checked, 3 hold, 0 narrower, 0 wrong; the changed line 8 and its card match the identity and share-scope sentences, with the numbers marked as our example.
