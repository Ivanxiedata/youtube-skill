# Research: agent-sign-in-without-password (workflow step 1)

Made 2026-12-06 from OpenAI's own release notes and help article, 1Password's own support pages, partner page and blog, plus Wikipedia and one Brick Underground column for the story. Each page was fetched with `curl -sL` (browser user agent) and stripped of HTML; every quote below was found in the collapsed stripped text with Python `str.find` (lessons L20, L29, L40): all 33 quotes `OK` (script in the run's scratch folder).
Each page was checked to be the article itself: [R] holds the "December 2, 2026" entry "Sign in to websites with 1Password in ChatGPT Work and dots"; [D] "Connect 1Password to Dots", published December 1, 2026; [W] "Connect 1Password to ChatGPT Work", published December 1, 2026; [A] "Use 1Password to sign in to sites with supported agents", published December 1, 2026; [S] "About the security of 1Password for Agents", published November 3, 2026; [C] "Using cloud browser in ChatGPT" (linked from [R]'s entry, L51); [P] "1Password for ChatGPT dots"; [B] "Closing the credential risk gap for AI agents using a browser", October 8, 2025; [W1] Wikipedia "Doorman (profession)"; [W2] Brick Underground, "Dear Ms. Demeanor", August 30, 2019. [A] and [S] are linked from [D]'s "Learn more" (L51). All render as plain HTML.

Sources:
- **[R]** OpenAI Help Center, "ChatGPT — Release Notes" (entry of December 2, 2026): https://help.openai.com/en/articles/6825453-chatgpt-release-notes
- **[C]** OpenAI Help Center, "Using cloud browser in ChatGPT": https://help.openai.com/articles/20001280
- **[D]** 1Password Support, "Connect 1Password to Dots": https://support.1password.com/1password-dots/
- **[W]** 1Password Support, "Connect 1Password to ChatGPT Work": https://support.1password.com/1password-chatgpt-work/
- **[A]** 1Password Support, "Use 1Password to sign in to sites with supported agents": https://support.1password.com/1password-for-agents/
- **[S]** 1Password Support, "About the security of 1Password for Agents": https://support.1password.com/1password-for-agents-security/
- **[P]** 1Password, "1Password for ChatGPT dots" (partner page, FAQ): https://1password.com/partners/chatgpt-dots
- **[B]** 1Password blog, "Closing the credential risk gap for AI agents using a browser" (Nancy Wang, October 8, 2025): https://1password.com/blog/closing-the-credential-risk-gap-for-browser-use-ai-agents
- **[W1]** Wikipedia, "Doorman (profession)": https://en.wikipedia.org/wiki/Doorman_(profession)
- **[W2]** Brick Underground, "Dear Ms. Demeanor: Management says I need to provide two keys to my co-op apartment" (August 30, 2019): https://www.brickunderground.com///node/47143 (URL copied from the search result, L51)

The premise holds in the makers' own words: since December 2, 2026, ChatGPT Work and dots can sign in to websites with a login saved in 1Password (row 1); you approve the login in 1Password (rows 4-5), 1Password fills and submits the form (rows 6-7), and OpenAI says your password isn't shown to the AI model (row 3). Before, the agent paused at a login for you to type it yourself (row 12), and people often pasted credentials into browser-use AI apps, which may expose them to the agent and its model (rows 14-15).

## Facts (tech)
| # | Fact | Quote (exact, collapsed text) | Source |
|---|---|---|---|
| 1 | Now: 1Password in ChatGPT Work and dots, Dec 2, 2026 | "Sign in to websites with 1Password in ChatGPT Work and dots You can now use 1Password with ChatGPT Work on ChatGPT Plus, Pro, and Business." / "If you have a dot, you can also use 1Password when your dot asks you to sign in." | [R] |
| 1b | Date | "December 2, 2026 Dots are now available on Plus" (the entry the 1Password item sits in) | [R] |
| 2 | Kind of thing: dots and Work sign in with your approval | "And with your approval, it can also sign in to supported websites using logins saved in your ChatGPT Password Manager, connected 1Password vault, or your local password manager on iOS and Android." | [R] |
| 3 | The model isn't shown the password (OpenAI's words) | "When 1Password is offered, you can choose and approve a saved login from your connected 1Password vault. Your password isn't shown to the AI model." Also [C]: "Connecting your account doesn't give ChatGPT access to your entire vault. You approve the login for the website. Your password isn't shown to the AI model." | [R], [C] |
| 3b | 1Password's words for the same | "With your approval, 1Password fills a saved login without exposing your password to the AI model." / "No. 1Password fills your password directly into the website's sign-in form without exposing it to the AI model. You don't need to paste your password into a conversation with your dot." | [P] |
| 3c | Whose claim "never sees" is | "Whether the agent's model could ever see a credential depends on how the developer builds its service." So the "never sees" is OpenAI's claim about its service: every line saying it credits OpenAI. | [S] |
| 4 | You approve, in 1Password | "1Password shows you an approval prompt that includes: That the request is from ChatGPT. A suggested Login item for the task." | [D] |
| 5 | The agent can't approve itself | "The agent can only request that 1Password prompt you to sign in. It can't approve its own sign-in requests through 1Password or access the information stored in your 1Password vaults." | [A] |
| 6 | 1Password fills and submits | "You'll be taken back to ChatGPT while 1Password fills the approved login and submits the sign-in form." | [D] |
| 7 | Out of the agent's view | "fills your username, password, and one-time password directly into the website's sign-in form outside the agent's view, then submits the form." / "When 1Password fills a login, the agent app makes sure the agent can't see the sign-in page." | [A] |
| 8 | Why: no password shared with the agent | "your Dots in ChatGPT can use 1Password to fill your logins when a task requires signing in, so you don't have to share your passwords with the agent." ([W] says the same for ChatGPT Work.) | [D], [W] |
| 8b | Not in the chat | "1Password fills your username, password, and one-time passwords directly into the website's sign-in form in the agent's browser, so you don't need to enter them in the agent's chat." | [A] |
| 9 | Your yes lasts up to 30 days, per login | "After you approve an item, the agent may continue to use 1Password to sign in to the website with it for up to 30 days. After 30 days, the agent can't use the approval and must ask you to approve a new request." / [D]: "Your approval for ChatGPT to use a login expires after 30 days." | [A], [D] |
| 10 | Connecting isn't access to the vault | "Connecting 1Password lets your agent ask 1Password to sign in. It doesn't give the agent access to your 1Password vaults." | [A] |
| 11 | After sign-in the agent acts in the account | "After signing in with the login, your dot may be able to see information or take actions within the signed-in account, so review the task before approving access." / [S]: "After a successful fill, what the agent does on the website is governed by the agent's own safeguards." | [P], [S] |
| 12 | Before, in ChatGPT: it paused and you signed in yourself | "When ChatGPT reaches a supported sign-in page, it pauses and asks you to sign in. You can enter your credentials yourself or use a saved login from 1Password when available." | [C] |
| 13 | Typing in ChatGPT's secure form was already hidden from the model | "Credentials entered through the secure form go directly to the remote browser. The username and password entered there are not visible to the model, and ChatGPT does not store those sign-in credentials." | [C] |
| 14 | Before, in browser agents generally: paused, people pasted | "As AI agents execute workflows, they get paused while agentic browsers wait for humans to input credentials. In an effort to avoid agents stopping mid-workflow, users often provide credentials directly into a browser-use AI app, which increases credential sprawl." | [B] |
| 15 | Why pasting is a risk | "As a result of submitting credentials to the agentic browser, users may expose those credentials to the agent and the underlying LLM, thus increasing the chances of leakage." | [B] |
| 15b | OpenAI's own advice | "Don't paste your password or verification code into chat." | [C] |
| 16 | Limits | "An individual or family account on 1Password.com. Team accounts, business accounts, and accounts on 1Password.ca or 1Password.eu aren't currently supported." / "1Password can only fill logins in the cloud browser." / "The website may still require additional verification, such as multi-factor authentication." / "Some websites block automated access." | [D] |

## Facts (the story: a doorman who keeps your key)
| # | Fact | Quote | Source |
|---|---|---|---|
| S1 | A doorman opens doors and screens visitors | "At a residential building, a doorperson is responsible for opening doors and screening visitors and deliveries." | [W1] |
| S2 | You can leave a key with the doorman, used for the dog walker, at your discretion | "This means a key you leave with your doorman in case you lock yourself out of your apartment, something I do about twice a week. This key could also be used for the cleaning person, the dog walker, or a friend or relative who visits often. It is, however, totally at your discretion." | [W2] |

Our scene (drawn and said as everyday life, not as a sourced fact): before, the dog walker waits at your door, so you run home to let him in or hand him a key of his own; now, the doorman keeps your key, asks you, and opens the door after your yes; the walker never holds your key. S1 gives the doorman screening visitors; S2 gives the key left with him and used for the dog walker at your discretion.

## Our example (labelled "OUR EXAMPLE" wherever drawn)
Your AI books a flight and needs your airline login ("Let dots safely sign in to your airline accounts to monitor flight fares and book when prices drop", [P]). One login, carried from the before to the takeaway. Meter: "YOUR PASSWORD IN THE AI'S CHAT": full in the before (pasted, rows 14-15), empty now (rows 3, 8b).

## Narrowing list (every line stating the feature carries its condition)
1. "Never sees" is OpenAI's claim about its service (rows 3, 3c): say "OpenAI says" in every line that states it, hook and takeaway too.
2. Your yes is per login and lasts up to 30 days (row 9): never "every time"/"each sign-in"; say "up to thirty days" where the yes is stated as lasting.
3. The before in ChatGPT itself: typing in ChatGPT's secure form was already hidden from the model (row 13); the risk was pasting (rows 14-15, "may expose"); never say typing exposed it, and keep "may".
4. Pasting was something people often did with browser-use AI apps (row 14), against OpenAI's own advice (row 15b); never say ChatGPT asked for it.
5. Only personal 1Password.com accounts (individual or family), Personal/Private vault, cloud browser only (row 16): in the description.
6. After sign-in the AI can see and act in the account (row 11): in the description ("review the task before approving").
7. The site may still ask for a code (row 16): in the description.

## Where the analogy stops
1. A doorman asks you at each visit; 1Password's yes lets the AI use that one login for up to 30 days (row 9). Drawn in the doorman scene (viewer.md item 14): a small card headed "UNLIKE THE DOORMAN:" with "HE ASKS EACH VISIT" and "1PASSWORD: ONE YES, UP TO 30 DAYS"; said in line 1, "use a login up to thirty days, but never before your yes".
2. The doorman holds your key in his hand; 1Password is software that fills the form out of the AI's view, and whether a model could see it depends on how the AI's maker builds it (rows 7, 3c): the claim is said as "OpenAI says".
3. Once the door opens, the walker is in your home; once signed in, the AI may see and act in the account (row 11). This part matches the story; it is drawn (the walker inside with the dog) and put in the description.
4. The doorman is a person; the AI is drawn as a robot with a screen for a head, and the yes is a tap in the 1Password app.

## Left out on purpose
- ChatGPT Password Manager and phone password managers (row 2): another product; in the description.
- The encryption design (enclave, keys; [S]): the how inside, past 60 s.
- Plans and regions (row 1): in the description.
- Business and Teams 1Password accounts not supported, cloud browser only, MFA, blocked sites (row 16): in the description.
- Grok and other agents ([A]): this episode is ChatGPT's.
