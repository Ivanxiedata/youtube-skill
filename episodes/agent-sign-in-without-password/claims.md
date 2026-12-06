# Claims: agent-sign-in-without-password (workflow step 3b)

Method: every source in research.md was fetched fresh with `curl -sL` (browser user agent), stripped of HTML with Python, collapsed to lowercase letters, digits and single spaces, and each quote located with `str.find`. All quoted sentences were found. Sources: [R] OpenAI release notes (entry December 2, 2026, same entry as the 1Password item), [C] OpenAI cloud browser, [D] 1Password dots, [A] 1Password for agents, [P] partner page, [B] 1Password blog, [W1] Wikipedia, [W2] Brick Underground. Scene lines are checked against "our scene" in research.md.

| # | where | claim | source and quoted sentence | verdict | fix |
|---|---|---|---|---|---|
| 1 | script L1 | 1Password is a password manager | [P]/[D]: logins "saved in your ... connected 1Password vault" (R: "connected 1Password vault") | holds | |
| 2 | script L1 | your AI can use a login saved in 1Password | [R] "it can also sign in to supported websites using logins saved in your ChatGPT Password Manager, connected 1Password vault..." | holds | |
| 3 | script L1 | the use lasts up to thirty days | [A] "the agent may continue to use 1Password to sign in to the website with it for up to 30 days" | holds | |
| 4 | script L1 | never before your yes | [A] "It can't approve its own sign in requests through 1Password"; [D] "1Password shows you an approval prompt" | holds | |
| 5 | script L2 | you'd think it needs your password | framing of a misconception; [D] "so you don't have to share your passwords with the agent" | holds | |
| 6 | script L2 | OpenAI says ChatGPT never sees it | [R] "Your password isn't shown to the AI model." (also [C]). Source says the AI model, not ChatGPT as a whole, and "isn't shown" | narrower | "OpenAI says the AI model never sees it." (+2 words; or "OpenAI says the model never sees it." +1) |
| 7 | script L3 | a dog walker comes; you run home or hand him a key | our scene; [W2] "This key could also be used for the cleaning person, the dog walker" | holds (scene) | |
| 8 | script L4 | before, your AI stopped at logins | [C] "When ChatGPT reaches a supported sign-in page, it pauses and asks you to sign in." | holds | |
| 9 | script L4 | you typed it | [C] "You can enter your credentials yourself" | holds | |
| 10 | script L4 | or pasted it where the AI may see it | [B] "users often provide credentials directly into a browser-use AI app" / "may expose those credentials to the agent and the underlying LLM". People did it with browser-use AI apps, and [C] says "Don't paste your password or verification code into chat"; "your AI" implies ChatGPT (narrowing 4) | narrower | "Before, AI apps stopped at logins; you typed it, or pasted it where the AI may see it." (same word count) |
| 11 | script L5 | now a doorman keeps your key | our scene; [W2] "a key you leave with your doorman" | holds (scene) | |
| 12 | script L5 | opens after your yes | our scene; [W1] "opening doors and screening visitors" | holds (scene) | |
| 13 | script L6 | after your yes, 1Password fills the login | [D] "1Password fills the approved login and submits the sign-in form" | holds | |
| 14 | script L6 | out of the AI's view | [A] "fills your username, password, and one-time password directly into the website's sign-in form outside the agent's view" | holds | |
| 15 | script L7 | like the doorman, 1Password lets the AI in after your yes | analogy; [A] 30-day approval is covered by the UNLIKE card (shot 14) and line 1 | holds | |
| 16 | script L7 | keeping your password | [A] "doesn't give the agent access to your 1Password vaults"; [P] "without exposing your password to the AI model" | holds | |
| 17 | script L8 | outro | no factual claim | holds | |
| 18 | shot 1 | "LEARN CHATGPT'S 1PASSWORD SIGN-IN", sticker "IN 60 SECONDS" | brand card; [R] 1Password sign-in in ChatGPT | holds | |
| 19 | shot 2 | "YOUR AI: CHATGPT" | [R] ChatGPT Work and dots | holds | |
| 20 | shot 2 | "1PASSWORD: YOUR SAVED LOGINS" | [R] "logins saved in your ... connected 1Password vault" | holds | |
| 21 | shot 2, 10, 15, 3b | "OUR EXAMPLE: YOUR AIRLINE LOGIN" / "AIRLINE LOGIN" | [P] "Let dots safely sign in to your airline accounts to monitor flight fares and book when prices drop"; labelled example | holds | |
| 22 | shot 3 | "SAME LOGIN: NO NEW YES" on a later day | [A] "may continue to use 1Password to sign in ... for up to 30 days"; "up to" kept in the next label | holds | |
| 23 | shot 3 | "ONE YES: THIS LOGIN, UP TO 30 DAYS" | [A] same; [D] "Your approval for ChatGPT to use a login expires after 30 days." | holds | |
| 24 | shot 3b, 15 | "CHATGPT WANTS TO SIGN IN", APPROVE / DENY on a phone | [D] "approval prompt that includes: That the request is from ChatGPT"; [A] "You can approve, choose a different login item to use, or deny the request"; 1Password for iOS works with the ChatGPT iOS app | holds | |
| 25 | shot 4 | "YOUR PASSWORD?", "YOU'D THINK" | framing | holds | |
| 26 | shot 5 | card "OPENAI SAYS: CHATGPT NEVER SEES YOUR PASSWORD" | same as row 6 | narrower | "OPENAI SAYS: THE AI MODEL NEVER SEES YOUR PASSWORD" (match the spoken fix) |
| 27 | shot 7-9 | walker, dog, padlock, run home, "NOW HE HOLDS YOUR KEY" | our scene | holds (scene) | |
| 28 | shot 10 | "WAITING FOR YOU", pause sign | [C] "it pauses and asks you to sign in" | holds | |
| 29 | shot 11 | mascot types the password | [C] "You can enter your credentials yourself" (secure form hidden from model, not shown as exposed) | holds | |
| 30 | shot 12 | "THE AI MAY SEE IT"; message "MY PASSWORD: ••••••••" | [B] "may expose those credentials to the agent and the underlying LLM" ("may" kept) | holds | |
| 31 | shot 12, 18 | meter "YOUR PASSWORD IN THE AI'S CHAT" fills to "YES" (before) | [B] pasting into a browser-use AI app; the meter says it is in the chat, not that the AI saw it | holds | |
| 32 | shot 13 | lobby, doorman in amber cap holds "YOUR KEY" | our scene; [W2] key left with the doorman | holds (scene) | |
| 33 | shot 14 | doorman phones you, "LET THE WALKER IN?", door opens, "HE NEVER HOLDS YOUR KEY" | our scene (research.md "Our scene"); [W2] use for the dog walker "at your discretion" | holds (scene) | |
| 34 | shot 14 | "UNLIKE THE DOORMAN:" "HE ASKS EACH VISIT" | our scene, the analogy's stop | holds (scene) | |
| 35 | shot 14, 17 | "1PASSWORD: ONE YES, UP TO 30 DAYS" | [A] "for up to 30 days" | holds | |
| 36 | shot 16 | key icon fills "EMAIL" and dots, then "SIGNED IN" | [A] "fills your username, password, and one-time password ... then submits the form"; [D] "your dot can continue once sign-in succeeds" | holds | |
| 37 | shot 17 | "OUT OF THE AI'S VIEW"; robot sees "SIGNED IN" | [A] "outside the agent's view"; [P] after sign-in the dot "may be able to see information or take actions within the signed-in account" | holds | |
| 38 | shot 17, 18 | meter at "NO" now | [A] "so you don't need to enter them in the agent's chat" | holds | |
| 39 | shot 18-20 | takeaway card "1PASSWORD LETS THE AI IN AFTER YOUR YES", "KEEPING YOUR PASSWORD" | same as rows 15-16 | holds | |
| 40 | shot 21 | Subscribe and comment buttons | no factual claim | holds | |
| 41 | package | title "1Password in ChatGPT 2026: Your AI Signs In After Your Yes" | [R] December 2, 2026 entry; [D] approval prompt | holds | |
| 42 | package | thumbnail text "LEARN CHATGPT'S / 1PASSWORD SIGN-IN / IN 60 SECONDS" | as row 18 | holds | |
| 43 | package | thumbnail picture: doorman with a key on a ring beside a door, a dog on a lead at the door | our scene; [W2] key with the doorman, the dog walker | holds (scene) | |
| 44 | package, description line 1 | since December 2, 2026, ChatGPT Work and dots can sign in to websites with a login saved in 1Password, after you approve it in 1Password | [R] entry "December 2, 2026": "Sign in to websites with 1Password in ChatGPT Work and dots ... you can choose and approve a saved login from your connected 1Password vault"; [D] "1Password shows you an approval prompt" | holds | |
| 45 | package, description line 2 | 1Password fills the login outside the AI's view | [A] "outside the agent's view" | holds | |
| 46 | package, description line 2 | OpenAI says your password isn't shown to the AI model | [R] "Your password isn't shown to the AI model." | holds | |
| 47 | package, description line 2 | approval lasts up to 30 days for that login | [A] "...sign in to the website with it for up to 30 days"; [D] "Your approval for ChatGPT to use a login expires after 30 days." | holds | |

## Summary
47 rows. Holds 44 (7 of them as "our scene"), narrower 3 (rows 6, 10, 26), wrong 0.

## Fixes applied (writer, after the claim check)
- Row 6 and row 26: line 2 is now "OpenAI says ChatGPT's model never sees it." (+1 word, 123 total); the shot-5 card is "OPENAI SAYS: CHATGPT'S MODEL NEVER SEES YOUR PASSWORD" (viewer.md item 6, beats.md shot 5). Fixed in `film/script.txt`, `script.md`, `viewer.md`, `beats.md`, `lesson.md`.
- Row 10: line 4 is now "Before, AI apps stopped at logins; you typed it, or pasted it where the AI may see it." (same count); the chat window in viewer.md item 12 / beats.md shot 12 is "CHAT WITH AN AI APP". Fixed in the same five files.
- Sweep: `grep -rinE "chat ?g ?p ?t never|chatgpt never|your a ?i stopped|chat with your ai|chatgpt never sees your"` over the folder (gate, claims and mistakes files left out): empty.

## Re-check after judge round 1 (changed lines)
Sources re-fetched 2026-12-06 with `curl -sL` (browser user agent), stripped, collapsed; each quote found with `str.find`.

| # | where | claim | source and quoted sentence | holds / narrower / wrong | fix (exact words, same word count or fewer) |
|---|---|---|---|---|---|
| 1 | script line 1 (hook) | "1Password in ChatGPT: a password manager signs your AI in, never before your yes." | [R] "Sign in to websites with 1Password in ChatGPT Work and dots"; [D] "1Password shows you an approval prompt"; [A] "It can't approve its own sign-in requests" | holds | |
| 2 | script line 2 | "You'd think it needs your password; OpenAI says its model never sees it." | [R] and [C] "Your password isn't shown to the AI model." (attributed to OpenAI; [S] "depends on how the developer builds its service") | holds (paraphrase "isn't shown" as "never sees", credited to OpenAI) | |
| 3 | script line 3 | "Before, in AI apps, you typed or pasted it where the AI may see it." | [B] "users often provide credentials directly into a browser-use AI app ... users may expose those credentials to the agent and the underlying LLM"; but [C] "The username and password entered there are not visible to the model" (typing in ChatGPT's secure form was hidden); narrowing list 3 and 4 | narrower: "typed" drops that typing in ChatGPT was already hidden and drops "often"; the source risk is pasting | "Before, in AI apps, people often pasted it where the AI may see it." (14 words, same) |
| 4 | script line 4 | "After your yes, 1Password fills the login out of the AI's view, for up to thirty days." | [D] "1Password fills the approved login and submits the sign-in form"; [A] "outside the agent's view"; [A] "may continue to use 1Password to sign in to the website with it for up to 30 days" | holds | |
| 5 | script line 16 (takeaway) | "So, what we learned: instead of typing or pasting your airline password, like the doorman, 1Password signs the AI in after your yes." | [C] "You can enter your credentials yourself" (typing was the before); [B] pasting; [P] "airline accounts" (our example); [D] approval prompt; no exposure claim in the line | holds (airline login is our example; doorman is our scene) | |
| 6 | beats shot 1 | title card "LEARN" / "1PASSWORD IN CHATGPT" | [R] "1Password in ChatGPT Work and dots" | holds | |
| 7 | beats shot 13 | "THE WALKER NEVER HOLDS YOUR KEY" | our scene; [W2] key left with the doorman for the dog walker, at your discretion; the small card beside it says "UNLIKE THE DOORMAN" | holds (our scene, a story claim, not the feature) | |
| 8 | beats shot 17 | "SAME LOGIN: NO NEW YES" | [A] "may continue to use 1Password to sign in to the website with it for up to 30 days"; [D] "After it expires your dot needs to ask again" | holds (shown inside the 30-day strip) | |
| 9 | beats shot 17 | "ONE YES: THIS LOGIN, UP TO 30 DAYS" | [D] "Your approval for ChatGPT to use a login expires after 30 days." | holds | |
| 10 | beats shot 19 | "INSTEAD OF TYPING OR PASTING YOUR AIRLINE PASSWORD" | [C] "You can enter your credentials yourself"; [B] pasting; [P] "airline accounts"; airline login is our example (labelled in shots 2, 9, 18) | holds | |
| 11 | beats shot 20 | "1PASSWORD SIGNS THE AI IN AFTER YOUR YES" | [R] "you can choose and approve a saved login"; [D] approval prompt, fills and submits | holds | |
| 12 | thumbnail | "LEARN" / "1PASSWORD IN CHATGPT" / "IN 60 SECONDS" | no factual claim beyond the name ([R]) | holds | |

Counts: 12 rows. Holds 11, narrower 1 (row 3), wrong 0.

### Fix applied (writer)
- Re-check row 3 (narrower): line 4 is now "Before, in AI apps, you typed it, or pasted it where the AI may see it." (the comma ties "where the AI may see it" to pasting only; typing in ChatGPT's secure form stays unexposed, row 13). Paid with "for" in line 6 ("out of the AI's view, up to thirty days"). 125 words. Fixed in `film/script.txt`, `script.md`, `viewer.md`, `beats.md`, `lesson.md`; grep for "typed or pasted" and "for up to thirty" outside history files: empty.
