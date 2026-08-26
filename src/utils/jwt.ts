import jwt, { type SignOptions } from "jsonwebtoken";
import env from "../config/env.js";

export type JwtPayload = {
  id: string;
  email: string;
};
export const signToken = (user: { id: string; email: string }): string => {
  const signOptions: SignOptions = {
    expiresIn: "24h" as SignOptions["expiresIn"],
  };

  return jwt.sign(
    { id: user.id, email: user.email },
    env.JWT_SECRET,
    signOptions,
  );
};

export const verifyToken = (token: string): JwtPayload => {
  return jwt.verify(token, env.JWT_SECRET) as JwtPayload;
};
