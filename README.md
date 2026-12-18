# tsi-client-protos

Design prototypes of TSI client-facing products. Each folder is one prototype and runs on its own, using sample data only. Nothing here calls staging or production.

| Folder | What it is | Run it |
|---|---|---|
| `presence-report/` | The client Presence Report (Insights dashboard), copied from the monorepo's `apps/client-reporting-dashboard` on 2026-12-18 | `cd presence-report && bun install && bunx astro dev --port 4400`, then open http://localhost:4400 |

## presence-report

- **Sample data:** every number comes from `presence-report/src/mock/data.ts`. The business is made up. Edit a value and reload.
- **Pages:** Overview `/`, Keyword Analytics `/page-rank`, Local Targeting `/local-targeting`.
- **Changes from the real app:** a bare URL opens the sample client (no `client_id`/`token` needed), the reporting API and the GraphQL query read the sample data, and GrowthBook is skipped. Search for `Prototype:` to find each change.
- **Turning sections on and off:** `meta.feature_flags` and `client.finance_service_keys` in `data.ts` (Local Targeting needs key `T`).
