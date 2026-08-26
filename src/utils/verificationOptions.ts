import crypto from "crypto";

interface TokenOptions {
  token_expires_at: Date;
  token: string;
}
const generateToken = (): string => {
  const token = crypto.randomBytes(32).toString("hex");
  return crypto.createHash("sha256").update(token).digest("hex");
};

export const generateEmailVerificationOptions = (): TokenOptions => {
  return {
    token_expires_at: new Date(Date.now() + 10 * 60 * 1000),
    token: generateToken(),
  };
};
