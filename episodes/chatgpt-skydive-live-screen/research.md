# Research: chatgpt-skydive-live-screen (workflow step 1)

Fetched 2026-12-16 with `curl -sL` (browser user agent), HTML stripped; every quote below was found with `str.find` on the stripped text, collapsed to letters, digits and single spaces (L29).
Topic: Skydive (OpenAI, announced 2026-12-14), in the ChatGPT desktop app for Mac.

## Premise check
Holds in OpenAI's own words. The before (a screenshot loop) and the now (a live video feed) are both in the announcement post (rows 5, 6), and the time per task (about 2 minutes versus 11) is OpenAI's own run of a desktop task test (row 8).
Computer use still exists in the app: the safety appendix says "An agent using a computer is not new, and is already available in the ChatGPT desktop app" (row 10). The loop is OpenAI's description of "past iterations of computer use" (row 5); the 11 minutes are "the existing ChatGPT computer use feature" (row 8). The script calls the loop "past computer use agents" (OpenAI's "past iterations of computer use") and the 11 minutes "eleven before" (OpenAI's "11 minutes before"); it says nothing about what today's existing feature does (claim check rows 8, 17).

## Facts (the tech)
| # | Fact | Quote | Source |
|---|---|---|---|
| 1 | What Skydive is | "Skydive is a new interface for your computer that turns words into actions." | [OpenAI, Meet Skydive, 2026-12-14](https://openai.com/index/meet-skydive/) |
| 2 | Where it lives: the ChatGPT Mac app | "Skydive is available only in the ChatGPT desktop app for Mac." | [OpenAI Help, Using Skydive on your Mac](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac) |
| 3 | It clicks and types in your apps | "With Skydive, you can see what’s on your screen and click, type, and navigate through your apps on your desktop." | [OpenAI, Meet Skydive](https://openai.com/index/meet-skydive/) |
| 4 | You steer it as it goes | "You can watch what it’s doing, give feedback, and change direction as you go." / "Skydive is designed for low latency, so you can interrupt and steer it during any action." / "You can give Skydive new instructions while it works." | [OpenAI, Meet Skydive](https://openai.com/index/meet-skydive/); [OpenAI Developers, Skydive](https://developers.openai.com/codex/features/skydive); [OpenAI Help](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac) |
| 5 | Before: the screenshot loop | "In past iterations of computer use, models would operate in a loop of asking to take a screenshot, sending that screenshot to the model, then asking to take a new screenshot to see what happened after their actions." | [OpenAI, Meet Skydive](https://openai.com/index/meet-skydive/) |
| 6 | Now: a live video feed, even while it acts | "Skydive instead sends a live video feed of the entire desktop so the model can see the screen continuously, including while actions are running." | [OpenAI, Meet Skydive](https://openai.com/index/meet-skydive/) |
| 7 | OSWorld is a test of desktop tasks | "we evaluated it on OSWorld 2.1 ⁠ (opens in a new window) , a benchmark that asks AI to complete tasks in desktop software." | [OpenAI, Meet Skydive](https://openai.com/index/meet-skydive/) |
| 8 | About 2 minutes a task versus 11, similar accuracy | "While accuracy was similar to that of the same model (GPT‑6.1 Terra) in the existing ChatGPT computer use feature, Skydive takes around 2 minutes per task compared to 11 minutes before—meaning it completed these tasks over 5× faster ." | [OpenAI, Meet Skydive](https://openai.com/index/meet-skydive/) |
| 9 | OpenAI's example of steering mid-task (a slide chart) | "If you’d like Skydive to edit the chart for you, you could say, “Turn this into a bar chart and move the legend below it.”" / "For example, if you decide the legend would look better on the right, you could say or type, “Keep the bar chart, but put the legend on the right.”" | [OpenAI Help](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac) |
| 10 | Computer use is an agent, and it still exists in the app | "An agent using a computer is not new, and is already available in the ChatGPT desktop app, but Skydive is a new interface that operates at a significantly faster speed than the existing product." | [OpenAI Deployment Safety Hub, GPT-6.1 Terra, Skydive appendix](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive) |
| 11 | Plans | "Pro 100, Pro 200, and Pro 500 include Skydive except in the European Economic Area (EEA), the United Kingdom, and Switzerland." / "If you have a Premium seat in ChatGPT Business , you can use Skydive anywhere ChatGPT is available, including the EEA, the United Kingdom, and Switzerland." / "Skydive isn’t currently included with ChatGPT Plus or a Business Standard seat." | [OpenAI Help](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac) |
| 12 | Still waits on slow apps | "Skydive still has to wait for apps and websites to respond just as you do." | [OpenAI, Meet Skydive](https://openai.com/index/meet-skydive/) |
| 13 | You take over with the mouse | "Skydive will always prioritize user inputs over agent inputs, so you can take control at any time by moving your mouse." | [OpenAI, Meet Skydive](https://openai.com/index/meet-skydive/) |
| 14 | It pauses before some actions | "It will also ask for your review and pause for a few seconds before taking certain actions, like sending a message or permanently deleting files." | [OpenAI, Meet Skydive](https://openai.com/index/meet-skydive/) |
| 15 | Voice or typing | "Tell it what you want to do by speaking or typing" (developer page); "you could say or type" (row 9) | [OpenAI Developers, Skydive](https://developers.openai.com/codex/features/skydive) |

## The story: NASA's Mars rover can't be steered by joystick
Everyone knows NASA drives rovers on Mars; the surprising fact is that nobody steers them live.
| # | Fact | Quote | Source |
|---|---|---|---|
| S1 | Mars is too far to steer a rover live ("joy-sticking") | "This vast distance creates a significant communication lag, making real-time remote operation — or “joy-sticking” — of a rover impossible." | [NASA JPL, Perseverance completes first AI-planned drive](https://www.jpl.nasa.gov/news/nasas-perseverance-rover-completes-first-ai-planned-drive-on-mars/) |
| S2 | Drivers plan a route, send it, the rover drives it | "Then they send the plans via NASA’s Deep Space Network to the rover, which executes them." | [NASA JPL](https://www.jpl.nasa.gov/news/nasas-perseverance-rover-completes-first-ai-planned-drive-on-mars/) |
| S3 | After a drive it takes photos for the next plan | "Then Curiosity will drive about 30 meters (about 98 feet) further to the south, and take post-drive imaging to prepare for Wednesday’s plan." | [NASA Science, Curiosity blog, sols 4464-4465](https://science.nasa.gov/blog/sols-4464-4465-making-good-progress/) |
| S4 | The photos feed the next plan | "we will use the post-drive imaging taken over the weekend to plan contact science" | [NASA Science, Curiosity blog, sols 4475-4476](https://science.nasa.gov/blog/sols-4475-4476-even-the-best-laid-plans/) |

How the story maps:
| Story | Tech | Rows |
|---|---|---|
| The rover drives, then photographs for the next plan | past computer use agents acted, then took a screenshot to see what happened | S2, S3, S4, 5 |
| Joy-sticking: steering live, watching as it moves | Skydive watches live, even while it acts, as you steer mid-task | S1, 6, 4 |

## Where the analogy stops
1. **With a joystick, you drive; with Skydive, it clicks and you speak** (rows 3, 15, 9). Drawn in line 4's shots ("Like a joystick, you steer mid-task: "legend on the right."": the spoken instruction) and drawn in the rover scene: the joystick in the mascot's hand shrinks away and a speech bubble with "LEGEND ON THE RIGHT" takes its place, while the Skydive cursor does the clicking.

## Narrowing list (ticked against every line before the claim check)
- "about two minutes ... versus eleven before" is per task on OSWorld (a desktop task test), run by OpenAI, "at similar accuracy" (rows 7, 8): line 5 says all four, each number with its owner ("before" is the source's word).
- The loop is OpenAI's description of "past iterations of computer use" (row 5): line 3 says "OpenAI says past computer use agents looped".
- "Live video": OpenAI's "live video feed of the entire desktop ... including while actions are running" (row 6): line 4 "watches live, even mid-click", with "OpenAI says".
- Plans: Pro (not in the EEA, UK or Switzerland) and Business Premium seats (row 11): not spoken (the claim check ruled "On ChatGPT Pro and Business Premium plans" narrower without the region); the description says them whole.
- Mac only (row 2): line 1 "a ChatGPT Mac feature".
- Steering: by speaking or typing (rows 4, 15): the spoken "legend on the right". Steering is tied to low latency, not caused by the live view (row 4), so line 1 says "as you steer it", never "so you steer".

## Our example
OpenAI's own example (row 9): a slide chart; mid-task you say "legend on the right" (OpenAI: "put the legend on the right"). The meter counts OpenAI's own unit, minutes per task on the desktop task test (row 8): amber 11 "BEFORE", teal 2 "SKYDIVE". No invented numbers.

## Left out (and why)
- "5×", "10×", "17×", "26×" speed figures (OpenAI): one number pair is enough in 60 s; the 2-vs-11 minutes carries the meter.
- OSWorld's version "2.1", the human median 1.6 hours, GPT-6.1 Terra by name: in the description.
- Region limit for Pro (EEA, UK, Switzerland), macOS 26, Plus and Business Standard not included, usage limits and credits: in the description.
- Still waits on slow apps (row 12), pause before sending or deleting (row 14), take over by moving the mouse (row 13): in the description; one idea in 60 s.
- On-screen drawings and annotations, Fastest speed: another idea.
- NASA's AI-planned drives (2025): a second story; the human-planned routine (S2-S4) is the one we tell.
