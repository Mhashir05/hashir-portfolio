import "server-only";

const GITHUB_MODE_ENV = [
  "KEYSTATIC_GITHUB_CLIENT_ID",
  "KEYSTATIC_GITHUB_CLIENT_SECRET",
  "KEYSTATIC_SECRET",
  "NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG",
] as const;

const readEnv: Record<(typeof GITHUB_MODE_ENV)[number], string | undefined> = {
  KEYSTATIC_GITHUB_CLIENT_ID: process.env.KEYSTATIC_GITHUB_CLIENT_ID,
  KEYSTATIC_GITHUB_CLIENT_SECRET: process.env.KEYSTATIC_GITHUB_CLIENT_SECRET,
  KEYSTATIC_SECRET: process.env.KEYSTATIC_SECRET,
  NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG: process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG,
};

export function missingKeystaticEnv(): string[] {
  if (process.env.NODE_ENV !== "production") return [];

  return GITHUB_MODE_ENV.filter((name) => !readEnv[name]);
}
