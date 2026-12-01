#!/bin/sh
# Construit le prototype du nouveau moteur de Gran Theft Praline (dépôt nic0lasm/Gran-Theft-Praline,
# dossier web-next/) pour le chemin du site et remplace public/praline/next/ par le résultat.
# Les tuiles 3D (environ 2 Go) n'en font pas partie : voir deploy/tuiles/.
# Usage : scripts/importer-jeu-praline-next.sh CHEMIN_DU_CLONE_GRAN_THEFT_PRALINE
# Le clone doit avoir les fichiers LFS de assets/geo/lyon-reel/ et de web-next/public/.
set -eu

SOURCE="${1:?Chemin du clone Gran-Theft-Praline attendu}"
BASE=/praline/next/
CIBLE="$(cd "$(dirname "$0")/.." && pwd)/public${BASE%/}"

for fichier in assets/geo/lyon-reel/bellecour/mnt.f32 assets/geo/lyon-reel/bellecour/sol.png \
  web-next/public/textures/ground/asphalt_02_diff.jpg; do
  if head -c 100 "$SOURCE/$fichier" | grep -q "git-lfs"; then
    echo "$fichier est un pointeur LFS : lancer git lfs pull dans $SOURCE." >&2
    exit 1
  fi
done

cd "$SOURCE/web-next"
npm ci
npx vite build --base="$BASE" --outDir dist-site --emptyOutDir
grep -q '<meta name="robots" content="noindex, nofollow">' dist-site/index.html
rm -rf "$CIBLE"
mkdir -p "$CIBLE"
cp -R dist-site/. "$CIBLE/"
rm -rf dist-site
echo "Prototype importé dans $CIBLE"
