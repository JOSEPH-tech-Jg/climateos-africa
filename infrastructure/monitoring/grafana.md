# Grafana dashboards

## Today: availability only

Build one dashboard from the Blackbox exporter series:

| Panel | Query |
| --- | --- |
| API health | `probe_success{instance=~".*api/health"}` |
| API readiness | `probe_success{instance=~".*api/ready"}` |
| Web root | `probe_success{instance=~"https://[^/]+/$"}` |
| Probe latency | `probe_duration_seconds{job="climateos-blackbox"}` |
| TLS expiry | `probe_ssl_earliest_cert_expiry - time()` |

Set the dashboard time range to at least 24 hours and add annotations for
deployments. Availability without a deployment marker is hard to interpret.

## After metrics are added

The API does not yet expose Prometheus metrics. When `prom-client` and a
`/api/metrics` endpoint are added, the useful panels are:

- Request rate, error rate and p95 latency by route and status code.
- Database query latency and connection-pool saturation.
- Auth failures, rate-limit rejections and 403 responses by role.
- Provider call success and latency for weather, SMS, email, AI and payments.
- Business counters that are explicitly derived from records: alerts issued,
  alerts acknowledged, loans recorded, claims recorded, credits registered.

## Rules for honest dashboards

1. Label every panel with its data mode (live, simulated, manual, unavailable).
2. Do not plot seeded demo records as if they were production activity.
3. Do not put an accuracy percentage on a dashboard unless a validated
   evaluation report is linked next to it.
4. A green availability panel says the service responds. It says nothing about
   whether an advice or risk score is correct.
