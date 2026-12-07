# Research: aws-greenlight-agent-rules (workflow step 1)

Made 2026-12-07 from AWS's own docs (the user guide's "What is" and "Limitations" pages), its product page, its What's New post and its announcement on About Amazon, plus TechRepublic for press context and two point-of-sale vendors' docs for the story. Each page was fetched with `curl -sL` (browser user agent) and stripped of HTML; every quote below was found in the collapsed stripped text with Python `str.find` (lessons L20, L29, L40).
Each page was checked to be the article itself: [D] holds "What is AWS Greenlight for Agents?"; [L] "Limitations of AWS Greenlight for Agents"; [P] "AWS Greenlight More autonomy for your agents. More control for you."; [N] "Posted on: Dec 1, 2026 Today, AWS announced the preview of AWS Greenlight"; [A] "AWS Greenlight lets organizations trust AI agents with their most complex work"; [T] "AWS Greenlight Gives AI Agents Rules They Can't Simply Ignore", "Dec 2, 2026"; [S1] "Modifying Retail POS permissions and operations"; [S2] "Refund permissions and limitations"; [S3] "Back Office Security Controls in Restaurant Solution". The docs URLs are the ones the planner gave and the ones [A] links to ("AWS Greenlight documentation"); [N]'s URL is the link in [T] ("preview announcement") (L51). The docs render as plain HTML. Two POS help pages (NCR Aloha, iVend) render only with JavaScript and were not used.

Sources:
- **[D]** AWS docs, "What is AWS Greenlight for Agents?": https://docs.aws.amazon.com/greenlight/latest/userguide/what-is-greenlight.html
- **[L]** AWS docs, "Limitations of AWS Greenlight for Agents": https://docs.aws.amazon.com/greenlight/latest/userguide/limitations.html
- **[P]** AWS, product page "AWS Greenlight": https://aws.amazon.com/greenlight
- **[N]** AWS What's New, "AWS Greenlight (Preview)", posted Dec 1, 2026: https://aws.amazon.com/about-aws/whats-new/2026/12/aws-greenlight-preview/
- **[A]** About Amazon, "AWS Greenlight lets organizations trust AI agents with their most complex work": https://www.aboutamazon.com/md/news/aws/aws-greenlight-automated-reasoning-ai-agents
- **[T]** TechRepublic, "AWS Greenlight Gives AI Agents Rules They Can't Simply Ignore", Dec 2, 2026: https://www.techrepublic.com/article/news-aws-greenlight-ai-agent-rules/
- **[S1]** Microsoft Dynamics 365 Blog, "Modifying Retail POS permissions and operations" (2015): https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2015/11/09/modifying-retail-pos-permissions-and-operations/
- **[S2]** Toast Platform guide, "Refund permissions and limitations": https://doc.toasttab.com/doc/platformguide/adminRefundPermissionsLimitations.html
- **[S3]** Bank of America Merchant Help, "Back Office Security Controls in Restaurant Solution" (a point-of-sale app's refund limit): https://merchanthelp.bankofamerica.com/Back-Office-Employee-Security-Controls

The premise holds in AWS's own words: rules that live inside the agent's reasoning can be worked around or ignored (row 2); Greenlight turns business rules, given as documents or plain English, into policies (rows 4-5), which, once you approve them and the engine enforces, are checked outside the agent on every tool call, and a call that breaks one is blocked before it runs (rows 7-11); before you turn them on, automated reasoning searches every possible sequence of calls in a session for one that breaks a rule (rows 12-15). Preview since Dec 1, 2026 (row 22).

## Facts (tech)
| # | Fact | Quote (exact, collapsed text) | Source |
|---|---|---|---|
| 1 | What it is (the kind word: a service) | "AWS Greenlight is a new automated reasoning service that keeps your agent within bounds and on task." | [P] |
| 2 | Before: rules inside the agent's reasoning | "If rules live inside the agent's reasoning loop, the agent can find its way around them or even choose to ignore them as it optimizes for completing a given task." | [A] |
| 3 | Before: people check each step | "Today, most organizations put humans in the loop, checking each step an agent takes to ensure it's behaving as intended. However, this doesn't scale and diminishes the benefit of using agents." | [A] |
| 3b | Before: tests | "Tests only cover the cases that you think to write." | [D] |
| 4 | Rules become policies on tool calls | "AWS Greenlight for Agents turns your business rules into policies that control which tool calls an artificial intelligence (AI) agent can make, then uses automated reasoning to verify the policies do what you intended before you turn them on." | [D] |
| 5 | Plain English in | "You give AWS Greenlight your documented procedures and rules, or describe them in plain English, and it learns from the calls your agent has already made." | [D] |
| 6 | You approve; nothing changes before | "It changes nothing on your gateway or box until you approve a policy set and confirm the change. Then it applies only what you approved." | [D] |
| 7 | Checked outside the agent, where it can't change them | "Your policies are enforced deterministically outside your agent's harness where your agent can't change or bypass them. Any call that breaks a rule is blocked before it runs." | [P] |
| 7b | The same, in the announcement | "Instead, AWS Greenlight deploys rules to an enforcement engine that sits outside the agent's harness where the agent can't see or change them." | [A] |
| 8 | On every action | "Approved rules are enforced outside the agent, with deterministic checks on every action before it runs." | [N] |
| 9 | Who enforces (Greenlight writes and checks) | "Your gateway's policy engine or your Strands Box enforces the policies. AWS Greenlight is used only to write and check them, so your agent keeps working even if the AWS Greenlight service is unavailable." | [D] |
| 10 | Log only vs enforce | "In log only mode, the gateway records which calls a policy would deny, but doesn't deny them. In enforce mode, it denies them." | [D] |
| 10b | Press on the same | "Log-only mode records violations but doesn't stop them." | [T] |
| 11 | Same answer every time | "The rules your agent runs by need to be deterministic, giving the same answer every time." | [P] |
| 12 | The check: every sequence in a session | "Automated reasoning translates the policies into formal logic, and a solver searches every possible sequence of calls in a session for one that breaks a rule. If it finds none, the rule is verified. That's how it finds the gaps that tests miss." | [D] |
| 13 | AWS's own example (the refund) | "For example, say your refund procedure requires a manager's approval for any refund over USD $500.00. AWS Greenlight writes a policy that denies a larger refund until the approval call has happened." | [D] |
| 13b | The example's check | "Then it verifies that no sequence of calls in a session lets a refund over USD $500.00 through without that approval." | [D] |
| 13c | It replays past calls | "It replays last week's calls to show which refunds the policy would have stopped." | [D] |
| 14 | Session = one task | "Session – One task that your agent works on, such as one help desk ticket." | [D] |
| 15 | Three results | "A check comes back Verified , Not verified , or Inconclusive ." | [D] |
| 15b | Not verified shows the way through | "Not verified – The property doesn't hold. AWS Greenlight shows a trace, a sequence of calls that ends in the call that the property rules out." | [L] |
| 15c | Inconclusive is neither | "An Inconclusive answer is neither a pass nor a failure." | [L] |
| 16 | Each result names its assumptions | "Each result lists the assumptions it relies on, so you know exactly what was verified." | [D] |
| 17 | It treats inputs as any value | "The analyzer treats each input as any value of its type." | [L] |
| 18 | The math can be right while the policy is wrong (press, a professor's point) | "The math can be right even when the policy is wrong." | [T] |
| 18b | The press's example of that | "Suppose company policy requires approval for refunds of $500 or more, but the generated rule applies only to amounts above $500. The policy could pass verification while letting a $500 refund slip through." | [T] |
| 19 | Where it runs (coding agents, targets) | "It runs inside your coding agent (Kiro, Claude Code, or Codex), and works with agents behind an Amazon Bedrock AgentCore gateway or in a Strands Box." | [D] |
| 20 | Rules get updated from traces | "As your agent takes on more, bring Greenlight its latest traces, and it proposes updated rules for you to compare and approve." | [P] |
| 21 | Starts deny by default | "AWS Greenlight starts your agent from a deny-by-default setup, with no access to tools or network destinations you haven't approved." | [P] |
| 22 | Preview, date, regions | "Posted on: Dec 1, 2026 Today, AWS announced the preview of AWS Greenlight"; regions: "US East (N. Virginia), US East (Ohio), US West (Oregon), Europe (Frankfurt), Europe (Ireland), Europe (Stockholm), and Asia Pacific (Sydney)." | [N] |
| 22b | Preview may change | "This service is in preview release and is subject to change." | [D] |
| 23 | Supplements IAM | "Greenlight supplements identity and access management (IAM) rather than replacing it." | [T] |
| 24 | What customers pay (press) | "Customers pay for supporting resources, including gateways, Amazon CloudWatch Logs and Amazon S3 storage." | [T] |
| 25 | Without a person on every step | "It's for builders who want their agents to do more without a person approving every step." | [N] |

## Facts (the story: the shop till's manager override)
| # | Fact | Quote | Source |
|---|---|---|---|
| S1 | The till checks the cashier's rights before the action | "This determines if Retail POS should check a user's privileges before the operation is performed." | [S1] |
| S2 | A cashier without the right is asked for a manager override | "If a Cashier Permission group does not have Manager privileges or Allow transaction voiding marked, then the cashier will be prompted for a manager override to perform this function." | [S1] |
| S3 | Refunds are a manager permission on a till | "To be able to issue refunds, an employee must have the following permissions: Manager > Find Checks This permission allows employees to locate a check to refund. Manager > Void / Refund Payments This permission allows employees to issue refunds." | [S2] |
| S4 | The check is set up on the till (by the owner) | "To grant the required permissions to an employee: Go to Employees > Employee management > Employees ." | [S2] |
| S5 | A refund limit per employee, set on the till | "This control limits the maximum refund amount an employee can process in a shift or for an entire ticket transaction, or both." | [S3] |
| S6 | Over the limit, the till asks for a manager | "If the maximum refund amount configured is exceeded on the Point of Sale app, supervisor approval is needed to perform the refund. To override the limit, enter a manager PIN and tap Override ." | [S3] |

The "note by the till" (a written rule a busy cashier can skip) is our scene, no source needed: it only sets up the before, a rule that lives in the person who should follow it. The till's lock follows S1-S6: over the refund limit the till itself asks for a manager's PIN (S5, S6), the same kind of check [S1] (voids) and [S2] (refunds) describe. "Big refunds" in the story = refunds over the till's limit (S5, S6).

## Our example (labelled "OUR EXAMPLE" wherever drawn)
One big refund, over the amount in AWS's own example (row 13: "a manager's approval for any refund over USD $500.00"). Our agent is a customer service agent ([N]: "you can let a customer service agent issue refunds, knowing it will complete the required checks first"). Before: the rule sits in the agent's instructions, and chasing its task the agent can skip it (row 2). Now: the policy is checked outside the agent on every action once you enforce it, and the big refund waits for the manager's approval (rows 7, 8, 10, 13). The check before enforcing: every order of actions in one task is searched for a way past the rule (rows 12, 13b, 14).
No time or money saving is claimed: AWS gives none. The meter counts "BIG REFUNDS THAT SKIP THE MANAGER" (our example, no digits): one icon before, none now.

## Narrowing list (every line stating the feature carries its condition)
1. Checked on every action **once you confirm the rules and enforce them** (rows 6, 8, 10): on a gateway in log only mode nothing is blocked; say "once you enforce it" or "rules you confirm".
2. Greenlight **writes and checks** the rules; the gateway's policy engine or the Strands Box **enforces** them (row 9). Never say Greenlight itself sits in the path; say "the rule is checked outside the agent".
3. The check covers **every possible sequence of calls in a session** (one task), row 12, 14; never "every possible thing the agent could ever do".
4. **Verified only if it finds none**; it can also come back **not verified** (with the way through) or **inconclusive** (rows 12, 15-15c). Never "proven safe".
5. It checks **the policy as written**, under listed assumptions (rows 16-18b): the math can be right when the policy is wrong. In the description, not the voice.
6. **Preview** (row 22, 22b), seven regions; works with agents behind an AgentCore gateway or in a Strands Box (row 19). In the description and on the title card's tag.
7. AWS's claim, credited: "can't change or bypass them" is AWS's wording (row 7); a line saying the agent can't skip it says "AWS says" or uses "outside the agent, where it can't change it".
8. Tests are not useless: they "only cover the cases that you think to write" (row 3b); never "tests don't work".
9. The refund rule is AWS's **example** (row 13), not a default rule: "for example" / "our example".

## Where the analogy stops
- A till's refund limit is set by the shop on the till itself (S4, S5), and nothing in the story checks every order of button presses in advance; Greenlight's rule is checked by a solver across every sequence of calls in one task before it is enforced (rows 12, 14). Drawn in the till scene: "UNLIKE THE TILL: CHECKED BY MATH FIRST" (beats shot 15).
- The cashier is a person; the agent is an AI, drawn as a robot with a screen head (brand casting).
- In the story the manager's yes is a PIN on the till (S6); in AWS's example it is an approval call that must have happened first (row 13). Drawn as a person's yes in both; the description says "approval call".

## Left out on purpose
- Dogwood and Cedar (the policy language), AgentCore and Strands Box by name in the voice: names, not the idea; in the description.
- Simulation, validation, test cases, the permissions and network checks: other parts of the same tool; in the description at most.
- The customers (Delta, Salesforce, ServiceNow ...): proxies, not the idea.
- The rounding and number limits ([L]): too fine for 60 s; the description points to the limitations page.
- Pricing: AWS's pages state none for the preview; TechRepublic says customers pay for supporting resources (row 24); in the description.
