# tsi-client-protos

Design prototypes of TSI client-facing products. One folder per prototype, each self-contained.

- Sample data only. Never point a prototype at staging or production, and never put real client data in this repo.
- `presence-report/` is a copy of the monorepo's `apps/client-reporting-dashboard` (Astro + React, Tailwind with the `tw-` prefix). The monorepo app is the source of truth for current behavior. Mark every prototype-only change with a `// Prototype:` comment.
- Commits: no Co-Authored-By line.
