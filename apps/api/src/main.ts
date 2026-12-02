import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import Fastify from "fastify";
import autoLoad from "@fastify/autoload";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import sensible from "@fastify/sensible";
// import mongodb from "@fastify/mongodb";
import { fromError } from "zod-validation-error";
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import { env as cachedEnv } from "./config/env.ts";
import { db } from "./db/db.ts";
import { createShutdown } from "./utils/shutdown.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const isDev = process.env.NODE_ENV !== "production";

const app = Fastify({
  logger: isDev
    ? {
        transport: {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "HH:MM:ss",
            ignore: "pid,hostname",
          },
        },
      }
    : true,
}).withTypeProvider<ZodTypeProvider>();

try {
  cachedEnv();
} catch (error) {
  app.log.error(fromError(error).toString());
  process.exit(1);
}

const env = cachedEnv();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

const client = db();

app.register(helmet);
app.register(sensible);
app.register(cors, { origin: env.CORS_ORIGINS });
app.register(autoLoad, {
  dir: join(__dirname, "routes"),
  options: { db: client.db(env.MONGO_DB) },
});

const shutdown = createShutdown(app, client);

shutdown.registerSignals();

try {
  await client.connect();
  app.log.info("Successfully connected to: MongoDB");
  await app.listen({ port: env.PORT });
} catch (error) {
  app.log.error(error);
  await shutdown.runShutdown("startup_error", 1);
}
