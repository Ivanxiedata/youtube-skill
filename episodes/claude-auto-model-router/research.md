# Research: Auto, the model router for Claude Enterprise (Anthropic)

Sources fetched 2026-12-21 with `curl -sL` (browser `-A`), HTML stripped and collapsed to letters, digits and single spaces; every quote below is a `str.find` hit on that collapsed text (L20, L29).
- A = Anthropic (claude.com), "Introducing a model router for Claude Enterprise", December 14, 2026: https://claude.com/resources/articles/auto-model-router (the maker's own article)
- C = Anthropic (claude.com) changelog, "Model router now available in beta", Dec 14, 2026: https://claude.com/changelog/auto-model-router-beta (the maker's own changelog)
- W = Wikipedia, "Interactive voice response": https://en.wikipedia.org/wiki/Interactive_voice_response
- T = Wikipedia, "Automated attendant": https://en.wikipedia.org/wiki/Automated_attendant
- F = Five9 blog, "Why do customers keep repeating themselves, and what is it costing your business?": https://www.five9.com/blog/why-do-customers-keep-repeating-themselves-and-what-it-costing-your-business
- M = CMSWire (CMSWire Studio, Dec 17, 2026), "Customers never start over": https://www.cmswire.com/customer-experience/customers-never-start-over/
- Not used: https://en.wikipedia.org/wiki/Call_routing (404).

## Premise check
Holds in the maker's own article (A) and changelog (C): once an admin turns it on, Auto reads the first message of each new chat and picks Haiku 5.5, Sonnet 5.5 or Opus 5.5 and an effort level (rows 1, 2); the rest of the conversation generally stays on that model, because each model has its own cache and a switch mid-chat reprocesses the full conversation at a higher cost (rows 10-12).
The before is the maker's own: people choose a model themselves, or the organization sets one default or limits frontier models (rows 3-5). It still exists (Auto is opt-in, row 16), so the before is told in the present tense ("Without Auto, you pick ...", L100). No earlier Anthropic post found that contradicts this before (the article itself names it).

## Facts (the tech)
| # | Fact | Quote | Source |
|---|---|---|---|
| 1 | Date, product, status, condition, what it reads and picks | "is available today in beta for Claude Enterprise. Once an admin turns it on, Auto becomes the default in the model picker. Claude then reads the first message of each new chat to choose the model (Claude Haiku 5.5, Sonnet 5.5, or Opus 5.5) and effort level." | A (dated "December 14, 2026") |
| 2 | Kind word ("a model router in beta"), who turns it on, where | "Admins at eligible Claude Enterprise organizations can now turn on Auto, a model router in beta that picks the model and effort level for each new chat in the unified Claude experience." | C |
| 3 | The before (1): choosing is hard | "People use Claude for everything from fixing grammar to building a strategic plan, and it isn’t always clear which model to choose." | A |
| 4 | The before (2): one default or limits, which can keep people off a stronger model | "To manage cost, some organizations set one default model for all users or limit access to frontier models, but that can also keep employees from using a more capable model when their work calls for one." | A |
| 5 | The now: no choice for every chat | "team members don't have to choose a model for every chat." | A |
| 6 | Haiku's work | "Haiku 5.5 takes on short, simple tasks, such as summarizing an email thread, extracting data, or fixing grammar." | A |
| 7 | Sonnet's work | "Sonnet 5.5 handles everyday work, such as drafting documents, updating records across connected apps, and completing finance and accounting tasks." | A |
| 8 | Opus's work | "Opus 5.5 takes on multi-step or high-stakes work, such as data analysis, and strategy and planning." | A |
| 9 | A greeting starts on Sonnet until there's a task | "If a chat opens with a greeting like "Hi, Claude" or a general question, it usually starts on Sonnet 5.5 until there's a task to match." | A |
| 10 | It generally stays on one model, and why | "Once it picks, the rest of the conversation generally stays on that model to preserve the prompt cache." | A |
| 11 | Staying reuses the chat at about 5-10% | "With prompt caching, Claude can reuse the earlier conversation, typically at about 5–10% of the standard input cost, instead of reprocessing it with every message." | A |
| 12 | Switching rereads the whole chat at a higher cost | "Each model has its own cache, so switching mid-chat means reprocessing the full conversation at a higher cost." | A |
| 13 | You can still switch | "Team members can still switch to any other model available to them." / "Members can still switch models at any time." | A / C |
| 14 | Cost in Anthropic's testing | "In Anthropic’s testing, Auto was roughly cost neutral overall, though results varied by organization." | A |
| 15 | Billing | "There’s no additional charge for using the router, and each chat session is billed at the standard rate for the model Auto picks." | A |
| 16 | Opt-in, by admins | "Auto is opt-in only. Admins can turn it on for the whole organization or for custom roles" | A |
| 17 | Not for everyone | "Members on Efficient mode don’t have access to Auto, and it isn’t yet available for some organizations, including those that use zero data retention, a HIPAA-ready configuration, or customer-managed encryption keys." / "Not every organization is eligible." | A / C |
| 18 | Overrides model limits | "Turning on Auto overrides any model and effort limits you’ve set for Haiku 5.5, Sonnet 5.5, and Opus 5.5 in the unified Claude experience, so members with Auto can use all three models." | A |
| 19 | The matching may change | "How Auto matches models to tasks may change over time, including as new models become available." | A |
| 20 | Where: the unified Claude experience | "A model router for the unified Claude experience , which brings chat and Cowork together," | A |
| 21 | Designed to match model to task | "The model router is designed to match the model to the task, so complex work gets a more capable model and simple work doesn't use more than it needs." | A |

## Facts (the story: a phone help line)
| # | Fact | Quote | Source |
|---|---|---|---|
| S1 | A phone menu makes the caller pick by pressing a number | "allows callers to be automatically transferred to an extension without the intervention of an operator / receptionist . Many AAs will also offer a simple menu system ("for sales, press 1, for service, press 2," etc.)." | T |
| S2 | A newer line asks an open question, and routes the call | "An open-ended prompt does not communicate a set of valid responses (e.g. "How can I help you?")." / "Interactive voice response ( IVR ) systems are automated telephony systems that interact with callers, gather information, and route calls to the appropriate recipient." | W |
| S3 | A transfer makes many callers repeat their story | "According to research, 60% of customers repeat information when transferred." / "The main culprit is a lack of shared context between agents or systems, which forces customers to restate their problems, details and history" | M |
| S4 | The same, from a second survey | "But 83% of consumers say they at least sometimes have to repeat themselves after being transferred from an AI agent to a human one" | F |

## Where the analogy stops
| # | The story | The tech | Drawn / said |
|---|---|---|---|
| X1 | On a transfer, the caller repeats their story to the new agent (S3) | On a switch, you repeat nothing: the new model rereads the whole chat itself, and that reread is the higher cost (row 12) | said: "Unlike a transfer, where many callers repeat their story, the new model, not you, rereads the whole chat."; card "UNLIKE A TRANSFER: THE NEW MODEL, NOT YOU, REREADS THE WHOLE CHAT"; drawn: the caller repeating to a second desk beside the new model reading the chat's bubbles |

## Narrowing list (every line that states the feature carries its condition)
- Beta, Claude Enterprise only, and only once an admin turns it on (rows 1, 2, 16); not every organization is eligible (row 17).
- It picks from the first message of each **new** chat (rows 1, 2); a greeting or general question usually starts on Sonnet 5.5 until there's a task (row 9).
- It **generally** stays on that model (row 10), and you can still switch (row 13); never "always" or "never switches".
- A switch reprocesses the full conversation "at a higher cost" (row 12), and each chat is billed at the standard rate for the model (row 15), so the voice says "a switch costs more money"; staying reuses it "typically at about 5–10% of the standard input cost" (row 11). Never a multiple.
- "In beta" is glossed in the voice as "in beta testing" (row 2: "a model router in beta").
- It picks the model **and** an effort level (rows 1, 2); the voice names only the model, the description names both.
- Three models: Haiku 5.5, Sonnet 5.5, Opus 5.5 (row 1); other models such as Fable are not routed (row 18 context).
- "designed to match the model to the task" (row 21): a design, not a promise of the best model.
- Cost: roughly cost neutral overall in Anthropic's testing, results varied (row 14); never "saves money".
- Story: "many callers" (60%, S3), never "every caller".

## Left out (and why)
- Effort level (rows 1, 2): a second dial; in the description.
- The company default and frontier limits (row 4), and the override of model limits (row 18): a second before; in the description.
- The greeting case (row 9), the matching may change (row 19), Efficient mode and the organizations it isn't available for (row 17), Analytics, billing (row 15), cost neutral in testing (row 14): out of 60 s; in the description.
- The 5-10% cache figure (row 11): a second number; in the description.
- The survey percentages (S3, S4): never on screen; "many callers" carries them.
