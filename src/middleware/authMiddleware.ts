import type { NextFunction, Request, Response } from "express";
import env from "../config/env.js";
import { verifyToken } from "../utils/jwt.js";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.cookies[env.COOKIE_NAME];
    if (!token) {
      return res.redirect("/login");
    }
    const decodedToken = verifyToken(token);
    if (!decodedToken) {
      return res.redirect("/login");
    }

    req.user = {
      id: decodedToken.id,
      email: decodedToken.email,
    };
    next();
  } catch (error) {
    res.redirect("/login");
  }
};
