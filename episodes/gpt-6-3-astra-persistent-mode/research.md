# Research: persistent mode for GPT-6.3 Astra (OpenAI, Dec 11, 2026) vs max effort

Step 1 of `docs/workflow.md`, 2026-12-14. Sources fetched with `curl -sL` (browser `-A`), HTML stripped, every quote below found with Python `str.find` on the text collapsed to letters, digits and single spaces (L20, L29) and pasted from the stripped text.

Sources:
- [POST] OpenAI, "Introducing GPT-6.3 Astra" (announcement post, section "Persistent mode"): https://openai.com/index/introducing-gpt-6-3-astra/
- [API] OpenAI API docs, "Persistent reasoning" guide: https://developers.openai.com/api/docs/guides/persistent-reasoning
- [WN] OpenAI ChatGPT + Codex user docs, "What's new: GPT-6.3 Astra" (December 11, 2026): https://learn.chatgpt.com/docs/whats-new/gpt-63-astra
- [RN] OpenAI Help Center, "ChatGPT release notes" (Codex entries, Feb 2 and Mar 4, 2026): https://help.openai.com/en/articles/6825453-chatgpt-release-notes
- [TT] Tasting Table, "The Seasoning Method You Need To Follow When Cooking At Home", Kat Lieu, Aug. 16, 2025 (four chefs): https://www.tastingtable.com/1935875/season-as-you-go-method-cooking-home/
- [FD] Foodie, "Can You Taste Test Your Dish Too Often When Cooking?", Sept. 1, 2024 (chef CJ Jacobson): https://foodie.com/1653107/season-mistake-make-cooking
- Tried and not used: masterclass.com (Wolfgang Puck on seasoning) returned 403; an AOL copy of a seasoning article returned 404 (L40: no retries).

## Premise check
Holds in the maker's own words. [POST]: "Persistent mode gives Astra more time to work on a single request than it would typically spend, even at max effort." [WN]: "GPT-6.3 Astra can work on a single request for hours, checking its progress and trying different approaches without waiting for another prompt." The before is told only as OpenAI tells it: max effort spends more reasoning tokens on one request ([API] row 6) and less time than persistent mode ([POST] row 1). Not claimed: that max effort never tested its work (Astra "tests the changes it makes", [WN] row 14, at any setting), or that the model "thought once" (the planner's wording; no source says it), so the script says "max effort spends less time than persistent mode, which retries and tests" (row 1).

## Facts (every claim in the video traces to a row)
| # | Fact | Quote | Source |
|---|---|---|---|
| 1 | The now vs the before, OpenAI's words | "Persistent mode gives Astra more time to work on a single request than it would typically spend, even at max effort." | POST |
| 2 | Hours; each attempt improves the next | "It can work independently for hours, sometimes for more than a day, questioning its assumptions and using what it learns from each attempt to improve the next." | POST |
| 3 | Where | "With GPT‑6.3 Astra, we’re introducing persistent mode in Codex and the Responses API." / "You can enable persistent mode in your Codex settings." | POST |
| 4 | Who (paid plans) | "GPT‑6.3 Astra is rolling out starting today in ChatGPT and Codex for all Plus, Pro, Business, Edu, and Enterprise users, as well as in the API as gpt-6.3-astra ." | POST |
| 5 | The proof (OpenAI's own test) | "We see the benefits of that extra time on two of our hardest internal evaluations." / "Given up to 24 hours per problem, GPT‑6.3 Astra in persistent mode scored 78.5% on a set of difficult mathematical research problems that were open when first posed, up from 67.3% at max effort." | POST |
| 5b | Second test (left out: kernels need a gloss) | "On our KernelGen 1P benchmark, which tests the ability to write correct, high-performance kernels for custom AI hardware, it scored 76.5%, up from 60.8% at max effort." | POST |
| 6 | What effort does vs persistent | "High reasoning efforts encourage the model to spend more reasoning tokens on a task, such as diagnosing a bug. Persistent reasoning lets the model manage its time across repeated attempts to fix the bug and verify the fix before the deadline." | API |
| 7 | Where it helps most (the limit) | "Persistent reasoning is especially useful for tasks where the model can evaluate its own progress, such as refining a design, resolving scheduling conflicts, or testing a solution against each constraint." | API |
| 8 | The cost | "Persistent reasoning can increase token usage and cost." | API |
| 8b | The cost, user docs | "Persistent mode can use substantially more tokens." | WN |
| 9 | Retry and test, no new prompt | "GPT-6.3 Astra can work on a single request for hours, checking its progress and trying different approaches without waiting for another prompt." | WN |
| 10 | Best with a clear goal | "It’s a great way to let Astra handle the trial and error when you have a clear goal in mind." | WN |
| 11 | How to turn it on in Codex | "To turn on Persistent mode in Codex , choose GPT-6.3 Astra in the ChatGPT desktop app, then select the infinity button (∞) next to the reasoning slider." | WN |
| 12 | API: beta, 24 hours (left out of the voice; description) | "In the Responses API, persistent reasoning is available in beta and gives Astra up to 24 hours to work on a request." / "Persistent reasoning is in beta in the Responses API. The API may change." | WN, API |
| 13 | Effort or persistent, not both | "You can use a fixed reasoning effort or persistent reasoning, but not both in the same request." | API |
| 14 | Kind word: Astra is a model (for coding); it tests its changes | "GPT-6.3 Astra is our most capable model yet for coding, visual design, and analysis." / "It follows the conventions of your project and tests the changes it makes." | WN |
| 15 | Kind word: Codex = coding agents | "Today we’re releasing the Codex app for macOS, a command center for managing multiple coding agents in parallel." / "The app gives users a Windows desktop surface for running multiple Codex agents in parallel" | RN |
| 16 | Safety note (left out) | "However, in some evaluations, it was also more likely to continue past warnings or take actions beyond what the user had asked it to do." | POST |

## The story: chefs test the food as they go (everyday life, G13, L3)
Everyone has seen a cook taste the sauce with a spoon. The mechanism matches the tech: seasoning once at the end, however carefully, is one big try; testing as you go is try, test, adjust, test again, before you serve.
| # | Fact | Quote | Source |
|---|---|---|---|
| S1 | Chefs agree: season as you go | "We spoke to four chefs, and they all agree that one method is best for home cooks: season as you go." | TT |
| S2 | Not once at the end (the before) | "Season thoughtfully and incrementally — don't wait until the end," (chef Derek Piva) | TT |
| S3 | Test the food as you go (the now; the verb "test") | "Testing food periodically lets you determine how each application of salt or spice changes the dish." | FD |
| S4 | Taste as you go | "Season as you go, and taste as you go." (chef Ji Hye Kim) | TT |

Mapping: seasoning once at the end = less time to retry and test, at max effort (row 1); testing the food as you go, then adjusting = persistent mode's retry and test (rows 6, 9); the two are separate controls, one or the other per request (rows 11, 13). The verb is "test" for both (S3; row 7 "testing a solution", row 14 "tests the changes"), never "taste" for Astra.

## Where the analogy stops (draw or say each, L101)
1. A chef can test any dish by tasting it; Astra helps most only on work where it can check its own progress (row 7). Said: "Unlike a chef, Astra helps most on work it can test"; drawn (viewer.md item 9): "UNLIKE A CHEF:" over a chef testing the soup (tick) and a page of code whose tests tick beside a page with no test to run (grey question mark), with "ASTRA HELPS MOST ON WORK IT CAN TEST".
2. A chef's extra tastes cost nothing much; persistent mode "can increase token usage and cost" (rows 8, 8b). Said: "Retrying can cost more"; drawn (viewer.md item 8): "RETRYING CAN COST MORE" with coins.

## Our counted example (OpenAI's own, no invented numbers)
OpenAI's hard math research problems (row 5), counted in OpenAI's unit, percent of the problems: about 67% at max effort, about 79% in persistent mode given up to 24 hours per problem. On screen as whole numbers: "ABOUT 67%" and "ABOUT 79%" (78.5 and 67.3 in the description).

## Narrowing, so the video does not overclaim (write these into every line, L26)
1. Where and who: Codex (and the Responses API, in beta, left to the description), for paid plans (Plus, Pro, Business, Edu, Enterprise; rows 3, 4): said as "in paid Codex".
2. The proof is OpenAI's own internal test, on hard math research problems, given up to 24 hours per problem (row 5): always "OpenAI's", "hard math research problems".
3. "can": persistent mode can beat max effort; it is "especially useful" where the model can evaluate its own progress (row 7), not on every task.
4. Retrying can cost more (rows 8, 8b).
5. The before: max effort spends more reasoning tokens on a task, and less time than persistent mode (rows 1, 6); never "max effort never tests" (row 14) or "thought once".
6. "hours" in Codex (rows 2, 9); "up to 24 hours" is the API's deadline and the test's limit (rows 5, 12), never said as a Codex limit.
7. Story: the chefs' advice is for home cooks, quoted from Tasting Table and Foodie (S1-S4).

## Left out (and why)
- KernelGen 1P (row 5b): needs a gloss for kernels; one test is enough.
- The API's renewable 24-hour deadline, clock tool, beta status (rows 12, 13): developer detail; in the description.
- The safety note (row 16): a second idea for 60 s; in the description.
- OpenAI's game and animation examples (row 2's post, WN): the chef carries the picture.
