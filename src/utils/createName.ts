import crypto from "crypto";

export const generateRandomName = (): string => {
  return `user_${crypto.randomBytes(4).toString("hex")}`;
};
