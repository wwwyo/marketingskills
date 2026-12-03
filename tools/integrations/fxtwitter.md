# FxTwitter

Free, keyless JSON API for reading a single public X (Twitter) post from its URL: text, author, timestamps, engagement counts, media, quoted post, and poll. Run by the open-source [FixTweet](https://github.com/FixTweet/FxTwitter) project, the service behind `fxtwitter.com` link embeds. It is unofficial and volunteer-run, not an X product.

The single-post (v1) facts below were checked against the live API on 2026-11-19. The v2 search and conversation notes were added on 2026-12-03; those endpoints are unofficial and can change or stop without notice.

## Capabilities

| Integration | Available | Notes |
|-------------|-----------|-------|
| API | ✓ | REST, `https://api.fxtwitter.com`, GET only |
| MCP | ✓ | wwwyo's `mcp-marketing` portal. `fxtwitter_post` is there; `fxtwitter_search` and `fxtwitter_replies` only once the portal lists them, so check its tool list before planning around them and fall back to `curl` when a tool is absent |
| CLI | - | Use `curl` + `jq` |
| SDK | - | Plain HTTP |

## Authentication

None. No key, no account, no published quota.

## When to Use It

Use it whenever the user hands you an `x.com` or `twitter.com` post URL and you need what it says. Opening the URL directly with a fetch tool usually returns a login wall or an empty JavaScript shell, not the post.

- **Reading one post** (to quote it, reply to it, analyze its hook, or log a competitor's post): use FxTwitter
- **Search and replies**: the unofficial v2 endpoints `/2/search` and `/2/conversation/<id>` (the endpoints behind the portal's `fxtwitter_search` and `fxtwitter_replies`) cover these, with no guarantees. Search indexes only part of X and can be switched off on X's side (it returns 503 with a message), so an empty or failed search is not evidence of anything
- **A profile's recent posts**: `/2/profile/<handle>/statuses` returns the newest ~20 posts of a profile, reposts included, with a `cursor` to page back. It is v2 and unofficial like search, so treat it as best effort: the same handle came back `200`, then `404`, then `200` on repeat, so wait and retry a `404` before you conclude the handle does not exist. The portal has no tool for it
- **Bulk pulls, and anything you monitor over time**: use [ScrapeCreators](scrapecreators.md) or an Apify X actor, or the official X API
- **Protected (locked) accounts and deleted posts**: not available. On v1 a thread comes back as the single post you asked for; use `/2/conversation/<id>` for its replies

## Common Agent Operations

### Read a post from its URL

Swap the host for `api.fxtwitter.com` and keep the path. The username segment is not checked, so `/i/status/<id>` works when you only have the ID.

```bash
# https://x.com/jack/status/20  ->  https://api.fxtwitter.com/jack/status/20
curl -s "https://api.fxtwitter.com/jack/status/20" \
  | jq '.tweet | {url, text, author: .author.screen_name, created_at, likes, retweets, replies, quotes, bookmarks, views, lang}'
```

### Media, quote, and reply context

```bash
curl -s "https://api.fxtwitter.com/i/status/<id>" \
  | jq '.tweet | {
      text,
      replying_to,
      quote: (.quote | if . then {url, text, author: .author.screen_name} else null end),
      photos: [.media.photos[]?.url],
      videos: [.media.videos[]? | {url, thumbnail_url, duration}],
      poll: (.poll | if . then [.choices[] | {label, percentage}] else null end)
    }'
```

### A profile's recent posts

```bash
curl -s "https://api.fxtwitter.com/2/profile/<handle>/statuses" \
  | jq '.results[] | {url, created_at, text: .text[0:100], likes, reposts, replies}'
```

Paging takes the `cursor.bottom` of one response as a `cursor` parameter; `count` is ignored.

## Response Notes

- v1 success is `{"code": 200, "message": "OK", "tweet": {...}}`; v2 returns `{"code": 200, "results": [...], "cursor": {...}}` instead. Check `.code == 200` before trusting the body
- A post that does not exist, is deleted, or is protected may come back as an HTML page with HTTP 200 rather than JSON. If `jq` fails to parse, treat the post as unavailable instead of retrying
- `views` is often `null`, especially on older posts
- `created_at` is in X's legacy format (`Tue Mar 21 20:50:14 +0000 2006`); `created_timestamp` is Unix seconds
- Long posts (over 280 characters) come back in full in `text`

## Caveats

- Unofficial and free: it can slow down, change shape, or stop working when X changes its internals. Do not build a scheduled pipeline that depends on it without a fallback
- Counts are a snapshot at fetch time; record the fetch date when you log them
- For anything beyond reading posts you were given (monitoring, bulk research), use a paid, supported source

## Relevant Skills

- social (reading a post to reply to, reverse-engineering what a post did well)
- competitors, reverse-engineer-marketing (logging a competitor's specific posts)
- customer-research (reading a post a customer linked)
