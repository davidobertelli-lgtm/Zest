import { OpenAPIHono } from "@hono/zod-openapi";
import { cors } from "hono/cors";
import type { Sql } from "postgres";
import type { Config } from "./config.ts";
import { validationHook } from "./errors.ts";
import { leadRoutes } from "./routes/leads.ts";

export const createApp = (sql: Sql, config: Config) => {
  // Supabase passes the function name as the first path segment.
  const app = new OpenAPIHono({ defaultHook: validationHook }).basePath("/api");

  app.use("*", async (c, next) => {
    const origin = c.req.header("Origin");
    if (origin && !config.allowedOrigins.includes(origin)) {
      return c.json({ error: "Forbidden" }, 403);
    }
    await next();
  });

  app.use(
    "*",
    cors({
      origin: config.allowedOrigins,
      allowMethods: ["GET", "POST", "OPTIONS"],
      allowHeaders: ["Content-Type", "Authorization"],
    }),
  );

  app.route("/", leadRoutes(sql, config));

  app.doc31("/openapi.json", {
    openapi: "3.1.0",
    info: { title: "Zest API", version: "1.0.0" },
  });

  app.onError((err, c) => {
    console.error(err);
    return c.json({ error: "Internal error" }, 500);
  });

  return app;
};
