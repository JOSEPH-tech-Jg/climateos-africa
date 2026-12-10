#!/usr/bin/env bash
#
# Compare exact row counts for every public table between two databases.
# Used after a restore rehearsal to prove the restored copy is complete.
#
# Usage:
#   ./verify-parity.sh <source-database-url> <restored-database-url>
#
# Exit codes: 0 identical, 1 differences or query failure.
set -euo pipefail

source_url="${1:-}"
target_url="${2:-}"
PSQL="${PSQL:-psql}"

if [ -z "$source_url" ] || [ -z "$target_url" ]; then
  echo "usage: $0 <source-database-url> <restored-database-url>" >&2
  exit 1
fi

counts() {
  "$PSQL" "$1" -At -F '|' -c "
    SELECT schemaname || '.' || relname || '|' || (
      xpath('/row/c/text()',
        query_to_xml(
          format('select count(*) as c from %I.%I', schemaname, relname),
          false, true, ''
        )
      )
    )[1]::text
    FROM pg_stat_user_tables
    WHERE schemaname = 'public'
    ORDER BY schemaname, relname;"
}

source_counts="$(mktemp)"
target_counts="$(mktemp)"
trap 'rm -f "$source_counts" "$target_counts"' EXIT

counts "$source_url" >"$source_counts"
counts "$target_url" >"$target_counts"

if diff -u "$source_counts" "$target_counts"; then
  echo "parity ok: $(wc -l <"$source_counts" | tr -d ' ') public tables match"
else
  echo "parity failed: row counts differ" >&2
  exit 1
fi
