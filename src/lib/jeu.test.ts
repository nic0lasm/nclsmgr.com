import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  ANCIEN_CHEMIN_JEU,
  CHEMIN_JEU,
  EN_TETES_JEU,
  redirectionsJeu,
  reglesEnTetesJeu,
  reecrituresJeu,
} from "./jeu";

const dossier = join(process.cwd(), "public", CHEMIN_JEU);

describe("jeu Gran Theft Praline", () => {
  it("garde une politique stricte, sans style ni script en ligne", () => {
    const csp = EN_TETES_JEU["Content-Security-Policy"];
    expect(csp).toContain("style-src 'self';");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).not.toContain("unsafe-inline");
    expect(csp).not.toContain("unsafe-eval");
  });

  it("n'est pas indexé", () => {
    expect(EN_TETES_JEU["X-Robots-Tag"]).toMatch(/^noindex/);
    const regles = reglesEnTetesJeu();
    expect(regles.map((r) => r.source)).toEqual([CHEMIN_JEU, `${CHEMIN_JEU}/:chemin*`]);
    for (const r of regles) {
      expect(r.headers).toContainEqual({
        key: "X-Robots-Tag",
        value: EN_TETES_JEU["X-Robots-Tag"],
      });
    }
    expect(reecrituresJeu()).toEqual([
      { source: CHEMIN_JEU, destination: `${CHEMIN_JEU}/index.html` },
    ]);
  });

  it("sert le jeu sur /praline et y redirige l'ancienne adresse", () => {
    expect(CHEMIN_JEU).toBe("/praline");
    expect(redirectionsJeu()).toEqual([
      { source: ANCIEN_CHEMIN_JEU, destination: CHEMIN_JEU, permanent: true },
      { source: `${ANCIEN_CHEMIN_JEU}/:chemin*`, destination: CHEMIN_JEU, permanent: true },
    ]);
  });

  it("publie une page sans style ni script en ligne, liée à des fichiers du même chemin", () => {
    const html = readFileSync(join(dossier, "index.html"), "utf8");
    expect(html).toContain('<meta name="robots" content="noindex, nofollow">');
    expect(html).not.toMatch(/<style|style="|<script>(?!<\/script>)/);
    const liens = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
    expect(liens.length).toBeGreaterThan(0);
    for (const lien of liens) {
      expect(lien.startsWith(`${CHEMIN_JEU}/`)).toBe(true);
      expect(existsSync(join(process.cwd(), "public", lien))).toBe(true);
    }
    expect(readdirSync(join(dossier, "assets")).some((f) => f.endsWith(".glb"))).toBe(true);
  });
});
