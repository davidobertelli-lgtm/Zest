import postgres from "postgres";
import { createApp } from "./app.ts";
import { configFromEnv } from "./config.ts";

const sql = postgres(Deno.env.get("SUPABASE_DB_URL")!, { prepare: false });
const app = createApp(sql, configFromEnv(Deno.env.toObject()));

Deno.serve(app.fetch);
