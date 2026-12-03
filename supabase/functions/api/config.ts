export type Config = {
  allowedOrigins: string[];
  leadSites: string[];
};

const list = (value: string | undefined): string[] =>
  (value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

export const configFromEnv = (env: Record<string, string | undefined>): Config => ({
  allowedOrigins: list(env.ALLOWED_ORIGINS),
  leadSites: list(env.LEAD_SITES),
});
