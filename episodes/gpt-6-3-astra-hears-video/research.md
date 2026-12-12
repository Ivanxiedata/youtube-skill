# Research: GPT-6.3 Astra audio and video understanding (OpenAI, Dec 11, 2026) vs tools that turned a recording into transcripts and still frames

Step 1 of `docs/workflow.md`, 2026-12-12. Sources fetched with `curl -sL` (browser `-A`), HTML stripped, every quote found with Python `str.find` on the text collapsed to letters, digits and single spaces (L20, L29); quotes below are pasted from the stripped text.

Sources:
- [POST] OpenAI, "Introducing GPT-6.3 Astra" (announcement post): https://openai.com/index/introducing-gpt-6-3-astra/
- [RN] OpenAI Help Center, "ChatGPT release notes", entry "December 11, 2026": https://help.openai.com/en/articles/6825453-chatgpt-release-notes
- [MRN] OpenAI Help Center, "Model Release Notes", entry "December 11, 2026 GPT-6.3 Astra in the OpenAI API": https://help.openai.com/en/articles/9624314-model-release-notes
- [R53] Federal Rules of Criminal Procedure, Rule 53 (Cornell LII): https://www.law.cornell.edu/rules/frcrmp/rule_53
- [USC] U.S. Courts, "History of Cameras in Courts": https://www.uscourts.gov/about-federal-courts/judicial-administration/cameras-courts/history-cameras-courts
- [753] 28 U.S. Code § 753, Reporters (Cornell LII): https://www.law.cornell.edu/uscode/text/28/753
- [LOC] Library of Congress, In Custodia Legis blog, "Courtroom Sketches", Betty Lupinacci, April 14, 2016: https://blogs.loc.gov/law/2016/04/courtroom-sketches/
- [AND] U.S. Supreme Court, Anderson v. City of Bessemer City, 470 U.S. 564 (1985) (text at chanrobles; Justia returned 403): https://chanrobles.com/usa/us_supremecourt/470/564/case.php

## Premise check
Holds in the maker's own post [POST]: "Until now, our models have relied on tools to analyze recordings, for example by transcribing speech or extracting individual frames from a video. GPT‑6.3 Astra can process sound directly as tokens, much as it does text and images". The before is the maker's own words with its time word ("Until now", L100). The release notes [RN] (December 11, 2026) put it in ChatGPT Work and Codex. Earlier OpenAI posts of the last 3 months were not needed for the before: the Dec 11 post states it itself; ChatGPT Voice (GPT-Live, live talk) is a different feature and is not the before (left out).

## Facts (every claim in the video traces to a row)
| # | Fact | Quote | Source |
|---|---|---|---|
| 1 | The before, OpenAI's words (an example, "for example") | "Until now, our models have relied on tools to analyze recordings, for example by transcribing speech or extracting individual frames from a video." | POST |
| 2 | The now: sound in directly | "GPT‑6.3 Astra can process sound directly as tokens, much as it does text and images, allowing it to pick up on changes in a speaker’s tone and background sounds a transcript might miss." | POST |
| 3 | The now: motion in video | "In video, Astra can pick up on movements too subtle to notice in still frames and understand how sounds line up with the action on screen." | POST |
| 4 | First time, OpenAI's words | "And for the first time, Astra can perceive motion and sound directly. This allows it to understand how speech, audio, and action fit together, picking up on details that a transcript or still frames would miss." | POST |
| 5 | How you use it | "We’re rolling out audio and video understanding with GPT‑6.3 Astra in ChatGPT and Codex. To get started, simply drop in a video or audio recording and ask Astra a question about it." | POST |
| 6 | Where and who: video | "Video Understanding is available in ChatGPT Work and Codex to eligible users on Plus, Pro, Business, and Enterprise plans. Access to audio and video analysis can differ between Work and Codex, even on the same account." | RN |
| 7 | Where and who: audio (rolling out) | "Audio Understanding with GPT‑6.3 Astra is rolling out to ChatGPT Work and Codex Plus, Pro, Business, and Enterprise plans. Access to audio can differ between Work and Codex." | RN |
| 8 | Uploaded recordings | "With GPT-6.3 Astra, you can ask about what you see and hear in an uploaded video." | RN |
| 9 | It can be wrong; you check | "Include a timestamp and check important details against the original recording. Analysis can be incomplete or inaccurate, and audio support varies by model and client." | RN |
| 10 | Date | "December 11, 2026 GPT-6.3 Astra in ChatGPT" | RN |
| 11 | API too (left out) | "Developers can also access audio and video understanding capabilities through the Responses API and the Agents API." | POST |
| 12 | Fewer tokens for video (left out) | "GPT‑6.3 Astra can also encode video frames together, a form of compression that uses fewer tokens than processing each frame individually. This makes video analysis faster and less expensive." | POST |
| 14 | What ChatGPT Work is (kind word "agent") | "Introducing ChatGPT Work ChatGPT Work is an agent for longer, more involved tasks." (July 9, 2026) | RN |
| 15 | What Codex is (kind word "agents") | "The app gives users a Windows desktop surface for running multiple Codex agents in parallel" | RN |
| 13 | Maker's own audio example (left out) | "Try asking, “Where does background noise make the conversation hard to follow?”" | RN |

## The story: a U.S. federal criminal trial, where cameras are banned (everyday knowledge, G13, L3)
Everyone has seen a trial on the news told with a courtroom sketch. The mechanism matches the tech: outside the room you get the words (the transcript) and still pictures (the sketches), not the sound and motion; the judge in the room gets the tone.
| # | Fact | Quote | Source |
|---|---|---|---|
| S1 | Cameras are banned in federal criminal trials | "the court must not permit the taking of photographs in the courtroom during judicial proceedings or the broadcasting of judicial proceedings from the courtroom" | R53 |
| S2 | Since 1946 (not used on screen) | "Electronic media coverage of criminal proceedings in federal courts has been expressly prohibited under Federal Rule of Criminal Procedure 53 since the criminal rules were adopted in 1946." | USC |
| S3 | The transcript: every word, open to anyone | "Each session of the court and every other proceeding designated by rule or order of the court or by one of the judges shall be recorded verbatim by shorthand, mechanical means, electronic sound recording, or any other method" ... "the copy of the transcript in the office of the clerk shall be open during office hours to inspection by any person without charge" | 753 |
| S4 | The sketches: the public's picture | "This art form exists to provide the public with a visual record of court proceedings that we otherwise would not have." ... "many jurisdictions, especially federal courts, ban them [cameras] as being too intrusive" | LOC |
| S5 | Only the trial judge gets the tone | "for only the trial judge can be aware of the variations in demeanor and tone of voice that bear so heavily on the listener’s understanding of and belief in what is said." | AND |

Mapping: the transcript = the tool's transcript; the sketches = the extracted still frames; the trial judge in the room = Astra taking in the sound and motion.

## Our counted example (invented, inside OpenAI's own kind of use: uploaded recordings, row 5)
Our example: a recorded customer call where the customer says a flat "fine" while shaking their head. The transcript keeps the word "fine" and loses the tone (row 2: "a speaker's tone ... a transcript might miss"); still frames miss the shake (row 3: "movements too subtle to notice in still frames"). Always labelled "our example".

## Narrowing, so the video does not overclaim (write these into every line, L26)
1. Where and who: ChatGPT Work and Codex, eligible Plus, Pro, Business and Enterprise plans (rows 6, 7): said as "in paid ChatGPT Work and Codex agents". Audio is "rolling out" (row 7); access can differ between Work and Codex (rows 6, 7).
2. "can pick up", "might miss": Astra *can* catch tone and movement; never "always" or "hears everything" (rows 2, 3).
3. It can be wrong: "Analysis can be incomplete or inaccurate"; "check important details against the original recording" (row 9).
4. The before is OpenAI's own models ("our models", row 1), and transcripts and frames were OpenAI's *examples* ("for example"): say "like" or "such as".
5. Uploaded recordings (rows 5, 8), not a live room; ChatGPT Voice is another feature.
6. The before transcript "might miss" tone (row 2) — not "always lost".
7. The story: Rule 53 covers federal *criminal* proceedings (S1, S2); the Supreme Court quote is about the *trial judge* versus a court reading the record (S5).

## Left out, and why
- The API (row 11), fewer tokens for video and the hour-long revisit (row 12), the tennis rally demo, partner quotes, benchmarks and prices: each a second idea; the API goes in the description.
- Background sounds (row 2) and how sounds line up with the action (row 3): a third and fourth cue; the video keeps tone and movement.
- Since 1946 (S2), state courts allowing cameras, appeals courts: story detail the 60 s can't hold.

## Where the analogy stops
1. The judge is in the live room; Astra gets uploaded recordings, after the fact (rows 5, 8). Said ("Unlike the judge, it gets uploaded recordings.") and drawn: "UNLIKE THE JUDGE:" over "UPLOADED RECORDINGS".
