import { buildApp } from "./app.js";
import { env } from "./config/env.js";

async function start(): Promise<void> {
  const app = await buildApp();
  const shutdown = async (signal: string) => {
    app.log.info({ signal }, "Shutting down balanz gracefully!");
    await app.close();
    process.exit(0);
  };

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));

  await app.listen({ port: env.PORT, host: env.HOST });
}

start().catch((err) => {
  console.error("Failed to start Balanz:", err);
  process.exit(1);
});
