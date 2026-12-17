# Research: chatgpt-voice-gpt-live (workflow step 1)

Fetched 2026-12-17 with `curl -sL` (browser user agent), HTML stripped; every quote below was found with `str.find` on the stripped text, collapsed to letters, digits and single spaces (L29).
Topic: GPT-Live (OpenAI), ChatGPT's voice model; since December 11, 2026 the default for ChatGPT voice conversations, with Advanced and Standard Voice removed from Settings.

## Premise check
Holds in OpenAI's own words, with one narrowing. The help article says "Advanced and Standard Voice retired on December 11, 2026" and "GPT-Live became the default for voice conversations" (rows 1, 2), but live video and screen sharing "automatically use Advanced Voice until GPT-Live supports them" (row 3), and voice with custom GPTs ended (row 4). So "every ChatGPT voice chat" is narrower: the script never says "every"; the description names the exception.
The before (turn-based, waits for you to stop, silence-based turn detection) is OpenAI's own description of Advanced Voice Mode in the launch post and the help FAQ (rows 6, 7, 8). Advanced Voice still exists for live video and screen share, so the script speaks of it in the present tense (L100).
Earlier posts checked: the launch post is dated July 8, 2026 ("Introducing GPT-Live"); GPT-Live has been the default "when you tap the Voice button" since then (row 5), and Advanced Voice stayed selectable in Settings until December 11 (row 1). Nothing in them contradicts the before.

## Facts (the tech)
| # | Fact | Quote | Source |
|---|---|---|---|
| 1 | Advanced Voice retired from voice chats on Dec 11 | "Advanced and Standard Voice retired on December 11, 2026." / "ChatGPT Voice now uses GPT-Live by default." / "December 11, 2026 : We removed Advanced and Standard Voice from Settings > Voice . GPT-Live became the default for voice conversations." | [OpenAI Help, Retiring Advanced and Standard Voice in ChatGPT](https://help.openai.com/articles/20001638) |
| 2 | GPT-Live is a voice model, in ChatGPT Voice | "A new generation of voice models for natural human-AI interaction, now powering ChatGPT Voice." | [OpenAI, Introducing GPT-Live, 2026-07-08](https://openai.com/index/introducing-gpt-live) |
| 3 | Exception: live video and screen share still use Advanced Voice | "Eligible subscribers can still share live video or their screen on iOS and Android. These features automatically use Advanced Voice until GPT-Live supports them." | [OpenAI Help](https://help.openai.com/articles/20001638) |
| 4 | Exception: voice with custom GPTs ended | "Voice with custom GPTs ended on December 11, 2026" | [OpenAI Help](https://help.openai.com/articles/20001638) |
| 5 | Full-duplex: listens and speaks at the same time | "GPT‑Live is built on a full-duplex architecture, meaning it can listen and speak at the same time." / "GPT-Live is a full-duplex voice model, meaning it can listen and speak at the same time." | [OpenAI, Introducing GPT-Live](https://openai.com/index/introducing-gpt-live); [OpenAI Help](https://help.openai.com/articles/20001638) |
| 6 | Before: Advanced Voice is turn-based | "Advanced voice was powered by our previous turn-based voice model." / "Turn-based voice models like ChatGPT Advanced Voice Mode processed and generated audio within a single model, reducing latency and making conversations smoother — but they still operated through discrete turns." | [OpenAI Help](https://help.openai.com/articles/20001638); [OpenAI, Introducing GPT-Live](https://openai.com/index/introducing-gpt-live) |
| 7 | Before: it waits for you to stop speaking | "It natively processed and generated audio, but the model had to wait for the user to stop speaking before responding, resulting in rigid back-and-forth." | [OpenAI Help](https://help.openai.com/articles/20001638) |
| 8 | Before: silence marks the end of your turn, so a pause can be mistaken for it | "In addition, because turn detection is based on silence, even a brief pause or background noise could be mistaken for the end of turn — causing the model to interrupt at unnatural times." | [OpenAI, Introducing GPT-Live](https://openai.com/index/introducing-gpt-live) |
| 9 | Now: it keeps taking in what you say while it talks, and decides many times a second | "Instead of processing a sequence of separate messages, GPT‑Live continuously processes input while generating output." / "The model can therefore make interaction decisions many times per second: whether to speak, continue listening, pause, interrupt, or invoke a tool." | [OpenAI, Introducing GPT-Live](https://openai.com/index/introducing-gpt-live) |
| 10 | Now: it waits when you pause to think | "If you take a moment to think, ChatGPT Voice now waits instead of jumping in and interrupting." / "During conversations, GPT‑Live can show it’s paying attention with phrases like “mhmm” or “yeah”, engage in quick back-and-forth, or just stay quiet when you need a moment to think." | [OpenAI, Introducing GPT-Live](https://openai.com/index/introducing-gpt-live) |
| 11 | Now: you can cut in | "You can interrupt with a question, pause to gather your thoughts, or ask ChatGPT to slow down." | [OpenAI, Introducing GPT-Live](https://openai.com/index/introducing-gpt-live) |
| 12 | Hands hard questions to a bigger model | "When a question requires search, reasoning, or more agentic capabilities, GPT‑Live can delegate the task to another model like GPT‑5.5." / "This allows it to keep the conversation going, even as it handles multiple tasks in the background." | [OpenAI, Introducing GPT-Live](https://openai.com/index/introducing-gpt-live) |
| 13 | OpenAI's preference test | "In these head-to-head comparisons, GPT‑Live‑1 and GPT‑Live‑1 mini are strongly preferred over Advanced Voice Mode in matched 5–10 minute conversations that measure overall preference, turn-taking, interruptions, conversational flow, and how natural each interaction felt." | [OpenAI, Introducing GPT-Live](https://openai.com/index/introducing-gpt-live) |
| 14 | Which version on which plan | "GPT‑Live‑1 will become the default model powering ChatGPT Voice for Go, Plus, and Pro users, and GPT‑Live‑1 mini will become the default for Free users." | [OpenAI, Introducing GPT-Live](https://openai.com/index/introducing-gpt-live) |
| 15 | Background noise | "And when there’s background noise, like passing traffic or nearby conversations, ChatGPT is better at focusing on your voice instead of getting distracted." | [OpenAI, Introducing GPT-Live](https://openai.com/index/introducing-gpt-live) |
| 16 | A limit | "For certain languages, the model may have a non-native accent or gaps in fluency." | [OpenAI, Introducing GPT-Live](https://openai.com/index/introducing-gpt-live) |

## The story: a walkie-talkie against a phone call
Everyone has used one or the other: on a walkie-talkie you take turns and say "over"; on a phone, both of you talk and hear at once. The textbook names are the same as OpenAI's: half-duplex and full-duplex.
| # | Fact | Quote | Source |
|---|---|---|---|
| S1 | A walkie-talkie works one talker at a time | "Multiple walkie-talkies use a single radio channel, and only one radio on the channel can transmit at a time, although any number can listen." / "An example of a half-duplex device is a walkie-talkie , a two-way radio that has a push-to-talk button." | [Wikipedia, Walkie-talkie](https://en.wikipedia.org/wiki/Walkie-talkie); [Wikipedia, Duplex (telecommunications)](https://en.wikipedia.org/wiki/Duplex_(telecommunications)) |
| S3 | "Over" means: I'm done, your turn | "This is the end of my transmission to you and a response is necessary. Go ahead: transmit." / "My transmission is ended, and I expect a response from you." | [Wikipedia, Procedure word](https://en.wikipedia.org/wiki/Procedure_word) |
| S4 | A phone call: both talk and are heard at once | "An example of a full-duplex device is plain old telephone service ; the parties at both ends of a call can speak and be heard by the other party simultaneously." | [Wikipedia, Duplex (telecommunications)](https://en.wikipedia.org/wiki/Duplex_(telecommunications)) |

How the story maps:
| Story | Tech | Rows |
|---|---|---|
| A walkie-talkie: one person at a time; "over" means "your turn" | Advanced Voice works in turns; silence is its "over" | S1, S3, 6, 7, 8 |
| A phone call: both talk and are heard at once, so nobody needs "over" | GPT-Live listens while it talks, deciding to wait for "no nuts" | S4, 5, 9, 10 |

## Where the analogy stops
1. **On a walkie-talkie you say "over" out loud; Advanced Voice hears no "over" word: it takes your silence for it** (row 8). Said in line 3 ("silence is its "over"") and drawn as a difference in the story's own scene: the walkie-talkie mascot's speech bubble "OVER" beside the Advanced Voice figure's ear hearing only a blank pause bubble, labelled "UNLIKE A WALKIE-TALKIE: SILENCE IS ITS "OVER"".
2. **A phone line only carries the two voices; on GPT-Live, the model on the other end decides when to speak** (row 9: "decisions many times per second: whether to speak, continue listening, pause"). Said in line 5 ("deciding to wait for "no nuts.""), drawn in the phone scene (the other end of the call is the AI figure, a screen for a head, not a person) and as a difference in viewer.md item 16: the plain phone line small at the side under "UNLIKE A PHONE:", and over the teal figure (lit ear, a teal "WAIT" light) "GPT-LIVE, DECIDING TO WAIT FOR "NO NUTS"".

## Narrowing list (ticked against every line before the claim check)
- "ChatGPT's voice model": GPT-Live is the default for voice conversations since Dec 11 (row 1), except live video and screen share, which use Advanced Voice (row 3), and custom GPTs, which have no voice now (row 4). The script never says "every" or "all"; the description says the exception.
- "listens while it talks": OpenAI's "listen and speak at the same time" (row 5) and "continuously processes input while generating output" (row 9). Never "never stops listening" or "always listening".
- The before: Advanced Voice "had to wait for the user to stop speaking" and its turn detection "is based on silence" (rows 7, 8), OpenAI's words: every before line says "OpenAI says". A pause "could be mistaken" (row 8): the example says "it can answer before", never "it answers".
- OpenAI never says Advanced Voice could not hear you while it spoke; the script never says so (the walkie-talkie's receiver switching off is in "Left out").
- "deciding to wait" / "waits": OpenAI's "decisions many times per second: whether to speak, continue listening, pause" (row 9) and "If you take a moment to think, ChatGPT Voice now waits instead of jumping in" (row 10): a maker's claim, said with "OpenAI says" (lines 5, 6).
- Advanced Voice still exists (live video, screen share, row 3): present tense for it (L100).

## Our example (invented; labelled "OUR EXAMPLE" on screen and "Our example" in the voice)
You ask ChatGPT's voice to "plan dinner", pause to think, then add "no nuts". With Advanced Voice, the pause can be taken for the end of your turn, so it can answer before "no nuts" (row 8: "could be mistaken for the end of turn"). With GPT-Live, OpenAI says it decides many times a second whether to speak or keep listening (row 9) and waits when you take a moment to think (row 10), so it hears "no nuts". Before: the answer starts before "no nuts" arrives (no claim that "no nuts" is lost or ignored). No number: the example counts the two parts of one request, drawn as two chips ("PLAN DINNER", "NO NUTS"), never as a number on screen.

## Left out (and why)
- The walkie-talkie's receiver switching off while you talk ("When the local user wants to speak to the remote person, they push this button, which turns on the transmitter and turns off the receiver, preventing them from hearing the remote person while talking.", [Wikipedia, Duplex (telecommunications)](https://en.wikipedia.org/wiki/Duplex_(telecommunications))): OpenAI never says Advanced Voice couldn't hear you while it spoke (row 8 only says silence ends your turn), so the story keeps only "one person at a time" and "over".
- Delegation to GPT-5.5 in the background (row 12): a second idea; in the description.
- OpenAI's preference test (row 13) and GPQA/BrowseComp: no number about pauses to carry on a meter; the preference test goes in the description.
- Cutting in with a question (row 11): one idea in 60 s; in the description.
- Background noise (row 15), "mhmm" (row 10), nine remastered voices, visual cards, plans (row 14), languages (row 16): in the description or left out.
- Standard Voice (three chained models): a third system; the before is Advanced Voice, the one OpenAI calls turn-based.
- Live video and screen share still on Advanced Voice (row 3): in the description, with the date.
