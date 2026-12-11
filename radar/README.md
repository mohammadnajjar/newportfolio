# radar/ (this site's side of Najjar Radar)

Najjar Radar is one tool that writes for both of Mohammad's sites. It lives in the private repo `mohammadnajjar/najjar-radar` and runs as an MCP server, so the writing is done by Claude or ChatGPT on Mohammad's own subscription. This folder only holds what this site needs on its own:

| File | Purpose |
|---|---|
| `PLAN.md` | The SEO plan and phases (issues #13 to #36) |
| `check.mjs` | Quality gate for `content/blog/*.json`. Runs in CI on every PR (`.github/workflows/radar-check.yml`) and locally with `npm run radar:check` |
| `report.mjs` | Monthly Search Console report into `reports/` (`.github/workflows/radar-report.yml`, needs the `GSC_SERVICE_ACCOUNT_JSON` secret) |
| `keywords.json` | Keywords this site tracks |
| `reports/` | Monthly reports (created by the workflow) |

## Post format

One file per post in `content/blog/<slug>.json`, read at build time by `lib/content-posts.ts`. Only `"status": "published"` files appear on the site. Full format: `najjar-radar/guide/format.md`.

## Publishing flow

radar (MCP) → `content/blog/<slug>.json` on a `radar/...` branch → pull request → quality gate comment → Mohammad reviews and merges → deploy.

## Secrets

- `RADAR_BLOCKED_NAMES` (GitHub secret, comma separated): client names that must never appear. Locally: `.env.local`. Never commit this list: the repo is public.
- `GSC_SERVICE_ACCOUNT_JSON` (GitHub secret): read-only Search Console access for the monthly report.
