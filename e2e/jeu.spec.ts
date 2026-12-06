import { expect, test } from "@playwright/test";
import { ANCIEN_CHEMIN_JEU, CHEMIN_JEU } from "../src/lib/jeu";

// Page non référencée du jeu Gran Theft Praline : servie telle quelle depuis public/praline/.
test("le jeu se charge sous une CSP stricte, sans être indexable", async ({ page }) => {
  const violations: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error" && /Content Security Policy/i.test(msg.text())) {
      violations.push(msg.text());
    }
  });

  const res = await page.goto(CHEMIN_JEU);
  expect(res?.status()).toBe(200);
  const entetes = res?.headers() ?? {};
  expect(entetes["x-robots-tag"]).toContain("noindex");
  expect(entetes["content-security-policy"]).toContain("script-src 'self'");
  expect(entetes["content-security-policy"]).not.toContain("unsafe-inline");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page).toHaveTitle("Gran Theft Praline");

  // Le chargement du décor (GLB) se termine par l'écran titre.
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 30_000 });
  expect(violations).toEqual([]);
});

// Régression du 6 décembre 2026 : le héros courait sur place sans jamais quitter son point de
// départ. On lance une partie, on tient la touche d'avancée et on fait tourner la logique du jeu
// image par image, sans rendu (le rendu logiciel de la CI est trop lent pour en dépendre).
test("le héros avance quand on tient la touche d'avancée", async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 60_000 });
  const parcours = await page.evaluate(() => {
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      state: string;
      input: { down: Set<string> };
      player: { x: number; z: number };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    jeu.newGame(false);
    const { x, z } = jeu.player;
    jeu.input.down.add("KeyW");
    for (let i = 0; i < 60; i++) jeu.update(1 / 30);
    jeu.input.down.delete("KeyW");
    return { etat: jeu.state, metres: Math.hypot(jeu.player.x - x, jeu.player.z - z) };
  });
  expect(parcours.etat).toBe("play");
  // Deux secondes de marche : plusieurs mètres parcourus.
  expect(parcours.metres).toBeGreaterThan(3);
});

test("le jeu n'apparaît ni dans le plan du site ni dans robots.txt", async ({ request }) => {
  for (const chemin of ["/sitemap.xml", "/robots.txt"]) {
    const texte = await (await request.get(chemin)).text();
    expect(texte).not.toContain(CHEMIN_JEU);
    expect(texte).not.toContain("/jeu");
  }
});

test("l'ancienne adresse du jeu mène à la nouvelle", async ({ request }) => {
  for (const chemin of [ANCIEN_CHEMIN_JEU, `${ANCIEN_CHEMIN_JEU}/assets/index.js`]) {
    const res = await request.get(chemin, { maxRedirects: 0 });
    expect(res.status()).toBe(308);
    expect(new URL(res.headers()["location"], "http://x").pathname).toBe(CHEMIN_JEU);
  }
});
