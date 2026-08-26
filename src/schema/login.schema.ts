import { body } from "express-validator";

const loginSchema = [
  body("email").trim().isEmail().withMessage("Please provide a valid email"),
];

export { loginSchema };
