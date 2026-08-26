import express from "express";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import { errorHandlerMiddleware } from "./middleware/errorHandler.js";
import { notFoundErrorHandler } from "./middleware/not-found.js";
import { authMiddleware } from "./middleware/authMiddleware.js";
import { noCache } from "./middleware/cachMiddleware.js";
import path from "path";
import { User } from "./models/User.js";
import accountRoutes from "./routes/accountRoutes.js";
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "src", "views"));
app.use("/accounts", accountRoutes);
app.get("/login", (__req, res) => {
  res.render("login");
});
app.get("/dashboard", authMiddleware, noCache, async (__req, res) => {
  const { email } = __req.user!;
  const user = await User.findOne({ email }).select("name email avatar -_id");
  if (!user) {
    return res.redirect("/login");
  }

  res.render("dashboard", { user });
});
app.use(notFoundErrorHandler);
app.use(errorHandlerMiddleware);

export default app;
