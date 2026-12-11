# Research: Gemini API mid-conversation instructions (Google, public preview, 2026-12-03) vs rewriting the opening rules

Step 1 of `docs/workflow.md`, 2026-12-11. Sources fetched with `curl -sL` (browser `-A`), HTML stripped, every quote found with Python `str.find` on the stripped text (L20, L29).

Sources:
- [BLOG] Google, "Introducing mid-conversation instructions in the Gemini API", Trey Nguyen (Product Manager, Gemini API) and Daniel Kyme (Product Manager, Google Cloud), Dec 03, 2026: https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/
- [API] Google, Interactions API reference (markdown): https://ai.google.dev/static/api/interactions-api.md.txt
- [CSAC] Center for the Study of the American Constitution (UW-Madison), "Locating the Bill of Rights: Congress Debates the Placement of Amendments to the Constitution", April 14, 2025: https://csac.history.wisc.edu/2025/04/14/locating-the-bill-of-rights-congress-debates-the-placement-of-amendments-to-the-constitution/
- [TAH] Teaching American History, "House Debates Select Committee Report" (House debate record, August 13 and 19, 1789): https://teachingamericanhistory.org/document/house-debates-select-committee-report/

## Premise check
Holds in the maker's own post [BLOG]: "Today, mid-conversation system instruction and tool changes are available in preview in the Gemini API and Gemini Platform through the Interactions API." The before is the maker's own words, in the past tense with its time word (L100): "Until now, you couldn't give the model a new system instruction or update tools without invalidating the cache." The post itself is the newest Google post on this API feature; no earlier post contradicts the before (the before is about the cache, which the post describes as the old state).

## Facts (every claim in the video traces to a row)
| # | Fact | Quote | Source |
|---|---|---|---|
| 1 | What and when: in preview, Dec 3, 2026 | "Today, mid-conversation system instruction and tool changes are available in preview in the Gemini API and Gemini Platform through the Interactions API." (dated "Dec 03, 2026") | BLOG |
| 2 | The aha, Google's words | "This lets agents adapt to new rules and tools mid-session without re-reading the entire conversation or driving up costs." | BLOG |
| 3 | Rules change partway | "Long-running agents often work across dozens, if not hundreds, of turns. Along the way, rules, permissions and available tools change." | BLOG |
| 4 | The before (time word "until now") | "Until now, you couldn't give the model a new system instruction or update tools without invalidating the cache." | BLOG |
| 5 | Before, workaround 1: rewrite | "Rewriting the system instruction or changing tools invalidates the prompt cache. The model reprocesses the entire conversation history, adding cost and latency." | BLOG |
| 6 | Before, workaround 2: user message | "To preserve the cache, you could send new system instructions as a user message. These don't carry the same weight as your top-level system instructions and allow users to try and imitate them." | BLOG |
| 7 | The now: a system_input step at any turn | "The Interactions API now allows you to send a system_input step at any turn with system instruction or tool changes." | BLOG |
| 8 | Same authority (the "as good" side, L93) | "It carries the same authority as your top-level system instruction and takes precedence over user messages, while earlier turns stay cached." | BLOG |
| 9 | Why earlier turns stay cached (the reason, L64) | "Because system_input appends at the current turn boundary, all preceding tokens remain identical from turn to turn and reuse the prompt cache." | BLOG |
| 10 | The rules sit at the start (why a rewrite breaks the cache) | "Keep your top-level system_instruction unchanged across turns so the prompt prefix stays valid in the cache" and "Tool declarations sit at the start of the prompt, so changing the top-level tools list between turns breaks the prompt cache." | BLOG |
| 11 | One per turn, before the user's message | "You can send one system_input step per turn directly before user_input , containing text content, tool updates, or both." | BLOG |
| 12 | Stays active; newest wins | "Each system_input appends to the conversation history as its own step and stays active for the rest of the session alongside the top-level system_instruction ." and "When a newer system_input conflicts with an earlier instruction, the model favors the most recent instruction." | BLOG |
| 13 | Tools: function tools only | "Only updating function tools via added_tools and removed_tools is currently supported and not MCP server tools." | BLOG |
| 14 | Google's own example: refunds paused | "This account is under billing review. Explain that refunds are paused and offer to escalate." (the app removes issue_refund and adds create_escalation_ticket) | BLOG |
| 15 | Price | "Mid-conversation system instructions carry no separate fee. Tokens in system_input steps are billed at the standard input token rates for the model you call. Earlier turns remain eligible for cached-token rates when rules or tools change." | BLOG |
| 16 | Which models | "Mid-conversation system instructions are available in public preview across all Gemini 4 models in the Interactions API (through v1beta endpoint ), in the Gemini API and Gemini Platform ." | BLOG |
| 17 | Still check on the backend | "Your application should still authorize every function call on the backend before executing it and keep untrusted external or end-user content out of system_input ." | BLOG |
| 19 | What "in preview" means here (the gloss on screen, gate round 1 M4) | "Mid-conversation system instructions are available in public preview across all Gemini 4 models in the Interactions API (through v1beta endpoint )": a public preview, served on the beta endpoint, drawn as "IN PREVIEW: STILL A BETA" | BLOG |
| 20 | The kind word: Google's tool for developers (gate round 1 M1) | "Developers can now update system instructions or tools in the middle of a conversation while keeping the prompt cache intact." | BLOG |
| 18 | The API reference names it | "A step representing mid-conversation developer instructions." (SystemInputStep; added_tools: "Tools dynamically added at this point in the conversation.") | API |

## The story: amendments go at the end of the U.S. Constitution (history, G13, L3)
| # | Fact | Quote | Source |
|---|---|---|---|
| S1 | Madison's plan: each change woven into the text, where it belongs | "Madison specified where each of his amendments should be located within the body of the Constitution." and Madison: "it will certainly be more simple when the amendments are interwoven into those parts to which they naturally belong" | CSAC, TAH |
| S2 | Sherman: don't weave changes into the original | "We ought not to interweave our propositions into the work itself, because it will be destructive of the whole fabric." and "The Constitution is the act of the people, and ought to remain entire." | TAH |
| S3 | Sherman: add them at the end, as a supplement; the later act wins where they differ | "When an alteration is made in an act, it is done by way of supplement; the latter act always repealing the former in every specified case of difference." | TAH |
| S4 | Sherman won, in 1789; every amendment since goes at the end | "It, however, was recorded that the motion to place the amendments at the end of the Constitution was approved "by two-thirds of the house," thus setting the precedent for all future amendments to the Constitution." (On 19 August 1789) | CSAC |
| S6 | Congress (the House and Senate) placed them; the story says "Congress" (gate round 1 M2) | Title: "Locating the Bill of Rights: Congress Debates the Placement of Amendments to the Constitution"; "A week after this decision, on 24 August, the House of Representatives sent seventeen amendments to the Senate for its consideration." | CSAC |
| S5 | The original stays, a later amendment wins: Prohibition | "Instead of "lopping off" the 18th Amendment which prohibited the manufacture, sale, and transportation of alcoholic beverages, Congress proposed and the states adopted the 21st Amendment which repealed prohibition." | CSAC |

The mapping: the Constitution's original text = the agent's opening rules (system instruction) and the turns read so far; Madison's plan (weave each change into the text) = rewriting the opening rules, so everything after them is read again (rows 5, 10); Sherman's plan (add amendments at the end; the original "ought to remain entire") = a system_input step added at the end, so earlier turns stay as they were and stay cached (rows 7, 9); an amendment is part of the Constitution, as binding as the original = the step "carries the same authority as your top-level system instruction" (row 8).

## Our counted example (invented, inside Google's own example)
Our example: a support agent (Google's example, row 14) at turn 40 of a chat; refunds pause (row 14's rule). Meter "TURNS REREAD · OUR EXAMPLE": until now you had to weave the rule into the opening rules; the start changes, so the 40 turns get reread (row 5: "reprocesses the entire conversation history"); now, the rule is added at the end and the 40 earlier turns stay cached (rows 8, 9). 40 is ours; Google gives no turn count, only "dozens, if not hundreds, of turns" (row 3).

## Narrowing, so the video does not overclaim (write these into every line, L26)
1. In preview (public preview, since Dec 3, 2026): every line stating the feature says "in preview" (rows 1, 16).
2. Gemini API (and Gemini Platform), Interactions API, Gemini 4 models: the topic name says "Gemini A P I" (row 16).
3. The before is Google's own and past: "until now" (row 4).
4. Earlier turns "stay cached" (row 8) / "remain eligible for cached-token rates" (row 15): never "free"; the new rule's own tokens are billed at standard input rates (row 15). Never "no cost"; say "stay cached" or "not reread" (row 2: "without re-reading the entire conversation").
5. The rewrite costs both: "adding cost and latency" (row 5): say both (money and waiting), never only one.
6. Same authority as the opening rules (row 8), not "more".
7. Tools: function tools only, not MCP server tools (row 13); left out of the voice, said in the description with that condition.
8. One system_input step per turn (row 11); left out of the voice.
9. The app still authorizes every function call on the backend (row 17): description only.
10. 40 turns is our example, said "our example" (row 3 says dozens or hundreds, no number).

## Left out, and why
- The user-message workaround (row 6): a second before; no words left in the 120-word budget. Its contrast (same authority) is kept as the now's "as good" side (row 8). In the description.
- Tool changes (added_tools / removed_tools, rows 13, 14): a second change type; in the description, with "function tools only, not M C P server tools".
- Newest rule wins (row 12, the story's S3, S5 Prohibition): a second idea; in the description.
- One step per turn, the backend check, pricing details (rows 11, 15, 17): in the description.
- How an amendment is passed (two-thirds of the House, then three-fourths of the states, S4): the story is used only for where a change goes (at the end, the original whole); a system input step needs no vote, and your app sends it at any turn, one per turn (rows 7, 11). In the description as "one per turn".

## Where the analogy stops
1. In 1789 nobody saved reading time: the amendments went at the end so the original "ought to remain entire" (S2). In Gemini the point of an untouched start is that earlier turns aren't reread (rows 2, 9, 10). Drawn as a difference in the story's own picture (the parchment with its amendment): heading "UNLIKE THE CONSTITUTION:" over "EARLIER TURNS AREN'T REREAD" (the voice's own words, line 5; it opens with what the story lacks, gate round 1 S1); the chat beside it shows the meter at 0, the parchment none.
