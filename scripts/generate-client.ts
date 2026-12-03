import openapiTS, { astToString } from "openapi-typescript";
import type { OpenAPI3 } from "openapi-typescript";
import postgres from "postgres";
import { createApp } from "../supabase/functions/api/app.ts";

const sql = postgres({ max: 1 });
const app = createApp(sql, { allowedOrigins: [], leadSites: [] });

const spec = (await (await app.request("/api/openapi.json")).json()) as OpenAPI3;

await Bun.write("client/openapi.json", `${JSON.stringify(spec, null, 2)}\n`);
await Bun.write("client/schema.d.ts", astToString(await openapiTS(spec)));
await sql.end();
