# Research: gemini-4-live (workflow step 1)

Made 2026-12-03 from Google's own announcement of Gemini 4 Live [B], its announcement of the predecessor Gemini 3.8 Live [P], the Gemini 4 Audio model card [M] (linked from [B] as "model card", L51), plus three Wikipedia pages for the story. Each page was fetched with `curl -sL` (browser user agent) and stripped of HTML; every quote below was found in the collapsed stripped text with Python `str.find` (lessons L20, L29, L40).
Each page was checked to be the article itself: [B] holds "Introducing Gemini 4 Live and Gemini 4 Live Translate", dated "Dec 02, 2026"; [P] "Introducing Gemini 3.8 Live and 3.8 Live Extended Thinking", "Sep 15, 2026"; [M] "Gemini 4 Audio - Model Card", "Published 2 December 2026"; [W1] Wikipedia "Chess clock"; [W2] Wikipedia "Time trouble"; [W3] Wikipedia "Fast chess".
Not usable here: the Gemini Live API docs page that [B] links (https://ai.google.dev/gemini-api/docs/live-api) renders only with JavaScript (58 characters stripped), and [M]'s "Evals & Methodology for Gemini 4 Live" link returns a PDF this machine has no text extractor for; every number below is quoted from [B], the maker's announcement.

Sources:
- **[B]** Google blog, "Introducing Gemini 4 Live and Gemini 4 Live Translate", Dec 02, 2026: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/
- **[P]** Google blog, "Introducing Gemini 3.8 Live and 3.8 Live Extended Thinking", Sep 15, 2026: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-8-live-gemini-3-8-live-extended-thinking/
- **[M]** Google DeepMind, "Gemini 4 Audio - Model Card", Dec 2026: https://deepmind.google/models/model-cards/gemini-4-audio
- **[W1]** Wikipedia, "Chess clock": https://en.wikipedia.org/wiki/Chess_clock
- **[W2]** Wikipedia, "Time trouble": https://en.wikipedia.org/wiki/Time_trouble
- **[W3]** Wikipedia, "Fast chess": https://en.wikipedia.org/wiki/Fast_chess

The premise holds in the maker's own words: voice agents "usually force a tradeoff" between fast and smart (row 1); Gemini 4 Live cuts the wait before its first spoken words to 0.39 seconds, from over a second on Gemini 3.8 Live (rows 2-3), and developers can adjust its thinking level: faster for simple turns, turned up for harder tasks (rows 4-5), which at high thinking raised a voice-task score from 65.1% to 79.6% (row 6).

## Facts (tech)
| # | Fact | Quote (exact, collapsed text) | Source |
|---|---|---|---|
| 1 | Before, the trade-off (Google's words) | "Voice agents usually force a tradeoff. Fast models struggle with complex requests, while smarter models leave callers waiting in awkward silence" | [B] |
| 1b | Google's examples of hard requests | "while they look up an order, check a policy, or coordinate a booking." | [B] |
| 2 | The wait before the first words: 0.39 s, from over a second | "It is more than 3x faster than Gemini 3.8 Live, cutting initial latency down to 0.39 seconds (from over a second in our previous generation)." | [B] |
| 3 | The same number, named "time to first audio" | "Cuts time to first audio by over 3x compared to Gemini 3.8 Live, with an optional high thinking level that improves multi-step reasoning for more reliable task completion." | [B] |
| 4 | The dial: developers set the thinking level | "developers can also now adjust their thinking levels to match the situation, keeping responses faster for simple turns and turning up thinking levels for harder tasks." | [B] |
| 5 | High thinking is optional; it is for multi-step tasks | row 3: "an optional high thinking level that improves multi-step reasoning for more reliable task completion." | [B] |
| 6 | The score at high thinking: 79.6%, up from 65.1% | "At high thinking, Gemini 4 Live sits on the Pareto frontier of speed and reasoning quality. It reaches a 79.6% Tau Voice v2 score (up from 65.1% on Gemini 3.8 Live), so agents can finish complex tasks reliably without slowing down the conversation." | [B] |
| 7 | A hard turn is acknowledged at once while the work runs | "When a request requires multi-step tool calls behind the scenes, the model acknowledges the user right away and keeps the conversation moving more naturally while completing the work in parallel." | [B] |
| 8 | Before, two separate models: one fast, one for hard tasks | "Gemini 3.8 Live : Built for scale and cost efficiency, combining conversational intelligence with fluid dialogue and visual grounding. Gemini 3.8 Live Extended Thinking : Built for high-complexity tasks, with increased intelligence and multi-step reasoning." | [P] |
| 8b | Before, the "let me check" cue already existed | "using early verbal cues like “Let me check that…” to acknowledge prompts naturally" | [P] |
| 9 | Where: everyone, and developers in preview | "Gemini 4 Live is rolling out starting today: For everyone: In Gemini Live in the Gemini app, Search Live, and intelligent eyewear" / "For developers: In preview in Antigravity , Google AI Studio , and the Gemini Live API ." | [B] |
| 9b | Already in the app | "Gemini 4 Live is already available in Antigravity and the Gemini app, and is rolling out in Search." | [B] |
| 10 | Translate (not in the voice) | "By reducing wait times from over three seconds to under two seconds" (Gemini 4 Live Translate) | [B] |
| 11 | Known limit | "There may also be occasional slowness or timeout issues." | [M] |

## Facts (the story: a chess clock)
| # | Fact | Quote | Source |
|---|---|---|---|
| S1 | What a chess clock is | "A chess clock consists of two adjacent clocks with buttons to stop one clock while starting the other, so that the two clocks never run simultaneously." | [W1] |
| S2 | A player may spend more or less time on any move | "Parties may take more or less time over any individual move." | [W1] |
| S3 | Rushing brings blunders | "When forced to play quickly, the probability of making blunders is increased, so handling the clock is an important aspect of chess playing." | [W2] |
| S4 | Hard positions get long thought | "Players often spend large amounts of time after the opening as they consider their plans and calculate various tactical variations." | [W2] |
| S5 | Long thought on simple positions is wasted | "However, spending large amounts of time in simple positions on non-forcing matters is often excessive." | [W2] |
| S6 | Fast chess: less time per player | "Fast chess , also known as speed chess , is a type of chess in which each player is allowed significantly less time than classical chess time controls allow." | [W3] |

## Our example (labelled "OUR EXAMPLE" wherever drawn)
One phone call to a voice assistant to move your booking (Google's own example of a hard request: "coordinate a booking", row 1b). Two turns: a simple one, "Are you open Friday?", and a hard one, "Move my booking to Friday" (multi-step: look up the booking, check Friday, change it).
The meter counts what the viewer pays: "WAIT BEFORE IT SPEAKS" on the simple turn. Before (Gemini 3.8 Live): "OVER 1 SECOND" (row 2). Now (Gemini 4 Live): "UNDER HALF A SECOND" (0.39 s, row 2). The hard turn gets no seconds number: Google gives none; on screen it gets the thinking dial turned up ("SET BY THE APP", row 4).
In the story: one chess game; a simple move (a piece taken back at once) and a hard position (the player's hand on the chin, the clock running).

## Narrowing list (every line stating the feature carries its condition)
1. The 0.39 s is Google's number for "initial latency" / "time to first audio" (rows 2-3): the wait before it starts speaking, not the time to a full answer. Say "starts answering" or "first words", never "answers in".
2. "More than 3x faster" is against Gemini 3.8 Live (row 2), on that same first-audio wait.
3. The thinking level is set by developers (row 4): "app builders can turn it up", never "you turn it up" or "it decides by itself".
4. High thinking is optional (rows 3, 5) and is for harder, multi-step tasks; never "it always thinks hard".
5. 79.6% vs 65.1% is a "Tau Voice v2 score" at high thinking for Gemini 4 Live vs Gemini 3.8 Live (row 6); said as "Google says" with "at high thinking"; on screen whole: "65%" -> "ABOUT 80%".
6. The trade-off ("fast models struggle with complex requests, smarter models leave callers waiting") is Google's claim about voice agents in general (row 1): said with "Google says".
7. Rolled out: for everyone in Gemini Live in the Gemini app, Search Live and eyewear; for developers in preview (row 9). Not in the voice; description only.
8. No claim on how long a hard turn waits at high thinking: Google gives no number.
9. "There may also be occasional slowness or timeout issues" (row 11): description only.

## Where the analogy stops
- A chess player picks the time for each move himself; with Gemini 4 Live, the app's builders set the thinking level for the kind of task (row 4). Drawn: the dial is labelled "SET BY THE APP" beside a chess player's hand on his own clock, crossed through, "UNLIKE CHESS: THE APP SETS IT, NOT GEMINI" (gate round 2 S1); said: "App builders can turn its thinking up".
- A chess clock caps the whole game's time; Gemini has no game clock: the "clock" in our picture is only the wait before it speaks, a single face that starts from zero after the caller finishes each turn (drawn, gate round 1 M5).
- More thinking on a hard turn does not mean silence first: Google says that when a request needs multi-step tool calls, "the model acknowledges the user right away" while the work runs (row 7); drawn as "LET ME CHECK..." then the ticks (gate round 1 S2); Gemini 3.8 had such cues too (row 8b), so it is not called new. Google gives no time for a hard turn (narrowing 8).
- Chess waits are minutes; a voice reply's wait is under a second (row 2).
- The chess player is a person; Gemini is an AI, drawn as a robot with a screen head on the phone line.

## Left out on purpose
- Gemini 4 Live Translate (row 10): another product; in the description.
- Proactive video, the 2,000 voices, custom voice replication, Search Live visuals, eyewear: other features; the description names where it is available.
- The "let me check" acknowledgment while it works (rows 7, 8b): Gemini 3.8 already had it, so it is not the new part.
- Gemini 3.8's two models (row 8): the voice says the trade-off in Google's general words (row 1) rather than model names.
