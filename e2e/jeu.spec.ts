import { expect, test } from "@playwright/test";
import { ANCIEN_CHEMIN_JEU, CHEMIN_JEU } from "../src/lib/jeu";

// Page non référencée du jeu Gran Theft Praline : servie telle quelle depuis public/praline/.
test("le jeu se charge sous une CSP stricte, sans être indexable", async ({ page }) => {
  // (le décor a grandi : Vieux Lyon, pentes et plateau ; avec le rendu logiciel de la CI le
  // chargement frôlait les 30 s par défaut, comme pour les autres tests du jeu ci-dessous)
  test.setTimeout(120_000);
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
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 90_000 });
  expect(violations).toEqual([]);
});

// Régression du 6 décembre 2026 : le héros courait sur place sans jamais quitter son point de
// départ. On lance une partie, on tient la touche d'avancée et on fait tourner la logique du jeu
// image par image, sans rendu (le rendu logiciel de la CI est trop lent pour en dépendre).
test("le héros avance quand on tient la touche d'avancée", async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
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

// Régression du 12 décembre 2026 : mort, le héros revenait à l'hôpital, mais sa porte donnait
// dans une cour fermée (la ville avait bougé depuis) et il fallait recharger le jeu. Aucun des
// endroits où le jeu pose le héros (départ, hôpital, commissariat, chaque porte, traboules,
// métro, fleuve, missions) ne doit être coupé des rues ; mort puis arrêté, il doit ressortir sur
// un trottoir relié aux rues ; et la garde du jeu doit le sortir d'une cour où il serait enfermé.
test("le héros n'est jamais posé dans une cour fermée", async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Point = { what: string; x: number; z: number; ok: boolean };
    type Grille = {
      reach: Uint8Array;
      cells: Uint8Array;
      w: number;
      ix(x: number): number;
      iz(z: number): number;
      cx(i: number): number;
      cz(i: number): number;
      reachable(x: number, z: number): boolean;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      wasted(): void;
      busted(): void;
      hud: { fade(d: number, f?: () => void): void };
      police: { setWanted(n: number): void };
      player: { x: number; z: number; y: number; health: number };
      safeGround: { audit(): Point[]; hopOut(x: number, z: number): boolean };
      world: { grid: Grille };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    jeu.newGame(false);
    for (let i = 0; i < 30; i++) jeu.update(1 / 30);
    const coupes = jeu.safeGround
      .audit()
      .filter((p) => !p.ok)
      .map((p) => p.what);
    // Les fondus et les 3,5 s avant de réapparaître : tout de suite.
    jeu.hud.fade = (_d, f) => f?.();
    const attente = window.setTimeout;
    const aussitot = (f: () => void) => {
      (window as unknown as { setTimeout: unknown }).setTimeout = (g: () => void, ms: number) =>
        ms >= 1000 ? (g(), 0) : attente(g, ms);
      try {
        f();
      } finally {
        window.setTimeout = attente;
      }
    };
    const g = jeu.world.grid;
    const pl = jeu.player;
    jeu.player.health = 0;
    aussitot(() => jeu.wasted());
    for (let i = 0; i < 10; i++) jeu.update(1 / 30);
    const hopital = g.reachable(pl.x, pl.z);
    jeu.police.setWanted(2);
    aussitot(() => jeu.busted());
    for (let i = 0; i < 10; i++) jeu.update(1 / 30);
    const commissariat = g.reachable(pl.x, pl.z);
    jeu.police.setWanted(0);
    // Une case libre coupée des rues (une cour fermée), et trois secondes à y attendre.
    let cour = -1;
    for (let i = 0; i < g.cells.length && cour < 0; i += 13) {
      if (g.cells[i] !== 0 || g.reach[i] || g.cells[i + 1] !== 0 || g.cells[i - 1] !== 0) continue;
      // (pas derrière un simple muret qu'il enjamberait : là, il ressort seul)
      if (!jeu.safeGround.hopOut(g.cx(i % g.w), g.cz(Math.floor(i / g.w)))) cour = i;
    }
    let sorti = true;
    if (cour >= 0) {
      pl.x = g.cx(cour % g.w);
      pl.z = g.cz(Math.floor(cour / g.w));
      pl.y = 0;
      for (let i = 0; i < 90; i++) jeu.update(1 / 30);
      sorti = g.reachable(pl.x, pl.z);
    }
    return { coupes, hopital, commissariat, cour: cour >= 0, sorti };
  });
  expect(essai.coupes).toEqual([]);
  expect(essai.hopital).toBe(true);
  expect(essai.commissariat).toBe(true);
  expect(essai.sorti).toBe(true);
});

// Depuis le 8 décembre 2026, les voitures proches du joueur roulent dans le moteur physique, sur
// quatre roues. On monte dans une berline posée sur une rue droite et on accélère trois secondes :
// elle doit rouler sur ses roues, rester droite et avoir pris de la vitesse. Ensuite le héros vole
// une voiture à son conducteur (marche jusqu'à la portière, l'arrache, s'assoit). Puis un scooter
// lancé dans un mur doit faire passer son pilote par-dessus le guidon.
test("la voiture roule sur ses quatre roues quand on accélère", async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Voiture = {
      x: number;
      z: number;
      speed: number;
      dyn: unknown;
      upY?: number;
      isBoat?: boolean;
      driver?: unknown;
    };
    type Passant = { x: number; z: number; inVehicle: unknown };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      input: { down: Set<string> };
      vehicles: Voiture[];
      peds: { list: Passant[] };
      player: {
        x: number;
        z: number;
        vehicle: unknown;
        rag: unknown;
        enterVehicle(v: Voiture): void;
        boardVehicle(v: Voiture): void;
        exitVehicle(force: boolean): void;
      };
      bodies: { ready: boolean; broken?: boolean };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    jeu.newGame(false);
    const pause = () => new Promise((r) => setTimeout(r, 0));
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      await pause();
    }
    const Modele = jeu.vehicles.find((v) => !v.isBoat)!.constructor as new (
      type: string,
      x: number,
      z: number,
      cap: number,
    ) => Voiture;
    // Une rue droite et dégagée sur 250 m vers le nord (x = 14,5).
    const v = new Modele("berline", 14.5, -377.5, 0);
    jeu.addVehicle(v);
    jeu.player.x = 12;
    jeu.player.z = -377.5;
    jeu.player.enterVehicle(v);
    for (let i = 0; i < 20; i++) jeu.update(1 / 30);
    const { x, z } = v;
    jeu.input.down.add("KeyW");
    for (let i = 0; i < 90; i++) jeu.update(1 / 30);
    jeu.input.down.delete("KeyW");
    const voiture = {
      surRoues: !!v.dyn,
      auVolant: jeu.player.vehicle === v,
      metres: Math.hypot(v.x - x, v.z - z),
      kmh: v.speed * 3.6,
      debout: v.upY ?? 0,
    };
    // Vol à la portière : le conducteur est arraché de son siège, le héros prend le volant.
    jeu.player.exitVehicle(true);
    const c = new Modele("berline", 14.5, -300, 0);
    jeu.addVehicle(c);
    const Humain = jeu.peds.list[0]!.constructor as new (j: Jeu, x: number, z: number) => Passant;
    const d = new Humain(jeu, 14.5, -300);
    jeu.peds.list.push(d);
    d.inVehicle = c;
    c.driver = d;
    jeu.player.x = 17;
    jeu.player.z = -300.5;
    jeu.player.boardVehicle(c);
    for (let i = 0; i < 150 && jeu.player.vehicle !== c; i++) jeu.update(1 / 30);
    const vol = {
      voleAuVolant: jeu.player.vehicle === c,
      conducteurDehors: !d.inVehicle && Math.hypot(d.x - c.x, d.z - c.z) > 1.2,
    };
    // Plein gaz en scooter dans le mur au bout de la même rue : le pilote passe par-dessus le guidon.
    jeu.player.exitVehicle(true);
    const s = new Modele("scooter", 14.5, 0, 0);
    jeu.addVehicle(s);
    jeu.player.x = 13;
    jeu.player.z = 0;
    jeu.player.enterVehicle(s);
    jeu.input.down.add("KeyW");
    let ejecte = false;
    for (let i = 0; i < 360 && !ejecte; i++) {
      jeu.update(1 / 30);
      ejecte = !jeu.player.vehicle;
    }
    jeu.input.down.delete("KeyW");
    return { ...voiture, ...vol, ejecte, auSol: !!jeu.player.rag };
  });
  expect(essai.surRoues).toBe(true);
  expect(essai.auVolant).toBe(true);
  expect(essai.metres).toBeGreaterThan(15);
  expect(essai.kmh).toBeGreaterThan(40);
  expect(essai.debout).toBeGreaterThan(0.9);
  expect(essai.voleAuVolant).toBe(true);
  expect(essai.conducteurDehors).toBe(true);
  expect(essai.ejecte).toBe(true);
  expect(essai.auSol).toBe(true);
});

// Régression du 6 décembre 2026 : le jeu gelait au bout d'une minute. Le moteur physique libérait
// les réglages partagés des corps qui tombent dès que le premier était relâché ; le suivant lisait
// de la mémoire libérée et le moteur mourait, arrêtant la boucle du jeu. On joue ici une minute de
// jeu (logique seule, sans rendu) en faisant tomber un passant chaque seconde : toutes les chutes
// doivent passer par le moteur physique, sans erreur, et la mémoire doit garder de la marge.
test("le jeu tient la durée : une minute de chutes sans erreur ni mémoire à bout", async ({
  page,
}) => {
  test.setTimeout(300_000);
  const erreurs: string[] = [];
  page.on("console", (msg) => {
    const texte = msg.text();
    if (msg.type() === "error" && !/Failed to load resource/i.test(texte))
      erreurs.push(texte.slice(0, 200));
    if (msg.type() === "warning" && /^ragdoll/.test(texte)) erreurs.push(texte.slice(0, 200));
  });
  page.on("pageerror", (e) => erreurs.push(e.message));
  await page.goto(CHEMIN_JEU);
  // Sur les machines d’intégration, deux parties qui chargent en même temps peuvent dépasser la minute.
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const bilan = await page.evaluate(async () => {
    type Pieton = {
      x: number;
      z: number;
      rag: unknown;
      fly: unknown;
      dead: boolean;
      removed?: boolean;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      input: { down: Set<string> };
      cam: { yaw: number };
      player: { x: number; z: number };
      peds: { list: Pieton[] };
      bodies: { ready: boolean; broken?: boolean; jolt?: { sGetFreeMemory(): number } };
      errors?: Map<string, number>;
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    const memoire = () =>
      (performance as unknown as { memory?: { usedJSHeapSize: number; jsHeapSizeLimit: number } })
        .memory;
    jeu.renderer.setAnimationLoop(null);
    jeu.newGame(false);
    const pause = () => new Promise((r) => setTimeout(r, 0));
    // Le moteur physique se charge à part, quelques secondes après le début de la partie.
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      await pause();
    }
    const vus = new Set<unknown>();
    const tombes = new Set<unknown>();
    // Une chute commencée pendant l'attente du moteur (un passant renversé par la circulation) est
    // restée aux corps simples : elle n'est pas comptée.
    const avant = new Set<unknown>(jeu.peds.list.map((q) => q.rag).filter(Boolean));
    let lances = 0;
    let picMemoire = 0;
    jeu.input.down.add("KeyW");
    for (let i = 0; i < 60 * 30; i++) {
      if (i % 30 === 0) {
        const p = jeu.player;
        let cible: Pieton | null = null;
        let d0 = Infinity;
        for (const q of jeu.peds.list) {
          if (q.rag || q.fly || q.dead || q.removed) continue;
          const d = Math.hypot(q.x - p.x, q.z - p.z);
          if (d < d0) {
            d0 = d;
            cible = q;
          }
        }
        if (cible) {
          const a = (i / 30) * 2.4;
          cible.fly = { vx: Math.cos(a) * 6, vz: Math.sin(a) * 6, vy: 2, spin: 3 };
          if (i % 90 === 0) cible.dead = true;
          lances++;
        }
      }
      jeu.cam.yaw += 0.003;
      jeu.update(1 / 30);
      for (const q of jeu.peds.list) {
        if (!q.rag || avant.has(q.rag)) continue;
        tombes.add(q.rag);
        if ((q.rag as { physical?: boolean }).physical) vus.add(q.rag);
      }
      if (i % 60 === 0) {
        picMemoire = Math.max(picMemoire, memoire()?.usedJSHeapSize ?? 0);
        await pause();
      }
    }
    jeu.input.down.delete("KeyW");
    return {
      pret: jeu.bodies.ready,
      casse: !!jeu.bodies.broken,
      lances,
      tombes: tombes.size,
      physiques: vus.size,
      libreMo: jeu.bodies.jolt ? jeu.bodies.jolt.sGetFreeMemory() / 1e6 : 0,
      erreursBoucle: jeu.errors ? [...jeu.errors.keys()] : [],
      picMemoire,
      limiteMemoire: memoire()?.jsHeapSizeLimit ?? 0,
    };
  });
  expect(bilan.casse).toBe(false);
  expect(bilan.pret).toBe(true);
  expect(bilan.erreursBoucle).toEqual([]);
  expect(erreurs).toEqual([]);
  // Chaque chute est passée par le moteur physique (avant le correctif : 4 sur 29, les autres
  // retombaient sur les corps simples).
  expect(bilan.tombes).toBeGreaterThan(40);
  expect(bilan.physiques).toBe(bilan.tombes);
  // Le tas du moteur (128 Mo fixes) ne se remplit pas.
  expect(bilan.libreMo).toBeGreaterThan(64);
  // La mémoire du script garde un quart de marge sous la limite du navigateur.
  if (bilan.limiteMemoire) expect(bilan.picMemoire).toBeLessThan(bilan.limiteMemoire * 0.75);
});

// Régression du 14 décembre 2026 : des images entièrement noires en jouant. Le jeu dessine en
// demi-flottants (65 504 au plus) ; un reflet du soleil vu en rasant sur une carrosserie, une vitre
// ou du chrome dépassait cette limite (infini, puis NaN), et le halo lumineux étalait ce seul
// pixel sur tout l'écran, noir. On passe en qualité ultra (toute la chaîne d'après-rendu), on pose
// devant la caméra un point infini puis un point NaN : l'image doit garder sa lumière ; puis un
// plan chromé éclairé en rasant, vu dans l'axe du reflet : la scène ne doit contenir ni infini ni
// NaN. (Le code de page est en JavaScript : il manipule les objets three.js du jeu.)
const ESSAI_IMAGES_NOIRES = `(async () => {
  const g = window.__gtp, THREE = window.__THREE, R = g.renderer, gl = R.getContext();
  R.setAnimationLoop(null);
  g.newGame(false);
  g.gfx.software = false;
  g.gfx.setQuality('ultra');
  const Y = [0.2126, 0.7152, 0.0722];
  const scan = (rt) => {
    const buf = new Uint16Array(rt.width * rt.height * 4);
    R.readRenderTargetPixels(rt, 0, 0, rt.width, rt.height, buf);
    let mauvais = 0;
    for (let i = 0; i < buf.length; i += 4) for (let c = 0; c < 3; c++) if ((buf[i + c] & 0x7c00) === 0x7c00) mauvais++;
    return mauvais;
  };
  const ecran = () => {
    const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, px = new Uint8Array(w * h * 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
    let s = 0;
    for (let i = 0; i < px.length; i += 4) s += (Y[0] * px[i] + Y[1] * px[i + 1] + Y[2] * px[i + 2]) / 255;
    return s / (w * h);
  };
  const scene = g.gfx.composer.passes[0], rendu = scene.render;
  let lu = -1;
  scene.render = function (r, wb, rb, dt, m) { const x = rendu.call(this, r, wb, rb, dt, m); lu = scan(rb); return x; };
  const image = (avant) => { g.update(1 / 30); if (avant) avant(); g.gfx.render(1 / 30, g.sky.night, false); return ecran(); };
  const pause = () => new Promise((r) => setTimeout(r, 0));
  for (let i = 0; i < 6; i++) { image(); await pause(); }
  const reference = image();
  const points = {};
  for (const mode of ['infini', 'nan']) {
    const col = mode === 'infini' ? 'vec4(vec3(1e30 / (uZero + 1e-30) * 1e9), 1.0)' : 'vec4(vec3(sqrt(uZero - 1.0)), 1.0)';
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 0.012), new THREE.ShaderMaterial({
      uniforms: { uZero: { value: 0 } },
      vertexShader: 'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform float uZero; void main(){ gl_FragColor = ' + col + '; }',
    }));
    m.frustumCulled = false;
    g.scene.add(m);
    const devant = () => {
      const cam = g.camera;
      m.position.copy(cam.position).add(new THREE.Vector3(0.03, 0.02, -1).applyQuaternion(cam.quaternion));
      m.quaternion.copy(cam.quaternion);
      m.updateMatrixWorld(true);
    };
    let l = 0;
    for (let i = 0; i < 3; i++) { l = image(devant); await pause(); }
    points[mode] = l;
    g.scene.remove(m);
    for (let i = 0; i < 2; i++) image();
  }
  // Le reflet : le soleil à 85° de la normale d'un plan chromé, la caméra dans l'axe du reflet.
  const cam = g.camera, soleil = g.sky.uniforms.sunDir.value.clone().normalize();
  const cote = new THREE.Vector3(0, 1, 0).cross(soleil).normalize();
  const a = (85 * Math.PI) / 180;
  const N = soleil.clone().multiplyScalar(Math.cos(a)).addScaledVector(cote, Math.sin(a)).normalize();
  const plan = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.05, metalness: 1 }));
  const c = new THREE.Vector3(g.player.x, 70, g.player.z);
  plan.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), N);
  plan.position.copy(c);
  g.scene.add(plan);
  plan.updateMatrixWorld(true);
  const reflet = soleil.clone().negate().addScaledVector(N, 2 * soleil.dot(N)).normalize();
  let infinisReflet = 0;
  for (let i = 0; i < 5; i++) {
    image(() => {
      cam.position.copy(c).addScaledVector(reflet, 40);
      cam.fov = 4; cam.updateProjectionMatrix();
      cam.lookAt(c); cam.updateMatrixWorld(true);
    });
    if (i >= 2) infinisReflet += lu;
    await pause();
  }
  return { reference, points, infinisReflet };
})()`;

test.describe("images du jeu", () => {
  // Ce test dessine vraiment (rendu logiciel) : le Chromium complet, dont le processus tient la
  // mémoire d'un jeu en 3D, quand le navigateur sans interface allégé plante au bout de quelques
  // images.
  test.use({
    channel: "chromium",
    launchOptions: {
      args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
    },
  });

  test("aucune image noire : un point trop lumineux ne noircit pas l'écran", async ({ page }) => {
    test.setTimeout(300_000);
    await page.setViewportSize({ width: 400, height: 225 });
    await page.goto(CHEMIN_JEU);
    await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
    const essai = (await page.evaluate(ESSAI_IMAGES_NOIRES)) as {
      reference: number;
      points: { infini: number; nan: number };
      infinisReflet: number;
    };
    // Une image de jour, pas noire.
    expect(essai.reference).toBeGreaterThan(0.08);
    // Avant le correctif : 0 (écran entièrement noir) dans les deux cas.
    expect(essai.points.infini).toBeGreaterThan(essai.reference * 0.6);
    expect(essai.points.nan).toBeGreaterThan(essai.reference * 0.6);
    // Avant le correctif : des milliers de valeurs infinies ou NaN.
    expect(essai.infinisReflet).toBe(0);
  });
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
