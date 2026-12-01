# Research: claude-data-certified-queries (workflow step 1)

Made 2026-12-01 from Anthropic's own announcement, its help-center guide and the October announcement of the product's predecessor, plus three pages for the story; each fetched with `curl -sL` (browser user agent) and stripped of HTML; every quote below was found in the stripped text collapsed to letters, digits and single spaces, with Python `str.find` (lessons L20, L29, L40).
Each page was checked to be the article itself: [B] holds its headline "Introducing Claude Whiteboards, Claude Sheets, and Claude Data" and the date "November 10, 2026"; [G] holds "Get started with Claude Data" ("Updated over a week ago"); [D] holds "Build live dashboards and animate explainers with Claude" and "October 8, 2026" ([D]'s URL is the link in [B]'s own text, L51); [H] Wikipedia's "History of the metric system"; [M] the BBC's "How France created the metric system" (Madhvi Ramani, 24 September 2018; URL copied from Wikipedia's "International Prototype Metre" citations); [F] French Wikipedia's "Mètre étalon" (found by Wikipedia search).

Sources:
- **[B]** Anthropic (claude.com blog), "Introducing Claude Whiteboards, Claude Sheets, and Claude Data", November 10, 2026: https://claude.com/blog/sheets-whiteboards-data
- **[G]** Claude Help Center, "Get started with Claude Data": https://support.claude.com/en/articles/17454700-get-started-with-claude-data
- **[D]** Anthropic (claude.com), "Build live dashboards and animate explainers with Claude", October 8, 2026: https://claude.com/resources/articles/dashboards-and-motion
- **[H]** Wikipedia, "History of the metric system": https://en.wikipedia.org/wiki/History_of_the_metric_system
- **[M]** BBC Travel, Madhvi Ramani, "How France created the metric system", 24 September 2018: https://www.bbc.com/travel/story/20180923-how-france-created-the-metric-system
- **[F]** Wikipédia (French), "Mètre étalon": https://fr.wikipedia.org/wiki/M%C3%A8tre_%C3%A9talon

The premise holds in the maker's own words: Claude Data has certified queries, in beta (rows 2, 3); the data team approves the official queries and Claude can reuse them when it builds new dashboards (row 5); charts built on them carry a badge, and you click a number to check it (row 5); without one, Claude writes each chart's query itself (row 4); Anthropic names the pain as "dashboards with conflicting data" (row 6). The predecessor is Claude Dashboards, a beta from October 8, 2026 (rows 1, 10), which showed each chart's query but had no certified queries (row 11).
Age: 21 days old today (2026-12-01): too old for "just dropped" (`docs/brand.md`).

## Facts
| # | Fact | Quoted sentence | Source |
|---|---|---|---|
| 1 | **Claude Data, the renamed Claude Dashboards, generally available Nov 10, 2026** | "Today we’re launching Claude Whiteboards and Claude Sheets in beta, and Claude Dashboards (opens in new tab) becomes generally available as Claude Data." | [B] |
| 2 | Certified queries are part of Claude Data; paid plans | "Claude Data adds data stories, certified queries, and live sharing. These are available on all paid plans." | [B] |
| 3 | **Certified queries are in beta** | "Certified queries and live sharing are in beta." | [B], [G] |
| 3b | Which plans; defaults | "Claude Data is available on Pro, Max, Ultra, Team, and Enterprise plans. Certified queries and live sharing are in beta. On Team plans, Claude Data and both beta features are on by default. On Enterprise plans, Claude Data turns on by default on November 20, 2026, unless an owner has already saved a setting, and both beta features are off by default." | [G] |
| 4 | **Without a certified query: Claude writes each chart's query; the query says what it counts** | "Claude writes a query for the data each chart needs and runs it against your data source. Each chart shows its query, so you can see exactly what it’s counting, along with when its data was last refreshed." | [G] |
| 5 | **Certified queries: the data team's official ones; Claude can reuse them; a badge; click to check** | "Certified queries are the official queries your data team has approved. Claude can reuse them when it builds new dashboards. Charts built on certified queries carry a badge. To check a number, click it or open the data sidebar." | [G] |
| 6 | **The pain they prevent, in Anthropic's words** | "Create certified definitions of metrics. Your data team can certify the queries everyone should use, so you don’t end up building or working on dashboards with conflicting data. Charts built on these metrics carry a \"certified\" badge showing they’re certified." | [B] |
| 7 | Who can certify | "Your data team can certify queries in directly Claude, or use the definitions it already has in dbt, Looker, or Cube (via existing MCP connectors). Anyone with write access to a Data artifact can certify." | [G] |
| 7b | A check runs first | "The query shows as certified after a check finishes." | [G] |
| 7c | No permission, no badge | "If you don’t, you can still save your changes, but your version won’t have the certified badge." | [G] |
| 7d | Removing a certification removes the badges | "To remove a certification yourself, turn off \"Certify query\" and click \"Save.\" Dashboards that use that query lose their certified badge." | [G] |
| 8 | Needs a data connector | "Claude Data needs a data connector, such as a warehouse or CRM." | [B] |
| 9 | You can check and correct any query | "Check the query: Open a chart’s query to see how Claude got the number. If it isn’t counting what you meant, tell Claude what to change." | [G] |
| 10 | **Before: Claude Dashboards, beta from October 2026** | "Claude Dashboards connects to a data platform like BigQuery, Databricks or Snowflake, or a CRM tool like Salesforce, and is in beta on paid plans." | [D] |
| 10b | The before's date | "Claude Dashboards (opens in new tab) launched in beta in October, enabling teams to ask quick questions of their company’s data in tools like Amazon Redshift, BigQuery, and ClickHouse." | [B] |
| 11 | Before, you could already see a number's query (but no certified ones existed) | "Click any number to see the query behind it, or ask Claude to explain it." | [D] |
| 12 | The old dashboards keep working | "Claude Data was previously called Claude Dashboards, and dashboards you’ve already made keep working." | [G] |

## The story everyone knows (lesson L3, gate G13): the metre, France, 1790s
| # | Fact | Quoted sentence | Source |
|---|---|---|---|
| S1 | **Before: a unit could differ from town to town** | "It has been estimated that, on the eve of the Revolution in 1789, the eight hundred or so units of measure in use in France had up to a quarter of a million different definitions because the quantity associated with each unit could differ from town to town, and even from trade to trade." | [H] |
| S2 | **Traders used their own measuring devices** | "many traders chose to use their own measuring devices, giving scope for fraud and hindering commerce and industry." | [H] |
| S2b | A local example | "For example, an ell, a measure of cloth, generally equalled the width of local looms" | [M] |
| S3 | **Then: one official metre** | "The first practical realisation of the metric system came in 1799, during the French Revolution , after the existing system of measures had become impractical for trade, and was replaced by a decimal system based on the kilogram and the metre ." | [H] |
| S4 | **Marble metres placed all over Paris** | "But this shelf is one of the last remaining ‘ mètre étalons’ (standard metre bars) that were placed all over the city more than 200 years ago in an attempt to introduce a new, universal system of measurement." | [M] |
| S4b | What one looks like | "On the facade of the Ministry of Justice in Paris, just below a ground-floor window, is a marble shelf engraved with a horizontal line and the word ‘MÈTRE’." | [M] |
| S4c | Why, and how many (French) | "Afin de faciliter l'adoption du mètre, 16 mètres en marbre furent placés à différents endroits de Paris [ 10 ] et deux sont encore visibles à ce jour, place Vendôme et rue de Vaugirard" ("To help people adopt the metre, 16 marble metres were placed in different spots in Paris, and two can still be seen today") | [F] |
| S5 | People kept the old measures for years | "In December of that year, the metric system based on them became by law the sole system of weights and measures in France from 1801 until 1812. Despite the law, the populace continued to use the old measures." | [H] |

How the story maps (our mapping, not Anthropic's): a trader's own measuring stick = the query Claude writes for one chart (row 4: it says "exactly what it's counting"); a unit differing from town to town = our example's two revenue dashboards disagreeing (row 6: "dashboards with conflicting data"); the one official metre = the certified query, "the official queries your data team has approved" (row 5); the marble metres on Paris walls, public copies of the official one (S4, S4b) = the badge on charts built on it, which you click to check the number (row 5).

## Where the analogy stops
- The metre became law (S5); a certified query is a choice: Claude "can reuse" it (row 5), not must, and a chart without it still works.
- Even after the law, people kept the old measures (S5); likewise, a dashboard can still use its own query; only charts built on certified queries carry the badge (row 5).
- No source says Parisians held their rulers up to the marble metres; we say only that the copies were placed all over the city (S4) to help people adopt the metre (S4c). The "check" is the badge's (row 5), not the marble's.
- A metre is a length anyone can measure; a revenue query is a choice of what to count, made by your data team (row 5, row 7: anyone with write access to a Data artifact can certify).
- Our example's two revenue numbers are invented (labelled "OUR EXAMPLE"); Anthropic gives no figures.

## Narrowing list (tick each in the script before the claim check, L26)
1. Certified queries are **in beta** (row 3); Claude Data itself is generally available (row 1). Never "Claude Data beta".
2. Claude **can** reuse certified queries "when it builds new dashboards" (row 5); never "always" or "every chart".
3. The badge is on **charts built on certified queries** (rows 5, 6); not on every chart.
4. "Your data team" approves them (row 5, row 6); the help center also says anyone with write access to a Data artifact can certify (row 7): the description says so.
5. Checking: "To check a number, click it or open the data sidebar" (row 5); never "the badge shows the query" (no source says what clicking shows beyond the check; row 9 says each chart's query can be opened).
6. Before: Claude writes a query for each chart (row 4), present tense (it still does without a certified query, L100); Anthropic's word for the pain is "conflicting" dashboards (row 6); "two revenues" is our example.
7. Defaults: on by default on Team plans; off by default on Enterprise plans (row 3b); paid plans only (rows 2, 3b); needs a data connector (row 8). Description only.
8. The story: a unit "could differ from town to town" (S1, "could", not "did everywhere"); "many traders" (S2), not all; marble metres "placed all over the city" (S4), 16 per [F]; no claim that people checked their rulers on them.

## Our example (the counted example, invented for the picture; labelled "OUR EXAMPLE" on screen)
One metric, revenue, on two charts. Without a certified query, Claude writes each chart's own query (row 4), so in our example the two show different revenue (drawn as two different bar heights, no figures, and the counter "REVENUE NUMBERS: 2"). Now, with the data team's certified revenue query (in beta, row 3), Claude can reuse it for both (row 5): both charts carry the badge and their bars match (the counter "REVENUE NUMBERS: MATCH", our example); a third chart with its own query ("QUERY C") carries no badge (row 5: only charts built on certified queries carry one; row 7c). Clicking a number to check it (row 5) is in the description, not the film (gate round 1, M2).

## Left out, and why
- Data stories, narrated videos, live sharing, design systems, caching, tracked changes (row 2's other features): another idea; live sharing in the description's list only.
- dbt, Looker and Cube definitions (row 7): how a data team certifies, not what changes for the viewer; in the description.
- The 250,000 / "quarter of a million definitions" estimate (S1): a number we'd have to explain; "town to town" carries the before.
- Partners (Amplitude, Mixpanel, Omni, PostHog, Sigma, ThoughtSpot): not the idea.
