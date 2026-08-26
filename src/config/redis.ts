// config/redis.ts
import { createClient } from "redis";
import env from "./env.js";

const redisClient = createClient({
  url: env.REDIS_URL,
  socket: {
    reconnectStrategy: (retries) => Math.min(retries * 100, 3000),
  },
});

const redisConnect = async () => {
  if (redisClient.isReady) return;
  await redisClient.connect();
};

export { redisClient, redisConnect };
