import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { User } from "../models/User.js";
const accountRoutes = Router();
accountRoutes.post("/delete", authMiddleware, async (req, res, next) => {
  const email = req.user?.email;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error("user not found");
    }
    res.redirect("/login");
    await User.deleteOne({ email });
  } catch (e) {
    next(e);
  }
});

export default accountRoutes;
