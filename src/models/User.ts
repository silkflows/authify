import mongoose, { Schema, Document } from "mongoose";
export interface IUserDocument extends Document {
  name: string;
  email: string;
  avatar: string;
  token: string;
  email_verified: boolean;
  token_expires_at: Date;
}

const userSchema = new Schema<IUserDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    avatar: {
      type: String,
      default: null,
    },
    token: {
      type: String,
      default: null,
    },
    email_verified: {
      type: Boolean,
      default: false,
    },
    token_expires_at: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

export const User = mongoose.model<IUserDocument>("User", userSchema);
