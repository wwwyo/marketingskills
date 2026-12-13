# Play Routing

Every play in a teardown names the skill that runs it and, for repeat work, the loop that keeps it going. Use this table to route each one. Write the play's prompt so it starts with that skill and passes along the teardown's specifics (the formula, the page family, the evidence link).

## Contents
- Routing table
- Writing the prompt
- Example

---

## Routing Table

| What the teardown found | Skill that runs it | Loop that keeps it going (marketing-loops) |
|---|---|---|
| A page family carrying non-brand traffic (templates, integrations, use cases, locations) | [programmatic-seo](../../programmatic-seo/SKILL.md) | The programmatic-SEO quality loop |
| Comparison or alternative pages ranking | [competitors](../../competitors/SKILL.md) | The keyword-gap loop |
| Glossary, guides, or a blog driving traffic | [content-strategy](../../content-strategy/SKILL.md), then [copywriting](../../copywriting/SKILL.md) | The content-calendar refill loop |
| Named and cited first in AI answers | [ai-seo](../../ai-seo/SKILL.md) | The AI-answer check loop |
| Links from many domains to one asset | [link-building](../../link-building/SKILL.md) | The backlink-prospecting loop |
| A free tool or calculator earning traffic | [free-tools](../../free-tools/SKILL.md) | (none; one-off build) |
| Long-running ads on a network | [ads](../../ads/SKILL.md) for structure, [ad-creative](../../ad-creative/SKILL.md) for creative | The daily-creative-drop loop, the ad-fatigue loop |
| Founder posts with numbers driving reach | [social](../../social/SKILL.md) | The content-repurposing loop |
| A content format or formula winning on a channel | [social](../../social/SKILL.md) (short-form scripts and posts), [video](../../video/SKILL.md) for production | The niche-outlier loop |
| Creators teaching the product | [influencer-marketing](../../influencer-marketing/SKILL.md) | The creator-scouting loop |
| A launch, launch week, or Product Hunt spike | [launch](../../launch/SKILL.md) | The launch-reaction loop |
| Press or podcast runs | [public-relations](../../public-relations/SKILL.md) | The newsjacking loop |
| Community threads driving signups | [community-marketing](../../community-marketing/SKILL.md) | The community-engagement loop |
| A "made with" badge or shared output loop | [referrals](../../referrals/SKILL.md) (loop design), [signup](../../signup/SKILL.md) (the landing step) | The referral-nudge loop |
| An affiliate or referral program | [referrals](../../referrals/SKILL.md) | The referral-nudge loop |
| Directory and marketplace listings | [directory-submissions](../../directory-submissions/SKILL.md) | The directory-submission loop |
| Fast first result, light sign-up | [signup](../../signup/SKILL.md), [onboarding](../../onboarding/SKILL.md) | The onboarding drop-off loop |
| A pricing or packaging change that lined up with growth | [pricing](../../pricing/SKILL.md) | The pricing-page-experiment loop |
| A trial or credit model that converts | [paywalls](../../paywalls/SKILL.md) | The trial-conversion loop |
| Partner or integration listings | [co-marketing](../../co-marketing/SKILL.md) | The partner-pipeline loop |
| Lifecycle email or in-app nudges | [emails](../../emails/SKILL.md) | The lifecycle-email-refresh loop |
| A lead magnet or gated asset | [lead-magnets](../../lead-magnets/SKILL.md) | The lead-capture-asset loop |
| Outbound to a defined account list | [prospecting](../../prospecting/SKILL.md), [cold-email](../../cold-email/SKILL.md) | The signal-sweep loop |
| An onboarding email sequence that converts (stage 3) | [emails](../../emails/SKILL.md) | The lifecycle-email-refresh loop |
| Save offers in the cancel flow (stage 3) | [churn-prevention](../../churn-prevention/SKILL.md) | The churn-signal loop |
| A complaint theme in their reviews that the user solves | [competitors](../../competitors/SKILL.md) (alternative page), [product-marketing](../../product-marketing/SKILL.md) (positioning) | The keyword-gap loop |
| Price pain after their price rise | [offers](../../offers/SKILL.md) (switching offer), [pricing](../../pricing/SKILL.md) | (none; one-off offer) |
| Objections their customers raise in reviews and switching posts | [sales-enablement](../../sales-enablement/SKILL.md) (battle card), [customer-research](../../customer-research/SKILL.md) | (none; refresh with Watch mode) |
| A fast, well-run sales process (stage 3) | [sales-enablement](../../sales-enablement/SKILL.md), [revops](../../revops/SKILL.md) | (none; one-off build) |
| A positioning shift that came before growth (stage 5) | [product-marketing](../../product-marketing/SKILL.md) for positioning, [copywriting](../../copywriting/SKILL.md) for the homepage | The claim-drift loop |
| Newsletter, podcast, or YouTube sponsorships (stage 5) | [influencer-marketing](../../influencer-marketing/SKILL.md) | The creator-scouting loop |
| Coupon or lifetime-deal distribution (stage 5) | [offers](../../offers/SKILL.md) | (none; one-off test) |
| Events, virtual events, or conference sponsorships (stage 5) | [events](../../events/SKILL.md) | (none; per event) |
| A review campaign (stage 5 review spike) | [referrals](../../referrals/SKILL.md) (review programs) | The review-site-management loop |
| A marketplace or integration listing (stage 5) | [co-marketing](../../co-marketing/SKILL.md), [directory-submissions](../../directory-submissions/SKILL.md) | The partner-pipeline loop |
| An order bump, upsell, or downsell sequence (Funnel Hack) | [offers](../../offers/SKILL.md), [cro](../../cro/SKILL.md) | The pricing-page-experiment loop |
| An abandoned-cart or abandoned-opt-in flow (Funnel Hack) | [emails](../../emails/SKILL.md), [sms](../../sms/SKILL.md) | The lifecycle-email-refresh loop |
| A quiz or webinar funnel (Funnel Hack) | [lead-magnets](../../lead-magnets/SKILL.md), [events](../../events/SKILL.md) | The lead-capture-asset loop |
| Conquesting ads on competitor names (Funnel Hack) | [ads](../../ads/SKILL.md), [competitors](../../competitors/SKILL.md) | The paid-search query-mining loop |
| An industry-specific play from an industry pack | The skill the pack names | The loop the pack's play needs, if any |

Every play also needs its metric tracked. If the user can't measure it today, add an [analytics](../../analytics/SKILL.md) step to the prompt.

Some plays don't transfer. A play that depended on the target's funding, audience, or founder fame goes in plays to skip, with the reason.

## Writing the Prompt

A good prompt gives the skill everything it would otherwise ask for:

1. **The skill:** "Use the programmatic-seo skill."
2. **The evidence:** what the target did and the link.
3. **The user's version:** the specific asset, scaled to the user's stage.
4. **The formula or house style** from stage 6, if it's a content play.
5. **The metric** and when to check it.

## Example

> Use the programmatic-seo skill. Acme's `/templates/*` family (480 pages, observed in their sitemap, 2026-10-30) carried about 41% of their non-brand search traffic, and it existed four months before their growth inflection. We have 12 template pages. Plan a template page family for our invoicing product: the template types our customers search for, the page structure, the data each page needs, and internal links from our pricing and features pages. Start with the 20 highest-volume template keywords. Track impressions for `/templates/` in Search Console weekly, and check at 60 days.
