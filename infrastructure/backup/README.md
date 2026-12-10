# Database backup and restore

Scripts and a repeatable rehearsal for the ClimateOS PostgreSQL database.

**Status:** the three scripts below were exercised end to end on 2026-12-10
against the local pilot database (PostgreSQL 18.3, 13 MB, 78 public tables):
dump, archive validation, checksum, guarded restore, 78/78 row-count parity and
retention pruning all passed. Off-host storage, encryption at rest, WAL
archiving/PITR and a restore into a managed provider are **not** proven and
remain operator actions.

## Files

| File | Purpose |
| --- | --- |
| `backup-db.sh` | Write a compressed custom-format dump, validate the archive, write a SHA-256 checksum, prune dumps older than `RETENTION_DAYS`. |
| `restore-db.sh` | Restore a dump into a database after verifying the checksum. Refuses to run without `CONFIRM_RESTORE=yes`. |
| `verify-parity.sh` | Compare exact row counts for every `public` table between the source and the restored copy. |

Requirements: `bash`, `pg_dump`/`pg_restore`/`psql` matching or newer than the
server major version, `sha256sum`, and a `DATABASE_URL`.

## Backup

```bash
export DATABASE_URL="postgresql://user:pass@host:5432/climateos?schema=public"
export BACKUP_DIR=/backups
export RETENTION_DAYS=14
./infrastructure/backup/backup-db.sh
```

The script prints `backup ok: <path> (<bytes> bytes, retention <n>d)`. A dump
is only published after `pg_restore --list` succeeds, so a truncated or
unreadable archive is never kept. `--no-owner --no-privileges` keeps the dump
restorable under a different database role; row-level security policies are
part of the data and are preserved.

Exit codes: `1` bad configuration, `2` `pg_dump` failed, `3` archive validation
failed.

## Restore rehearsal

Never rehearse into the live database. Create an empty database and restore
into it:

```bash
createdb -h localhost -p 5432 -U climateos climateos_restore_drill

CONFIRM_RESTORE=yes ./infrastructure/backup/restore-db.sh \
  /backups/climateos-20261210T161646Z.dump \
  "postgresql://climateos@localhost:5432/climateos_restore_drill?schema=public"

./infrastructure/backup/verify-parity.sh \
  "$DATABASE_URL" \
  "postgresql://climateos@localhost:5432/climateos_restore_drill?schema=public"
```

Then confirm the schema generation on the restored copy:

```bash
cd backend
DATABASE_URL="postgresql://.../climateos_restore_drill?schema=public" \
  npx prisma migrate status
```

It must report `Database schema is up to date!`. Drop the rehearsal database
when finished.

`restore-db.sh` uses `--clean --if-exists --single-transaction`, so a failure
rolls the target back rather than leaving a half-restored database. The
`CONFIRM_RESTORE=yes` guard exists because that same command would wipe a live
database if pointed at one.

## Scheduling

Preferred: managed PostgreSQL automated backups with point-in-time recovery
(PITR), encryption at rest, and a retention period agreed with the operator.
The scripts are for self-managed instances and for rehearsals.

Cron example (self-managed host):

```cron
17 2 * * * DATABASE_URL=postgresql://... BACKUP_DIR=/backups RETENTION_DAYS=14 /opt/climateos/infrastructure/backup/backup-db.sh >> /var/log/climateos-backup.log 2>&1
```

Kubernetes CronJob template — **not applied or verified in this repository**,
and intentionally not added to `infrastructure/kubernetes/kustomization.yaml`
until a backup volume and image are chosen:

```yaml
apiVersion: batch/v1
kind: CronJob
metadata:
  name: climateos-backup
  namespace: climateos
spec:
  schedule: "17 2 * * *"
  jobTemplate:
    spec:
      template:
        spec:
          restartPolicy: OnFailure
          containers:
            - name: backup
              image: postgres:18-alpine
              command: ["/bin/bash", "/opt/climateos/backup-db.sh"]
              envFrom:
                - secretRef:
                    name: climateos-secrets
              env:
                - name: BACKUP_DIR
                  value: /backups
              volumeMounts:
                - name: backups
                  mountPath: /backups
          volumes:
            - name: backups
              persistentVolumeClaim:
                claimName: climateos-backups
```

Copy dumps to encrypted object storage off the database host; a dump on the same
volume as the database does not survive host loss.

## Drill record — 2026-12-10

Environment: local PostgreSQL 18.3 (Windows), database `climateos`,
`postgresql://climateos@localhost:5434/climateos`.

| Check | Result |
| --- | --- |
| Database size / public tables | 13 MB / 78 |
| Source rows at drill time | 11 users, 3 farms, 251 audit logs, 4 migrations |
| Dump format / size | custom, compression 9 / 231,624 bytes |
| SHA-256 (16:05 UTC dump) | `09d37fb7c7c44f6409828985f028cd9fe7235311fc7e24e748358fa1f72cda2f` |
| `pg_dump` duration | 0.77 s |
| `pg_restore` into an empty database | 2.40 s |
| Row-count parity | 78 of 78 tables identical |
| Prisma migration status on restored copy | 4 migrations, schema up to date |
| Checksum verification | passed |
| Restore without `CONFIRM_RESTORE=yes` | refused as designed |
| Retention pruning (30-day-old dump, 14-day window) | old dump and checksum removed, newest kept |

The timings describe this dataset only. They are not an RTO commitment for a
production-sized database; repeat the drill against the managed instance and
record the result here before launch.

## Not covered (operator actions)

- Automated backups, PITR and retention on the managed PostgreSQL instance.
- Encryption keys and access control for backup storage.
- Off-host/off-region copies and a documented recovery runbook.
- A timed restore of a production-sized dump.
- Alerting when a scheduled backup fails.

Repeat the rehearsal quarterly and after any schema change that adds tables.
