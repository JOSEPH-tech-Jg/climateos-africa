# Docker deployment notes

This repository ships two multi-stage Dockerfiles and a `docker-compose.yml`
for a local or single-host deployment.

- `backend/Dockerfile` builds the NestJS API and runs it on port 4000.
- `apps/web/Dockerfile` builds the Next.js web app and runs it on port 3020.

`apps/admin`, `apps/government` and `apps/analytics` reuse the same Next.js
build pattern. They are not yet in `docker-compose.yml`; add a service per
surface if you want them in a single-host stack, or use the Kubernetes
manifests in `infrastructure/kubernetes`.

## Compose topology

| Service | Image | Host port | Notes |
| --- | --- | --- | --- |
| `postgres` | `postgis/postgis:16-3.4` | 5433 | Persistent volume |
| `redis` | `redis:7-alpine` | 6380 | Append-only persistence |
| `migrate` | built from `backend/Dockerfile` | — | Runs `prisma migrate deploy` once |
| `api` | built from `backend/Dockerfile` | 4000 | Starts only after `migrate` completes |
| `web` | built from `apps/web/Dockerfile` | 3020 | Proxies `/api` to the API |

Compose is a **production-shaped** topology: `NODE_ENV=production`, TLS
origins, secure cookies and no demo seed. For local development use
`npm run dev` as described in the root `README.md`.

The web container reaches the API through `NEXT_PUBLIC_API_PROXY_TARGET`.
When the web and API are on different hosts, terminate TLS at a reverse proxy
and keep `/api` on the same origin as the web app so auth cookies stay
same-origin.

## Single-host run

Compose reads a root `.env` file. Every value marked required below must be
set or the stack refuses to start:

```bash
cp .env.example .env
# Edit .env: POSTGRES_PASSWORD, WEB_ORIGIN (https), and 32+ character,
# different JWT_ACCESS_SECRET / JWT_REFRESH_SECRET values.
docker compose up --build
```

The API refuses to boot in production unless `COOKIE_SECURE=true`,
`EXPOSE_OTP` is not `true`, `WEB_ORIGIN` uses https, and both JWT secrets are
strong and different. Demo seeding and demo sign-in shortcuts are disabled:
`SEED_DEMO_DATA=true` is **not** set in Compose, and `DEMO_MODE` is left unset.
Create pilot users from the admin console (Pilot accounts) when SMS is not yet
contracted, or let them self-register once Africa's Talking is configured. An
operator-created account receives a one-time temporary password and must change
it at first sign-in before the rest of the API is usable.

## Verification status

The Compose and Kubernetes manifests have been reviewed for syntax and
internal consistency but have **not** been run in this environment: no Docker
daemon or Kubernetes cluster was available. Treat first-run verification as an
operator task:

```bash
docker compose config
docker compose up --build
curl http://localhost:4000/api/health
curl http://localhost:4000/api/ready
```

For Kubernetes, validate with a server-side dry run if the cluster supports it:

```bash
kubectl apply --dry-run=server -k infrastructure/kubernetes
```

## Production checklist

- Replace every `REPLACE_ME` value in `infrastructure/kubernetes/secret.example.yaml`.
- Use managed PostgreSQL with encrypted backups and a restore rehearsal. The committed scripts and the 2026-12-10 local drill are documented in `infrastructure/backup/README.md`; managed PITR and off-host storage remain operator actions.
- Put the API behind TLS and restrict CORS with `WEB_ORIGIN`.
- Set `COOKIE_SECURE=true`, `EXPOSE_OTP=false` and strong, different JWT secrets.
- Configure provider credentials or accept the documented simulated fallbacks.
- Route container logs to a collector and attach the monitoring stack in
  `infrastructure/monitoring`.
