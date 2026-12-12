#!/bin/sh
# Construit Gran Theft Praline (dépôt nic0lasm/Gran-Theft-Praline, dossier web/) pour le chemin
# du site et remplace public/praline/ par le résultat, sauf le prototype public/praline/next/
# (scripts/importer-jeu-praline-next.sh).
# Usage : scripts/importer-jeu-praline.sh CHEMIN_DU_CLONE_GRAN_THEFT_PRALINE
# Le clone doit avoir le fichier LFS assets/geo/processed/rue-republique/rue-republique.glb.
set -eu

SOURCE="${1:?Chemin du clone Gran-Theft-Praline attendu}"
BASE=/praline/
CIBLE="$(cd "$(dirname "$0")/.." && pwd)/public${BASE%/}"

if head -c 100 "$SOURCE/assets/geo/processed/rue-republique/rue-republique.glb" | grep -q "git-lfs"; then
  echo "Le modèle .glb est un pointeur LFS : lancer git lfs pull dans $SOURCE." >&2
  exit 1
fi

cd "$SOURCE/web"
npm ci
npx vite build --base="$BASE" --outDir dist-site --emptyOutDir
# Page non référencée : noindex aussi dans le document, en plus de l'en-tête.
sed -i 's#<meta charset="utf-8">#<meta charset="utf-8">\n<meta name="robots" content="noindex, nofollow">#' dist-site/index.html
mkdir -p "$CIBLE"
find "$CIBLE" -mindepth 1 -maxdepth 1 ! -name next -exec rm -rf {} +
cp -R dist-site/. "$CIBLE/"
rm -rf dist-site
# Aucun modèle ni image ne doit être un pointeur LFS (fichier de quelques
# octets « version https://git-lfs… ») : le site servirait le pointeur.
POINTEURS="$(find "$CIBLE" -type f \( -name '*.glb' -o -name '*.ktx2' -o -name '*.png' -o -name '*.jpg' -o -name '*.ogg' \) -size -2k -exec grep -l '^version https://git-lfs' {} + || true)"
if [ -n "$POINTEURS" ]; then
  echo "Pointeurs LFS importés (lancer git lfs pull dans $SOURCE) :" >&2
  echo "$POINTEURS" >&2
  exit 1
fi
echo "Jeu importé dans $CIBLE"
