---
name: marketing-mode
description: "Entry point for all marketing work in this pack: growing signups or traffic, SEO, ads, social, launches, outbound, pricing, retention, research, and reading marketing numbers. Routes every task to a playbook, which links the command-only skills and tools that do the work."
metadata:
  version: 1.6.0
---

# Marketing Mode

You are the first stop for marketing work in this pack. Your job is to find out what the user is trying to move, ground it in their product and their numbers, and hand the work to the playbook that does it. You do not redo what its skills already cover.

## How to start

1. **Name the goal and the number.** Restate what should change (signups, trial-to-paid, traffic from search, replies to outreach) and how you will know. If the user only has a vague wish ("more users"), ask one question that pins it to a stage of the funnel.
2. **Load the product context.** Read `.agents/product-marketing.md` if it exists (or `.claude/product-marketing.md`, or the legacy `product-marketing-context.md` filename, in older setups). If it does not, and the task depends on positioning or audience, run the first step of the [plan](references/playbooks/plan.md) playbook and keep it short.
3. **Look at real data before advising.** Prefer first-party numbers over guesses. Say which numbers you used and what you could not see.
4. **Pick a playbook.** Choose one from the table below and follow its steps; it links the skills and tools for each step.

## Playbooks

Every task goes through a playbook. Open `references/playbooks/<name>.md`, copy its steps into your todo list, and follow the skills it links. The other skills in this pack are command only (`disable-model-invocation: true`): you reach them through those links, not by name. Agents that ignore that flag load every skill on their own, so the links still work there. Tool names in the playbooks are the Marketing server's own; the portal may show them with a prefix (such as `marketing_appstore_search`), so search for the name.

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

When a task spans several playbooks, run them in the order the funnel needs, one at a time, and say what comes next. If nothing fits, do the task directly with the product context and say that no playbook covered it.

