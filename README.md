# Shortify

A production-oriented MERN URL shortener with authentication, Redis caching, QR codes, pagination, search, and click analytics.

## Run locally

1. Copy `server/.env.example` to `server/.env` and fill in MongoDB, JWT and Redis values.
2. Copy `client/.env.example` to `client/.env`.
3. Run `npm install` in both `server` and `client`.
4. Start the API with `npm run dev` in `server`.
5. Start the frontend with `npm run dev` in `client`.

Redis is optional; the API continues using MongoDB if Redis is unavailable.

## Production environment

Set `NODE_ENV=production`, a strong `JWT_SECRET`, your production `MONGODB_URI`, optional `REDIS_URL`, `FRONTEND_URL`, and `BACKEND_URL` (the public origin used to build the `shortUrl` returned by the API, e.g. `https://short.example.com`) on the server. Set `VITE_API_URL` and `VITE_SHORT_URL` to the deployed API/redirect origin before building the client.

## Checks

Frontend: `npm run lint && npm run build`

Backend: `npm run check`
