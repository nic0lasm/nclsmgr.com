// Vérifie les commits d'une plage, ou le titre et la description d'une PR, avec les règles
// de src/lib/messages.ts. Lancé par la CI (.github/workflows/messages.yml).
//
// Variables d'environnement (toutes facultatives) :
//   COMMITS_DEBUT, COMMITS_FIN  plage de commits (SHA complets) ; sans début, ou avec un
//                               début nul (première poussée), seul COMMITS_FIN est lu
//   AUTEUR_ID, AUTEUR_LOGIN     auteur de la PR : chaque commit de la plage doit avoir son
//                               adresse GitHub ou celle du propriétaire (PROPRIETAIRE_ID et
//                               PROPRIETAIRE_LOGIN), sinon le squash ajouterait un coauteur
//   TITRE_PR, DESCRIPTION_PR    titre et description de la PR
//
// Les valeurs ne passent jamais par un shell : git est appelé avec une liste d'arguments.
// Le journal ne reprend ni le texte des messages ni les adresses : il est public.
import { execFileSync } from "node:child_process";
import { chercherTraces, type Constat } from "../src/lib/messages.ts";

const SHA = /^[0-9a-f]{40}$/;
const SHA_NUL = /^0{40}$/;

function lireSha(nom: string): string | null {
  const valeur = process.env[nom]?.trim();
  if (!valeur) return null;
  if (!SHA.test(valeur)) {
    console.error(`${nom} doit être un SHA complet de 40 caractères hexadécimaux.`);
    process.exit(2);
  }
  return valeur;
}

type Commit = { sha: string; auteur: string; message: string };

function lireCommits(debut: string | null, fin: string): Commit[] {
  const plage = debut && !SHA_NUL.test(debut) ? [`${debut}..${fin}`] : ["-1", fin];
  // %x1e sépare les commits, %x1f le SHA, l'adresse de l'auteur et le message.
  const sortie = execFileSync("git", ["log", "--format=%H%x1f%ae%x1f%B%x1e", ...plage, "--"], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  return sortie
    .split("\x1e")
    .map((bloc) => bloc.replace(/^\n/, ""))
    .filter((bloc) => bloc.includes("\x1f"))
    .map((bloc) => {
      const [sha, auteur, message] = bloc.split("\x1f");
      return { sha, auteur, message };
    });
}

// Adresse sans réponse que GitHub attribue à un compte : « 123+login@users.noreply.github.com ».
function adresse(prefixe: string): string | null {
  const id = process.env[`${prefixe}_ID`]?.trim();
  const login = process.env[`${prefixe}_LOGIN`]?.trim();
  if (!id && !login) return null;
  if (!id || !/^\d+$/.test(id) || !login || !/^[\w.[\]-]+$/.test(login)) {
    console.error(`${prefixe}_ID (nombre) et ${prefixe}_LOGIN (identifiant GitHub) vont ensemble.`);
    process.exit(2);
  }
  return `${id}+${login}@users.noreply.github.com`.toLowerCase();
}

let refus = 0;
let verifies = 0;

function signaler(source: string, constats: Constat[]): void {
  verifies += 1;
  if (constats.length === 0) return;
  refus += constats.length;
  console.log(`${source} :`);
  for (const { ligne, motif } of constats) {
    console.log(`  ${ligne > 0 ? `ligne ${ligne}` : "en-tête"}, ${motif}`);
  }
}

// Auteurs admis pour les commits d'une PR : son auteur, et le propriétaire du dépôt
// (mise à jour de la branche d'une PR Dependabot, par exemple).
const auteurPr = adresse("AUTEUR");
const admis = auteurPr ? new Set([auteurPr, adresse("PROPRIETAIRE")]) : null;

const fin = lireSha("COMMITS_FIN");
if (fin) {
  for (const { sha, auteur, message } of lireCommits(lireSha("COMMITS_DEBUT"), fin)) {
    const constats = chercherTraces(message);
    if (admis && !admis.has(auteur.toLowerCase())) {
      constats.unshift({ ligne: 0, motif: "auteur inattendu" });
    }
    signaler(`Commit ${sha.slice(0, 12)}`, constats);
  }
}
if (process.env.TITRE_PR !== undefined) {
  signaler("Titre de la PR", chercherTraces(process.env.TITRE_PR));
}
if (process.env.DESCRIPTION_PR !== undefined) {
  signaler("Description de la PR", chercherTraces(process.env.DESCRIPTION_PR));
}

if (verifies === 0) {
  console.error("Rien à vérifier : COMMITS_FIN, TITRE_PR ou DESCRIPTION_PR attendu.");
  process.exit(2);
}
if (refus > 0) {
  console.log(`\n${refus} point(s) à corriger. Ce dépôt n'a qu'un auteur.`);
  process.exit(1);
}
console.log(`${verifies} message(s) vérifié(s), rien à signaler.`);
