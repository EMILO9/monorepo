import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import type { Db } from "mongodb";

export default function (app: FastifyInstance, opts: FastifyPluginOptions & { db: Db }) {
  const col = opts.db.collection("health");
  app.get("/health", async () => {
    await col.estimatedDocumentCount();
    return { ok: true };
  });
}
