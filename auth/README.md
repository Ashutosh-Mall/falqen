# Falqen auth service

The auth service runs in its own container. MySQL stays in your cloud provider; no database container is included.

## Configure the cloud database

Copy `.env.example` to `.env` and replace the example values with your cloud MySQL connection, credentials, a random JWT secret (at least 32 characters), and the deployed frontend origin.

## Run both containers

From the repository root, copy `.env.example` to `.env`, add your cloud database credentials, and start both services:

```sh
docker compose up --build
```

The frontend is at `http://localhost:8080`. Nginx forwards requests under `/api/auth/` to the backend container, which is not published directly. Set `CORS_ALLOWED_ORIGINS` to any external browser origins that need direct API access. Keep `.env` private and do not commit it.
