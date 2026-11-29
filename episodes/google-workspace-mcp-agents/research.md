# Research: google-workspace-mcp-agents (workflow step 1)

Made 2026-11-29 from Google's own announcement, its developer docs and its terms, plus two pages for the story, each fetched with `curl -sL` (browser user agent) and stripped of HTML; every quote below was found in the collapsed stripped text with Python `str.find` (lessons L20, L29, L40).
Each page was checked to be the article itself: [B] holds its headline "Built for trust and control: Powering the next wave of AI agents across Google Workspace and Google Cloud", the date "November 24, 2026" and the bylines Chandu Thota and Brad Calder; [C] holds "Configure the Google Workspace MCP servers"; [E] "Handle user approvals with form elicitation"; [L] "All Google Workspace MCP server tools"; [A] "Workspace AI Tools Addendum", "Last modified: November 24, 2026"; [W] Wikipedia's "Strong customer authentication"; [S] Stripe's guide "Strong Customer Authentication". The docs URLs [E] came from [C]'s own links (L51).

Sources:
- **[B]** Google Cloud blog, Chandu Thota and Brad Calder, "Built for trust and control: Powering the next wave of AI agents across Google Workspace and Google Cloud", November 24, 2026: https://cloud.google.com/blog/products/identity-security/deploying-agents-safely-in-your-enterprise
- **[C]** Google for Developers, "Configure the Google Workspace MCP servers": https://developers.google.com/workspace/guides/configure-mcp-servers
- **[E]** Google for Developers, "Handle user approvals with form elicitation": https://developers.google.com/workspace/guides/mcp-elicitation
- **[L]** Google for Developers, "All Google Workspace MCP server tools": https://developers.google.com/workspace/guides/mcp-server-tools
- **[A]** Google, "Workspace AI Tools Addendum", last modified November 24, 2026: https://workspace.google.com/terms/ai-tools/
- **[W]** Wikipedia, "Strong customer authentication": https://en.wikipedia.org/wiki/Strong_customer_authentication
- **[S]** Stripe, "Strong Customer Authentication" (guide): https://stripe.com/guides/strong-customer-authentication

The premise holds in the maker's own words: the Workspace MCP servers are generally available (row 1, dated November 24, 2026), every call is checked against the organization's permissions, DLP rules and classification labels (row 5), sensitive actions such as sending email wait for the user's confirmation (rows 6-8), AI agents must use the MCP servers or the Workspace CLI instead of the REST APIs, with technical enforcement from February 1, 2027 (rows 3, 4), and before, a valid OAuth token was taken as the user's intent (row 2).
Age: 5 days old today (2026-11-29).

## Facts
| # | Fact | Quoted sentence | Source |
|---|---|---|---|
| 1 | **Generally available, which servers** | "Workspace MCP servers : Now generally available, dedicated remote servers for Gmail, Google Drive, Docs, Sheets, Slides, Calendar, Chat, and Tasks. Builders get one standard interface with built-in permission and DLP checks, and native human-in-the-loop (HITL) confirmations for sensitive actions." | [B] |
| 1b | They tell agents apart from other apps | "They also reject non-agent OAuth clients and work with Model Armor, Google Cloud’s prompt-injection screening service." | [B] |
| 2 | **Before: a valid token implied your intent** | "Traditional REST APIs were built for human-paced apps where a valid OAuth token implied user intent. As AI agents shift from reading information to acting autonomously at machine speed across email, documents, datasets, and cloud infrastructure, a valid token is no longer enough. Policy checks, data boundaries, and human confirmation have to live in the request path." | [B] |
| 3 | **Required for AI agents, enforced from Feb 1, 2027** | "Under our new Workspace AI Tools Addendum , AI agents must use Workspace MCP servers or the Workspace CLI rather than existing REST APIs. Technical enforcement begins on February 1, 2027, giving builders time to transition." | [B] |
| 4 | The terms' own words | "The GWS Access Tool must use a Google MCP where the GWS Access Tool is or is driven by an AI Agent, an AI Harness or an AI model or service employing an AI model." | [A] |
| 5 | **Every call checked against the organization's rules** | "Every call is checked against your organization’s Workspace permissions, DLP rules, and classification labels." | [B] |
| 6 | **Confirmation before sending (the blog's words)** | "Routine work like creating drafts or summarizing documents runs autonomously, while critical changes require a person to sign off. In Workspace, MCP servers and the CLI enforce explicit user confirmation before agents send email, change Drive sharing permissions, or make bulk edits." | [B] |
| 7 | How the pause works | "When the requested action requires user approval, the server pauses execution before running the tool." | [E] |
| 7b | The two choices on every prompt | "The user selects an approval option, such as Allow once or Don't allow ." | [E] |
| 7c | The yes is tied to that exact call | "The server verifies that requestState is bound to the exact tool arguments from the initial call, evaluates the user's decision, executes or ends the tool call" | [E] |
| 8 | **Defaults: sending asks, drafts don't** | "Write actions that share data with an audience or modify shared resources require user confirmation by default unless permitted by user or administrator policy, whereas self-writes such as creating a private file execute without confirmation by default." | [E] |
| 8b | Drafts run without asking | "Many self-scoped private actions that affect only the signed-in user, such as creating a Gmail draft or editing an unshared private file, run without confirmation and aren't restricted by these settings." | [E] |
| 8c | Sending to other people: default | "External collaboration Creating, editing, and sharing data with accounts outside the organization, such as sending external emails or inviting external Calendar guests. Require user approval with Except when user always allows checked." | [E] |
| 8d | "Always allow" exists | "Saved persistent choices pre-approve matching future calls from the same agent." | [E] |
| 8e | Admins can turn "always" off | "Suppresses persistent Always allow choices and returns only ALLOW_ONCE and DENY_ONCE , requiring user confirmation on every matching call." | [E] |
| 9 | **Your yes can't beat a company block** | "A user can't override an administrator or domain-level block. If an administrator policy blocks the action, the server rejects the call with AdminPolicyBlock without prompting the user." | [E] |
| 9b | Strictest wins | "If any layer denies or blocks the call, the action doesn't run." | [E] |
| 10 | The old REST APIs aren't covered by these prompts | "These user review rules apply to external agents calling Google Workspace MCP tools and the Google Workspace command-line interface . They don't apply to standard Google Workspace REST APIs or partner integrations." | [E] |
| 11 | Send only on the main endpoint | "send_message Sends a new email message immediately from the user's Gmail account. Write /mcp/v1 only" | [L] |
| 12 | Same permissions as the user | "Respect security : Inherit the same permissions and data governance controls as the user." | [C] |
| 13 | Saved approvals expire | "Saved approvals expire after 90 days." | [C] |
| 14 | **A sign-in gives the agent its token** (the "key, given at sign-in") | "If a user already authorized your OAuth client without offline access, or if your MCP client lost its stored refresh token, subsequent sign-ins might not return a new refresh token." | [C] |

## The story everyone knows (lesson L3, gate G13): paying online with a bank card
| # | Fact | Quoted sentence | Source |
|---|---|---|---|
| S1 | **Before: online card payments mostly had no second check** | "Physical card transactions already commonly have what could be termed strong customer authentication in the EU ( Chip and PIN ), but this has not generally been true for Internet transactions across the EU prior to the implementation of the requirement" | [W] |
| S1b | When the rule came | "The SCA requirement came into force on 14 September 2019." | [W] |
| S2 | **Now: the bank asks you, often in its app** | "Applying 3D Secure typically adds an extra step after the checkout where the cardholder is prompted by their bank to provide additional information to complete a payment (e.g., a one-time code sent to their phone or fingerprint authentication through their mobile banking app)." | [S] |
| S3 | Small payments may skip the step | "Transactions below €30 or £25 are considered “low value” and may be exempted from SCA." | [S] |
| S3b | A trusted shop may skip it | "Exemption Trusted beneficiary" (in Stripe's table of exemptions) | [S] |

How the story maps (our mapping, not Google's): the card details = the agent's key, given at sign-in (the OAuth token, rows 2, 14); before, in Europe, details alone often paid online (S1), as a valid key implied your OK, Google says (row 2); now many banks there ask you first, by a code or in their app, before some payments (S2), as Google's servers ask you before some agent steps, such as sending (rows 6-8); small payments may skip the ask (S3), as drafts run without asking (row 8b); a trusted shop may skip it (S3b), as "always allow" (row 8d).

## Where the analogy stops
- The bank decides by amount and risk (S3); Google decides by the kind of step (sharing or sending to others, trashing, reading other people's files) and by the company's and your settings (row 8), not by price.
- The bank rule is the EU's (and the UK's) SCA law (S1, S1b); we say "many banks", not every bank everywhere. Google's rule is Google's own terms and servers (rows 3, 4).
- A card is about fraud by a stranger; here the agent is yours, and the ask guards against it doing a step you didn't mean (row 2: "acting autonomously at machine speed").
- Your yes counts only inside your company's rules: a company block can't be overridden and you aren't even asked (row 9). A bank's limits are the closest match, and we don't claim more.
- "Always allow" exists (row 8d) unless the admin turns it off (row 8e); so "sending waits for your yes" holds by default, not always.

## Narrowing list (tick each in the script before the claim check, L26)
1. "By default" goes with every line that says sending waits for your yes (row 8, 8c, 8d): the admin may set Allow, you may pick "always allow".
2. The requirement is "MCP servers or the Workspace CLI", never MCP alone (row 3); enforcement begins February 1, 2027 (row 3), it is not in force today.
3. The rules list is "permissions, DLP rules, and classification labels" (row 5); never shortened.
4. Drafting runs without asking (rows 6, 8b): say "drafting", not "everything private".
5. Before: Google's own words are "a valid OAuth token implied user intent", for "human-paced apps" (row 2); "whatever the token allowed" is the planner's wording, not Google's.
6. The servers are for Gmail, Google Drive, Docs, Sheets, Slides, Calendar, Chat, and Tasks (row 1); the docs add the People API (rows from [C], [L]); never "all of Workspace".
7. The bank part: "in Europe", "often", "no second check" for the before (S1: "not generally been true for Internet transactions across the EU"); "many banks there ask you first" (S2: "a one-time code sent to their phone or fingerprint authentication through their mobile banking app", so never "in their app" alone), "some payments" (S3).
8. Google's before is "implied user intent" (row 2): said "implied your OK"; its reason is "human-paced apps", said "apps moving at your pace" (claims.md rows 6, 8).

## Our example (the counted example, invented for the picture; labelled "OUR EXAMPLE" on screen)
One reply to a client, in two steps: the agent drafts it (runs alone, row 8b) and sends it (waits for your yes by default, rows 6, 8c). Before, in our example: both steps ran on the key (row 2's "valid token implied user intent"; row 10: the REST APIs are outside these rules), drawn as "THE KEY WAS ENOUGH". Now: the draft runs alone, the send waits for your yes, by default.

## Left out, and why
- Google Cloud Agent Gateway, Agent Identity, Model Armor, Wiz, VPC Service Controls: the Cloud side, another episode.
- Quotas and billing from April 1, 2027, time-limited approvals (coming soon), AI access restrictions (coming soon): not the idea; "coming soon" items aren't shipped.
- The Addendum's data rules (no training on user data, 30-day limit on "Google Technical Information"): true, but a second idea; in the description.
- The /mcp/v1self fallback endpoint and form-elicitation protocol details: how builders implement it, not what changes for the viewer.
- Developer Preview servers (Classroom, Universal Search): not generally available.
- 4 billion users, 2.8 trillion API calls a month: fame proxies (L62).
