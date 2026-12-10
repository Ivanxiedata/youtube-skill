# Research: Gemini agent runs other makers' models (Google, 2026-12-09) vs an AI app tied to its maker's models

Done 2026-12-10 (daily run, workflow step 1). Pages fetched with `curl -sL` and a browser user agent, stripped of HTML (L20, L40),
text under `$RUNNER_TEMP/gemini-agent-swappable-models/src/`; every quote below found with Python `str.find` on text collapsed to letters, digits and single spaces (L29).
One product, one release: read directly, no Deep-Research fan-out.

Sources:
- [BLOG] https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/ ("Bringing the Gemini agent to businesses everywhere", Sundar Pichai, Dec 09, 2026): the maker's own post.
- [CLOUD] https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent ("Scaling the Gemini agent for every business", Thomas Kurian, December 9, 2026): the maker's own post, the main source for the models.
- [AXIOS] https://tech.yahoo.com/ai/gemini/articles/exclusive-google-allows-gemini-enterprise-140057113.html (Axios, Ina Fried, on Yahoo Tech, December 9, 2026): press.
- [OCT] https://cloud.google.com/blog/products/ai-machine-learning/welcome-to-gemini-at-work-2026 (Google Cloud, Gemini at Work 2026, October): the maker's launch post of the agent (found by search, URL copied from the result, L51).
- [TC] https://techcrunch.com/2026/10/08/google-brings-agentic-ai-to-gemini-starting-with-businesses/ (TechCrunch, 2026-10-08): press on the October launch.
- Story: [SYS] https://en.wikipedia.org/wiki/Interchangeable-lens_camera (redirects to "System camera"), [MOUNT] https://en.wikipedia.org/wiki/Lens_mount, [PS] https://en.wikipedia.org/wiki/Point-and-shoot_camera, [CARD] https://en.wikipedia.org/wiki/Memory_card, [SIGMA] https://www.sigma-global.com/en/lenses/ (Sigma's own lens list, filtered by mount).

## Premise check
**Holds, narrowed.** [CLOUD]: "Your administrators can opt in to Anthropic Claude Opus 5.5 and Claude Sonnet 5.5 on Google Cloud today, with OpenAI models rolling out inside the Gemini agent in preview next week, and expanding over the coming weeks."
and "By matching the right model to each step of a job, your context, your skills, and your governance controls stay intact as models advance."
The planner's aha is the maker's own line from October: [OCT] "Gemini is the agent, and the model underneath it is a separate choice."
**Narrowing of the planner's "before":** the Gemini agent already offered Claude models to its early customers in October ([OCT] row 12, [TC] row 13). So the video never says "Gemini used to run only Google's models".
The before is told generically, in the present tense (L100): an AI app that runs only its own maker's models; using another maker's model there means another app and copying your work over ([CLOUD] row 7, "switch tools or copy drafts across apps").
What is new on 2026-12-09: the agent rolls out to organizations of every size worldwide (row 1), with Claude Opus 5.5 and Sonnet 5.5 for admins to opt in to today and OpenAI models in preview next week (rows 3, 4). One day old: "just" would be allowed, not used.

## Facts (every claim in the video traces to a row)
| # | Fact | Quote | Source |
|---|---|---|---|
| 1 | Global rollout, today | "Starting today, we are rolling out global access to the Gemini agent for organizations of every size, from small businesses to global enterprises, along with expanded capabilities." | [CLOUD] |
| 2 | What it is (kind word: Google's work agent) | "Two months ago at Gemini at Work , we introduced the Gemini agent as a single, universal agent for work." | [CLOUD] |
| 3 | Claude in, by admin opt-in; OpenAI next week in preview | "Your administrators can opt in to Anthropic Claude Opus 5.5 and Claude Sonnet 5.5 on Google Cloud today, with OpenAI models rolling out inside the Gemini agent in preview next week, and expanding over the coming weeks." | [CLOUD] |
| 4 | Same, CEO's words | "your administrator can opt to also include Anthropic Claude Opus 5.5 and Claude Sonnet 5.5 today, with OpenAI models rolling out inside the Gemini agent in preview next week" | [BLOG] |
| 5 | Admin controls external models | "with external models controlled through administrator opt-in" | [CLOUD] |
| 6 | What stays when the model changes | "By matching the right model to each step of a job, your context, your skills, and your governance controls stay intact as models advance." | [CLOUD] |
| 7 | The before, in Google's words | "An agent for work cannot live inside a closed silo, and you should not have to switch tools or copy drafts across apps to get work done." | [CLOUD] |
| 8 | The before, contracts | "Your organization should not have to manage fragmented vendor contracts and duplicate security perimeters every time the leading model changes." | [CLOUD] |
| 9 | Same platform, any model | "The Gemini agent also works with third-party models so you can use the same platform, regardless of what model you choose." | [CLOUD] |
| 10 | Routing per step (Gemini models) | "Routine high-volume steps run on fast, low-cost models, while complex synthesis routes automatically to frontier reasoning." and "while routing dynamically across Gemini 4 Argon and Gemini 4 Hydrogen" | [CLOUD] |
| 11 | Why: no one model fits every job | "We also know no single model fits every job" | [BLOG] |
| 12 | October: agent and model are separate; Claude already offered | "Gemini is the agent, and the model underneath it is a separate choice." and "It runs each job on the model that fits best — orchestrating across our Gemini family of models and Claude models from Anthropic today" | [OCT] |
| 13 | October: the AI picks by default, users can choose | "By default, the AI will pick the best model to complete the task, but users can also take over to choose a model — including those from third parties, starting with Anthropic’s Claude models." | [TC] |
| 14 | Press: picks the model by task | "The agent can automatically select which model to use based on the task." | [AXIOS] |
| 15 | Press: OpenAI next week | "OpenAI models will be available in preview starting next week, alongside Google's own Gemini models and Anthropic's Claude." | [AXIOS] |
| 16 | Memory stays across surfaces | "With the Gemini agent, your context, memory, and skills stay synchronized on every surface." | [CLOUD] |
| 17 | Three makers once live | "Once live, Google Cloud will be the only hyperscaler to offer the three leading closed source frontier models within a single, unified enterprise AI platform." | [BLOG] |
| 18 | Why per step | "Matching the model to the work raises accuracy on the difficult jobs and lowers cost on the simple ones." | [OCT] |

## The story: a camera body and its lenses (everyday life, G13, L3)
| # | Fact | Quote | Source |
|---|---|---|---|
| S1 | A system camera's body takes interchangeable lenses | "A system camera is a camera whose body is designed to support interchangeable components, most importantly an interchangeable lens" | [SYS] |
| S2 | The mount joins body and lens | "A lens mount is an interface – mechanical and often also electrical – between a photographic camera body and a lens." | [MOUNT] |
| S3 | Compact cameras have a lens that doesn't come off | "a few non-interchangeable lens compact cameras use a larger sensor" | [PS] |
| S4 | Even other makers' lenses go on the body: Sigma sells lenses for Sony, Canon and Nikon bodies | Sigma's lens list, "MOUNT" filter: "Canon RF Mount", "Nikon Z mount", "Sony E-mount" | [SIGMA] |
| S5 | The photos are stored on a card inside the camera | "Memory card in a digital SLR camera by Pentax" (photo caption) and "A memory card is an electronic data storage device ... commonly used in digital portable electronic devices , such as digital cameras" | [CARD] |

Mapping: the compact camera (lens built in) = an AI app that runs only its maker's models (a different model = a second app); the system camera's body = the Gemini agent (it keeps your work: row 6 "context, skills", row 16 "memory");
the lens = the AI model; another maker's lens on the same mount (S4) = Anthropic's Claude inside Google's agent (rows 3, 9); the photos staying on the card in the body (S5) = your work staying in the agent (row 6).

## Our counted example (invented, inside the maker's use case)
**One job of three steps, one of them given to Claude** (row 6: "each step of a job"; row 13: users can choose a model).
- Before (a one-maker app, with only its maker's models): giving Claude one task step means a second app, and copying your work into it (row 7: "switch tools or copy drafts across apps"). Meter "APPS WITH YOUR WORK": two app tiles.
- Now (Gemini agent, once your company's admin allows Claude): one agent, the model changed for that task step; your work stays in the agent (row 6). Meter: one tile.
- Drawn as tiles, not digits (L71). The maker gives no count of apps or copies: the two tiles are ours ("OUR EXAMPLE" on the meter each time it is drawn, L26).

## Narrowing, so the video does not overclaim (write these into every line, L26)
- **Admin opt-in:** outside models (Claude, OpenAI) are there only when "your administrators ... opt in" (rows 3, 4, 5). Say "once your company's admin allows Claude" / "a lens your admin allows". Never "anyone can use Claude".
- **OpenAI is not live yet:** "in preview next week" (rows 3, 15). Never "runs OpenAI's models" in the present. Kept out of the spoken lines; description only, with "in preview from next week".
- **Claude was there before for early customers** (rows 12, 13): never "Gemini used to run only Google's models", never "for the first time". The before is a generic app tied to its maker's models, present tense.
- **Automatic routing per step** is quoted for Gemini's own models (row 10); for Claude, the press says the agent can pick by task (row 14) and users can choose (row 13). The video says "lets you give Claude one task step" (row 13), not "Google picks Claude".
- **What stays:** Google's words are "your context, your skills, and your governance controls" (row 6) and "memory" (row 16). The video says "your work" for these, drawn as one folder "YOUR WORK"; never "your data never leaves" or "private".
- **Claude Opus 5.5 and Sonnet 5.5** are the Claude models named (rows 3, 4); "Claude" in the script means these.
- **For businesses** (rows 1, 2): the agent is for work; never "the Gemini app for everyone".

## Left out, and why
- Minis (coworker agents), Knowledge Catalog numbers (4x, 33%, 75%), Databricks/Snowflake, Salesforce, partner plugins, pricing plans: other announcements in the same posts, not the lesson.
- Dynamic routing among Gemini 4 Neon, Argon and Hydrogen (row 10), and the October "runs each job on the model that fits best" (row 12): the agent's own model picking is a second idea; the description says it ("Google says routine steps run on fast, low-cost models").
- OpenAI models in preview next week (rows 3, 15): description and title only, with "in preview".
- Contracts and security perimeters (row 8): a buyer's cost, not the viewer's moment; description.

## Where the analogy stops
1. **Who decides which lenses go on:** a camera owner screws on any lens made for the mount; in the Gemini agent, your company's admin decides which outside models are allowed (rows 3, 5). Drawn in the story's scene: a lens on a shelf behind a padlock with the card "UNLIKE A CAMERA: YOUR ADMIN ALLOWS THE LENS" (viewer.md item 13); said in line 6 ("once your company's admin allows Claude") and the takeaway ("a lens your admin allows").
2. **A lens only shapes the light; a model does the work:** the AI model is the part that writes and reasons, not a passive glass. Kept out of the words (the lens stands for the part you change, said as "A I models its lenses"); drawn: the Claude lens lights amber and the job card "ONE TASK STEP" fills with writing (viewer.md item 14).
3. **One lens per photo vs one model per step:** a camera wears one lens at a time; the agent can use a different model for each step of one job (row 6). Drawn: three job cards, the middle one "ONE TASK STEP" for Claude (viewer.md items 2, 14).
The AI is drawn as a robot with a teal screen for a head (brand casting); the mascot is the photographer, then the user.
