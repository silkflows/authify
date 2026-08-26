# Authify

![License](https://img.shields.io/badge/license-ISC-blue)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Express](https://img.shields.io/badge/Express-4-lightgrey)
![MongoDB](https://img.shields.io/badge/MongoDB-8-green)

## 📖 Overview

Authify is a passwordless authentication service. Users sign in with a verified email link or Google OAuth — no passwords involved anywhere in the flow.

## ✨ Features

- 🔐 Passwordless login — email verification or Google OAuth, no passwords stored or handled
- 📧 Email confirmation via time-limited magic links
- 🍪 Session management via JWT cookies
- 🚦 Rate limiting on auth endpoints to block brute-force/abuse
- 🗑️ Account deletion
- 🌐 Google OAuth 2.0 sign-in

## 🛠 Tech Stack

<p>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white" alt="Mongoose" />
  <img src="https://img.shields.io/badge/Redis-FF4438?style=for-the-badge&logo=redis&logoColor=white" alt="Redis" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/Google_OAuth-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Google OAuth" />
  <img src="https://img.shields.io/badge/Resend-000000?style=for-the-badge&logo=resend&logoColor=white" alt="Resend" />
</p>

## 📸 Screenshots

<p>
  <img src="./public/assets/demo1.png" alt="Authify demo screenshot 1" width="45%" />
  <img src="./public/assets/demo2.png" alt="Authify demo screenshot 2" width="45%" />
</p>

## 📚 Documentation

| Document                                  | Description                                    |
| ----------------------------------------- | ---------------------------------------------- |
| [Folder Structure](./docs/structure.md)   | Layout of project folders and files            |
| [Configuration](./docs/configuration.md)  | Environment variables explained                |
| [External Providers](./docs/providers.md) | Setup links for MongoDB, Redis, Google, Resend |

## 🚀 Getting Started

### Clone Repository

```bash
git clone https://github.com/yourusername/authify.git
```

### Navigate to Project

```bash
cd authify
```

### Install Dependencies

```bash
pnpm install
```

## ⚙️ Configure Environment Variables

```bash
cp .env.example .env
```

```
PORT=3000
MODE=DEVELOPMENT

# MongoDB
DB_URL=mongodb_connection_string

# JWT
JWT_SECRET=replace_with_a_long_random_secret
COOKIE_NAME=auth_token

# Google OAuth 2.0
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback

# Resend (transactional email)
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=auth@yourdomain.com

# App base URL (used in verification email links)
BASE_URL=http://localhost:3000

# Redis (rate limiting)
REDIS_URL=redis_db_url/connection_string



```

Check the [Configuration Guide](./docs/configuration.md) for what each variable does.

## 💻 Run Development Server

```bash
pnpm dev
```

Once it's running, open:

```
http://localhost:3000
```

## 🏗 Build Application

```bash
pnpm build
```

## 🚀 Run Production Server

```bash
pnpm start
```

## 📄 License

Licensed under ISC.

## ⭐ Support

Found this useful? A star on GitHub goes a long way — it helps more people find the project and keeps development going.