# Beats: agent-sign-in-without-password (workflow step 3; rewritten in the judge round-1 fix round)

## Per-beat word budget (L21; `wc -w` of `film/script.txt` lines as spoken)
| Beat | Lines | Budget | Actual |
|---|---|---|---|
| Hook (line 1) | 1 | 20 | 19 (judge M1/M2: topic's name first, at most 20 spoken words; "but" cut to pay) |
| Misconception | 2 | 16 | 13 ("its model": ChatGPT is named in line 1 now) |
| Before: the story | 3 | 12 | 12 |
| Before: the tech | 4 | 18 | 18 ("in AI apps", claims.md row 10; "you typed it, or pasted it", re-check row 3) |
| Now: the story | 5 | 10 | 10 |
| Now: the tech | 6 | 19 | 18 ("up to thirty days" moved here from line 1) |
| Takeaway | 7 | 25 | 25 (judge M3: before -> after on the airline password) |
| Close | 8 | 10 | 10 |
| **Total** | | 130 | 125 |

History: the first draft ended at 48.1 s in a draft voicing (line 1 7.01 s); gate rounds 1-3 and the claim check changed lines 1, 2, 4 and 5 (`gate_round1.md`, `gate_round2.md`, `gate.md`, `claims.md`); judge round 1 (`evaluation_round1.md`) changed lines 1, 2, 4, 6 and 7.

## Hooks (formulas from `.claude/skills/yt-script/hooks.json`; `hookscore.py` lists read first, L33)
1. **"1Password in ChatGPT: a password manager signs your AI in, never before your yes."** 56 WORKABLE (scored alone with `--hook`; 19 spoken words: "One Password" 2, "Chat G P T" 4, "A I" 2). Formula: the outcome with its condition. The topic's full name is the first spoken words (judge M1, L14), its kind word "a password manager" right after it (L67), 20 spoken words (judge M2, L46). Below the 72 check: the topic-first name (7 spoken words), the kind word and the 20-word cap leave no room for a digit; with "but" it scored 60 at 20 words. Panel: the title card, the robot at the airline login with the vault, the 1Password prompt with "APPROVE".
2. Earlier (gate rounds): "1Password, a password manager, lets your AI use a login up to 30 days, but never before your yes." 72 STRONG, failed judge M1 (topic not first, ChatGPT not in line 1) and M2 (21 spoken words).
3-second test: after line 1 a viewer can say "my password manager can sign my AI in, once I say yes".

## Shots (9:16; story first; a new shot about every 2-3 s, L1; colours only from `docs/brand.md`'s palette (judge M7, L88): robot screen and working parts teal `#2DB2AE`, doorman's cap amber `#FFC66E`, walker's jacket teal, coats and doors dusk purples `#120C22`-`#2A1C46`, text `#F8E9CC` outlined `#120A1C`; red `#E4493F` only on the sticker and Subscribe)
| # | Spoken | ON SCREEN | Purpose |
|---|---|---|---|
| 1 | "1Password in ChatGPT:" | Title card: "LEARN", amber "1PASSWORD IN CHATGPT", red sticker "IN 60 SECONDS"; cut on the measured pause after "Chat G P T" | hook |
| 2 | "a password manager signs your AI in," | Robot (teal screen head) "YOUR AI: CHATGPT" at a sign-in form "OUR EXAMPLE: YOUR AIRLINE LOGIN", empty "EMAIL", "PASSWORD"; teal vault "1PASSWORD: YOUR SAVED LOGINS"; push to 1.1 | hook |
| 3 | "never before your yes." | Phone in the mascot's hand: "1PASSWORD", "CHATGPT WANTS TO SIGN IN", "AIRLINE LOGIN", "APPROVE" (teal) / "DENY" (grey); robot waits with a pause sign until APPROVE turns teal (0.5 s cross-fade) | hook |
| 4 | "You'd think it needs your password;" | Robot's open hand, bubble "YOUR PASSWORD?", label "YOU'D THINK" | misconception |
| 5 | "OpenAI says its model never sees it." | Bubble crossed out (0.5 s fade), closed eye on the robot's screen, card "OPENAI SAYS: CHATGPT'S MODEL NEVER SEES YOUR PASSWORD" | misconception |
| 6 | "A dog walker comes:" | Tab "BEFORE"; walker (teal jacket) and dog at "YOUR DOOR", grey padlock | before, story |
| 7 | "you run home," | Mascot runs from "WORK" towards the door, small spinning clock | before |
| 8 | "or hand him a key." | Mascot hands a key to the walker; "NOW HE HOLDS YOUR KEY" (key drawn by scale or on the cut, never an alpha fade: judge M4, L44) | before |
| 9 | "Before, in AI apps," | Tab "BEFORE"; robot at "OUR EXAMPLE: YOUR AIRLINE LOGIN", pause sign, "WAITING FOR YOU" | before, tech |
| 10 | "you typed it," | Mascot types the password dots one by one | before |
| 11 | "or pasted it where the AI may see it." | Chat "CHAT WITH AN AI APP", message "MY PASSWORD: ••••••••", robot's open eye, "THE AI MAY SEE IT"; meter "YOUR PASSWORD IN THE AI'S CHAT" fills to "YES" | before |
| 12 | "Now a doorman keeps your key," | Tab "NOW"; lobby at dusk, doorman in an amber cap by the front door holds the key ring "YOUR KEY" (key ring on the cut at full alpha, M4) | now, story |
| 13 | "opens after your yes." | Doorman phones the mascot: "LET THE WALKER IN?" teal "YES"; door opens, walker and dog go in, hands empty, "THE WALKER NEVER HOLDS YOUR KEY"; small card "UNLIKE THE DOORMAN:" with rows "HE ASKS EACH VISIT" and "1PASSWORD: ONE YES, UP TO 30 DAYS" | now, story stop row |
| 14 | "After your yes," | Tab "NOW"; phone prompt "CHATGPT WANTS TO SIGN IN", "AIRLINE LOGIN"; thumb taps "APPROVE" (cross-fade to teal 0.5 s) | now, tech |
| 15 | "1Password fills the login" | Form: teal key icon fills "EMAIL" and the dots, then "SIGNED IN" | now |
| 16 | "out of the AI's view," | Teal screen between robot and form, "OUT OF THE AI'S VIEW"; robot sees "SIGNED IN"; meter "YOUR PASSWORD IN THE AI'S CHAT" at "NO" | now |
| 17 | "up to thirty days." | Strip of 30 day boxes under the airline login; robot signs in on day 1 and a later day, a tick each time; "SAME LOGIN: NO NEW YES" held on screen at least 1.5 s; "ONE YES: THIS LOGIN, UP TO 30 DAYS" | now |
| 18 | "So, what we learned:" | "WHAT WE LEARNED": BEFORE panel (chat "CHAT WITH AN AI APP", "MY PASSWORD: ••••••••", meter "YES"), NOW panel (small phone "APPROVE", small teal screen "OUT OF THE AI'S VIEW" in front of a small robot, meter "NO") | payoff |
| 19 | "instead of typing or pasting your airline password," | Takeaway card line one off-white "INSTEAD OF TYPING OR PASTING YOUR AIRLINE PASSWORD" | payoff |
| 20 | "like the doorman, 1Password signs the AI in after your yes." | Small doorman with key beside the card (no alpha fade on the key, M4); line two amber "1PASSWORD SIGNS THE AI IN AFTER YOUR YES" | payoff |
| 21 | "Want more? Subscribe, and comment what we should explain next." | Red "SUBSCRIBE" button and a comment button; nothing under them (L24); the cut before "Subscribe" gets the full brush (judge M6) | close |

Corner tag on every frame: "1Password in ChatGPT · 60s", inside the safe area (x 60-918, y 100-1536), 44 px or more (L79).
