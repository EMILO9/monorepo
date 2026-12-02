import * as z from "zod";

const envSchema = z.object({
  PORT: z.coerce
    .number("must be a valid number")
    .int("must be a whole number")
    .min(1, "must be at least 1")
    .max(65535, "must be at most 65535")
    .default(8080),
  CORS_ORIGINS: z
    .string()
    .default("*")
    .transform((v) =>
      v
        .split(",")
        .map((o) => o.trim())
        .filter(Boolean),
    ),
  MONGO_HOST: z.string().trim().min(1, "is missing or empty"),
  MONGO_USER: z.string().trim().min(1, "is missing or empty"),
  MONGO_PASS: z.string().min(1, "is missing or empty"),
  MONGO_DB: z.string().trim().min(1, "cannot be empty").optional(),
});

let cachedEnv: z.output<typeof envSchema> | null = null;

/**
 * Parses and caches validated environment variables on first access, returning the typed config object.
 * Throws on invalid or missing variables during initial parse; subsequent calls return the cached result.
 */
export function env() {
  if (!cachedEnv) cachedEnv = envSchema.parse(process.env);
  return cachedEnv;
}
