#!/usr/bin/env bash
#
# Restore a ClimateOS dump produced by backup-db.sh.
#
# Usage:
#   CONFIRM_RESTORE=yes ./restore-db.sh <dump> <target-database-url>
#
# The target is wiped with --clean, so this refuses to run without the explicit
# confirmation variable. Always rehearse into a newly created database; never
# point a rehearsal at the live database.
set -euo pipefail

dump="${1:-}"
target_url="${2:-}"
PG_RESTORE="${PG_RESTORE:-pg_restore}"

if [ -z "$dump" ] || [ -z "$target_url" ]; then
  echo "usage: CONFIRM_RESTORE=yes $0 <dump> <target-database-url>" >&2
  exit 1
fi
if [ ! -f "$dump" ]; then
  echo "dump not found: $dump" >&2
  exit 1
fi
if [ "${CONFIRM_RESTORE:-}" != "yes" ]; then
  echo "refusing to restore without CONFIRM_RESTORE=yes; this wipes the target" >&2
  exit 1
fi

if [ -f "$dump.sha256" ]; then
  echo "verifying checksum"
  (cd "$(dirname "$dump")" && sha256sum -c "$(basename "$dump").sha256")
fi

echo "restoring $dump"
"$PG_RESTORE" \
  --clean --if-exists \
  --no-owner --no-privileges \
  --single-transaction --exit-on-error \
  --dbname="$target_url" \
  "$dump"

echo "restore ok"
