import type { NextFunction, Request, Response } from "express";
import { RateLimiterRedis } from "rate-limiter-flexible";
import { redisClient } from "../config/redis.js";

const loginRateLimiter = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: "login",
  points: 5,

  duration: 15 * 60,
});

const loginRateLimitMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    await loginRateLimiter.consume(req.ip ?? "unknown");

    next();
  } catch {
    res.status(429).json({
      error: "Too many login attempts. Please try again later.",
    });
  }
};

export default loginRateLimitMiddleware;
