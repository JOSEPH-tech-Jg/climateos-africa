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
| `api` | built from `backend/Dockerfile` | 4000 | Runs migrations and seed |
| `web` | built from `apps/web/Dockerfile` | 3020 | Proxies `/api` to the API |

The web container reaches the API through `NEXT_PUBLIC_API_PROXY_TARGET`.
When the web and API are on different hosts, terminate TLS at a reverse proxy
and keep `/api` on the same origin as the web app so auth cookies stay
same-origin.

## Local run

```bash
cp backend/.env.example backend/.env
cp apps/web/.env.example apps/web/.env
# Set strong JWT secrets. Leave provider keys empty to use safe fallbacks.
docker compose up --build
```

Then open <http://localhost:3020>. The API is at <http://localhost:4000/api>.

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
- Use managed PostgreSQL with encrypted backups and a restore rehearsal.
- Put the API behind TLS and restrict CORS with `WEB_ORIGIN`.
- Set `COOKIE_SECURE=true`, `EXPOSE_OTP=false` and strong, different JWT secrets.
- Configure provider credentials or accept the documented simulated fallbacks.
- Route container logs to a collector and attach the monitoring stack in
  `infrastructure/monitoring`.
