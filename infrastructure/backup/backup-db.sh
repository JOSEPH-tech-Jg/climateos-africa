#!/usr/bin/env bash
#
# PostgreSQL backup for ClimateOS Africa.
#
# Writes one custom-format dump plus a SHA-256 checksum, proves the archive is
# readable before publishing it, and prunes dumps older than RETENTION_DAYS.
# Restore with restore-db.sh or pg_restore.
#
# Required:
#   DATABASE_URL      postgresql://user:pass@host:5432/db?schema=public
# Optional:
#   BACKUP_DIR        directory for dumps (default: /backups)
#   RETENTION_DAYS    keep dumps newer than this many days (default: 14)
#   PG_DUMP           pg_dump binary (default: pg_dump)
#   PG_RESTORE        pg_restore binary (default: pg_restore)
#
# Exit codes: 1 bad configuration, 2 dump failed, 3 archive validation failed.
set -euo pipefail

: "${DATABASE_URL:?DATABASE_URL is required}"
BACKUP_DIR="${BACKUP_DIR:-/backups}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"
PG_DUMP="${PG_DUMP:-pg_dump}"
PG_RESTORE="${PG_RESTORE:-pg_restore}"

case "$RETENTION_DAYS" in
  '' | *[!0-9]*)
    echo "RETENTION_DAYS must be a whole number" >&2
    exit 1
    ;;
esac

umask 077
mkdir -p "$BACKUP_DIR"

stamp="$(date -u +%Y%m%dT%H%M%SZ)"
target="$BACKUP_DIR/climateos-$stamp.dump"
partial="$target.partial"

cleanup() {
  rm -f "$partial"
}
trap cleanup EXIT

echo "dumping database to $target"
if ! "$PG_DUMP" "$DATABASE_URL" \
  --format=custom \
  --compress=9 \
  --no-owner \
  --no-privileges \
  --file="$partial"; then
  echo "pg_dump failed" >&2
  exit 2
fi

# A dump that cannot be listed cannot be restored, so never publish it.
if ! "$PG_RESTORE" --list "$partial" >/dev/null; then
  echo "archive validation failed" >&2
  exit 3
fi

mv "$partial" "$target"
trap - EXIT

if command -v sha256sum >/dev/null 2>&1; then
  (cd "$BACKUP_DIR" && sha256sum "$(basename "$target")" > "$(basename "$target").sha256")
  echo "sha256: $(cut -d' ' -f1 "$target.sha256")"
else
  echo "sha256sum unavailable; checksum not written" >&2
fi

bytes="$(wc -c <"$target" | tr -d ' ')"

# Prune inside the retention window. The dump written above is never old enough
# to match, so at least one backup always remains.
find "$BACKUP_DIR" -maxdepth 1 -type f -name 'climateos-*.dump' \
  -mtime +"$RETENTION_DAYS" -print | while IFS= read -r old; do
  rm -f "$old" "$old.sha256"
  echo "pruned $old"
done

echo "backup ok: $target (${bytes} bytes, retention ${RETENTION_DAYS}d)"
