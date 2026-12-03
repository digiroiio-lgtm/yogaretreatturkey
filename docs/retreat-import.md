# Importing retreats from BookYogaRetreats

All retreat data lives in `lib/data/retreats.ts`. Each real retreat is copied from its
listing on bookyogaretreats.com. Booking buttons use the listing URL plus the affiliate
parameters from `lib/affiliate.ts`.

## Rules
- Copy facts only from the listing: never invent ratings, review counts, dates or prices.
- `source.url` is the clean listing URL (no tracking parameters). The affiliate ID is added automatically.
- `source.lastChecked` is the date the listing was copied or re-checked (YYYY-MM-DD).
- Leave `rating` / `reviewCount` out if the listing shows no reviews.
- Write descriptions in our own words; do not copy the host's text verbatim (duplicate content).
- Use our own or licensed photos. Do not hotlink or copy listing photos without permission.
- Entries without `source` are placeholders: noindex, out of the sitemap and out of llms.txt.

## Fields to capture per listing
| Field | Where on the listing |
|---|---|
| `title` | Listing headline |
| `source.url` | Browser address bar |
| `locationArea` | Location line (town / area) — must match a value in `CITY_LOCATION_MAP` |
| `price`, `currency` | "From" price per person |
| `duration` | Number of days |
| `dates` | Available start dates (YYYY-MM-DD) |
| `yogaStyle`, `suitableFor` | Styles and skill levels |
| `highlights`, `inclusions`, `exclusions` | Highlights / "Included" / "Not included" sections |
| `teacher`, `hostProfile` | Instructors section |
| `accommodationType` | Accommodation section |
| `schedule` | Sample daily schedule |
| `rating`, `reviewCount` | Review score and count (if any) |
| `tags` | Our own taxonomy: luxury, detox, women's retreat, beginners, surf + yoga, … |

## Example entry
```ts
{
  id: "byr-123456",
  slug: "fethiye-7-day-yoga-and-hiking-retreat",
  source: {
    provider: "BookYogaRetreats",
    url: "https://www.bookyogaretreats.com/<host>/<listing>",
    lastChecked: "2026-12-04"
  },
  title: "7 Day Yoga and Hiking Retreat in Fethiye",
  // ...remaining Retreat fields (see lib/types.ts)
}
```
