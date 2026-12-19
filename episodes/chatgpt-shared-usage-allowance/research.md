# Research: ChatGPT shared usage (one allowance for ChatGPT and Codex)

Sources fetched 2026-12-19 with `curl -sL` (browser `-A`), HTML stripped; every quote below is a `str.find` hit on the collapsed stripped text (`quotes.py`, all 23 found).
- R = OpenAI, ChatGPT release notes, entry "December 14, 2026 Chat and Work are now in one place": https://help.openai.com/en/articles/6825453-chatgpt-release-notes
- U = OpenAI Help Center, "Understanding ChatGPT and Codex shared usage limits": https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits
- C = OpenAI Help Center, "ChatGPT rate card for Plus, Pro, and Business" (credits): https://help.openai.com/en/articles/12642688-using-credits-for-flexible-usage-in-chatgpt-pluspro
- X = OpenAI Help Center, "Codex usage limits" page: https://help.openai.com/en/articles/11369540-codex-usage-limits
- A = OpenAI Help Center, "Managing usage with GPT-6 Astra in Work and Codex": https://help.openai.com/en/articles/20001516-managing-usage-with-gpt-6-astra-in-work-and-codex
- F = OpenAI Help Center, "Bringing Chat and Work together in ChatGPT" (the FAQ U links to): https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt
- V = Verizon Wireless press release, "Verizon Wireless Unveils New Share Everything Plans for Basic Phones, Smartphones, Tablets and More", June 12, 2012 (PR Newswire): https://www.prnewswire.com/news-releases/verizon-wireless-unveils-new-share-everything-plans-for-basic-phones-smartphones-tablets-and-more-158548575.html
- N = Associated Press (Peter Svensson) on NBC News, "Verizon to ditch phone plans, go with shared plans", June 12, 2012: https://www.nbcnews.com/tech/gadgets/verizon-ditch-phone-plans-go-shared-plans-flna824652
- T = AT&T Support, "Get tips to manage internet data usage": https://www.att.com/support/article/internet/KM1069665/

## Premise check
Holds in the maker's own release note (R): on December 14, 2026 "ChatGPT and Codex now share one usage allowance", "Text chats on Instant remain unlimited", rolling out "on ChatGPT Plus, Pro, and Business tiers starting today" (rows 1-3).
Narrower than the planner's sentence: the help pages say shared usage is on for Pro and Business and still "rolling out to Plus" (rows 4, 5), so every line says "rolling out".
The before is in the same help pages: "On Plus with separate Chat limits" and "If your plan has separate Chat limits, GPT-6 Pro has a message limit" (rows 13, 14); Codex's Plus limits were estimated "local messages you can send in Codex in five hours" (row 15). Some Plus accounts still have separate limits during the rollout, so the before is told with "once" for Plus, never as gone for everyone.
Earlier posts checked (release notes, last 3 months): the September 17, 2026 entry for ChatGPT for Word already says Word "draws from the shared usage allowance for Codex and other premium features on plans that include it", so a shared allowance for some features existed before; the before is told only as the help pages word it (Chat counted apart from Codex on Plus).

## Facts
| # | Fact | Quote | Source |
|---|---|---|---|
| 1 | The date | "December 14, 2026 Chat and Work are now in one place" | R |
| 2 | One allowance; Instant text chats unlimited | "ChatGPT and Codex now share one usage allowance. Text chats on Instant remain unlimited, even if you reach your limit." | R |
| 3 | Rolling out on Plus, Pro and Business | "The unified experience is rolling out on ChatGPT Plus, Pro, and Business tiers starting today across mobile, web, and desktop." | R |
| 4 | Plus still rolling out | "Shared usage is rolling out to Plus." | C |
| 5 | On for Pro and Business seats | "ChatGPT and Codex share one included allowance on Pro and on Standard and Premium seats in Business workspaces. We’re rolling out shared usage to Plus." | A |
| 6 | Measured in tokens (kind word: what a model reads and writes) | "Your usage for ChatGPT and Codex will be measured in tokens, the units of information a model processes and generates." | U |
| 7 | Bigger tasks use more | "More advanced models and more complex tasks generally use more of your allowance." | U |
| 8 | Instant text chats don't count | "Text chats on Instant are unlimited, subject to abuse safeguards, and don’t count toward your allowance, even when you search the web, ask questions about uploaded files, or use Python." | U |
| 9 | What counts | "This includes using higher reasoning or advanced models, using Voice, and generating images." | U |
| 10 | A switch to higher reasoning counts | "If ChatGPT switches from Instant to higher reasoning or generates an image, that activity will draw from your usage even if you started on Instant ." | C |
| 11 | The percentage is not a message count | "The percentage left doesn’t translate to a fixed number of images, reports, messages, or minutes of Voice." | U |
| 12 | Reset windows by plan | "Plus Five-hour and weekly Pro 100, Pro 200, and Pro 500 Weekly only" | U |
| 13 | The before: Plus had separate Chat limits | "On Plus with separate Chat limits, this is your first request in Work or Codex." | A |
| 14 | The before: a Chat model had its own message limit | "If your plan has separate Chat limits, GPT-6 Pro has a message limit." | A |
| 15 | The before: Codex counted estimated messages per five hours | "For Plus and Business Standard, the usage limits table estimates how many local messages you can send in Codex in five hours." | C |
| 16 | A long coding task uses more than a short question | "A long coding task can use more of your allowance than a short question." | X |
| 17 | What Codex is (kind word: coding agent) | "Codex helps you write, review, and ship code." | X |
| 18 | What Instant is (kind word: ChatGPT's default model) | "You can start with Instant, ChatGPT’s default model for everyday conversation." | F |
| 19 | OpenAI's expectation on resets | "We expect the vast majority of people won’t need to wait for a reset more often than before." | U |

## The story: a shared phone plan
Everyone with a family phone plan knows it: the phones share one data allowance, texts don't eat into it, and streaming video uses it up fastest. Before shared plans, each device needed its own data plan.
| # | Story fact | Quote | Source |
|---|---|---|---|
| S1 | Before: a separate data plan for each device | "the new pricing system will be cheaper compared to getting separate data plans for each device." | N |
| S2 | Now: one data allowance shared by every device; texts unlimited | "Share Everything Plans include unlimited voice minutes, unlimited text, video and picture messaging and a single data allowance for up to 10 Verizon Wireless devices." | V |
| S3 | One data plan, shared | "customers purchase one data plan and they share it with up to 10 mobile devices." | V |
| S4 | Video uses the most data | "Streaming or downloading videos and music uses a lot of data. Video is the biggest culprit." | T |

How the story carries the before -> now:
- Before: each phone once had its own data plan (S1). Like that, ChatGPT Plus once counted Chat apart from Codex (rows 13-15).
- Now: one data allowance covers every phone and texts don't count (S2, S3). Like texts, Instant text chats still don't count (rows 2, 8: "remain unlimited"); Voice, images, higher reasoning models and Codex share one allowance (rows 2, 9). What changed is Codex: Plus once counted it apart (rows 13-15); now it shares one allowance (row 2).
- Bigger uses more: video uses the most data (S4); like video, bigger tasks use more: OpenAI counts what models read and write (rows 6, 7, 16).

## Where the analogy stops
| # | Stop | Rows | How it is drawn |
|---|---|---|---|
| X1 | On the phone plan calls were unlimited too; in ChatGPT, Voice counts. | S2, 9 | The phone plan is drawn with texts only (calls left out of the story); in the ChatGPT shot the Voice icon is drawn draining the allowance meter beside the free chat bubbles. |

## Our example (invented, labelled "OUR EXAMPLE" on every card that shows its numbers)
One afternoon on ChatGPT: ten text chats on Instant and one Codex task. The ten chats still leave the shared allowance where it was (rows 2, 8); the Codex task, counted apart before (rows 13-15), now takes a slice of it (rows 2, 9), and a bigger task takes more (rows 7, 16). The meter has no percentage or message count (row 11).

## Narrowing list (every line that states the feature keeps these)
- "rolling out" (rows 3, 4, 5): on Pro and Business now, rolling out to Plus since December 14, 2026. Line 1 and the takeaway say "rolling out".
- "remain" (row 2): Instant text chats being unlimited is not new; every line about them says "still" or sets them against no before.
- "text chats on Instant" (row 8), never "chats" or "Instant" alone: images, Voice and higher reasoning count even if started on Instant (rows 9, 10).
- "don't count toward your allowance" (row 8), "subject to abuse safeguards" (row 8): in the description.
- "generally use more" (row 7) / "can use more" (row 16): bigger tasks use more is OpenAI's word, said with "OpenAI says" or as the allowance counting what models read and write (row 6).
- The before is Plus's separate Chat limits (rows 13-15), told with "once", never as every plan's before.
- Reset windows differ by plan (row 12): in the description.

## Left out (and why)
- Calls on the phone plan (S2's "unlimited voice minutes"): ChatGPT's Voice counts (row 9), so the story keeps only texts (stop X1).
- The percentage left is not a fixed number of messages (row 11): not a stop, so no longer an X row. A data allowance is no fixed number of videos or texts either; the story matches it rather than breaking it. Gate round 1's should-fix 6 asked to draw it as a difference; there is none to draw. The bars carry no number (L71), and row 11 is in the description.
- The 10-device cap and the prices of Share Everything (S2, S3): story detail, not the mechanism.
- Credits after you reach a limit, Business workspace credits, Ultrafast rates (C, A): a second idea; credits in the description.
- Reset windows (five-hour and weekly on Plus, weekly only on Pro) (row 12): in the description.
- Chat and Work merged into one conversation (row 1): the interface change, not the allowance; one description line.
- The dot exception, Codex Sites, auto-review (U, X): out of 60 s.
- OpenAI's expectation on resets (row 19): a forecast, not the mechanism; in the description with "OpenAI expects".
