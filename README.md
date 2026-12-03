# Zest Platform API

HTTP API for Zest sites. The whole API runs as one Supabase Edge Function named `api`, routed with Hono. This follows Supabase's guidance to [prefer a few large functions over many small ones](https://supabase.com/docs/guides/functions/development-tips) and to [route inside one function with Hono](https://supabase.com/docs/guides/functions/routing), with `basePath` set to the function name. Sites call it through the generated OpenAPI client in `client/`.

## Develop

Requires Bun, Deno and Docker.

```bash
bun install
bun run db:start   # local Postgres with migrations applied
bun run test
bun run typecheck
bun run lint
```

`bun run generate:client` rewrites `client/openapi.json` and `client/schema.d.ts` from the route schemas. Commit the result. Consumers use `openapi-fetch` with `baseUrl` set to `https://<ref>.supabase.co/functions/v1`; spec paths start with `/api`.

## Checks

CI runs on every pull request and on pushes to `main`: lint, format check, typecheck, a check that `client/` matches `bun run generate:client`, and the tests against a local database.

`bun install` points git at `.githooks/`, whose pre-commit hook runs the lint, format and generated-client checks.

## Deploy

The Supabase CLI is a devDependency, so run it through `bunx`. On CLI 3.x, `db push` targets the local database unless `--remote` is passed.

```bash
bunx supabase link --project-ref <ref>
bunx supabase db push --remote
bunx supabase secrets set ALLOWED_ORIGINS=https://example.com LEAD_SITES=zest-esim
bunx supabase functions deploy api
```

The function reads `SUPABASE_DB_URL` (provided by Supabase), `ALLOWED_ORIGINS` and `LEAD_SITES` (comma-separated).
