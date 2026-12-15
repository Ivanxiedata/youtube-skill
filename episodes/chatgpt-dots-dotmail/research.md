# Research: Dotmail (OpenAI, 2026-12-08) vs a dot working from your connected inbox

Done 2026-12-15 (daily run, workflow step 1). The maker's own pages first: OpenAI's help article "Set up and use your dot's email" (help.openai.com/en/articles/20001732),
OpenAI's "Introducing dots" post and OpenAI's "Outlook Email and Calendar apps in ChatGPT" help article. Press (9to5Mac, Digital Trends) only for the date and the name.
Every quote below was found with Python `str.find` on the fetched page, stripped and collapsed to letters and digits (L29). Fetches: `curl -sL` with a browser `-A`.
Android Authority returned 403 (one try, L40); Merriam-Webster returned 403 (one try), so the story's word facts come from Wikipedia, Grammarly and Mental Floss instead.

## Premise check
**Holds.** OpenAI's help article: "Your dot can have its own email address. Email it a task, forward it a thread or attachment, or CC it on a conversation you'd like help with."
"You don't need to connect your Gmail or Outlook inbox." "Your dot can read what you forward. Giving it an email address doesn't give it access to the rest of your inbox."
The before also holds in OpenAI's own words: dots work with "the apps you've connected", and the Outlook Email app "lets ChatGPT search and reference messages" in "the mailbox associated with the connected Microsoft account".
Earlier posts on the same product (last 3 months, L26): dots launched 2026-09-29 (openai.com/index/introducing-dots); texting a dot through iMessage and RCS came in October (Digital Trends, 9to5Mac). No earlier dot email address was announced, so the before is the connected inbox.
**Connecting an inbox still exists** (the before is told in the present tense, L100): Dotmail is a second way, not a replacement.

## Facts (every number and claim in the video traces to a row)
| # | Fact | Quote (found with `str.find`) | Source |
|---|---|---|---|
| 1 | A dot can have its own email address: email it a task, forward, or CC it | "Your dot can have its own email address. Email it a task, forward it a thread or attachment, or CC it on a conversation you'd like help with." | [OpenAI Help: Set up and use your dot's email](https://help.openai.com/en/articles/20001732) |
| 2 | No connected inbox needed | "You don't need to connect your Gmail or Outlook inbox." | [OpenAI Help](https://help.openai.com/en/articles/20001732) |
| 3 | It reads what you forward; the address gives it no way into your inbox | "Your dot can read what you forward. Giving it an email address doesn't give it access to the rest of your inbox." | [OpenAI Help](https://help.openai.com/en/articles/20001732) |
| 4 | OpenAI's own example: the hotel confirmation | "For example, forward a hotel confirmation and ask, "Remind me a day before the free cancellation period ends."" | [OpenAI Help](https://help.openai.com/en/articles/20001732) |
| 5 | Only you give it tasks by email | "Only you can give your dot tasks by email." / "A reply by itself doesn't start a new task or give your dot permission to send an email." | [OpenAI Help](https://help.openai.com/en/articles/20001732) |
| 6 | Plans | "Email is available on ChatGPT Pro and Business. For ChatGPT Enterprise, email is off by default during the admin preview." | [OpenAI Help](https://help.openai.com/en/articles/20001732) |
| 7 | Enterprise: the admin turns it on | "During the preview, you can set up email only if your admin turns it on and you have access to dots." | [OpenAI Help](https://help.openai.com/en/articles/20001732) |
| 8 | Rolling out | "OpenAI says email is rolling out gradually to Pro and Business first, with Plus coming soon." | [9to5Mac, Dec 8 2026](https://9to5mac.com/2026/12/08/openai-rolls-out-dotmail-email-addresses-for-chatgpt-dots-heres-how-to-set-it-up/) |
| 9 | The name and the date | "OpenAI has announced Dotmail, giving ChatGPT Dots their own email addresses." (dated "Dec 8 2026"); the help article's own heading: "How does OpenAI use information from Dotmail?" | [9to5Mac](https://9to5mac.com/2026/12/08/openai-rolls-out-dotmail-email-addresses-for-chatgpt-dots-heres-how-to-set-it-up/), [OpenAI Help](https://help.openai.com/en/articles/20001732) |
| 10 | A CC'd dot replies to everyone on it | "Your dot normally replies to you and anyone you include in To or Cc, even people outside your workspace." | [OpenAI Help](https://help.openai.com/en/articles/20001732) |
| 11 | For a private reply, forward to it alone | "For a private reply, send or forward the message to your dot alone." / "If you forward that same thread to your dot alone, only you get the reply." | [OpenAI Help](https://help.openai.com/en/articles/20001732) |
| 12 | It can send without asking again | "Auto-review checks whether you authorized the message and its recipients. If your instructions cover both, your dot can send the email without asking you again." | [OpenAI Help](https://help.openai.com/en/articles/20001732) |
| 13 | It can get it wrong | "Your dot can misunderstand a request or send a reply sooner than you expect." | [OpenAI Help](https://help.openai.com/en/articles/20001732) |
| 14 | Memory | "Depending on your memory settings, it may remember details for future conversations." | [OpenAI Help](https://help.openai.com/en/articles/20001732) |
| 15 | Sending to others, rolling out | "On Pro and Business, we're rolling out the ability for your dot to send email to other people and receive their messages." | [OpenAI Help](https://help.openai.com/en/articles/20001732) |
| 16 | Before: dots use the apps you connected | "Dots can do nearly anything using their own cloud computer, their own browser, and the apps you've connected." | [OpenAI: Introducing dots](https://openai.com/index/introducing-dots/) |
| 17 | Before: the connected Outlook app searches your mailbox | "The Outlook Email app lets ChatGPT search and reference messages, look up people, and use supported contact-management actions" / "Requests for your own email use the mailbox associated with the connected Microsoft account." / example prompt ""List unread emails from yesterday."" | [OpenAI Help: Outlook Email and Calendar apps in ChatGPT](https://help.openai.com/en/articles/12512241) |
| 18 | Press, same claim in other words | "You don't need to connect your Gmail or Outlook account to use your dot's email address." | [Digital Trends, Dec 9 2026](https://digitaltrends.com/computing/chatgpt-dots-finally-get-their-own-inbox-so-yours-can-stay-private) |
| 20 | Kind word for a dot: an always-on agent | "Dots are remarkably capable, always-on agents" (the post's own words: "always-on agents") | [OpenAI: Introducing dots](https://openai.com/index/introducing-dots/) |
| 19 | Our example's inbox size: **two thousand emails (ours, not OpenAI's)** | none: an invented, round inbox size so the meter has a before number; labelled "OUR EXAMPLE" on every card and said "our" in the voice | ours |

## The story: an office in-tray, and the carbon copy (everyday life, office history)
Everyone has seen an office desk with letter trays, and everyone uses "CC" without always knowing it was a sheet of carbon paper.
| # | Story fact | Quote (found with `str.find`) | Source |
|---|---|---|---|
| S1 | Each desk has its own trays | "Each desk has a minimum of three letter trays labelled, in, out and pending." | [Wikipedia: Internal mail](https://en.wikipedia.org/wiki/Internal_mail) |
| S2 | The in-tray is where a desk's mail arrives | "The in tray is where mail is received." / "The mail is placed in the in tray of the intended employee or in their pigeonhole" | [Wikipedia: Internal mail](https://en.wikipedia.org/wiki/Internal_mail) |
| S3 | CC means carbon copy | "Cc in email means carbon copy." | [Grammarly](https://www.grammarly.com/blog/emailing/cc-in-email/) |
| S4 | A carbon copy was a typed duplicate | "Writers placed carbon paper between two sheets so the text typed on the first page would transfer onto the second, creating a duplicate." | [Grammarly](https://www.grammarly.com/blog/emailing/cc-in-email/) |
| S5 | It is older than email | "The full phrase is carbon copy, and it predated the arrival of email by decades." | [Mental Floss](https://www.mentalfloss.com/language/what-do-cc-and-bcc-mean-email) |

| Story | Product | Holds because |
|---|---|---|
| Your desk's in-tray, where all your mail arrives | your inbox | S2; row 17: "the mailbox associated with the connected Microsoft account" |
| The helper works from your tray: it can go through all of it | a dot using your connected Gmail or Outlook inbox | rows 16, 17 |
| The helper gets its own desk with its own in-tray | the dot's own email address | row 1, S1 |
| You drop one letter in its tray, or a carbon copy | you forward it one email, or CC it | rows 1, 3, S3, S4 |
| It works on what is in its tray only | it reads what you forward, not your inbox, unless you connect it | rows 3, 16, 17 |
| The hotel letter, and a reminder note a day before free cancellation ends | OpenAI's own example | row 4 |

### Where the analogy stops (each one drawn or said in the story's scene, L101)
1. **Unlike a carbon copy, which only informs, a CC'd dot normally replies to all.** A dot normally replies to everyone in To or Cc, even people outside your workspace (row 10), and, if your instructions cover the message and its recipients, without asking you again (row 12). For a private reply, forward to it alone (row 11). Said ("But unlike a carbon copy, a C C'd dot normally replies to all.") and drawn: the dot's reply splitting to the three figures on the copy list, under "UNLIKE A CARBON COPY:".

## Narrowing list (every line stating the feature carries its condition, L26)
- **Plans:** ChatGPT Pro and Business; Enterprise is off by default in an admin preview, the admin turns it on (rows 6, 7). Rolling out (row 8). The voice says "On Pro and Business plans" (line 2 and the takeaway).
- **Reads what you send** holds for Dotmail; it does not undo an inbox you also connected (row 3: the address "doesn't give it access to the rest of your inbox"; row 2: "You don't need to connect"). So the voice says the cause and the other case: "OpenAI says it reads that, not your inbox, unless you connect it." and the takeaway's before side "As before, it searches the in-tray you connect: our two thousand emails."
- **The script's verbs:** "reads" for what you send (row 3, "can read what you forward"); "search" for the connected inbox (row 17, "search and reference messages"); "not your inbox, unless you connect it" for row 3's "doesn't give it access to the rest of your inbox" with rows 16-17's cause (a dot works with "the apps you've connected").
- **"Not with Dotmail"** (the hook's correction) is row 2: with Dotmail you don't need to connect your inbox; without Dotmail a dot does use the inbox you connect (rows 16, 17).
- **A CC'd dot normally replies to all** (row 10: "normally replies to you and anyone you include in To or Cc"), even outside your workspace; "sometimes without another approval" (row 12, 9to5Mac's wording). Private: forward to it alone (row 11).
- **Only you** can give it tasks by email, from your ChatGPT account's address (row 5).
- **Two thousand emails is ours**, never OpenAI's (row 19).
- The hotel email is **OpenAI's example** (row 4): "forward a hotel confirmation".

## Left out on purpose (in the description where it fits)
- Sending to and receiving from other people (rolling out, row 15), watching threads, the AI disclosure line, handles, Business slugs, blocking, deleting: a second idea in 60 s.
- Training and memory (row 14, the help article's data section): real, but its own topic; one line in the description.
- Copy-pasting each email into a chat (the other half of the planner's before): true of any chat, no maker sentence describes it; the connected inbox is the before with a source.
- The comparison with Grok Bot's email (Digital Trends): press, and voice.md forbids "one tool beats another".
- Plus "coming soon" (row 8): a future plan, not said.
