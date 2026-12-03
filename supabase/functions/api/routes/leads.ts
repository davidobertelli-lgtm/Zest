import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import type { Sql } from "postgres";
import type { Config } from "../config.ts";
import { ErrorSchema, validationHook } from "../errors.ts";

const MIN_ELAPSED_MS = 2000;

const LeadSchema = z
  .object({
    site: z.string().min(1).max(64),
    email: z.email().max(254),
    countryCode: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .optional(),
    source: z.string().max(64).optional(),
    locale: z.string().max(35).optional(),
    company: z.string().optional().openapi({ description: "Honeypot. Leave empty." }),
    elapsedMs: z
      .number()
      .int()
      .nonnegative()
      .openapi({ description: "Milliseconds from form render to submit." }),
  })
  .openapi("CreateLeadRequest");

const AcceptedSchema = z.object({ ok: z.literal(true) }).openapi("Accepted");

const createLead = createRoute({
  method: "post",
  path: "/v1/leads",
  operationId: "createLead",
  request: {
    body: { required: true, content: { "application/json": { schema: LeadSchema } } },
  },
  responses: {
    202: {
      description: "Accepted. Also returned for duplicates and suspected bots.",
      content: { "application/json": { schema: AcceptedSchema } },
    },
    400: {
      description: "Invalid request",
      content: { "application/json": { schema: ErrorSchema } },
    },
  },
});

export const leadRoutes = (sql: Sql, config: Config) =>
  new OpenAPIHono({ defaultHook: validationHook }).openapi(createLead, async (c) => {
    const lead = c.req.valid("json");

    if (!config.leadSites.includes(lead.site)) {
      return c.json({ error: "Invalid request" }, 400);
    }

    if (!lead.company && lead.elapsedMs >= MIN_ELAPSED_MS) {
      await sql`
        insert into public.leads (site, email, country_code, source, locale)
        values (
          ${lead.site},
          ${lead.email.trim().toLowerCase()},
          ${lead.countryCode ?? null},
          ${lead.source ?? null},
          ${lead.locale ?? null}
        )
        on conflict do nothing
      `;
    }

    return c.json({ ok: true as const }, 202);
  });
