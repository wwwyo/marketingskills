# App store

Grow an app through its App Store or Google Play listing.

1. **Read the listing and its competitors.** Follow **aso**. `appstore_search` gives name, seller, price, average rating, rating count, genre, and the `app_id`. `appstore_reviews` reads its reviews per `country`; **aso** says how many to read. Google Play has no tool; read its pages.
2. **Find what users miss.** Run `appstore_reviews` with `max_rating: 3` on the app and its closest competitors, and group the complaints.
3. **Rewrite the listing.** Back in **aso**, then **copywriting** for long copy.
