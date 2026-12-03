# Zest API

HTTP API for Zest sites. The whole API runs as one Supabase Edge Function named `api`, routed with Hono. Sites call it through the generated OpenAPI client in `client/`.

## Develop

Requires Bun, Deno and Docker.

```bash
bun install
bun run db:start   # local Postgres with migrations applied
bun run test
bun run typecheck
bun run lint
```

`bun run generate:client` rewrites `client/openapi.json` and `client/schema.d.ts` from the route schemas. Commit the result.

## Deploy

```bash
supabase link --project-ref <ref>
supabase db push
supabase secrets set ALLOWED_ORIGINS=https://example.com LEAD_SITES=zest-esim
supabase functions deploy api
```

The function reads `SUPABASE_DB_URL` (provided by Supabase), `ALLOWED_ORIGINS` and `LEAD_SITES` (comma-separated).
