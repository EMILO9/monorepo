import type { FastifyInstance } from "fastify";
import type { MongoClient } from "mongodb";

export function createShutdown(app: FastifyInstance, client: MongoClient) {
  let isShuttingDown = false;
  async function runShutdown(reason: string, exitCode: number) {
    if (isShuttingDown) return;
    isShuttingDown = true;
    const results = await Promise.allSettled([app.close(), client.close()]);
    const errors = results.filter((r) => r.status === "rejected");
    for (const err of errors) {
      app.log.error(err.reason, `Error during shutdown (${reason})`);
    }
    process.exit(errors.length ? 1 : exitCode);
  }
  function registerSignals(signals: NodeJS.Signals[] = ["SIGINT", "SIGTERM"]) {
    for (const sig of signals) {
      process.on(sig, () => runShutdown(sig, 0));
    }
  }
  return { runShutdown, registerSignals };
}
