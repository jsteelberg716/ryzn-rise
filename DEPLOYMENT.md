# Publishing ryznrise.com

Vercel builds the site from GitHub (`jsteelberg716/ryzn-rise`). The app's own
code, database and AI server live in another repo.

- **Live:** merge or push to `main`. Vercel builds it in about a minute.
- **Try it first:** push any other branch. Vercel gives it its own address, and
  ryznrise.com does not change.
- **Go back:** Vercel, project `ryzn-rise`, Deployments, pick the last good one,
  Instant Rollback. Or run `vercel rollback <address of that deployment>`.

If a push does not start a build, check two things: the commit must be made with
the GitHub account that owns the project, and the repo must be public (on the
free plan Vercel does not reliably build from private ones).

## Settings kept in Vercel, never in this repo

| Name | Used by |
|---|---|
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | visit counter, RYZN Tags |
| `ANALYTICS_PASSWORD` | `/analytics` and `/tag-admin` |
| `ANTHROPIC_API_KEY` | punctuation for spoken feedback |

The database key in the code is the public one. What it can read is decided by
the database's own rules.

None of these is set right now (checked December 27, 2026). Until they are, the
site works, but visits are not counted, tag codes (`/t/...`) all open the "not
set up" page, and nobody can open `/analytics` or `/tag-admin`.

## Before publishing

```bash
npm test
npm run lint
npm run build
```

Then look at the page on a phone width and on a laptop, and check the browser
console.

## What may be said

- Only what is true of the version in the App Store. The rest waits behind the
  switch, see `docs/NEW-APP-SWITCH.md`.
- The calorie formula has not been tested in a lab. Say "estimate", never a
  margin of error.
- Studies are named and linked. No made-up numbers, quotes or reviews.
- Prices must match the App Store: `src/lib/site.ts`.

## Addresses other things depend on

- `/exercise/<id>`, `/scan?id=<id>` and `/privacy` are opened by the app.
- `/t/<code>`, `/exercise/<id>` and `/equipment/<name>` are printed on tags.
- `/.well-known/apple-app-site-association` lets iPhones open the app from a
  link. Without it, tags stop opening the app.
