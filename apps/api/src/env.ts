import * as z from "zod";

export const envSchema = z.object({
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
