# Find demand

Find something to build that people already want and no tool solves yet, or check whether an idea has real demand.

1. **Collect complaints.** Follow [demand-research](../../../demand-research/SKILL.md). When the `mcp-marketing` portal has the Marketing tools, collect with them rather than reading pages by hand:
   - `appstore_search` and `appstore_reviews` (`max_rating: 3`) for low App Store ratings. Match `country` to the market.
   - `stackexchange_search` (`site: softwarerecs`, `no_accepted_answer: true`) for "is there a tool that..." questions with no accepted answer. Read the answers before you count one as unmet: some have a useful answer that was never accepted.
   - `hn_search` for complaints and requests on Hacker News.
   - If the portal lists `fxtwitter_search`, use it for complaints and requests on X. If it also lists `fxtwitter_replies`, read the replies on posts where others reply with the same problem: they show whether the pain is shared or one person's. X search indexes only part of X, so an empty result is not evidence of no demand. If either tool is missing or search fails (it can be off on X's side), tell the user and continue with the other sources.
   - For complaints on Reddit, TikTok, or other platforms the tools above do not read, or for Google results on a query, use Monid ([monid.md](../monid.md)).
2. **See what is already shipping.** `producthunt_top` lists the day's top launches by votes. Check it for products that already solve a complaint before you count it as open.
3. **Size and rank.** Continue with the volumes, trend, and opening checks in [demand-research](../../../demand-research/SKILL.md). For what customers say about one product in depth, use [customer-research](../../../customer-research/SKILL.md).
