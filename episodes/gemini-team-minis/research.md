# Research: Gemini team minis (Google Workspace)

Sources fetched 2026-12-18 with `curl -sL` (browser `-A`), HTML stripped; every quote below is a `str.find` hit on the stripped text.
- G = Google Workspace blog, "Welcome to the agentic workspace: introducing the Gemini agent and minis in Google Workspace", Yulie Kwon Kim and Chandu Thota, December 9, 2026: https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace (the maker's own post)
- W = eWeek, "Google's Gemini Team Minis Get Their Own Google Workspace Accounts", Michelle Lojo, Dec 9, 2026: https://www.eweek.com/news/google-gemini-team-minis-workspace-preview/
- D = Duke Human Resources, "Duke Identification Policy": https://hr.duke.edu/policies/identification/
- A = Avigilon (Motorola Solutions), "Employee badge access systems": https://www.avigilon.com/blog/employee-badge-access-systems

## Premise check
Holds in the maker's own post (G): team minis get their own verified Workspace account and start with zero access to your private data (rows 3, 4), while the Gemini agent works under your own Workspace identity (row 7).
The before is checked against the same post: the Gemini agent launched the same day and still works under your identity, so the before is told in the present tense ("works as you"), not as an old product.

## Facts
| # | Fact | Quote | Source |
|---|---|---|---|
| 1 | Announced December 9, 2026 | "Welcome to the agentic workspace: introducing the Gemini agent and minis in Google Workspace December 9, 2026" | G |
| 2 | What a team mini is (kind word: coworker agents) | "Team minis are dedicated coworker agents that collaborate across your team on standing functions, roles, or projects." | G |
| 3 | Its own account | "Each team mini gets its own verified Workspace account, email address (name@agents.yourcompany.com), Drive storage, Calendar, and cloud computer." | G |
| 4 | Starts with zero access | "A new team mini always starts with zero access to your private data." | G |
| 5 | You share what its job needs; it sees only that | "You onboard it like a new teammate: Share specific Drive folders, forward relevant email threads, or invite it into a Chat space, so it sees only the context required for its role." | G |
| 6 | Preview status | "We are starting to roll out minis in preview, starting with team minis. Support for personal minis and multi-user collaboration for team minis across Chat, Docs, and email will follow in waves over the coming weeks." | G |
| 7 | The before: the Gemini agent works under your identity | "Your Gemini agent and personal minis operate under your individual Workspace identity for private, behind-the-scenes work." | G |
| 8 | The Gemini agent's reach | "While the Gemini agent supports you across your entire Workspace, minis are specialized agents built for a focused function, role, or ongoing project" | G |
| 9 | The Gemini agent's email goes out as you | "You review the draft and click ‘approve.’ The email goes out as you" | G |
| 10 | The risk Google names | "If an agent can see all of your private emails and unread drafts, and also message anyone inside or outside your company, how do you prevent an accidental data leak?" | G |
| 11 | Press: the difference is whose account | "A personal assistant works under an employee’s account. A team mini has an account of its own, so the company has to decide what to share with it and who gets to manage it." | W |
| 12 | Press: share a folder, not an employee's account | "Teams can supply context by sharing a Drive folder or forwarding a relevant email thread, rather than giving the agent an employee’s account." | W |
| 13 | Admin switch (enterprise) | "the ability for users to create team minis is off by default for enterprise organizations, and administrators can turn it on for specific groups." | G |
| 14 | Edits in Docs under its own name | "You see its cursor move through the document in real time as it proposes suggested edits and replies in the margin, working under its own attributable identity with every change tracked in version history." | G |
| 15 | Custom DLP still to come | "with custom DLP policies coming soon" | G |
| 16 | Why the two agents differ: each one's identity matches its job | "matching each agent’s identity and data boundary to the job it does." | G |
| 17 | Google's kind words for the two: personal agents and coworker agents | "with clear architectural and contextual separation between personal agents and coworker agents" | G |

## The story: a new hire's badge
Everyone who has started a job knows it: on day one you get your own badge, and it opens the doors your job needs. Lending someone your badge lends them your doors.
| # | Story fact | Quote | Source |
|---|---|---|---|
| S1 | Staff get their own badge, never someone else's | "The Duke ID is not transferable to other individuals under any circumstances." | D |
| S2 | Each badge opens doors by its holder's own permissions | "grant access according to individual permissions set up by an administrator" | A |
| S3 | A door opens only for a badge with permission | "The door is unlocked or remains locked, depending on if the user has the proper credentials and permissions to enter." | A |

How the story carries the before -> now:
- Before: a new hire, lent your badge, opens your doors, because the badge carries your permissions (S2, S3). Like a lent badge, your Gemini agent works as you (row 7).
- Now: the new hire's own badge opens only their doors (S1, S2). Like the new hire, a team mini gets its own account (row 3), for its job (rows 2, 16); it opens only what you share (rows 4, 5).

## Where the analogy stops
| # | Stop | Rows | How it is drawn |
|---|---|---|---|
| X1 | A badge's doors are set by an administrator; a team mini's files are the ones you share with it. | S2, 5 | In the now shot, the new hire's badge comes from an office desk, while the team mini gets its folder from your own hand, under the chip "YOU SHARE". |
| X2 | A new hire is a person; a team mini is an AI agent. | 2 | The team mini is drawn as a figure with a screen for a head, tagged "TEAM MINI". |

## Our example (invented, labelled "OUR EXAMPLE" on every card that shows its numbers)
Your Drive holds twenty folders. The team mini's job needs one; you share that one. Your Gemini agent, working as you, opens all twenty (row 8: "across your entire Workspace"); the team mini opens only the one you share (rows 4, 5).

## Narrowing list (every line that states the feature keeps these)
- "zero access to your private data" (row 4): private data, at the start; it has its own Drive, email and Calendar (row 3).
- "it sees only the context required for its role" (row 5): what you share: Drive folders, forwarded email threads, Chat spaces. Our example uses one folder.
- "works as you" is Google's Gemini agent and personal minis (row 7), never "all AI".
- Team minis are in preview (row 6); multi-user collaboration comes later (row 6); creation is off by default for enterprise organizations until an admin turns it on (row 13). In the description.
- Edits in Docs are suggested edits, tracked under its own identity (row 14). In the description.

## Left out (and why)
- The email address on the agents subdomain, Drive storage, Calendar and cloud computer (row 3): the list is not spoken; "its own account" carries the idea. In the description, word for word.
- Tracked suggested edits in Docs under its own name (row 14): a second idea in 60 s. In the description.
- Personal minis, the admin console, MCP, safety sandboxes, DLP (rows 13, 15): in the description or out.
- The badge door log (A's audit trail): a second story fact; not drawn or spoken.
- Logitech's and Inveniv's quotes: proof by testimony, not needed.
