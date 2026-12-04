import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  ANCIEN_CHEMIN_JEU,
  CHEMIN_JEU,
  CHEMIN_JEU_NEXT,
  EN_TETES_JEU,
  EN_TETES_JEU_NEXT,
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
    // WebAssembly (moteur physique) seulement, jamais eval() en JavaScript.
    expect(csp).toContain("script-src 'self' 'wasm-unsafe-eval' ");
    expect(csp).not.toContain("'unsafe-eval'");
  });

  it("n'admet pour le prototype que les workers blob: en plus", () => {
    const csp = EN_TETES_JEU_NEXT["Content-Security-Policy"];
    expect(csp).toBe(
      EN_TETES_JEU["Content-Security-Policy"].replace(
        "worker-src 'self'",
        "worker-src 'self' blob:",
      ),
    );
    expect(csp).not.toMatch(/'unsafe-eval'|unsafe-inline/);
    expect(EN_TETES_JEU_NEXT["X-Robots-Tag"]).toBe(EN_TETES_JEU["X-Robots-Tag"]);
    expect(CHEMIN_JEU_NEXT).toBe("/praline/next");
  });

  it("n'est pas indexé", () => {
    expect(EN_TETES_JEU["X-Robots-Tag"]).toMatch(/^noindex/);
    const regles = reglesEnTetesJeu();
    expect(regles.map((r) => r.source)).toEqual([
      CHEMIN_JEU,
      `${CHEMIN_JEU}/:chemin*`,
      CHEMIN_JEU_NEXT,
      `${CHEMIN_JEU_NEXT}/:chemin*`,
    ]);
    for (const r of regles) {
      expect(r.headers).toContainEqual({
        key: "X-Robots-Tag",
        value: EN_TETES_JEU["X-Robots-Tag"],
      });
    }
    expect(reecrituresJeu()).toEqual([
      { source: CHEMIN_JEU, destination: `${CHEMIN_JEU}/index.html` },
      { source: CHEMIN_JEU_NEXT, destination: `${CHEMIN_JEU_NEXT}/index.html` },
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

  it("publie le prototype avec ses fichiers sous son propre chemin", () => {
    const html = readFileSync(join(process.cwd(), "public", CHEMIN_JEU_NEXT, "index.html"), "utf8");
    expect(html).toContain('<meta name="robots" content="noindex, nofollow">');
    expect(html).not.toMatch(/<style|style="|<script>(?!<\/script>)/);
    const liens = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
    expect(liens.length).toBeGreaterThan(0);
    for (const lien of liens) {
      expect(lien.startsWith(`${CHEMIN_JEU_NEXT}/`)).toBe(true);
      expect(existsSync(join(process.cwd(), "public", lien))).toBe(true);
    }
  });
});
