# Folder Structure

```
authify/
├── src/
│   ├── app.ts                  # Express app (middleware, routes, views)
│   ├── server.ts               # Entry point — starts server
│   ├── config/
│   │   ├── db.ts               # MongoDB connection
│   │   ├── env.ts              # Environment variables
│   │   ├── google-auth.ts      # Google OAuth client
│   │   ├── redis.ts            # Redis client
│   │   └── resend.ts           # Resend email client
│   ├── controllers/
│   │   └── authController.ts   # Auth request handlers
│   ├── middleware/
│   │   ├── authMiddleware.ts   # JWT cookie guard
│   │   ├── cachMiddleware.ts   # No-cache headers
│   │   ├── errorHandler.ts     # Global error handler
│   │   ├── not-found.ts        # 404 handler
│   │   ├── rateLimitMiddleware.ts  # Login rate limiter
│   │   └── validateRequest.ts  # Input validation
│   ├── models/
│   │   └── User.ts             # User schema
│   ├── routes/
│   │   ├── authRoutes.ts       # /api/auth/* routes
│   │   └── accountRoutes.ts    # /accounts/* routes
│   ├── schema/
│   │   └── login.schema.ts     # Login input schema
│   ├── services/
│   │   └── authService.ts      # User upsert logic
│   ├── types/
│   │   ├── express.d.ts        # req.user type extension
│   │   └── user.ts             # Shared types
│   ├── utils/
│   │   ├── createName.ts       # Random name generator
│   │   ├── jwt.ts              # Sign / verify JWT
│   │   ├── sendEmail.ts        # Send verification email
│   │   └── verificationOptions.ts  # Token + expiry generator
│   └── views/
│       ├── login.ejs           # Login page
│       ├── dashboard.ejs       # Dashboard page
│       ├── error.ejs           # Error page
│       └── not-found.ejs       # 404 page
├── .env.example
├── package.json
└── tsconfig.json
```
