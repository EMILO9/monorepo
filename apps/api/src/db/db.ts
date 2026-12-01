import { MongoClient } from "mongodb";

let client: MongoClient | null = null;

export async function db() {
  if (client) return client;
  client = new MongoClient("", {});
  await client.connect();
  return client;
}
