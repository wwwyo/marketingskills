# App store

Grow an app through its App Store or Google Play listing.

1. **Read the listing and its competitors.** Follow **aso**. `marketing_appstore_search` gives name, seller, price, average rating, rating count, genre, and the `app_id`. `marketing_appstore_reviews` reads reviews newest first, 50 a page up to 10 pages, per `country`. Google Play has no tool; read its pages.
2. **Find what users miss.** Run `marketing_appstore_reviews` with `max_rating: 3` on the app and its closest competitors, and group the complaints.
3. **Rewrite the listing.** Back in **aso**, then **copywriting** for long copy.
