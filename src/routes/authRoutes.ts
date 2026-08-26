import express from "express";
import {
  googleCallbackController,
  googleSignInController,
  loginController,
  logoutController,
  verifyEmailController,
} from "../controllers/authController.js";

import { validateRequest } from "../middleware/validateRequest.js";
import { loginSchema } from "../schema/login.schema.js";
import rateLimitMiddleware from "../middleware/rateLimitMiddleware.js";

const authRoutes = express.Router();
authRoutes.post(
  "/login",
  rateLimitMiddleware,
  loginSchema,
  validateRequest,
  loginController,
);
authRoutes.get("/logout", logoutController);
authRoutes.get("/verify-email", verifyEmailController);
authRoutes.get("/google", googleSignInController);
authRoutes.get("/google/callback", googleCallbackController);

export default authRoutes;
