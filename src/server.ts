import "dotenv/config";
import app from "./app.js";
import env from "./config/env.js";
import { connectDB } from "./config/db.js";
import { redisConnect } from "./config/redis.js";

const startServer = async () => {
  try {
    await redisConnect();
    await connectDB();
    app.listen(env.PORT, () => {
      console.log(`Server is running on port ${env.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

await startServer();
