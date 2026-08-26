# External Providers

Authify relies on the following external services. Visit each provider's official documentation to create an account and obtain the required credentials.

---

## MongoDB

Used for storing user records.

| | |
|---|---|
| **Official docs** | https://www.mongodb.com/docs/atlas/getting-started/ |
| **Variable** | `DB_URL` |

Get your connection string from MongoDB Atlas or a local MongoDB instance.

---

## Google OAuth

Used for Google sign-in.

| | |
|---|---|
| **Official docs** | https://developers.google.com/identity/protocols/oauth2 |
| **Console** | https://console.cloud.google.com/apis/credentials |
| **Variables** | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` |

Steps:
1. Create a project in Google Cloud Console
2. Configure the **OAuth consent screen** (app name, support email, and audience — Internal or External)
3. Create an **OAuth 2.0 Client ID** → Web Application
4. Add your callback URL to **Authorized redirect URIs**

---

## Resend

Used for sending magic-link verification emails.

| | |
|---|---|
| **Official docs** | https://resend.com/docs/introduction |
| **Dashboard** | https://resend.com/api-keys |
| **Variables** | `RESEND_API_KEY`, `RESEND_FROM_EMAIL` |

You also need to verify a sending domain (required for `RESEND_FROM_EMAIL` to work) or use the Resend sandbox for development.

---

## Redis

Used for rate-limiting login attempts.

| | |
|---|---|
| **Official docs** | https://redis.io/docs/getting-started/ |
| **Managed option (Upstash)** | https://upstash.com/docs/redis/overall/getstarted |
| **Variable** | `REDIS_URL` |

