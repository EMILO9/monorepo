import * as z from "zod";

export const RegisterBodySchema = z
    .object({
        email: z.email({ error: "Invalid email address" }).trim().toLowerCase(),
        password: z
            .string()
            .min(8, { error: "Password must be at least 8 characters" })
            .max(64, { error: "Password must be 64 characters or fewer" })
            .regex(/[A-Z]/, { error: "Password must include at least one uppercase letter" })
            .regex(/[a-z]/, { error: "Password must include at least one lowercase letter" })
            .regex(/[0-9]/, { error: "Password must include at least one number" })
            .regex(/[^A-Za-z0-9]/, {
                error: "Password must include at least one special character",
            }),
        repeatPassword: z.string(),
    })
    .refine(({ password, repeatPassword }) => password === repeatPassword, {
        error: "Passwords do not match",
        path: ["repeatPassword"],
    });

export type RegisterBody = z.input<typeof RegisterBodySchema>;
