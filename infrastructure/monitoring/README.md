# Monitoring and alerting

This directory contains a minimal, working monitoring contract for the API and
web surfaces. It is deliberately modest: the platform currently exposes
liveness and readiness endpoints, not a Prometheus metrics endpoint. The
configuration below probes those endpoints from outside the process, so it
works today without application changes and does not pretend that
request-level metrics exist.

## What is monitored today

| Signal | Source | Meaning |
| --- | --- | --- |
| `climateos_api_up` | Blackbox probe of `GET /api/health` | API process is responding |
| `climateos_api_ready` | Blackbox probe of `GET /api/ready` | API can reach PostgreSQL |
| `climateos_web_up` | Blackbox probe of the web root | Next.js server is serving |
| `climateos_capabilities_up` | Blackbox probe of `GET /api/system/capabilities` | Capability register is readable |

## What is not monitored yet

- Per-route latency and error-rate histograms. Add `prom-client` to the API and
  expose `/api/metrics` before relying on RED/USE dashboards.
- Queue depth, provider error rates and payment settlement.
- Business outcomes such as alerts issued versus acknowledged, or loans
  disbursed versus repaid.

The alert rules say so explicitly: they page on availability, not on impact.

## Files

- `prometheus.yml` — scrape config with a Blackbox exporter and static targets.
- `alerts.yml` — availability and readiness alerts.
- `grafana.md` — panels to build once metrics exist, plus today's probes.
- `blackbox.yml` — Blackbox exporter modules used by `prometheus.yml`.

## Deploying

The manifests in `infrastructure/kubernetes` do not include Prometheus,
Grafana or the Blackbox exporter. Point an existing cluster-wide monitoring
stack at these files, or deploy the stack separately. Replace the target
hostnames with the environment's real hosts before applying.

For a local check:

```bash
promtool check config infrastructure/monitoring/prometheus.yml
promtool check rules infrastructure/monitoring/alerts.yml
```

Neither command requires the services to be running; they validate syntax.
