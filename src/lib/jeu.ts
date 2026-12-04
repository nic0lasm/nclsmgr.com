// Gran Theft Praline : jeu three.js statique (dépôt nic0lasm/Gran-Theft-Praline, dossier web/),
// publié sur une page non référencée : hors menu, hors sitemap, noindex.
// Fichiers dans public/praline/, importés par scripts/importer-jeu-praline.sh.
// Caddy pose les mêmes en-têtes sur le même chemin (deploy/Caddyfile).
// Pas de « server-only » ici : next.config.ts importe ce fichier.

/** Chemin public du jeu, sans barre finale. */
export const CHEMIN_JEU = "/praline";

/** Première adresse du jeu (jusqu'en décembre 2026), redirigée vers CHEMIN_JEU. */
export const ANCIEN_CHEMIN_JEU = "/jeu/praline-05235164";

/**
 * Le jeu est une page statique sans nonce : sa politique n'admet que ses propres fichiers
 * (scripts, feuille de style, modèle .glb), plus le script de mesure qu'injecte Cloudflare,
 * comme pour Frontfall. Aucun style en ligne : le jeu n'en utilise pas. 'wasm-unsafe-eval'
 * permet de compiler son moteur physique (Jolt, en WebAssembly) ; il n'autorise pas eval().
 * connect-src blob: : les modèles .glb (personnages, voitures) portent leurs textures dans le
 * fichier, que le chargeur lit par une URL blob:.
 */
export const EN_TETES_JEU = {
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' 'wasm-unsafe-eval' https://static.cloudflareinsights.com; style-src 'self'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' blob: https://cloudflareinsights.com; media-src 'self' blob:; worker-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests",
  "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet",
  "Referrer-Policy": "same-origin",
} as const;

/** Prototype du nouveau moteur (dossier web-next/ du dépôt), publié sous CHEMIN_JEU_NEXT. */
export const CHEMIN_JEU_NEXT = `${CHEMIN_JEU}/next`;

/**
 * Même politique que le jeu, plus les workers créés depuis une URL blob: : le décodeur des
 * textures KTX2 des tuiles 3D.
 */
export const EN_TETES_JEU_NEXT = {
  ...EN_TETES_JEU,
  "Content-Security-Policy": EN_TETES_JEU["Content-Security-Policy"].replace(
    "worker-src 'self'",
    "worker-src 'self' blob:",
  ),
} as const;

type EnTetes = Record<string, string>;

function liste(enTetes: EnTetes) {
  return Object.entries(enTetes).map(([key, value]) => ({ key, value }));
}

/**
 * Règles pour headers() de next.config.ts : la page et tous ses fichiers. Le prototype vient
 * après : pour un même en-tête, Next.js retient la dernière règle qui s'applique.
 */
export function reglesEnTetesJeu() {
  return [
    { source: CHEMIN_JEU, headers: liste({ ...EN_TETES_JEU, "Cache-Control": "no-cache" }) },
    { source: `${CHEMIN_JEU}/:chemin*`, headers: liste(EN_TETES_JEU) },
    {
      source: CHEMIN_JEU_NEXT,
      headers: liste({ ...EN_TETES_JEU_NEXT, "Cache-Control": "no-cache" }),
    },
    { source: `${CHEMIN_JEU_NEXT}/:chemin*`, headers: liste(EN_TETES_JEU_NEXT) },
  ];
}

/** L'ancienne adresse, page et fichiers, mène à la nouvelle (Caddy fait de même). */
export function redirectionsJeu() {
  return [
    { source: ANCIEN_CHEMIN_JEU, destination: CHEMIN_JEU, permanent: true },
    { source: `${ANCIEN_CHEMIN_JEU}/:chemin*`, destination: CHEMIN_JEU, permanent: true },
  ];
}

/** Next ne sert pas index.html pour un dossier de public/ : la page est réécrite vers lui. */
export function reecrituresJeu() {
  return [
    { source: CHEMIN_JEU, destination: `${CHEMIN_JEU}/index.html` },
    { source: CHEMIN_JEU_NEXT, destination: `${CHEMIN_JEU_NEXT}/index.html` },
  ];
}
