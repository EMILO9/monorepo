import type { FastifyInstance } from "fastify";
import type { HealthResponse } from "@repo/schemas";

export default function (app: FastifyInstance) {
    app.get<{ Reply: HealthResponse }>("/health", () => ({ status: "ok" }));
}
