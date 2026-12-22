# tsi-client-protos

Design prototypes of TSI client-facing products. One folder per prototype, each self-contained.

- Sample data only. Never point a prototype at staging or production, and never put real client data in this repo.
- Exception: the AI Report reads Brett Boston's AI Answers report API (`&ava=test`). The key lives only in `presence-report/.env` (`AVA_REPORT_URL`, `AVA_REPORT_KEY`); the browser goes through `src/pages/api/ai-report.ts` so the key never reaches it. Never commit the key, `ava-api.txt`, or saved API responses (keep those in the ignored `local-data/`). Without a key (like on Vercel) it shows the made-up client in `src/helpers/aiReport/sampleReport.ts`; `AI_REPORT_SOURCE=sample` does the same locally.
- `presence-report/` is a copy of the monorepo's `apps/client-reporting-dashboard` (Astro + React, Tailwind with the `tw-` prefix). The monorepo app is the source of truth for current behavior. Mark every prototype-only change with a `// Prototype:` comment.
- Commits: no Co-Authored-By line.
