# Research: gemini-live-hang-up-tasks (workflow step 1)

Made 2026-12-20. Each page was fetched with `curl -sL` (browser `-A`), HTML stripped, whitespace collapsed; every quote below is a `str.find` hit on that text (checked by `$RUNNER_TEMP/gemini-live-hang-up-tasks/quotes.py`, L29).
- B = Google blog, "The biggest upgrade to Gemini Live yet", Pulkit Kapur, Group Product Manager, Gemini Live, published 2026-12-14 (`article:published_time`): https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/ (the maker's post)
- H = Gemini Apps Help, "Run background tasks and get proactive help in Gemini Live": https://support.google.com/gemini/answer/19051762?hl=en (the maker's help page)
- N = Gemini Apps release notes, entry 2026.12.14 "Talk it out, and watch Gemini get to work": https://gemini.google/release-notes/ (the maker's changelog)
- BA = Boca Auto Fix (a car repair shop in Boca Raton, FL), "Can I Wait With My Vehicle?", Doug DeLucca: https://bocaautofix.com/?p=1858 (the story)
- Refused fetches (L40): pepboys.com, vipauto.com and cbac.com returned HTTP 403 to `curl`; not used.

## Premise check
Holds in the maker's own words: Gemini Live "handles multiple requests in parallel and continues working across your apps after you hang up" (row 2), and "Ending a Live session does not cancel in-progress or scheduled tasks" (row 5); it sends a notification when the work is ready (row 4).
The before is Google's own sentence (row 1): "Previously, asking an assistant to take action meant stalling your conversation and waiting in silence for one step to finish." It says "an assistant", generic, so the before is told generically ("asking an assistant to act"), never as an old Gemini Live product (L26: an earlier release note, "The next chapter of Gemini Live", already said Gemini Live "connects directly with your favorite apps", so "Gemini Live could not use your apps" would be false).
Rolling out from 2026-12-14, free, on Android and iOS (rows 7, 8). Conditions (row 9): 18 or over, a personal Google Account, History on; not in the EEA, Nigeria, Switzerland or the UK (row 10).

## Facts
| # | Fact | Quote | Source |
|---|---|---|---|
| 1 | The before (Google's words) | "Previously, asking an assistant to take action meant stalling your conversation and waiting in silence for one step to finish." | B |
| 2 | Now: several requests in parallel, keeps working after you hang up | "Gemini Live now handles multiple requests in parallel and continues working across your apps after you hang up." | B |
| 3 | Works while you talk | "Now, Gemini Live works while you talk, handling multiple requests in parallel and chiming in with timely updates." | B |
| 4 | After you hang up: finishes, then a notification | "Once you give Gemini a job, you can hang up, lock your phone, or jump into something else. Gemini finishes the work across your connected Google apps (like Gmail, Calendar, Drive, Docs, and Sheets) and the web, then sends a notification when it's ready." | B |
| 5 | Ending the session does not cancel tasks | "Ending a Live session does not cancel in-progress or scheduled tasks. Background work continues after you end a Live session." | H |
| 6 | Google's own three-job example | "Ask Gemini to find a dinner spot near your next appointment, reply to an email, and add a reminder to your calendar, all without losing your train of thought." | B |
| 7 | Free, Android and iOS, from the post's day | "These new capabilities are rolling out starting today on Android and iOS, for free in 70+ languages and dialects." | B (dated 2026-12-14) |
| 8 | Release note: tasks keep running after hang-up | "Tasks keep running after you hang up, and Gemini will let you know when something's ready or needs your attention. Rolling out free of charge on Android and iOS." | N (2026.12.14) |
| 9 | Who can use it | "To use background tasks and proactive help in Gemini Live, you need to: Be 18 or over. Sign in to a personal Google Account. Have History on." | H |
| 10 | Where it is not available | "For now, this feature is available everywhere Gemini Live is supported, except in the European Economic Area, Nigeria, Switzerland, and the United Kingdom." | H |
| 11 | It asks before acting (designed to) | "Before sending an email, editing a shared document, or updating a calendar invite, Gemini is designed to first ask for your permission." | B |
| 12 | Approvals wait for you | "Pending approvals wait in the Activity panel and approving on one surface updates the other in place." | H |
| 13 | You can watch the steps | "Tapping on the activity manager at the top of the screen lets you see Gemini's step-by-step progress in real time." | B |
| 14 | Kind word: from assistant to agent | "Today, we're transforming Gemini Live from a helpful assistant that answers questions to an agent that gets things done for you." | B |
| 15 | Fine print | "Compatibility and availability vary. Some features require setup or subscription. Supervise closely, interrupt when needed. 18+." | B |
| 16 | Results land in the chat | "When Gemini finishes a task during a Live session, it will blend the update into your conversation and add the finished results directly into the chat thread for follow-up questions." | H |
| 17 | Gemini Live is a voice conversation | "Open the Gemini app on Android or iOS, then tap the Live button to open a voice session." | B |

## The story: dropping your car off at a repair shop
Everyone who has had a car fixed knows the two ways: wait hours in the waiting room, or drop it off, go about your day, and the shop texts when it's ready.
| # | Story fact | Quote | Source |
|---|---|---|---|
| S1 | Many shops have waiting rooms where you wait with your car | "Many auto repair shops in Boca Raton, dealerships, and chain auto repair shops offer waiting areas, complete with coffee, TVs, and sometimes even workspaces." | BA |
| S2 | Waiting there can take hours | "Having a drop-off system allows us to wait for parts without keeping you stuck in our waiting room for hours." | BA |
| S3 | Drop-off: the shop tells you when it's ready | "You'll receive updates when evaluations are complete, when parts arrive, with an estimated time of completion, and when your vehicle is ready for pickup." | BA |
| S4 | By text, phone or email | "Whether you prefer text, phone calls, or email, we keep you informed every step of the way." | BA |

How the story carries the before -> now:
- Before: you wait hours in the waiting room (S1, S2). Like that, Google says asking an assistant to act once meant waiting in silence for one step to finish (row 1).
- Now: you drop the car off, leave, and the shop texts you when it's ready (S3, S4). Like that, you give Gemini Live your jobs and hang up; it finishes them and sends a notification when they're ready (rows 2, 4, 5).

## Where the analogy stops
| # | Stop | Rows | How it is drawn |
|---|---|---|---|
| X1 | The shop fixes one car; Gemini Live runs several jobs at the same time (in parallel). | 2, 3 | One card in the "all at once." shot: the heading "UNLIKE THE SHOP: 3 JOBS, ALL AT ONCE" over the shop's one car on its one lift beside the three job bars filling together. |
| X2 | The shop's text says only that the car is ready; Gemini can also need you: it is designed to ask you first before it sends an email. | 8, 11, 12 | In the notification shot: the heading "UNLIKE THE SHOP'S TEXT: READY OR NEEDS YOU" over the shop's "YOUR CAR IS READY" bubble beside the email draft with its send button unpressed and the chip "NEEDS YOU". |

## Google's example (counted from the first beat to the last)
Google's own three jobs (row 6): find a dinner spot, reply to an email, add a reminder. Counted as "3 jobs" (Google's example, not ours, so the cards say "GOOGLE'S EXAMPLE: 3 JOBS").
The meter is the waiting: before, each step finishing before the next starts while you wait in silence (row 1: "for one step to finish"), drawn as bars only, with no counter; now, the three run together while you talk and after you hang up, then the notification (rows 2, 4).
No minutes are given by Google, so no time is put on any meter (no invented numbers).

## Narrowing list (every line that states the feature keeps these)
- "rolling out" from 2026-12-14, free, on Android and iOS (rows 7, 8): line 1 and card 2 say "rolling out free"; the description gives the date, platforms and conditions (rows 7-10).
- 18+, a personal Google Account, History on (row 9); not in the EEA, Nigeria, Switzerland or the UK (row 10): in the description.
- The before is "asking an assistant to act" (row 1: "asking an assistant to take action"), generic, with its condition in every line and card that names it: never "old Gemini Live" or "Google Assistant".
- After you hang up it works "across your connected Google apps ... and the web" (row 4): say "your connected apps" or "your apps", never "everything on your phone".
- Before sending an email, it is "designed to first ask for your permission" (row 11): the email job is never said to be sent on its own; the email card says "NEEDS YOU" beside a draft whose send button is unpressed.
- "sends a notification when it's ready" (row 4) / "let you know when something's ready or needs your attention" (row 8): the notification is for results that are ready, or a question that needs you.
- Google's word for the new Gemini Live: "an agent that gets things done for you" (row 14).

## Left out (and why)
- Camera and screen sharing into Docs and Sheets (B): a second idea in 60 s; in the description.
- Memory across sessions and proactive insights (B, H): a second idea; in the description.
- Scheduled and recurring tasks (H): a second idea; out.
- "more than 30 percent faster" voice responses and "doubled" daily users (B): proof by growth, not the lesson; out.
- 70+ languages (row 7): in the description.
- Activity panel step trail (row 13): in the description.
- The shop's same-day numbers (BA, "49% of our clients' vehicles are completed the same day"): one shop's numbers, not the story's mechanism; out.
