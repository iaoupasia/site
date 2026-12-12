#!/usr/bin/env bash
# Audit de recuperation du travail prive Work du 11/12/2026.
# Usage dans un clone local de iaoupasia/site :
#   bash scripts/audit-work-bundle.sh /CHEMIN/p1-version-privee-2026-12-11.bundle
# AUCUN push, merge, checkout, ni deploiement. Rapport local exclusivement.
set -euo pipefail

if [[ $# -ne 1 || ! -f "$1" ]]; then
  echo "Usage : bash scripts/audit-work-bundle.sh /chemin/p1-version-privee-2026-12-11.bundle" >&2
  exit 2
fi
root="$(git rev-parse --show-toplevel)"
cd "$root"
bundle="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
base_ref="refs/heads/main"
import_ref="refs/remotes/work-recovery/p1-version-privee-2026-12-11"
audit_dir="$root/.work-private-audit"
mkdir -p "$audit_dir"
git rev-parse --verify "$base_ref^{commit}" >/dev/null || {
  echo "La branche main est absente : cloner iaoupasia/site et relancer." >&2
  exit 2
}
if ! git bundle verify "$bundle" >"$audit_dir/bundle-verification.txt" 2>&1; then
  echo "Le fichier ne peut pas etre valide comme Git bundle avec les objets actuellement disponibles." >&2
  echo "Voir .work-private-audit/bundle-verification.txt ; ne pas fusionner ni publier." >&2
  exit 1
fi
git bundle list-heads "$bundle" > "$audit_dir/bundle-heads.txt"
bundle_sha="$(awk '$2 == "refs/heads/p1-version-privee" { print $1; exit }' "$audit_dir/bundle-heads.txt")"
if [[ -z "$bundle_sha" ]]; then
  bundle_sha="$(awk '$2 == "refs/heads/p1-version-privee-2026-12-11" { print $1; exit }' "$audit_dir/bundle-heads.txt")"
fi
if [[ -z "$bundle_sha" ]]; then
  echo "Aucune branche p1-version-privee explicite dans le bundle. Examiner .work-private-audit/bundle-heads.txt." >&2
  echo "Ne choisir AUCUNE branche au hasard ni fusionner." >&2
  exit 1
fi
git fetch --no-tags "$bundle" "$bundle_sha:$import_ref"
git rev-parse --verify "$import_ref^{commit}" >"$audit_dir/imported-commit.txt"

git diff --name-status "$base_ref" "$import_ref" >"$audit_dir/diff-name-status.txt"
git diff --stat "$base_ref" "$import_ref" >"$audit_dir/diff-stat.txt"
git ls-tree -r --name-only "$base_ref" | LC_ALL=C sort >"$audit_dir/main-files.txt"
git ls-tree -r --name-only "$import_ref" | LC_ALL=C sort >"$audit_dir/work-files.txt"
comm -13 "$audit_dir/main-files.txt" "$audit_dir/work-files.txt" >"$audit_dir/files-only-in-work.txt"
comm -23 "$audit_dir/main-files.txt" "$audit_dir/work-files.txt" >"$audit_dir/files-only-in-main.txt"
git log --format="%h %s" "$base_ref..$import_ref" >"$audit_dir/commits-only-in-work.txt"

echo "Audit termine (SANS changer main ni les DNS/Stripe) :"
echo "  $audit_dir/diff-name-status.txt"
echo "  $audit_dir/files-only-in-work.txt"
echo "  $audit_dir/files-only-in-main.txt"
echo "  $audit_dir/commits-only-in-work.txt"
echo "ATTENTION : rapports et fichiers Work restent LOCAUX. Ne pas les commiter"
echo "dans le depot public, ne pas pousser la reference $import_ref."
