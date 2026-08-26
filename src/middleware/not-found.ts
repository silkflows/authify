import type { Request, Response, NextFunction } from "express";

export const notFoundErrorHandler = (
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  return res.status(404).render("not-found");
};
