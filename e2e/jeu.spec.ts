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
