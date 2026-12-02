import { MongoClient } from "mongodb";
import { env as cachedEnv } from "../config/env.ts";

let client: MongoClient | null = null;

/**
 * Lazily creates and caches a singleton `MongoClient`, returning it alongside a `Db` instance for `MONGO_DB`.
 * Does not open a connection automatically—call `await db().client.connect()` before querying.
 */
export function db() {
  if (!client) {
    const env = cachedEnv();
    client = new MongoClient(env.MONGO_HOST, {
      auth: {
        username: env.MONGO_USER,
        password: env.MONGO_PASS,
      },
    });
  }
  return client;
}
