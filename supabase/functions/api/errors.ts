import { z } from "@hono/zod-openapi";
import type { Hook } from "@hono/zod-openapi";

export const ErrorSchema = z.object({ error: z.string() }).openapi("Error");

export const validationHook: Hook<unknown, never, string, unknown> = (result, c) => {
  if (!result.success) {
    return c.json({ error: "Invalid request" }, 400);
  }
};
