# Research: copilot-connectors-write-actions (workflow step 1)

Made 2026-12-02 from Microsoft's own docs, its release notes and its Message Center post (archived at mc.merill.net), plus two Wikipedia pages for the story. Each page was fetched with `curl -sL` (browser user agent) and stripped of HTML; every quote below was found in the collapsed stripped text with Python `str.find` (lessons L20, L29, L40).
Each page was checked to be the article itself: [O] holds "Federated connectors overview - Microsoft 365 Copilot connectors"; [R] "Release Notes for Microsoft 365 Copilot" with the section "Updates released between November 17, 2026, and December 01, 2026"; [M] "MC1476316 - Microsoft 365 Copilot: Federated Copilot connectors support create, update, and delete actions", "Published Sep 21, 2026"; [W1] Wikipedia "Cheque"; [W2] Wikipedia "Standing order (banking)". [M]'s "Learn more" points to [O] (L51). [O] and [R] render as plain HTML (no JavaScript-only content).

Sources:
- **[O]** Microsoft Learn, "Federated connectors overview - Microsoft 365 Copilot connectors": https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/federated-connectors-overview
- **[R]** Microsoft Learn, "Release Notes for Microsoft 365 Copilot" (entry "Federated Copilot connectors support write, update, and delete actions [Windows, Web]", in "Updates released between November 17, 2026, and December 01, 2026"): https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes
- **[M]** Microsoft 365 Message Center MC1476316, "Microsoft 365 Copilot: Federated Copilot connectors support create, update, and delete actions", published Sep 21, 2026 (archive): https://mc.merill.net/message/MC1476316
- **[W1]** Wikipedia, "Cheque": https://en.wikipedia.org/wiki/Cheque
- **[W2]** Wikipedia, "Standing order (banking)": https://en.wikipedia.org/wiki/Standing_order_(banking)

The premise holds in the maker's own words: federated (MCP) connectors used to only read (row 2); now, where a connector provides the tools, Copilot can create, update or delete data in the connected app on the user's behalf (rows 3-4), limited to that user's permissions (rows 6-7), and each such action waits for the user's approval by default (rows 8-11), unless the user picks Allow for conversation or Always allow for that tool (rows 12-14).

## Facts (tech)
| # | Fact | Quote (exact, collapsed text) | Source |
|---|---|---|---|
| 1 | What federated connectors are | "Federated Copilot connectors: Use Model Context Protocol (MCP) to fetch data in real time. Access data using the user's identity and permissions. Don't index external data into Microsoft 365." | [O] |
| 2 | Before: read only | "Previously, federated Copilot connectors (Microsoft Copilot Platform type) only allowed Microsoft 365 Copilot to read data from third-party services in real time." | [R] |
| 2b | Before, as Microsoft words the pain | "This update removes workflow interruptions caused by switching between Copilot and third-party services." | [R] |
| 3 | Now: write, update, delete | "Now, these connectors support write, update, and delete actions, allowing users to complete tasks without leaving Copilot Chat." | [R] |
| 4 | Only where the connector provides the tools | "Where a connector provides the tools, Copilot can also create, update, or delete data in the connected system on the user's behalf." | [O] |
| 4b | Microsoft's own examples | "For example, a user can turn an escalation email into an issue in a project-tracking tool, update a record in a customer relationship management (CRM) system, or add a comment to a ticket directly from Copilot Chat." | [O] |
| 4c | Which actions exist is the publisher's choice | "The actions available through a connector depend on the tools exposed by the connector publisher." | [O] |
| 5 | As you | "Copilot performs these actions using the user's own account and permissions on the third-party service." | [R] |
| 6 | Only what you could change | "Copilot can change only what the user is already permitted to change in the source system." | [O] |
| 7 | Limited by your permissions | "Actions run in the third-party service on behalf of the user and are limited by that user's permissions." | [O] |
| 8 | Each action needs your confirmation | "Each create, update, or delete action requires explicit user confirmation before execution." | [R] |
| 8b | By default | "by default each create, update, or delete action requires the user's explicit confirmation before it runs." | [M] |
| 9 | The card shows the action and its details | "Before an action runs, Copilot displays the action and the parameters that will be sent to the third-party service." | [M] |
| 10 | Nothing is sent while it waits | "While an action is awaiting confirmation, nothing is sent to the connected system until the user responds." | [O] |
| 11 | A no changes nothing | "Cancel Declines the action. Nothing is changed in the connected system." | [O] |
| 12 | Allow once | "Allow once Runs the action now. Copilot asks again the next time it wants to use the tool." | [O] |
| 13 | Allow for conversation | "Allow for conversation Runs the action and doesn't ask again for this tool for the rest of the current conversation." | [O] |
| 14 | Always allow | "Always allow Runs the action and doesn't ask again for this tool until the user changes the setting or the publisher changes the tool." | [O] |
| 14b | Per action (tool), not per app | "Always allow and Allow for conversation apply to the individual tool, not to the whole connector." | [O] |
| 14c | A changed tool asks again | "If a connector publisher adds a new write-capable tool or changes an existing one, the tool is set to Needs approval by default." | [O] |
| 15 | Reading never asks | "Read tools don't require confirmation and continue to run as they do today." | [O] |
| 16 | Why Microsoft asks | "Maintain security by requiring explicit confirmation for each action." | [R] |
| 17 | Where: Copilot Chat; Researcher stays read-only | "The Researcher agent doesn't support write, update, or delete actions." | [O] |
| 18 | Admins can turn connectors off | "Administrators can review and disable connectors with read and write/delete capabilities in the Microsoft 365 admin center to enforce organizational policies." | [R] |
| 19 | You sign in with your own account first | "Users authenticate by using their own credentials when prompted to connect to the data sources." | [O] |
| 20 | Dates | MC1476316: "Published Sep 21, 2026"; "General Availability (Worldwide): Beginning in early October 2026 and expected to complete by late October 2026"; release notes: in "Updates released between November 17, 2026, and December 01, 2026". | [M], [R] |
| 21 | Gallery examples (the topic's apps) | The gallery lists, among others, "Atlassian Rovo", "HubSpot", "Notion", "Asana" (categories Collaboration, CRM, Productivity, Project management). Jira is reached through Atlassian Rovo; the docs don't list which of these expose write tools (row 4c). | [O] |

## Facts (the story: a cheque)
| # | Fact | Quote | Source |
|---|---|---|---|
| S1 | A cheque pays from the writer's own account | "A cheque (or check in American English ) is a document that orders a bank , building society , or credit union , to pay a specific amount of money from a person's account to the person in whose name the cheque has been issued." | [W1] |
| S2 | Your name and account are printed on it | "Usually, the drawer's name and account is preprinted on the cheque, and the drawer is usually the signatory." | [W1] |
| S3 | The details written on it, then the signature | "The drawer writes various details including the monetary amount, date, and a payee on the cheque, and signs it, ordering their bank" | [W1] |
| S4 | The signature is what authorises it | "A signature of the drawer was required to authorize the cheque, and this is the main way to authenticate the cheque." | [W1] |
| S5 | It pays only what your account holds | "Cheques are usually dishonoured because the drawer's account has been frozen or limited, or because there are insufficient funds in the drawer's account when the cheque was redeemed." | [W1] |
| S6 | A standing order: sign once, it pays each time | "A standing order (or a standing instruction ) is an instruction a bank account holder (\"the payer\") gives to their bank to pay a set amount at regular intervals to another's (\"the payee's\") account." | [W2] |

## Our example (labelled "OUR EXAMPLE" wherever drawn)
One ticket in your project tracker (Microsoft's own example: "add a comment to a ticket", row 4b). Before: Copilot reads the ticket and says what to change; you switch to the tracker and change it yourself (rows 2, 2b). Now: Copilot fills in the change in chat, as you, and it waits on a card with Allow once / Always allow / Cancel (rows 5-14). In the story: a helper reads your bills and says who to pay (our scene, no source needed: it only sets up who fills in the cheque); the cheque itself follows S1-S4.
No time or money number is claimed: Microsoft gives none. The meter counts "APPS YOU SWITCH TO" (Microsoft's own unit, "switching between Copilot and third-party services", row 2b): 1 before, 0 now, for our one ticket.

## Narrowing list (every line stating the feature carries its condition)
1. "Where a connector provides the tools" (row 4, 4c): not every connector can write; never say every app or name an app as able to write.
2. "As you": only what your account is already permitted to change (rows 5-7).
3. "By default" each create, update or delete waits for your approval (rows 8, 8b); its other cases: Allow for conversation and Always allow, per tool (rows 13-14b). Say "unless you tell it not to ask again" or name Always allow; never "always asks".
4. Nothing is sent while it waits (row 10); Cancel changes nothing (row 11).
5. Reading never asks (row 15): the approval is for changes only.
6. In Copilot Chat; the Researcher agent stays read-only (row 17).
7. Admins can turn connectors off (row 18): not covered in the voice.
8. Microsoft's reason for asking: "maintain security" (row 16); never say "safe" or "can't make mistakes".

## Where the analogy stops
- A cheque's limit is money in the account (S5); Copilot's limit is what your account is permitted to change (row 6). The picture draws the cheque's printed "YOUR ACCOUNT" line, and the tech side a ticket "YOU CAN EDIT" beside a locked one (a ticket your account can't change stays locked).
- A cheque is signed by hand; Copilot's yes is a button on a card in chat (row 9, 12).
- A standing order (S6) is a fixed amount to one payee; Always allow covers one tool, any details, until you change the setting or the publisher changes the tool (rows 14, 14c). Not used in the voice; only in the description.
- The helper in our scene is a person; Copilot is an AI, drawn as a robot with a screen head.

## Left out on purpose
- The admin controls (which connectors are on, staged rollout, the Tools section): another idea; in the description.
- The full gallery list and which apps write: the docs don't say per app (row 4c).
- MCP itself (what the protocol is): said as "connectors" with a kind word.
- Allow for conversation: covered by "unless you tell it not to ask again"; named in the description.
