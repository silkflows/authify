import { User } from "../models/User.js";
import { type UserEmail } from "../types/user.js";
import { generateRandomName } from "../utils/createName.js";
import { generateEmailVerificationOptions } from "../utils/verificationOptions.js";
export const createUser = async ({ email }: UserEmail) => {
  try {
    const user = await findUserByEmail({ email });
    const { token, token_expires_at } = generateEmailVerificationOptions();
    if (!user) {
      await User.create({
        email,
        name: generateRandomName(),
        avatar: null,
        token,
        email_verified: false,
        token_expires_at,
      });
    }

    await User.updateOne(
      { email },
      { token, token_expires_at, email_verified: false },
    );

    const currentUser = await User.findOne({ email });

    return currentUser;
  } catch (error) {
    throw error;
  }
};

const findUserByEmail = async ({ email }: { email: string }) => {
  return await User.findOne({ email });
};
