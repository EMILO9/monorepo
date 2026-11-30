import type { FastifyInstance } from "fastify";
import { User } from "../models/user.ts";
import { RegisterBodySchema } from "@repo/schemas";

export default function (app: FastifyInstance) {
    app.post("/register", async (req, rep) => {
        const { email, password } = await RegisterBodySchema.parse(req.body);
      const exists = User.exists({ email });
      // if exist bla bla
    });
}
