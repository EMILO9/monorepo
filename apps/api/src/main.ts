import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { envSchema } from "./env.ts";
import Fastify from "fastify";
import autoLoad from "@fastify/autoload";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import sensible from "@fastify/sensible";
import mongodb from "@fastify/mongodb";
import { fromZodError } from "zod-validation-error";
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";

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

const env = (() => {
  try {
    return envSchema.parse(process.env);
  } catch (error) {
    app.log.error({ validation: fromZodError(error).toString() }, "Failed to validate ENV");
    process.exit(1);
  }
})();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(mongodb, {
  forceClose: true,
  url: env.MONGO_HOST,
  auth: { username: env.MONGO_USER, password: env.MONGO_PASS },
  database: env.MONGO_DB,
});
app.register(helmet);
app.register(sensible);
app.register(cors, { origin: env.CORS_ORIGINS });
app.register(autoLoad, { dir: join(__dirname, "routes") });

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, async () => {
    try {
      await app.close();
      process.exit(0);
    } catch (error) {
      app.log.error(error, "Failed to close server cleanly");
      process.exit(1);
    }
  });
}

try {
  await app.ready();
  await app.listen({ port: env.PORT, host: isDev ? "127.0.0.1" : "0.0.0.0" });
} catch (error) {
  try {
    app.log.error(error, "Failed to start server");
    await app.close();
  } catch {
  } finally {
    process.exit(1);
  }
}

