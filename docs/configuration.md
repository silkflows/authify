# Configuration

Create a `.env` file in the project root and add the following variables.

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

---

## Where to get each value

| Variable                                    | Where to get it                                                                                                                |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `PORT`                                      | Port                                                                                                                            |
| `MODE`                                      | `DEVELOPMENT` or `PRODUCTION`, depending on environment                                                                        |
| `DB_URL`                                    | Your MongoDB connection string — see [Providers](./providers.md#mongodb)                                                       |
| `JWT_SECRET`                                | Any long random string. Generate with: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`              |
| `COOKIE_NAME`                               | Any name for your session cookie (e.g. `auth_token`) — no external setup needed                                                |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google Cloud Console — see [Providers](./providers.md#google-oauth)                                                            |
| `GOOGLE_CALLBACK_URL`                       | Must match the redirect URI registered in Google Cloud Console                                                                 |
| `RESEND_API_KEY`                            | Resend dashboard — see [Providers](./providers.md#resend)                                                                      |
| `RESEND_FROM_EMAIL`                         | Must be an address on a domain you've verified in Resend (e.g. `auth@yourdomain.com`) — see [Providers](./providers.md#resend) |
| `BASE_URL`                                  | Your app's public URL (used inside verification emails)                                                                        |
| `REDIS_URL`                                 | Your Redis connection URI — see [Providers](./providers.md#redis)                                                              |