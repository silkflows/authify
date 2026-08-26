import type { Request, Response, NextFunction } from "express";
import env from "../config/env.js";

export const errorHandlerMiddleware = (
  error: any,
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  // show throwed error in development mode
  env.MODE === "DEVELOPMENT" && console.error(error);
  return res.status(500).render("error");
};
