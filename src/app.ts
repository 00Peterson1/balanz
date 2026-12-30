import Fastify, { type FastifyInstance } from "fastify";
import { env } from "./config/env.js";
import { healthRoutes } from "./routes/health.js";

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    logger: env.NODE_ENV !== "test",
    trustProxy: true,
  });
  await app.register(healthRoutes);
  return app;
}
