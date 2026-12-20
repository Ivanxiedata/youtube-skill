# Package: gemini-live-hang-up-tasks (workflow step 2)

## The viewer's moment (L16)
- **Who** (`docs/voice.md`): someone who uses an AI chatbot at work and on their phone, hears "AI agent" every week, and has one minute.
- **The pain today:** you ask a voice assistant to do something and then you wait; Google's own words: asking an assistant "to take action meant stalling your conversation and waiting in silence for one step to finish" (`research.md` row 1). Like waiting hours in the waiting room (S1, S2).
- **The moment they're paying for:** you say three jobs (Google's example: a dinner spot, an email reply, a reminder, row 6), they run at once (row 2), you hang up, and they keep running; Gemini Live tells you when they're ready or need you (rows 4, 5, 8). Like dropping the car off and getting a text when it's ready (S3, S4). Rolling out free on Android and iOS from December 14, 2026 (rows 7, 8).

## 10 titles (`title.py`)
| # | Title | Score | Issues |
|---|---|---|---|
| 1 | Gemini Live: Hang Up and 3 Jobs Keep Running | 94 | mobile; "3 jobs" is Google's example (row 6) |
| 2 | Gemini Live Keeps Working After You Hang Up (Dec 2026) | 94 | mobile |
| 3 | Gemini Live: Say 3 Jobs, Hang Up, Get a Notification | 94 | mobile; list title |
| 4 | Gemini Live: 3 Tasks at Once, Even After You Hang Up | 94 | mobile |
| 5 | Gemini Live: Stop Waiting on the Line for 1 Task | 94 | mobile; "on the line" is ours, Google says "in silence" |
| 6 | Gemini Live Finishes Your 3 Jobs After You Hang Up | 94 | mobile; "finishes" an email reply can wait on your OK (row 11) |
| 7 | Gemini Live: Hang Up, It Keeps Working (Free, Dec 2026) | 94 | mobile |
| 8 | Gemini Live: No More Waiting in Silence for 1 Step | 94 | mobile; sells the before, not the moment |
| 9 | Gemini Live: Drop Off 3 Jobs Like a Car at the Shop | 94 | mobile; the story, not the promise |
| 10 | Gemini Live in 2026: Your Tasks Keep Running After You Hang Up | 76 | 62 characters |

## Top 3
1. **Gemini Live: Hang Up and 3 Jobs Keep Running** (94): row 8's "Tasks keep running after you hang up"; the hook says it in the first sentence.
2. Gemini Live: 3 Tasks at Once, Even After You Hang Up (94).
3. Gemini Live Keeps Working After You Hang Up (Dec 2026) (94; no count).

## Chosen
- **Title:** Gemini Live: Hang Up and 3 Jobs Keep Running (44 characters; subject in the first 40; a number; only the topic's name repeats the thumbnail).
- **Thumbnail text:** "LEARN GOOGLE'S" / "GEMINI LIVE" / "IN 60 SECONDS" (brand card). Pair score with `title.py --title ... --thumb ...`: 66, duplicate on "gemini", "live" (the brand card's topic name, allowed by `docs/workflow.md`); thumb-length (the brand card).
- **Thumbnail picture:** a phone, hung up (a red end-call button pressed), with three job cards beside it each with a teal progress bar moving, and a car on a lift behind (no words).

## The 3 searches
| Search | Words in the title | Words in description lines 1-2 |
|---|---|---|
| gemini live background tasks | Gemini Live | line 1: "Gemini Live", "background tasks" |
| gemini live hang up | Gemini Live, Hang Up | line 1: "hang up" |
| gemini live multiple tasks at once | Gemini Live, Jobs | line 2: "multiple", "tasks", "at once" |

## Description lines 1-2 (draft; the finish step copies them into `upload.json` after reading `claims.md`)
1. Gemini Live, rolling out free on Android and iOS since December 14, 2026, keeps background tasks running after you hang up, Google says, and notifies you when they're ready or need you.
2. Say multiple tasks at once (Google's example: find a dinner spot, reply to an email, add a reminder); Gemini Live works on them in parallel across your connected Google apps and the web, and is designed to ask your permission before sending an email. Needs 18+, a personal Google Account and History on; not in the EEA, Nigeria, Switzerland or the UK.
