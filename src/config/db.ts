import mongoose from "mongoose";
import env from "./env.js";

export const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(env.DB_URL);
  } catch (error) {
    console.error("DB connection error", error);
    throw error;
  }
};
