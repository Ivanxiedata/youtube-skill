# Research: amazon-ergo-open-weights (workflow step 1)

Made 2026-12-08 from Amazon's own pages (the Hugging Face model card, the AWS product page, the launch post), one explainer for the "closed" side, and three Wikipedia pages for the story.
Each page was fetched with `curl -sL` (browser user agent) and stripped of HTML; the model card was read raw (`/raw/main/README.md`). Every quote below was found with Python `str.find` in the text collapsed to lowercase letters and digits (lessons L20, L29, L40).
Each page was checked to be the article itself: [H] "Amazon Ergo" model card; [A] "Frontier Open Weight Model - Amazon Ergo" (the English and the `/fr/` URL return the same English page); [B] "Introducing Amazon Ergo", "Published: December 01, 2026", linked as "Launch Blog" from [H] (L51); [O] "Open-Weight vs Closed-Weight Models: What's the Difference?" (OpenRouter); [W1] Wikipedia "Recipe"; [W2] Wikipedia "Food safety"; [W3] Wikipedia "Environmental health officer" (redirected from "Health inspector").
Not read: the AI Service Card and the forthcoming Frontier Model Safety Report ([H] links them; the report is not out yet). CDC and FoodSafety.gov answered 403 to curl; the story's food-safety facts come from [W2] instead (L40).

Sources:
- **[H]** Hugging Face, "Amazon-FMR/Ergo" model card (by Amazon Frontier Model Research): https://huggingface.co/Amazon-FMR/Ergo
- **[A]** AWS, "Amazon Ergo" product page and FAQs: https://aws.amazon.com/products/ergo/
- **[B]** Amazon, "Introducing Amazon Ergo" (launch post, December 1, 2026): https://www.aboutamazon.com/amazon-ergo
- **[O]** OpenRouter, "Open-Weight vs Closed-Weight Models: What's the Difference?": https://openrouter.ai/blog/insights/open-weight-vs-closed-weight-models/
- **[W1]** Wikipedia, "Recipe": https://en.wikipedia.org/wiki/Recipe
- **[W2]** Wikipedia, "Food safety": https://en.wikipedia.org/wiki/Food_safety
- **[W3]** Wikipedia, "Environmental health officer": https://en.wikipedia.org/wiki/Health_inspector

The premise holds in Amazon's own words: Ergo's weights are a free download from Hugging Face that you can run on your own infrastructure or another cloud (rows 3-5), or Amazon runs it for you on Amazon Bedrock at $1/$3 per million input/output tokens (rows 9-10); "When you deploy the weights, you are responsible for testing the model and putting appropriate guardrails in place for your use case" (row 6).

## Facts (tech)
| # | Fact | Quote (exact, collapsed text) | Source |
|---|---|---|---|
| 1 | What Ergo is | "Amazon Ergo is a frontier open-weights model for software engineering and agentic workflows." | [H] |
| 1b | Released December 1, 2026 | "Published: December 01, 2026" (the model card's table: "Release date December 1, 2026") | [B], [H] |
| 2 | What open weight means | "Open weight means a model’s trained weights are available to download." | [A] |
| 3 | Two ways to use it | "Amazon Ergo is an open weight model that you can run on Amazon Bedrock or deploy yourself using weights downloaded from Hugging Face." | [A] |
| 4 | Free of charge, under the license | "You can download the model weights free of charge, run, fine-tune, modify, redistribute, and build Ergo into commercial products, as long as you follow the license and its Acceptable Use Policy." | [A] |
| 5 | Your own infrastructure or another cloud | "You can download the weights from Hugging Face free of charge and run, quantize, or fine-tune Amazon Ergo with another cloud provider or on your own infrastructure with SGLang or vLLM, subject to applicable terms" | [A] |
| 6 | Then testing and guardrails fall to you | "When you deploy the weights, you are responsible for testing the model and putting appropriate guardrails in place for your use case." | [A] |
| 6b | Same, for self-hosting | "If you modify or self-host Amazon Ergo, you’re responsible for evaluating and safeguarding your own deployment." | [A] |
| 6c | Why: because the weights are open | "Because the weights are open, customers who fine-tune or self-host Ergo are responsible for evaluating and safeguarding their own deployments, including protecting their own runtime data, and applying appropriate runtime controls." | [H] |
| 6d | Testing means your own users and tasks | "Test it with your own users and tasks before deployment." | [H] |
| 6e | Why testing matters | "Like all language models, Amazon Ergo can produce confident but incorrect answers, including code that looks right and fails." | [H] |
| 7 | Amazon tested it before release | "We evaluated Ergo before release in three areas: harmful content, agentic behavior, and privacy." | [H] |
| 8 | Why people want open weights: control | "Customers have told us that open-weights put them in control of their AI, whether they want to run a model on their own hardware or customize it with their own data." | [B] |
| 9 | Bedrock price | "Ergo is priced at $1 per million input tokens, $3 per million output tokens, and $0.03 per million cached input tokens." | [A] |
| 10 | On Bedrock, Amazon runs it; prompts not stored | "In Amazon Bedrock, Amazon Ergo runs with zero data retention, so Amazon doesn’t store customers’ prompts or outputs, and customer data is never used to train models." | [A] |
| 10b | Bedrock's optional guardrails | "Amazon Bedrock Guardrails add another optional layer of protection." | [H] |
| 11 | License limit (big model-as-a-service businesses) | "you only need a separate written agreement when offering Amazon Ergo or a customized version as part of a Model-as-a-Service (MaaS) business, and only if you and your affiliates’ combined gross revenue exceeds US$20 million in any consecutive 12-month period." | [A] |
| 12 | The download is big | model card table: "MXFP4 ... 626 GB" | [H] |
| 13 | Before: closed models, only through the maker | "A closed-weight model keeps its weights private, so the only way to use it is through the company that built it or a cloud it licenses to." | [O] |
| 13b | Open weight, the other side | "An open-weight model is one whose trained weights are published, so anyone can download it, run it on their own hardware, fine-tune it, or serve it to others." | [O] |
| 13c | Amazon names top models as closed | "Opus 5.5 (closed model, current generation)" (its comparison chart, also "GPT-6 Astra (closed model, current generation)") | [B] |

## Facts (the story: a restaurant, and its recipe cooked at home)
| # | Fact | Quote | Source |
|---|---|---|---|
| S1 | A recipe: the steps to make a dish | "A recipe is a set of instructions that lists the ingredients and steps needed to prepare a specific dish or meal." | [W1] |
| S2 | Inspectors check restaurants | "Their role often entails visiting various locations, such as restaurants, public facilities, and industrial sites, to ensure adherence to health and safety regulations." | [W3] |
| S3 | Inspection is of the food business | "traditional food safety inspection includes evaluating food handling practices and production environments, commonly applied in the food retail sector, food manufacturing, farms, and slaughterhouses." | [W2] |
| S4 | At home, cooking safely is on the cook | "Cook foods for the appropriate length of time and at the appropriate temperature to kill pathogens." (one of the WHO's "five key principles of food hygiene") | [W2] |
| S5 | Home kitchens do go wrong | "A 2003 WHO report concluded that about 30% of reported food poisoning outbreaks in the WHO European Region occur in private homes." | [W2] |

## Our example (labelled "OUR EXAMPLE" wherever drawn)
Our ten prompts, holding our code ("OUR EXAMPLE: OUR CODE"). With a closed model, all ten go to its servers: its maker's, or a cloud it licenses (row 13). With Ergo run on your own servers, the ten stay on your servers (rows 3, 5), and testing and guardrails fall to you (rows 6, 6b). With Ergo on Amazon Bedrock, Amazon runs it (rows 3, 10).
The meter counts "OUR PROMPTS THAT GO TO CLOSED AI": 10 OF 10 before (closed), 0 OF 10 now (Ergo on your servers). No time or money number for the example: Amazon gives none.
In the story: at a restaurant, your order goes to its kitchen (our scene); with the recipe, you cook at home, and cooking it safely is your job (S1, S4).

## Narrowing list (every line stating the feature carries its condition)
1. "Free" is the download and the license (rows 4, 5): you still pay for your own servers; never "free to run". Big model-as-a-service businesses need a separate agreement (row 11): description only.
2. "Under its license": run, modify, build into products "as long as you follow the license and its Acceptable Use Policy" (row 4).
3. The prompts stay with you only when you run it yourself (rows 3, 5); on Bedrock they go to Amazon's service, where Amazon says it doesn't store them (row 10). Never "Ergo keeps your prompts private" without "on your servers".
4. "Testing it and putting guardrails in place" (row 6): both items, never only testing. It applies "when you deploy the weights" / self-host (rows 6, 6b), not to Bedrock.
5. Amazon tested Ergo before release (row 7): never say nobody tested it, or that Amazon gives no safeguards. Your job is testing it for your use case (rows 6, 6d).
6. Closed: "through the company that built it or a cloud it licenses to" (row 13): "the maker" alone drops the licensed clouds; say "its maker" only with the label "OR A CLOUD IT LICENSES" or say both.
7. Bedrock price is $1 input / $3 output per million tokens (row 9), on Bedrock only; never as Ergo's price everywhere.
8. Ergo is for coding and agent work (row 1): "coding A I" is Amazon's own focus.

## Where the analogy stops
- A recipe is instructions (S1); Ergo's download is the trained model itself, ready to run (row 2), not the steps Amazon used to make it. Said: "Ergo's that recipe, but ready to run"; drawn: the recipe card cross-fades into a box "ERGO" beside "UNLIKE A RECIPE: READY TO RUN".
- A shared recipe comes untested in your kitchen; Amazon tested Ergo before release (row 7). Said: "It did, pre-release"; drawn: Amazon's ticked clipboard "TESTED PRE-RELEASE".
- A home kitchen feeds you; on your servers, Ergo's tests are for your own use case and tasks (rows 6, 6d), because code can look right and fail (row 6e). Said: "but our code can look right and fail"; drawn: your test list acts on our example's code ("LOOKS RIGHT", then "RUN IT: FAILS").

## Left out on purpose
- Benchmarks and speed (DeepSWE 74.2%, 400+ tokens per second, Turbo mode): another idea, and not the lesson; the description names them with their source.
- Parameters, mixture-of-experts, context window: architecture words (lesson L16).
- The license's $20 million model-as-a-service clause: in the description (row 11).
- Fine-tuning: it widens the idea; the description names it.
- Amazon Bedrock (Amazon runs Ergo for you, $1/$3 per million input/output tokens, rows 3, 9, 10): the restaurant still serves the dish, but the word budget goes to the open-weight idea; the hook says "you download free and run yourself" (one way, not the only one), and the description's line 2 names Bedrock and its price.
