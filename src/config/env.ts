type ENVIROMENT = "DEVELOPMENT" | "PRODUCTION";

const env = {
  PORT: process.env.PORT!,
  MODE: process.env.MODE! as ENVIROMENT,
  DB_URL: process.env.DB_URL!,
  JWT_SECRET: process.env.JWT_SECRET!,
  COOKIE_NAME: process.env.COOKIE_NAME!,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID!,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET!,
  GOOGLE_CALLBACK_URL: process.env.GOOGLE_CALLBACK_URL!,
  RESEND_API_KEY: process.env.RESEND_API_KEY!,
  BASE_URL: process.env.BASE_URL!,
  REDIS_URL: process.env.REDIS_URL!,
  RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL!,
} as const;

export default env;
