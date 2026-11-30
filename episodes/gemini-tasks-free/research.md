# Research: gemini-tasks-free (workflow step 1)

Made 2026-11-30 from Google's own announcement and release notes, a Google help page, one press article, and two pages for the story. Each was fetched with `curl -sL` (browser user agent) and stripped of HTML. Every quote below was found in the collapsed stripped text with Python `str.find` (lessons L20, L29, L40).
Each page was checked to be the article itself: [B] holds its headline "Put Gemini to work for you", the date "Nov 17, 2026" and the byline Josh Woodward; [R] holds the entry "2026.11.17 Find Ways to Save Time and Money with Tasks in Gemini, now available free of charge"; [H] "Ask Gemini to handle your everyday phone calls on your Pixel phone"; [A] "Gemini can now handle task requests for free, including calls to businesses on your behalf", Chandra Steele, Nov 17, 2026; [M] Wikipedia's "Haynes Manual"; [G] "Small Claims - Automotive Repair - Rights | Superior Court of California | County of San Mateo". The planner's starting links were used as given (L51); the press article's "In a blog post" link is [B] (L40).

Sources:
- **[B]** Google blog, Josh Woodward (Vice President, Labs, Gemini app, and AI Studio), "Put Gemini to work for you", Nov 17, 2026: https://blog.google/innovation-and-ai/products/gemini-app/tasks-in-gemini-free-new-features/
- **[R]** Gemini app release notes, entry of 2026.11.17 (and 2026.05.19 for the paid start): https://gemini.google/release-notes/
- **[H]** Gemini Apps Help, "Ask Gemini to handle your everyday phone calls on your Pixel phone": https://support.google.com/gemini/answer/18336420
- **[A]** Android Authority, Chandra Steele, "Gemini can now handle task requests for free, including calls to businesses on your behalf", Nov 17, 2026: https://www.androidauthority.com/google-gemini-tasks-update-3736266/
- **[M]** Wikipedia, "Haynes Manual": https://en.wikipedia.org/wiki/Haynes_Manuals
- **[G]** Superior Court of California, County of San Mateo, "Small Claims - Automotive Repair - Rights": https://sanmateo.courts.ca.gov/self-help/small-claims-self-help/small-claims-automotive-repair-rights

The premise holds in Google's own words: Tasks in Gemini is rolling out free in six countries from Nov 17, 2026 (rows 1, 2); you flip the app's toggle from Chat to Task (row 3); it does the steps itself (rows 4, 5, 6) and is designed to pause before critical steps such as clicking "Buy" (rows 7, 8). Before, the Chat side answered your questions (row 10), and Tasks was only for paid subscribers (rows 11, 12).
Age: 13 days old today (2026-11-30).

## Facts
| # | Fact | Quoted sentence | Source |
|---|---|---|---|
| 1 | **Free, six countries, rolling out** | "Starting now, this update is rolling out free of charge for hundreds of millions of people across the U.S., Japan, Korea, Canada, Australia, and India, using our new Gemini 4 Hydrogen model." | [B] |
| 1b | Same, in the release notes | "Starting now, Tasks in Gemini is rolling out free of charge for hundreds of millions of users in the US, India, Canada, Australia, Japan, and Korea, running on our new Hydrogen 4 model." | [R] |
| 2 | The date | "Put Gemini to work for you Nov 17, 2026" | [B] |
| 3 | **The switch: Chat to Task** | "Open Gemini, flip the home-screen toggle from Chat to Task, and tell Gemini what you need done." | [B] |
| 4 | **It does the steps, start to finish** | "Tasks in Gemini handle the execution from start to finish and notify you the moment your results are ready." | [R] |
| 5 | **The charger: it compared, asked, and helped check out** (Google's example; ours copies its steps) | "Gemini quickly compared chargers thanks to Google’s Shopping Graph, asked me follow-up questions about the wattage and color, and then helped me check out using the new Google Pay integration." | [B] |
| 6 | It made calls and booked (Google's example) | "In the background, Gemini called both dealerships at once, sat through the hold music for me, booked an appointment at the shop that accepts appointments vs. walk-ins only, and put Friday's appointment on my calendar without me having to check it." | [B] |
| 7 | **Designed to pause before critical steps; asks before "Buy"** | "As Gemini works on a task, you can jump in to give it more instructions at any point, and it’s also designed to pause and check with you before critical steps. For example, Gemini is designed to ask for your confirmation or pre-approval before clicking "Buy," and will ask clarifying questions if an instruction is ambiguous." | [B] |
| 7b | "Always allow" for routine stuff you already trust | "For routine stuff you already trust, like adding those Cheerios to your grocery cart, you can set that to “Always allow” so it doesn’t pester you." | [B] |
| 8 | **Nothing bought without your go-ahead** (Google Pay checkout, U.S.) | "Nothing is purchased without your go-ahead: once you give your explicit 1-tap and device approval, Gemini finishes checkout with Google Pay so your actual card number stays separated from the merchant" | [R] |
| 8a | Where the Google Pay checkout is | "Rolling out in English on web, Android, and iOS for users in the U.S. (18+ with personal Google accounts)." | [R] |
| 8b | A spending cap | "You can also set a hard spending cap upfront, and Gemini is designed to stay within your budget." | [B] |
| 9 | Pauses before sending or booking (texting entry, U.S.) | "Gemini works under your direction and always pauses for your 1-tap confirmation before taking major actions like sending or booking." | [R] |
| 9a | Steering by text, mid-run (U.S.) | "If your plans change while Gemini is working, simply reply to the text to steer the task mid-run without starting over." | [R] |
| 9b | Texting is U.S. only | "Rolling out in English for users in the U.S. (18+ with personal Google account, a verified U.S. phone number and an eligible carrier)." | [R] |
| 9c | Forwarding an email (U.S.) | "You can now email Gemini at gemini@google.com to kick off Tasks in Gemini straight from your inbox." | [R] |
| 9d | Forwarding and texting start in the U.S. | "Starting in the U.S., you can also forward emails to gemini@google.com or text Gemini by following these instructions" | [B] |
| 10 | **Before: an assistant that answers** | "By bringing Tasks in Gemini to more people at no cost, we are transforming Gemini from an assistant that simply answers your questions into one that proactively takes action—freeing you up to focus on the work that matters most." | [R] |
| 11 | **Before: paid subscribers only** | "Google is turning Tasks in Gemini from a feature that was only for paid subscribers into something that’s free, while also expanding Tasks to let Gemini act as a more independent assistant." | [A] |
| 11b | **Now free in six countries (press)** | "Tasks is now free for everyone in the US, Japan, Korea, Canada, Australia, and India." | [A] |
| 12 | The paid start (as Gemini Spark) | "Gemini Spark is rolling out today to trusted testers and in Beta to Google AI Ultra subscribers aged 18 and over in the United States in the coming weeks." | [R] |
| 12b | Spark became Tasks | "Gemini Tasks started life as Gemini Spark back in May and got a name change just last month." | [A] |
| 13 | Its own isolated cloud computer | "When you assign Gemini a task, it uses Google Cloud’s Agent Compute Engine to work in a hardware-isolated virtual machine that’s dedicated to your account and never shared with other users." | [B] |
| 14 | Mistakes still happen | "While we’ve tested tasks extensively to minimize mistakes, we haven't eliminated all of them." | [B] |
| 14b | Some sites hand the last click back | "On some sites, Gemini can make it most of the way through and then hand the screen back to you to click the final button." | [B] |
| 15 | Calls: not in every state | "Calling through Gemini is not currently available in Indiana, Louisiana, Minnesota, Montana, and Nebraska." | [B] |
| 15b | Calls disclose an AI | "Gemini starts every call by disclosing that it’s an AI assistant from Google calling on a recorded line on your behalf, stating your name." | [H] |
| 15c | No payments over the phone | "Complete financial transactions: Gemini cannot make payments, complete financial transactions, or share sensitive financial information (like credit card numbers) over the phone." | [H] |

## The story everyone knows (lesson L3, gate G13): a repair manual vs a garage
| # | Fact | Quoted sentence | Source |
|---|---|---|---|
| S1 | **Before: a manual gives you the steps; you do them** | "The manuals are aimed at beginner and advanced DIY consumers rather than professional mechanics." | [M] |
| S1b | Step by step | "Each section has step-by-step instructions with diagrams and photographs of an actual strip-down or rebuild." | [M] |
| S2 | **Now: the garage does the work you authorized** | "No work will be done until you receive an estimate and authorize the repairs by signing a written estimate or work order." | [G] |
| S3 | **It must contact you before going past its estimate** | "If the technician later determines that the work will cost more than estimated, the additional work may not be done without your consent. Someone from the shop must contact you, describe the additional work and associated costs, and get your permission to proceed." | [G] |
| S3b | Your "O.K., go ahead" | "If you give verbal authorization over the telephone (for instance, by saying "O.K., go ahead."), the shop may proceed with the work" | [G] |
| S4 | The page is California's rules (a California court) | "Superior Court of California" (the page's court) and "Small Claims - Automotive Repair - Rights" (its title) | [G] |

How the story maps (our mapping, not Google's): the repair manual = Chat (it gives the steps, row 10, S1, S1b; you do each one); the garage = Task (it does the work itself, rows 4-6, S2); the garage contacting you before going past its estimate = Gemini's pause before "Buy" (rows 7, 8; S3); your "O.K., go ahead" = your yes, one tap (rows 8, 9; S3b). Josh Woodward's own example of a task is booking a car service (row 6), so the garage is close to home for the topic, but our counted example is the charger (row 5).

## Where the analogy stops
- The garage must contact you by law (California's rules, S3, S4); Gemini is "designed to" pause (row 7), by Google's own design, not by a law; we say "Google says" and "designed to" where the words state it.
- The garage contacts you when the cost goes past its estimate; Gemini pauses "before critical steps" such as "Buy" (row 7), sending or booking in the texting entry (row 9), and you can pre-approve, or set routine stuff you already trust to "Always allow" (row 7b). So "it asks before paying" holds by Google's design, with pre-approval and "Always allow" as the other cases (description).
- The garage's rule is one state's (California); we say "in California" in the story line; many states have like rules, but we source only this one.
- A garage is people you can reach; Gemini can make mistakes (row 14) and on some sites hands the last click back to you (row 14b).
- The garage works in its own bay, not your driveway; Gemini works in its own isolated cloud computer (row 13). True and close, but a second idea; left to the description.

## Narrowing list (tick each in the script before the claim check, L26)
1. "Free" is "rolling out" in six countries: the U.S., Japan, Korea, Canada, Australia and India (rows 1, 1b), from Nov 17, 2026; never "free everywhere".
2. The pause: Google says Gemini is "designed to" pause before critical steps, and asks "for your confirmation or pre-approval" before clicking "Buy" (row 7): say "Google says" where a line states it; "pre-approval" and "Always allow" (row 7b) are the other cases (description).
3. "Nothing is purchased without your go-ahead" (row 8) is the release note for the Google Pay checkout, rolling out in the U.S. (row 8a); never quote it for all six countries.
4. Texting, mid-run steering and forwarding an email are U.S. only for now (rows 9a-9d); not in the spoken lines; in the description with "in the U.S."
5. Before: Chat "simply answers your questions" (row 10, Google's words for the assistant before Tasks); Tasks was "only for paid subscribers" (row 11; row 12: started as Gemini Spark, a beta for Google AI Ultra subscribers in the U.S.).
6. Calls are not in every state (row 15) and never pay over the phone (row 15c); not spoken.
7. Our example (the charger) copies Google's own example's steps (row 5), but its step count, 3 for you before and 1 now, is ours: "our example" on every card that shows it.
8. The garage story: "in California" (S4); the garage "must contact you" before work past its estimate (S3), and proceeds on your "O.K., go ahead" (S3b).
9. Mistakes happen (row 14): no "it always gets it right"; no "done for you" absolutes.
10. (claim check) No source names the toggle's sides as modes or gives the feature another kind word: say "Chat" and "Task", Google's words for the toggle's two sides (row 3); Gemini is "Google's AI app".
11. (claim check) The checkout: Google's words are "helped me check out" (row 5) and "stages the checkout" (the Google Pay entry, U.S. only, row 8a): say "gets the checkout ready", with "GOOGLE PAY CHECKOUT: U.S. FOR NOW" on screen.
12. (claim check) The garage "must contact you" (S3); the phone is only its example (S3b).
13. (claim check) Every card stating the stop carries "built to" (Google's "designed to") and "GOOGLE SAYS"; the takeaway too.

## Our example (the counted example, invented for the picture; labelled "OUR EXAMPLE" on screen)
Buying one phone charger, in 3 steps: COMPARE, CHECK OUT, PAY (the steps of Google's own charger example, row 5, plus the payment, rows 7, 8). Before, in Chat: Gemini answers, and you do all 3 steps (meter "YOUR STEPS: 3", our example). Now, in Task: Gemini compares and gets the checkout ready (Google: "helped me check out", "stages the checkout"; the Google Pay checkout is U.S. only for now, row 8a, drawn "GOOGLE PAY CHECKOUT: U.S. FOR NOW"), and is designed to pause before "Buy" (row 7): your one step is the yes (meter "YOUR STEPS: 1", our example).

## Left out, and why
- The isolated cloud computer (row 13), prompt-injection filters, Safe Browsing: true, but a second idea (safety inside); in the description.
- Texting and forwarding emails to steer a task (rows 9a-9d): U.S. only; in the description with the condition.
- Calls to businesses (rows 6, 15, 15b, 15c): Google's dealership example; a second example would break the one counted example; in the description.
- Gemini 4 Hydrogen, Google Pay virtual cards, AP2, Wallet receipts, 60+ apps: not the idea.
- "Hundreds of millions of people": a fame proxy (L62); in the description only.
