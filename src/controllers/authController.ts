import type { NextFunction, Request, Response } from "express";
import env from "../config/env.js";
import { createUser } from "../services/authService.js";
import { sendVerificationEmail } from "../utils/sendEmail.js";
import googleClient from "../config/google-auth.js";
import { User } from "../models/User.js";
import { signToken } from "../utils/jwt.js";

// login
export const loginController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email } = req.body;

    const user = await createUser({ email });
    if (!user) {
      return res
        .status(401)
        .json({ error: "Authontication failed try again!" });
    }
    // send email verification

    const { email: userEmail, token } = user;

    await sendVerificationEmail({ email: userEmail, token });

    return res
      .status(200)
      .json({ message: "We send a verification link to your email" });
  } catch (error) {
    next(error);
  }
};
// logout
export const logoutController = (_req: Request, res: Response): void => {
  res.clearCookie(env.COOKIE_NAME);
  res.redirect("/login");
};

export const googleCallbackController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // extract code from query that google passed as query parameters like ?code
    const { code } = req?.query;
    if (!code || typeof code !== "string") {
      throw new Error("failed to get google authentication code");
    }

    // Get google token using code

    const { tokens } = await googleClient.getToken(code);

    // validate google id token

    const ticket = await googleClient.verifyIdToken({
      idToken: tokens.id_token!,
      audience: env.GOOGLE_CLIENT_ID,
    });

    //    get user (google user info)
    const googleUser = ticket.getPayload();

    if (!googleUser) {
      throw new Error("google did not provide user info");
    }

    // get user info from google

    const { sub: googleId, email, name, picture } = googleUser;

    // check user email
    if (!email) {
      throw new Error("Google account does not have an email");
    }

    // chekc user from your system/app and create user if does not exist
    const user = await User.findOne({ email });

    if (!user) {
      await User.create({
        name: name,
        email: email,
        avatar: picture,
        email_verified: true,
        token_expires_at: null,
        token: null,
      });
    }

    // get user if user doest not exist and created now

    const currentUser = await User.findOne({ email });
    if (!currentUser) {
      throw new Error("User not found after creation in your system!");
    }

    // create token
    const token = signToken({
      id: currentUser._id.toString(),
      email: currentUser.email,
    });

    // store token in httpOnly cookie
    res.cookie(env.COOKIE_NAME, token, {
      httpOnly: true,
      secure: env.MODE === "PRODUCTION",
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    });

    // redirect to /dashboard
    return res.redirect("/dashboard");
  } catch (error) {
    next(error);
  }
};

export const verifyEmailController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.query?.token;

    if (!token || typeof token !== "string") {
      throw new Error("Authentication failed try again!");
    }
    // confirm email and invalidate user token
    const now = new Date();
    const user = await User.findOne({ token });

    if (!user) {
      throw new Error("Invalid or expired verification link!");
    }

    if (now > user.token_expires_at) {
      throw new Error("Invalid or expired verification link!");
    }

    // confirm email and invalidate user token

    await User.updateOne(
      { token },
      {
        $set: { email_verified: true, token: null, token_expires_at: null },
      },
    );

    // create token and send it back to user
    const authToken = signToken({ id: user._id.toString(), email: user.email });

    res.cookie(env.COOKIE_NAME, authToken, {
      httpOnly: true,
      secure: env.MODE === "PRODUCTION",
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    });

    // redirect to dashboard
    return res.redirect("/dashboard");
  } catch (error) {
    next(error);
  }
};

export const googleSignInController = (req: Request, res: Response) => {
  const authUrl = googleClient.generateAuthUrl({
    scope: ["openid", "email", "profile"],
    prompt: "select_account",
  });
  return res.redirect(authUrl);
};
