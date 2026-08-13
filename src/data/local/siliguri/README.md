# SureCure Siliguri Local Discovery Cache

This directory contains cached local business records for the Siliguri, West Bengal discovery prototype.

## Scope

- Veterinary providers
- Pet care businesses
- Blood banks / blood centres

## Data origin

Records are sourced from live local-business research and are marked with:

- `dataOrigin: "real-local-listing"`
- `source.provider`: `"local-directory"`
- `source.lastVerifiedAt`: the date the record was last verified

## Verification

Business opening hours, phone numbers, ratings, and availability can change. Every real-world record should be re-verified before being treated as current.

## Imagery

Google Places enrichment is available for the veterinary and pet-care collections. Set a server-only `GOOGLE_MAPS_API_KEY` in `.env.local` and enable **Places API (New)** for the project. The app then resolves each local record against Google at runtime and displays current names, addresses, phone numbers, ratings, review counts, photos, Google Maps links, and required photo attribution. The key is only used by server route handlers and is never returned to the browser.

```bash
GOOGLE_MAPS_API_KEY=your_restricted_server_key
```

Restrict the key to Places API (New) and to the server environments that run SureCure. Google content is requested with `no-store`; only stable local records remain bundled in the repository.

## Future

These static caches are a stepping stone to a backend/local discovery API (e.g. Google Places, verified facility feeds).
