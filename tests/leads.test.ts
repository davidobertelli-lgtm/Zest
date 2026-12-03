import postgres from "postgres";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../supabase/functions/api/app.ts";

const sql = postgres(
  process.env.DATABASE_URL ?? "postgresql://postgres:postgres@127.0.0.1:54322/postgres",
  { prepare: false, onnotice: () => {} },
);

const ALLOWED_ORIGIN = "https://zest.example";

const app = createApp(sql, { allowedOrigins: [ALLOWED_ORIGIN], leadSites: ["zest-esim"] });

const validLead = {
  site: "zest-esim",
  email: "Traveler@Example.COM",
  countryCode: "PT",
  source: "teaser",
  locale: "en-US",
  elapsedMs: 5000,
};

const postLead = (body: unknown, headers: Record<string, string> = {}) =>
  app.request("/api/v1/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });

const leads = () => sql`select site, email, country_code from public.leads order by created_at`;

beforeEach(async () => {
  await sql`truncate public.leads`;
});

afterAll(async () => {
  await sql.end();
});

describe("POST /api/v1/leads", () => {
  it("stores a signup with a lowercased email", async () => {
    const res = await postLead(validLead);

    expect(res.status).toBe(202);
    expect(await res.json()).toEqual({ ok: true });
    expect(await leads()).toEqual([
      { site: "zest-esim", email: "traveler@example.com", country_code: "PT" },
    ]);
  });

  it("accepts a duplicate signup without adding a row", async () => {
    await postLead(validLead);
    const res = await postLead({ ...validLead, email: "traveler@example.com" });

    expect(res.status).toBe(202);
    expect(await leads()).toHaveLength(1);
  });

  it("stores the same email again for a different country", async () => {
    await postLead(validLead);
    const res = await postLead({ ...validLead, countryCode: "JP" });

    expect(res.status).toBe(202);
    expect(await leads()).toHaveLength(2);
  });

  it("accepts but discards a submission with the honeypot filled", async () => {
    const res = await postLead({ ...validLead, company: "Acme" });

    expect(res.status).toBe(202);
    expect(await res.json()).toEqual({ ok: true });
    expect(await leads()).toHaveLength(0);
  });

  it("accepts but discards a submission sent too quickly", async () => {
    const res = await postLead({ ...validLead, elapsedMs: 1999 });

    expect(res.status).toBe(202);
    expect(await leads()).toHaveLength(0);
  });

  it("rejects an invalid email", async () => {
    const res = await postLead({ ...validLead, email: "not-an-email" });

    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "Invalid request" });
  });

  it("rejects an unknown site", async () => {
    const res = await postLead({ ...validLead, site: "other-site" });

    expect(res.status).toBe(400);
    expect(await leads()).toHaveLength(0);
  });

  it("rejects a disallowed origin", async () => {
    const res = await postLead(validLead, { Origin: "https://evil.example" });

    expect(res.status).toBe(403);
    expect(await leads()).toHaveLength(0);
  });

  it("allows CORS for an allowed origin", async () => {
    const res = await postLead(validLead, { Origin: ALLOWED_ORIGIN });

    expect(res.status).toBe(202);
    expect(res.headers.get("Access-Control-Allow-Origin")).toBe(ALLOWED_ORIGIN);
  });
});

describe("GET /api/openapi.json", () => {
  it("documents the leads route", async () => {
    const res = await app.request("/api/openapi.json");
    const spec = (await res.json()) as { paths: Record<string, unknown> };

    expect(res.status).toBe(200);
    expect(Object.keys(spec.paths).some((path) => path.endsWith("/v1/leads"))).toBe(true);
  });
});
