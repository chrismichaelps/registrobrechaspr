#!/usr/bin/env bash
# Database tasks against the project in .env, through the provider's command line (signed in beforehand).
#   scripts/database.sh query FILE.sql    runs one SQL file
#   scripts/database.sh import            loads data/registro.json; repeating it changes nothing
#   scripts/database.sh translations      loads data/traducciones.json, after the cases they translate
set -euo pipefail
cd "$(dirname "$0")/.."
ref="$(sed -nE 's|^REGISTRO_SUPABASE_URL=https://([a-z0-9]+)\..*|\1|p' .env)"
[ -n "$ref" ] || { echo "REGISTRO_SUPABASE_URL is missing in .env" >&2; exit 1; }
run() { supabase db query --linked --project-ref "$ref" --agent no --output-format json -f "$1"; }
load() {
  file="$(mktemp)"
  trap 'rm -f "$file"' EXIT
  { printf 'select private.%s($registro$' "$1"; cat "$2"; printf '$registro$::jsonb) as imported;'; } > "$file"
  run "$file"
}
case "${1:-}" in
  query) run "$2" ;;
  import) load import_registry data/registro.json ;;
  translations)
    load import_translations data/traducciones.json
    load import_phrases data/traducciones.json
    printf 'select private.refresh_phrases();' > "$file"
    run "$file"
    ;;
  *) sed -n '2,5p' "$0"; exit 2 ;;
esac
