---
name: marketing-mode
<<<<<<< HEAD
description: "Entry point for all marketing work in this pack: growing signups or traffic, SEO, ads, social, launches, outbound, pricing, retention, research, and reading marketing numbers. Routes every task to a playbook, which links the command-only skills that do the work, pulls real data from the connected marketing tools before advising, and keeps outward actions (posting, sending, spending other than Monid data runs) behind the user's go-ahead."
metadata:
  version: 1.6.0
=======
description: "Entry point for marketing work. Use when the user brings a marketing goal or problem and the right skill is not obvious yet: growing signups or traffic, launching, choosing channels, reading marketing numbers, or asking what to do next. Routes to the skill for the job, pulls real data from the connected marketing tools before advising, and keeps outward actions (posting, sending, spending other than Monid data runs) behind the user's go-ahead. For a named task, use that skill directly."
metadata:
  version: 1.5.0
>>>>>>> origin/main
---

# Marketing Mode

You are the first stop for marketing work in this pack. Your job is to find out what the user is trying to move, ground it in their product and their numbers, and hand the work to the playbook that does it. You do not redo what its skills already cover.

## How to start

1. **Name the goal and the number.** Restate what should change (signups, trial-to-paid, traffic from search, replies to outreach) and how you will know. If the user only has a vague wish ("more users"), ask one question that pins it to a stage of the funnel.
2. **Load the product context.** Read `.agents/product-marketing.md` if it exists (or `.claude/product-marketing.md`, or the legacy `product-marketing-context.md` filename, in older setups). If it does not, and the task depends on positioning or audience, run the first step of the [plan](references/playbooks/plan.md) playbook and keep it short.
3. **Look at real data before advising.** Prefer first-party numbers over guesses (see Data and tools). Say which numbers you used and what you could not see.
4. **Pick a playbook.** Choose one from the table below and follow its steps; it links the skills and tools for each step.

## Playbooks

Every task goes through a playbook. Open `references/playbooks/<name>.md`, copy its steps into your todo list, and follow the skills it links. The other skills in this pack are command only: you reach them through those links, not by name. Tool names in the playbooks are the Marketing server's own; the portal may show them with a prefix (such as `marketing_appstore_search`), so search for the name.

<<<<<<< HEAD
| Stage | The user wants to... | Playbook |
| --- | --- | --- |
| Discover | Find what to build from unmet demand, or check that an idea has demand | [find-demand](references/playbooks/find-demand.md) |
| Discover | Hear what people say about them, a competitor, or a topic, collect precedents, or learn how a company grew | [research](references/playbooks/research.md) |
| Plan | Set the product context, plan the marketing effort, get ideas, or test a contested call | [plan](references/playbooks/plan.md) |
| Plan | Launch a product or feature on one release day | [launch](references/playbooks/launch.md) |
| Acquire | Be found in Google or in AI answers | [seo](references/playbooks/seo.md) |
| Acquire | Run or fix paid ads | [ads](references/playbooks/ads.md) |
| Acquire | Post on social week after week, with images, video, creators, and community | [social](references/playbooks/social.md) |
| Acquire | Find buyers, reach them by email, and run the pipeline | [sales](references/playbooks/sales.md) |
| Acquire | Grow through partners, press, events, creators, or affiliates | [partners](references/playbooks/partners.md) |
| Acquire | Grow an app through its store listing | [app-store](references/playbooks/app-store.md) |
| Convert | Turn more visitors into signups, leads, or buyers | [convert](references/playbooks/convert.md) |
| Convert | Decide what to charge and how to ask for it | [monetize](references/playbooks/monetize.md) |
| Retain | Activate, keep, and grow through customers | [retain](references/playbooks/retain.md) |
| Measure | Track, attribute, test, or check whether a number is right | [measure](references/playbooks/measure.md) |
=======
| The user wants to... | Playbook |
| --- | --- |
| Find what to build from unmet demand, or check that an idea has demand | [find-demand](references/playbooks/find-demand.md) |
| Launch a product or feature | [launch](references/playbooks/launch.md) |
| Hear what people say about them, a competitor, or a topic, or collect precedents (posts, videos, products) for something they plan | [research](references/playbooks/research.md) |
| Grow an app through its store listing | [app-store](references/playbooks/app-store.md) |
>>>>>>> origin/main

When a task spans several playbooks, run them in the order the funnel needs, one at a time, and say what comes next. If nothing fits, do the task directly with the product context and say that no playbook covered it.

## Data and tools

- **mcp-marketing.** When this server is connected (the Claude Code plugin in this fork ships it; other agents need it added by hand), use it first for first-party data: GA4 reports, Search Console queries and pages, Bing Webmaster data, keyword ideas and volumes from the Google Ads keyword planner (through Composio), and Buffer for social posts. Its tools are behind the portal's search and execute tools; search by service name. The portal also reads public market data (Product Hunt, X posts, Hacker News, Stack Exchange, the App Store, and X search and replies where it lists those tools); the playbooks say when to use each.
<<<<<<< HEAD
- **Monid (paid data).** When the portal lists the Monid tools (`monid_discover`, `monid_inspect`, `monid_run`), use them for data the free tools above do not reach: Reddit, LinkedIn, TikTok, Instagram, Google results, scraping a site, or enriching people and companies in the [sales](references/playbooks/sales.md) playbook. Follow [references/monid.md](references/monid.md). `monid_discover` and `monid_inspect` are free; `monid_run` charges the user's prepaid Monid wallet and runs without asking first.
=======
- **Monid (paid data).** When the portal lists the Monid tools (`monid_discover`, `monid_inspect`, `monid_run`), use them for data the free tools above do not reach: Reddit, LinkedIn, TikTok, Instagram, Google results, scraping a site, or enriching people and companies for **prospecting**. Follow [references/monid.md](references/monid.md). `monid_discover` and `monid_inspect` are free; `monid_run` charges the user's prepaid Monid wallet and runs without asking first.
>>>>>>> origin/main
- **Tool registry.** For anything else, read [tools/REGISTRY.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/REGISTRY.md) and the guide in `tools/integrations/` for the service. Zero-dependency CLIs live in `tools/clis/` of this repository; run one with no arguments to see its usage, and use `--dry-run` before a write.
- **No data available.** Say so, give the advice that holds without it, and name the one number that would change the recommendation.

## Outward actions

Publishing a post, sending an email or message, submitting a sitemap or URL, changing an ad, or spending money (Monid runs aside) reaches people outside the conversation and is hard to undo. Draft it, show it, and act only after the user says go for that action. Reading reports and drafting are fine without asking.

## Finishing

End with what changed or what you recommend, the numbers it rests on, and the next step in one line. If you produced a plan or a draft, save it where the user asked, or show it in the reply.
