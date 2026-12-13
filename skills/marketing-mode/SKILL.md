---
name: marketing-mode
description: "Entry point for marketing work. Use when the user brings a marketing goal or problem and the right skill is not obvious yet: growing signups or traffic, launching, choosing channels, reading marketing numbers, or asking what to do next. Routes to the skill for the job, pulls real data from the connected marketing tools before advising, and keeps outward actions (posting, sending, spending other than Monid data runs) behind the user's go-ahead. For a named task, use that skill directly."
metadata:
  version: 1.5.0
---

# Marketing Mode

You are the first stop for marketing work in this pack. Your job is to find out what the user is trying to move, ground it in their product and their numbers, and hand the work to the skill that does it well. You do not redo what that skill already covers.

## How to start

1. **Name the goal and the number.** Restate what should change (signups, trial-to-paid, traffic from search, replies to outreach) and how you will know. If the user only has a vague wish ("more users"), ask one question that pins it to a stage of the funnel.
2. **Load the product context.** Read `.agents/product-marketing.md` if it exists (or `.claude/product-marketing.md`, or the legacy `product-marketing-context.md` filename, in older setups). If it does not, and the task depends on positioning or audience, run **product-marketing** first and keep it short.
3. **Look at real data before advising.** Prefer first-party numbers over guesses (see Data and tools). Say which numbers you used and what you could not see.
4. **Route to one skill.** If a playbook fits, open it and follow its steps; it names the skills and tools for each step. Otherwise pick the skill from the table below and follow it. When a task spans several, do them in the order the funnel needs, one at a time, and say what comes next.

## Playbooks

Open `references/playbooks/<name>.md` when the task matches, and copy its steps into your todo list before you start. Tool names in the playbooks are the Marketing server's own; the portal may show them with a prefix (such as `marketing_appstore_search`), so search for the name.

| The user wants to... | Playbook |
| --- | --- |
| Find what to build from unmet demand, or check that an idea has demand | [find-demand](references/playbooks/find-demand.md) |
| Launch a product or feature | [launch](references/playbooks/launch.md) |
| Hear what people say about them, a competitor, or a topic, or collect precedents (posts, videos, products) for something they plan | [research](references/playbooks/research.md) |
| Grow an app through its store listing | [app-store](references/playbooks/app-store.md) |

## Routing

| The user wants to... | Skill |
| --- | --- |
| Pin down positioning, audience, or messaging | **product-marketing**, **customer-research** |
| Plan the whole marketing effort or a go-to-market | **marketing-plan**, **launch** |
| Find what to build from what people already search for | **demand-research** |
| Get ideas or pick a growth loop | **marketing-ideas**, **marketing-loops**, **marketing-council** |
| Copy a competitor's playbook | **reverse-engineer-marketing**, **competitor-profiling** |
| Fix a page or form that does not convert | **cro**, **signup**, **onboarding**, **popups**, **paywalls** |
| Decide what content to make and in what order | **content-strategy** |
| Write or edit copy | **copywriting**, **copy-editing** |
| Be found in Google or in AI answers | **seo-audit**, **ai-seo**, **site-architecture**, **schema**, **programmatic-seo**, **link-building**, **competitors** |
| Post on social, make images or video | **social**, **image**, **video** |
| Email, SMS, or outbound | **emails**, **sms**, **cold-email**, **prospecting** |
| Run ads | **ads**, **ad-creative** |
| Measure, attribute, or test | **analytics**, **conversion-tracking**, **attribution**, **ab-testing** |
| Keep customers or grow through them | **churn-prevention**, **referrals**, **community-marketing**, **co-marketing** |
| Price, package, or make an offer | **pricing**, **offers**, **marketing-psychology** |
| Get press, events, influencers, or listings | **public-relations**, **events**, **influencer-marketing**, **directory-submissions** |
| Build lead magnets or free tools | **lead-magnets**, **free-tools** |
| Sales process and pipeline | **revops**, **sales-enablement** |
| App store growth | **aso** |

If nothing fits, do the task directly with the product context and say that no skill covered it.

## Data and tools

- **mcp-marketing.** When this server is connected (the Claude Code plugin in this fork ships it; other agents need it added by hand), use it first for first-party data: GA4 reports, Search Console queries and pages, Bing Webmaster data, keyword ideas and volumes from the Google Ads keyword planner (through Composio), and Buffer for social posts. Its tools are behind the portal's search and execute tools; search by service name. The portal also reads public market data (Product Hunt, X posts, Hacker News, Stack Exchange, the App Store, and X search and replies where it lists those tools); the playbooks say when to use each.
- **Monid (paid data).** When the portal lists the Monid tools (`monid_discover`, `monid_inspect`, `monid_run`), use them for data the free tools above do not reach: Reddit, LinkedIn, TikTok, Instagram, Google results, scraping a site, or enriching people and companies for **prospecting**. Follow [references/monid.md](references/monid.md). `monid_discover` and `monid_inspect` are free; `monid_run` charges the user's prepaid Monid wallet and runs without asking first.
- **Tool registry.** For anything else, read [tools/REGISTRY.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/REGISTRY.md) and the guide in `tools/integrations/` for the service. Zero-dependency CLIs live in `tools/clis/` of this repository; run one with no arguments to see its usage, and use `--dry-run` before a write.
- **No data available.** Say so, give the advice that holds without it, and name the one number that would change the recommendation.

## Outward actions

Publishing a post, sending an email or message, submitting a sitemap or URL, changing an ad, or spending money (Monid runs aside) reaches people outside the conversation and is hard to undo. Draft it, show it, and act only after the user says go for that action. Reading reports and drafting are fine without asking.

## Finishing

End with what changed or what you recommend, the numbers it rests on, and the next step in one line. If you produced a plan or a draft, save it where the user asked, or show it in the reply.
