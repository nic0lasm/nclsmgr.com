// Relecture des messages de commit, titres et descriptions de PR : le dépôt n'a qu'un
// auteur, les messages ne portent pas de mention ajoutée automatiquement.

export type Constat = {
  ligne: number;
  motif: string;
};

const REGLES: ReadonlyArray<{ motif: string; expression: RegExp }> = [
  { motif: "coauteur déclaré", expression: /^\s*co-authored-by\s*:/i },
  // Le « > » ou la balise en début de ligne laisse passer les notes de version citées.
  {
    motif: "pied de page généré",
    expression: /^[^\p{L}\p{N}<>]*generated\s+(?:by|with)\b/iu,
  },
  { motif: "lien de session", expression: /^\s*(?:[a-z0-9]+-)*session(?:-[a-z0-9]+)*:\s*\S/i },
  { motif: "ligne de demandeur", expression: /^[\s*_]*requested\s+by\b/i },
  { motif: "commentaire d'attribution", expression: /<!--[^>]*attribution/i },
];

// Seuls le numéro de ligne et le motif sont rendus : les journaux de la CI sont publics.
export function chercherTraces(texte: string): Constat[] {
  const constats: Constat[] = [];
  texte.split(/\r?\n/).forEach((contenu, index) => {
    const regle = REGLES.find(({ expression }) => expression.test(contenu));
    if (regle) constats.push({ ligne: index + 1, motif: regle.motif });
  });
  return constats;
}
