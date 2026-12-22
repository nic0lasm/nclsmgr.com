import { expect, test } from "@playwright/test";
import { ANCIEN_CHEMIN_JEU, CHEMIN_JEU } from "../src/lib/jeu";

// Le jeu suit le vrai calendrier : un matin de décembre, la nuit rejouée au chargement laisse du
// givre, voire du verglas, sous les roues et les pieds, et la météo d'hiver peut faire neiger. Les
// essais de physique mesurent le sol sec : le sol est tenu hors gel (air libre) et sans neige, sauf
// dans les essais du gel et de la neige qui les relâchent (set(null)).
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    type Gel = { set(o: Record<string, number> | null): void };
    const t = setInterval(() => {
      const jeu = (window as unknown as { __gtp?: { frost?: Gel; snow?: Gel } }).__gtp;
      if (!jeu?.frost) return;
      clearInterval(t);
      jeu.frost.set({ road: 6, film: 0, pud: 0, rime: 0 });
      jeu.snow?.set({
        fall: 0,
        pave: 0,
        grass: 0,
        road: 0,
        wear: 0,
        trod: 0,
        roof: 0,
        tree: 0,
        car: 0,
      });
    }, 20);
    setTimeout(() => clearInterval(t), 600_000);
  });
});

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
// un trottoir relié aux rues (relâché après la garde à vue, ou à la sortie du tribunal) ; et la garde du jeu doit le sortir d'une cour où il serait enfermé.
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
      // Depuis le 15 décembre 2026, l'arrestation mène à une garde à vue jouée au commissariat.
      custody?: {
        C: { ph: string; adj: number } | null;
        conclude(): void;
        court(): void;
      };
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
    let commissariat = true;
    const gav = jeu.custody;
    if (gav?.C) {
      // Relâché à l'issue de la garde à vue : devant la porte du commissariat.
      gav.C.ph = "hearing";
      gav.C.adj = -200;
      aussitot(() => gav.conclude());
      for (let i = 0; i < 10; i++) jeu.update(1 / 30);
      commissariat = !gav.C && g.reachable(pl.x, pl.z);
      // Déféré et jugé : à la sortie du tribunal.
      jeu.police.setWanted(3);
      aussitot(() => jeu.busted());
      for (let i = 0; i < 10; i++) jeu.update(1 / 30);
      const C = gav.C;
      if (C) {
        C.ph = "hearing";
        C.adj = 200;
        aussitot(() => gav.conclude());
        for (let i = 0; i < 10; i++) jeu.update(1 / 30);
      }
      if (gav.C) aussitot(() => gav.court());
      for (let i = 0; i < 10; i++) jeu.update(1 / 30);
      commissariat = commissariat && !gav.C && g.reachable(pl.x, pl.z);
    } else commissariat = g.reachable(pl.x, pl.z);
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

// Physique des deux-roues (15 décembre 2026). Une moto tourne en se penchant : à 90 km/h, le
// guidon braqué à fond ne la fait plus pivoter sur place (elle tournait de plus de 5 rad/s), le
// virage tient dans ce que l'inclinaison permet. Lancée dans le flanc d'une voiture garée, elle
// ne la traverse plus et son pilote passe par-dessus.
test("la moto tourne en se penchant et ne traverse pas une voiture", async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Engin = {
      x: number;
      z: number;
      heading: number;
      speed: number;
      isBoat?: boolean;
      driver?: unknown;
      bikeLean?: number;
      dyn?: unknown;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Engin): void;
      removeVehicle(v: Engin): void;
      input: { down: Set<string> };
      vehicles: Engin[];
      player: {
        x: number;
        z: number;
        vehicle: unknown;
        rag: unknown;
        getup?: unknown;
        dead?: boolean;
        enterVehicle(v: Engin): void;
        exitVehicle(force: boolean): void;
      };
      bodies: { ready: boolean; broken?: boolean };
      peds: { list: { x: number; z: number; inVehicle?: unknown }[] };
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
    ) => Engin;
    // Une rue droite vers l'ouest (x décroissant), dégagée sur 230 m.
    const X = 231.5,
      Z = -104.4,
      CAP = (3 * Math.PI) / 2;
    // La rue gardée vide à chaque image : ni voiture débouchant d'une rue voisine, ni passant
    // (garde : seuls la moto du héros et l'obstacle voulu y restent).
    const garder = new Set<Engin>();
    const degager = () => {
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && !garder.has(v) && Math.abs(v.z - Z) < 7 && v.x < X + 10 && v.x > X - 240)
          jeu.removeVehicle(v);
      for (const p of jeu.peds.list)
        if (!p.inVehicle && Math.abs(p.z - Z) < 7 && p.x < X + 10 && p.x > X - 240) p.z += 30;
    };
    const pas = (n: number, fin?: () => boolean) => {
      for (let i = 0; i < n; i++) {
        degager();
        jeu.update(1 / 30);
        if (fin && fin()) return;
      }
    };
    // Ce qui pourrait retenir la moto, rendu avec le résultat si l'essai échoue.
    const etat = (m: Engin) => ({
      x: Math.round(m.x),
      pilote: m.driver === "player",
      dyn: !!m.dyn,
      sur: !!jeu.player.vehicle,
      rag: !!jeu.player.rag,
      relève: !!jeu.player.getup,
      mort: !!jeu.player.dead,
    });
    const monter = (type: string) => {
      if (jeu.player.vehicle) jeu.player.exitVehicle(true);
      for (let i = 0; i < 300 && (jeu.player.rag || jeu.player.getup || jeu.player.dead); i++)
        jeu.update(1 / 30);
      garder.clear();
      degager();
      const m = new Modele(type, X, Z, CAP);
      garder.add(m);
      jeu.addVehicle(m);
      jeu.player.x = X;
      jeu.player.z = Z - 1.5;
      jeu.player.enterVehicle(m);
      for (let i = 0; i < 300 && m.driver !== "player"; i++) jeu.update(1 / 30);
      return m;
    };
    const moto = monter("moto");
    const avant = etat(moto);
    jeu.input.down.add("KeyW");
    pas(75);
    const kmh = moto.speed * 3.6;
    const lancee = etat(moto);
    // Guidon à fond à gauche pendant une seconde.
    jeu.input.down.add("KeyA");
    const h0 = moto.heading;
    let penche = 0;
    for (let i = 0; i < 30; i++) {
      pas(1);
      penche = Math.max(penche, Math.abs(moto.bikeLean ?? 0));
    }
    jeu.input.down.clear();
    const tourne = Math.abs(((moto.heading - h0 + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
    // Plein gaz dans le flanc d'une berline garée en travers de la rue, 90 m plus loin.
    const m2 = monter("moto");
    const voiture = new Modele("berline", X - 90, Z, 0);
    garder.add(voiture);
    jeu.addVehicle(voiture);
    jeu.input.down.add("KeyW");
    let ejecte = false;
    pas(300, () => (ejecte = !jeu.player.vehicle));
    jeu.input.down.clear();
    return { kmh, penche, tourne, ejecte, devant: m2.x > voiture.x - 2.5, avant, lancee };
  });
  expect(essai.kmh, JSON.stringify({ avant: essai.avant, lancee: essai.lancee })).toBeGreaterThan(
    70,
  );
  expect(essai.penche).toBeGreaterThan(0.4);
  expect(essai.tourne).toBeLessThan(0.9);
  expect(essai.tourne).toBeGreaterThan(0.1);
  expect(essai.ejecte).toBe(true);
  expect(essai.devant).toBe(true);
});

// Chocs de voitures (15 décembre 2026). Lancée dans un mur à plus de 70 km/h, une berline se
// plie à l'avant (la zone d'écrasement recule de plus de 30 cm ; elle restait intacte, le choc
// tombant dans le délai ouvert par un premier effleurement), ne rebondit pas de plusieurs mètres,
// et si le conducteur passe par le pare-brise, celui-ci est percé.
test("une voiture lancée dans un mur se plie à l'avant", async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Voiture = {
      x: number;
      z: number;
      speed: number;
      health: number;
      isBoat?: boolean;
      driver?: unknown;
      crushF?: { d: number } | null;
      screenGone?: boolean;
      stalled?: boolean;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      input: { down: Set<string> };
      vehicles: Voiture[];
      player: {
        x: number;
        z: number;
        vehicle: unknown;
        enterVehicle(v: Voiture): void;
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
    // La même rue droite vers l'ouest : un immeuble la ferme vers x = 0,75.
    const X = 95,
      Z = -104.4;
    const degager = (sauf: Voiture | null) => {
      for (const v of [...jeu.vehicles])
        if (v !== sauf && !v.isBoat && Math.abs(v.z - Z) < 9 && v.x < X + 10 && v.x > -5)
          jeu.removeVehicle(v);
    };
    degager(null);
    const v = new Modele("berline", X, Z, (3 * Math.PI) / 2);
    jeu.addVehicle(v);
    jeu.player.x = X;
    jeu.player.z = Z - 1.5;
    jeu.player.enterVehicle(v);
    for (let i = 0; i < 300 && v.driver !== "player"; i++) jeu.update(1 / 30);
    const sante = v.health;
    jeu.input.down.add("KeyW");
    let kmh = 0,
      xChoc = 0,
      i = 0,
      cale = false;
    // (jusqu'à l'arrêt contre le mur : un réverbère plié en route compte aussi.
    // Z tenu après le choc lance le démarreur, qui peut faire repartir le
    // moteur avant l'arrêt : le calage se relève à chaque pas.)
    for (; i < 450 && !(kmh > 50 && v.speed < 2.5); i++) {
      // (la rue reste vide : un bus engagé entre-temps prenait le choc à la place du mur)
      degager(v);
      jeu.update(1 / 30);
      kmh = Math.max(kmh, v.speed * 3.6);
      xChoc = v.x;
      cale = cale || !!v.stalled;
    }
    jeu.input.down.clear();
    for (let j = 0; j < 90; j++) jeu.update(1 / 30);
    return {
      kmh,
      pli: v.crushF ? v.crushF.d : 0,
      rebond: v.x - xChoc,
      abimee: v.health < sante - 200,
      ejecte: jeu.player.vehicle !== v,
      perce: !!v.screenGone,
      cale: cale || !!v.stalled,
    };
  });
  expect(essai.kmh).toBeGreaterThan(70);
  expect(essai.pli).toBeGreaterThan(0.3);
  // (plié de 40 cm et plus, le moteur a calé)
  if (essai.pli >= 0.4) expect(essai.cale).toBe(true);
  expect(essai.rebond).toBeLessThan(1.5);
  expect(essai.abimee).toBe(true);
  if (essai.ejecte) expect(essai.perce).toBe(true);
});

// Tôle pliée (17 décembre 2026). Une voiture écrasée touche le monde avec sa carrosserie pliée,
// plus avec la boîte d'une voiture neuve : lancée à 75 km/h dans le même mur, la berline vient y
// poser son avant plié (il restait 40 à 50 cm d'air entre la tôle et le mur). La bordure prise de
// face juste avant ne la fait plus décoller (elle partait à 3 à 4 m/s vers le haut, le mur la
// relançait et elle se cabrait jusqu'à la verticale ou finissait sur le toit) : elle reste sur ses
// roues tout du long.
test("une voiture écrasée contre un mur y pose son avant plié et reste sur ses roues", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Maille = {
      isMesh?: boolean;
      isInstancedMesh?: boolean;
      visible: boolean;
      geometry?: { attributes: { position?: { array: ArrayLike<number> } } };
      matrixWorld: { elements: number[] };
    };
    type Voiture = {
      x: number;
      z: number;
      speed: number;
      upY?: number;
      halfW: number;
      isBoat?: boolean;
      driver?: unknown;
      crushF?: { d: number } | null;
      mesh: { updateMatrixWorld(f: boolean): void; traverse(f: (o: Maille) => void): void };
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      input: { down: Set<string> };
      vehicles: Voiture[];
      player: { x: number; z: number; enterVehicle(v: Voiture): void };
      bodies: { ready: boolean; broken?: boolean };
      world: { grid: { blocked(x: number, z: number): boolean } };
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
    // La même rue droite vers l'ouest : une bordure, puis un immeuble vers x = 1.
    const X = 95,
      Z = -104.4;
    for (const v of [...jeu.vehicles])
      if (!v.isBoat && Math.abs(v.z - Z) < 7 && v.x < X + 10 && v.x > -5) jeu.removeVehicle(v);
    const v = new Modele("berline", X, Z, (3 * Math.PI) / 2);
    jeu.addVehicle(v);
    jeu.player.x = X;
    jeu.player.z = Z - 1.5;
    jeu.player.enterVehicle(v);
    for (let i = 0; i < 300 && v.driver !== "player"; i++) jeu.update(1 / 30);
    let kmh = 0,
      hautMin = 1;
    for (let i = 0; i < 450 && !(kmh > 70 && v.speed < 2.5); i++) {
      // (la circulation qui s'engage dans la rue devant elle en est retirée : la berline doit
      // frapper le mur, pas une voiture)
      if (i % 10 === 0)
        for (const o of [...jeu.vehicles])
          if (o !== v && !o.isBoat && Math.abs(o.z - Z) < 7 && o.x < v.x + 2 && o.x > -5)
            jeu.removeVehicle(o);
      if (v.speed * 3.6 > 75) jeu.input.down.delete("KeyW");
      else jeu.input.down.add("KeyW");
      jeu.update(1 / 30);
      kmh = Math.max(kmh, v.speed * 3.6);
      hautMin = Math.min(hautMin, v.upY ?? 1);
      if (i % 8 === 0) await pause();
    }
    jeu.input.down.clear();
    for (let j = 0; j < 90; j++) {
      jeu.update(1 / 30);
      hautMin = Math.min(hautMin, v.upY ?? 1);
    }
    // L'avant visible : le point le plus à l'ouest de la tôle ou des pneus (pliée de 60 cm,
    // la caisse recule derrière la roue avant, qui touche le mur la première), sur toute la
    // largeur.
    let avant = 1e9;
    v.mesh.updateMatrixWorld(true);
    v.mesh.traverse((o) => {
      const pos = o.geometry?.attributes.position;
      if (!o.isMesh || o.isInstancedMesh || !o.visible || !pos) return;
      const a = pos.array,
        e = o.matrixWorld.elements;
      for (let k = 0; k < a.length; k += 3) {
        const y = e[1] * a[k] + e[5] * a[k + 1] + e[9] * a[k + 2] + e[13];
        if (y < 0.1 || y > 0.9) continue;
        const z = e[2] * a[k] + e[6] * a[k + 1] + e[10] * a[k + 2] + e[14];
        if (Math.abs(z - v.z) > v.halfW) continue;
        avant = Math.min(avant, e[0] * a[k] + e[4] * a[k + 1] + e[8] * a[k + 2] + e[12]);
      }
    });
    let mur = -1e9;
    for (let x = v.x; x > v.x - 12; x -= 0.02)
      if (jeu.world.grid.blocked(x, v.z)) {
        mur = x;
        break;
      }
    return { kmh, pli: v.crushF ? v.crushF.d : 0, air: avant - mur, hautMin, haut: v.upY ?? 1 };
  });
  expect(essai.kmh).toBeGreaterThan(70);
  expect(essai.pli).toBeGreaterThan(0.3);
  // (le mur lu sur la grille à 2 cm près, la tôle froissée inégale)
  expect(essai.air).toBeLessThan(0.2);
  expect(essai.hautMin).toBeGreaterThan(0.75);
  expect(essai.haut).toBeGreaterThan(0.95);
});

// Roues arrachées (16 décembre 2026). Un choc violent sur un coin arrache la roue : elle part
// avec la vitesse de la voiture, roule seule et finit couchée sur la chaussée ; la voiture reste
// sur son disque de frein, son coin s'affaisse et le disque frotte en étincelles ; le garage
// remet une roue. La berline est lancée à 90 km/h dans l'angle d'un immeuble ; si le choc n'a
// pas emporté la roue (le hasard du choc), elle est arrachée comme le choc l'aurait fait.
test("une roue arrachée dans un choc roule seule et la voiture frotte sur son disque", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Point = { x: number; y: number; z: number };
    type Roue = { parent: { position: Point }; getWorldPosition(p: Point): Point };
    type Voiture = {
      x: number;
      z: number;
      speed: number;
      isBoat?: boolean;
      driver?: unknown;
      lostN?: number;
      stalled?: boolean;
      lostW?: boolean[] | null;
      flatW?: boolean[] | null;
      wheels: Roue[];
      loseWheel(i: number, elan: number): boolean;
      repairBody(): void;
    };
    type Piece = { position: Point; quaternion: { x: number; y: number; z: number; w: number } };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      god: boolean;
      police: { crime(): void; setWanted(n: number): void };
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      input: { down: Set<string> };
      vehicles: Voiture[];
      player: {
        x: number;
        z: number;
        vehicle: unknown;
        enterVehicle(v: Voiture): void;
        exitVehicle(force?: boolean): void;
      };
      bodies: { ready: boolean; broken?: boolean };
      grid: { blocked(x: number, z: number): boolean };
      looseWheels: { count: number; last: { d: { piece: Piece | null } } | null };
      effects: { rimPts?: { userData: { n: number } } };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    // (un héros mort ou arrêté entre deux chocs laisserait la voiture sans conducteur)
    jeu.god = true;
    jeu.police.crime = () => {};
    jeu.police.setWanted = () => {};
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
    // La rue droite vers l'ouest : l'immeuble la ferme à x = 0,75 jusqu'à z = -98,25, puis
    // recule d'un mètre. La berline, en z = -97,6, le prend du coin avant droit.
    const X = 95,
      Z = -97.6;
    // Le choc est chaotique : la roue peut rester coincée contre le mur ou sous la caisse. Le choc
    // est rejoué (3 fois au plus) jusqu'à ce qu'elle parte libre.
    const choc = async () => {
      if (jeu.player.vehicle) jeu.player.exitVehicle(true);
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && Math.abs(v.z - Z) < 9 && v.x < X + 15 && v.x > -5) jeu.removeVehicle(v);
      const v = new Modele("berline", X, Z, (3 * Math.PI) / 2);
      jeu.addVehicle(v);
      jeu.player.x = X;
      jeu.player.z = Z - 1.5;
      jeu.player.enterVehicle(v);
      for (let i = 0; i < 300 && v.driver !== "player"; i++) jeu.update(1 / 30);
      jeu.input.down.add("KeyW");
      let kmh = 0;
      for (let i = 0; i < 450 && !(kmh > 50 && v.speed < 2.5); i++) {
        jeu.update(1 / 30);
        kmh = Math.max(kmh, v.speed * 3.6);
      }
      jeu.input.down.clear();
      const parLeChoc = !!v.lostN;
      if (!parLeChoc) v.loseWheel(1, 6);
      const i = v.lostW ? v.lostW.indexOf(true) : -1;
      const L = jeu.looseWheels.last;
      const piece = L && L.d.piece;
      if (!piece) return { v, kmh, parLeChoc, i, piece: null, course: 0, auSol: false, axeY: 0 };
      const depart = { x: piece.position.x, z: piece.position.z };
      let course = 0;
      for (let j = 0; j < 240; j++) {
        jeu.update(1 / 30);
        course = Math.max(
          course,
          Math.hypot(piece.position.x - depart.x, piece.position.z - depart.z),
        );
        if (j % 30 === 0) await pause();
      }
      // Couchée (son axe, le y de la pièce, presque vertical) ou appuyée contre un mur : au sol,
      // hors des murs.
      const q = piece.quaternion;
      const axeY = 1 - 2 * (q.x * q.x + q.z * q.z);
      const auSol =
        piece.position.y < 0.45 && !jeu.grid.blocked(piece.position.x, piece.position.z);
      return { v, kmh, parLeChoc, i, piece, course, auSol, axeY };
    };
    // Le coin sans roue, plus bas que l'autre coin du même essieu, puis la marche arrière sur le
    // disque : il frotte en étincelles (le conducteur passé par le pare-brise reprend le volant).
    const reculer = (v: Voiture, i: number, piece: Piece) => {
      const Vecteur = piece.position.constructor as new () => Point;
      const coin = (k: number) => v.wheels[k].getWorldPosition(new Vecteur()).y;
      const autre = i < 2 ? 1 - i : 5 - i;
      const affaisse = coin(autre) - coin(i);
      if (jeu.player.vehicle !== v) {
        jeu.player.x = v.x;
        jeu.player.z = v.z + 2;
        jeu.player.enterVehicle(v);
        for (let j = 0; j < 300 && v.driver !== "player"; j++) jeu.update(1 / 30);
      }
      // (le moteur a pu caler dans le choc : il est reparti)
      v.stalled = false;
      const etincelles0 = jeu.effects.rimPts ? jeu.effects.rimPts.userData.n : 0;
      jeu.input.down.add("KeyS");
      let recul = 0;
      for (let j = 0; j < 90; j++) {
        jeu.update(1 / 30);
        recul = Math.max(recul, v.speed * 3.6);
      }
      jeu.input.down.clear();
      const etincelles = (jeu.effects.rimPts ? jeu.effects.rimPts.userData.n : 0) - etincelles0;
      return { affaisse, recul, etincelles };
    };
    // (rejoué aussi quand la voiture reste coincée contre l'immeuble et ne peut pas reculer)
    let r = await choc();
    let m = r.piece ? reculer(r.v, r.i, r.piece) : null;
    for (let k = 0; k < 2 && m && !(r.course > 0.5 && r.auSol && m.recul > 15); k++) {
      r = await choc();
      m = r.piece ? reculer(r.v, r.i, r.piece) : null;
    }
    const { v, kmh, parLeChoc, course, auSol, axeY } = r;
    if (!m) return { kmh, parLeChoc, arrachee: false };
    const { affaisse, recul, etincelles } = m;
    v.repairBody();
    return {
      kmh,
      parLeChoc,
      arrachee: true,
      course,
      couchee: Math.abs(axeY) > 0.8,
      auSol,
      affaisse,
      etincelles,
      recul,
      auVolant: v.driver === "player",
      reparee: !v.lostW && !v.flatW,
    };
  });
  expect(essai.kmh).toBeGreaterThan(70);
  expect(essai.arrachee).toBe(true);
  expect(essai.course).toBeGreaterThan(0.5);
  expect(essai.auSol).toBe(true);
  expect(essai.affaisse).toBeGreaterThan(0.08);
  expect(essai, JSON.stringify(essai)).toMatchObject({ auVolant: true });
  expect(essai.etincelles, JSON.stringify(essai)).toBeGreaterThan(10);
  expect(essai.reparee).toBe(true);
});

// Les tonneaux (16 décembre 2026). Une voiture qui se retournait gardait un toit intact. Le toit
// s'enfonce maintenant à chaque choc sur la chaussée, le pare-brise se fêle, la carrosserie jette
// des étincelles en glissant sur le toit, et une voiture restée sur le toit finit par prendre feu.
test("une voiture qui fait des tonneaux s'écrase le toit, glisse en étincelles et prend feu sur le toit", async ({
  page,
}) => {
  test.setTimeout(240_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Voiture = {
      x: number;
      z: number;
      heading: number;
      speed: number;
      upY: number;
      isBoat?: boolean;
      driver?: unknown;
      dead?: boolean;
      burnTimer?: number;
      screenBroken?: boolean;
      roofCrush: { d: number } | null;
    };
    type Vec = { Set(x: number, y: number, z: number): void };
    type Quat = { Set(x: number, y: number, z: number, w: number): void };
    type Vitesse = { GetX(): number; GetZ(): number };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      input: { down: Set<string>; pressed: Set<string> };
      vehicles: Voiture[];
      player: { x: number; z: number; vehicle: unknown; enterVehicle(v: Voiture): void };
      bodies: {
        ready: boolean;
        broken?: boolean;
        dyn: {
          cars: Map<Voiture, { id: unknown; body: { GetLinearVelocity(): Vitesse } }>;
          world: {
            tmpV: Vec;
            tmpR: Vec;
            tmpQ: Quat;
            bi: {
              SetAngularVelocity(id: unknown, v: Vec): void;
              SetLinearVelocity(id: unknown, v: Vec): void;
              SetPositionAndRotation(id: unknown, p: Vec, q: Quat, activer: number): void;
            };
          };
        };
      };
      effects: { rimPts?: { userData: { n: number } } };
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
    // La rue droite vers l'ouest, la même que pour la roue arrachée : la berline y roule à
    // 60 km/h, puis elle est lancée en tonneau (rotation autour de son axe, un peu en l'air et de
    // côté).
    const X = 95,
      Z = -97.6;
    for (const v of [...jeu.vehicles])
      if (!v.isBoat && Math.abs(v.z - Z) < 12 && v.x < X + 15 && v.x > -5) jeu.removeVehicle(v);
    const v = new Modele("berline", X, Z, (3 * Math.PI) / 2);
    jeu.addVehicle(v);
    jeu.player.x = X;
    jeu.player.z = Z - 1.5;
    jeu.player.enterVehicle(v);
    for (let i = 0; i < 300 && v.driver !== "player"; i++) jeu.update(1 / 30);
    jeu.input.down.add("KeyW");
    let kmh = 0;
    for (let i = 0; i < 200 && v.speed < 17; i++) {
      jeu.update(1 / 30);
      kmh = Math.max(kmh, v.speed * 3.6);
    }
    jeu.input.down.clear();
    const D = jeu.bodies.dyn,
      r = D.cars.get(v),
      w = D.world;
    if (!r) return { kmh, simulee: false };
    const fx = Math.sin(v.heading),
      fz = Math.cos(v.heading);
    w.tmpV.Set(fx * 7, 0, fz * 7);
    w.bi.SetAngularVelocity(r.id, w.tmpV);
    const lv = r.body.GetLinearVelocity();
    w.tmpV.Set(lv.GetX() + fz * 3, 3.5, lv.GetZ() - fx * 3);
    w.bi.SetLinearVelocity(r.id, w.tmpV);
    const n0 = jeu.effects.rimPts ? jeu.effects.rimPts.userData.n : 0;
    let immobile = 0;
    for (let i = 0; i < 300; i++) {
      jeu.update(1 / 30);
      if (v.upY < -0.5 && v.speed < 0.8) {
        if (++immobile > 20) break;
      } else immobile = 0;
    }
    const etincelles = (jeu.effects.rimPts ? jeu.effects.rimPts.userData.n : 0) - n0;
    const toit = v.roofCrush ? v.roofCrush.d : 0;
    const pareBrise = !!v.screenBroken;
    // (si ce tonneau-là s'est fini sur les roues ou sur le flanc, la voiture est posée sur le toit)
    if (!(v.upY < -0.5)) {
      const h = v.heading;
      w.tmpR.Set(v.x, 1.7, v.z);
      w.tmpQ.Set(Math.sin(h / 2), 0, Math.cos(h / 2), 0);
      w.bi.SetPositionAndRotation(r.id, w.tmpR, w.tmpQ, 0);
      for (let i = 0; i < 60; i++) jeu.update(1 / 30);
    }
    const retournee = v.upY < -0.5;
    // Le héros sort ; restée sur le toit, la voiture fume puis prend feu.
    jeu.input.pressed.add("KeyF");
    jeu.update(1 / 30);
    jeu.input.pressed.clear();
    for (let i = 0; i < 30; i++) jeu.update(1 / 30);
    const sorti = jeu.player.vehicle !== v;
    jeu.player.x = v.x + 12;
    jeu.player.z = v.z + 3;
    let feu = 0;
    for (let i = 0; i < 40 * 30 && !(v.burnTimer! > 0) && !v.dead; i++) {
      jeu.update(1 / 30);
      feu = i / 30;
    }
    return {
      kmh,
      simulee: true,
      toit,
      pareBrise,
      etincelles,
      retournee,
      sorti,
      brule: v.burnTimer! > 0 || !!v.dead,
      feu,
    };
  });
  expect(essai.simulee).toBe(true);
  expect(essai.kmh).toBeGreaterThan(55);
  expect(essai.toit, JSON.stringify(essai)).toBeGreaterThan(0.04);
  expect(essai.pareBrise).toBe(true);
  expect(essai.etincelles, JSON.stringify(essai)).toBeGreaterThan(10);
  expect(essai.retournee).toBe(true);
  expect(essai.sorti).toBe(true);
  expect(essai.brule, JSON.stringify(essai)).toBe(true);
  expect(essai.feu).toBeGreaterThan(8);
});

// Les chocs de côté (16 décembre 2026). Un choc sur un flanc ne laissait qu'une petite bosse :
// une voiture jetée de côté contre un platane à 60 km/h restait presque intacte et glissait le
// long du tronc. Le flanc s'enfonce maintenant selon ce qui frappe : un tronc creuse un V
// profond qui plie la caisse et la garde plantée sur l'arbre, moteur calé, les portières de ce
// côté coincées (le héros sort par l'autre côté) ; le nez d'une autre voiture enfonce une bande.
test("une voiture jetée de côté contre un arbre s'y enroule, portières coincées, et un choc en travers enfonce le flanc", async ({
  page,
}) => {
  test.setTimeout(240_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Porte = { s: number; front: boolean; hood: boolean; jammed?: boolean };
    type Voiture = {
      x: number;
      z: number;
      vx: number;
      vz: number;
      heading: number;
      speed: number;
      halfW: number;
      isBoat?: boolean;
      driver?: unknown;
      stalled?: boolean;
      doors: Porte[];
      sideCrush: { I: Record<number, Float32Array> } | null;
      sideHit: { kind: string } | null;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      vehicles: Voiture[];
      grid: { blocked(x: number, z: number): boolean };
      world: { trees: { x: number; z: number; height?: number }[] };
      player: {
        x: number;
        z: number;
        vehicle: unknown;
        enterVehicle(v: Voiture): void;
        exitVehicle(force?: boolean): void;
      };
      bodies: {
        ready: boolean;
        broken?: boolean;
        dyn: { cars: Map<Voiture, { vel: { set(x: number, y: number, z: number): void } }> };
      };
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
    const pl = jeu.player;
    // (une vitesse donnée d'un coup, sans que le moteur la compte comme un choc)
    const lancer = (v: Voiture, vx: number, vz: number) => {
      v.vx = vx;
      v.vz = vz;
      const r = jeu.bodies.dyn.cars.get(v);
      if (r) r.vel.set(vx, 0, vz);
    };
    const vider = (x: number, z: number) => {
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && v !== pl.vehicle && Math.hypot(v.x - x, v.z - z) < 40)
          jeu.removeVehicle(v);
    };
    const maxi = (a: Float32Array | undefined) => (a ? Math.max(...a) : 0);
    // 1. Un arbre seul avec 9 m de dégagé d'un côté ; la berline posée de flanc à 3 m, lancée
    // de côté à 60 km/h.
    let arbre: { x: number; z: number; a: number } | null = null;
    // (un arbre adulte : un jeune arbre de moins de 11 m s'arrache, voir plus bas)
    for (const t of jeu.world.trees || []) {
      if (Math.hypot(t.x - pl.x, t.z - pl.z) > 400 || !jeu.grid.blocked(t.x, t.z)) continue;
      if (t.height && t.height < 11) continue;
      for (let h = 0; h < 8 && !arbre; h++) {
        const a = (h / 8) * Math.PI * 2,
          ux = Math.sin(a),
          uz = Math.cos(a);
        let libre = true;
        for (let s = 1.4; s < 9 && libre; s += 0.5)
          for (let l = -3; l <= 3; l += 0.5)
            if (jeu.grid.blocked(t.x + ux * s + uz * l, t.z + uz * s - ux * l)) {
              libre = false;
              break;
            }
        if (libre) arbre = { x: t.x, z: t.z, a };
      }
      if (arbre) break;
    }
    if (!arbre) return { arbre: false };
    vider(arbre.x, arbre.z);
    const hd = arbre.a + Math.PI / 2,
      lx = Math.cos(hd),
      lz = -Math.sin(hd);
    const v = new Modele("berline", 0, 0, hd);
    v.x = arbre.x - lx * (v.halfW + 3.2);
    v.z = arbre.z - lz * (v.halfW + 3.2);
    jeu.addVehicle(v);
    pl.x = v.x;
    pl.z = v.z;
    pl.enterVehicle(v);
    for (let i = 0; i < 30; i++) jeu.update(1 / 60);
    lancer(v, (lx * 60) / 3.6, (lz * 60) / 3.6);
    for (let i = 0; i < 90; i++) jeu.update(1 / 60);
    for (let i = 0; i < 60; i++) jeu.update(1 / 60);
    const enfonce = maxi(v.sideCrush?.I[1]);
    const genre = v.sideHit ? v.sideHit.kind : "";
    const vitesseApres = v.speed;
    const cale = !!v.stalled;
    const coincees = v.doors.filter((d) => !d.hood && d.s === 1 && d.jammed).length;
    pl.exitVehicle();
    // (sorti du côté passager : à droite de la voiture, x local négatif)
    const cote = (pl.x - v.x) * lx + (pl.z - v.z) * lz;
    // 2. En travers : la berline du joueur à 70 km/h dans le flanc d'une voiture garée.
    const X = 14.5,
      Z0 = -372;
    vider(X, Z0);
    const cible = new Modele("berline", X, Z0, Math.PI / 2);
    jeu.addVehicle(cible);
    const w = new Modele("berline", X, Z0 - 12, 0);
    jeu.addVehicle(w);
    pl.x = w.x;
    pl.z = w.z;
    pl.enterVehicle(w);
    for (let i = 0; i < 40; i++) jeu.update(1 / 60);
    lancer(w, 0, 70 / 3.6);
    for (let i = 0; i < 120; i++) jeu.update(1 / 60);
    return {
      arbre: true,
      enfonce,
      genre,
      vitesseApres,
      cale,
      coincees,
      cote,
      travers: maxi(cible.sideCrush?.I[1]),
      travGenre: cible.sideHit ? cible.sideHit.kind : "",
    };
  });
  const info = JSON.stringify(essai);
  expect(essai.arbre).toBe(true);
  expect(essai.genre, info).toBe("post");
  expect(essai.enfonce, info).toBeGreaterThan(0.4);
  expect(essai.vitesseApres, info).toBeLessThan(0.6);
  expect(essai.cale, info).toBe(true);
  expect(essai.coincees, info).toBeGreaterThan(0);
  expect(essai.cote, info).toBeLessThan(0);
  expect(essai.travGenre, info).toBe("band");
  expect(essai.travers, info).toBeGreaterThan(0.2);
});

// Les bordures (16 décembre 2026). Le sol du moteur physique est une dalle plate : une voiture
// passait de la chaussée au trottoir sans un à-coup et une moto prenait la bordure en biais à
// pleine vitesse sans broncher. Les bordures relevées par la Métropole sont maintenant des
// pierres de 13 cm : la berline qui monte sur le trottoir à 30 km/h se soulève et ralentit,
// la moto qui la prend en biais tombe, celle qui la prend de face la franchit.
test("une voiture saute sur la bordure du trottoir et une moto qui la prend en biais tombe", async ({
  page,
}) => {
  test.setTimeout(240_000);
  // Scène réglée sur un trottoir sans le mobilier du relevé de voirie (potelets, barrières) :
  // un potelet réel arrêterait la voiture avant ce qu'elle doit percuter.
  await page.goto(`${CHEMIN_JEU}?sanspcrs`);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Engin = {
      x: number;
      y?: number;
      z: number;
      vx: number;
      vz: number;
      speed: number;
      isBoat?: boolean;
      dyn?: unknown;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Engin): void;
      removeVehicle(v: Engin): void;
      input: { down: Set<string> };
      vehicles: Engin[];
      player: {
        x: number;
        z: number;
        vehicle: Engin | null;
        rag: unknown;
        getup?: unknown;
        enterVehicle(v: Engin): void;
        exitVehicle(force?: boolean): void;
      };
      bodies: { ready: boolean; broken?: boolean };
      peds: { list: { x: number; z: number; inVehicle?: unknown }[] };
      kerbs: { hits: number };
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
    ) => Engin;
    // Une rue est-ouest ; sa bordure nord court de x 181 à 186 vers z = -99,5.
    const pl = jeu.player;
    let mien: Engin | null = null;
    const degager = () => {
      for (const v of [...jeu.vehicles])
        if (v !== mien && !v.isBoat && Math.abs(v.x - 180) < 30 && Math.abs(v.z + 104) < 25)
          jeu.removeVehicle(v);
      for (const p of jeu.peds.list)
        if (!p.inVehicle && Math.abs(p.x - 180) < 30 && Math.abs(p.z + 104) < 25) p.x += 80;
    };
    const monter = (type: string, x: number, z: number, cap: number) => {
      if (pl.vehicle) pl.exitVehicle(true);
      for (let i = 0; i < 300 && (pl.rag || pl.getup); i++) jeu.update(1 / 30);
      mien = null;
      degager();
      const m = new Modele(type, x, z, cap);
      mien = m;
      jeu.addVehicle(m);
      pl.x = x;
      pl.z = z;
      pl.enterVehicle(m);
      for (let i = 0; i < 10; i++) {
        degager();
        jeu.update(1 / 30);
      }
      return m;
    };
    // La berline, droit sur la bordure à 30 km/h, puis pied levé.
    const b = monter("berline", 183, -118, 0);
    jeu.input.down.add("KeyW");
    for (let i = 0; i < 200 && b.speed < 30 / 3.6; i++) {
      degager();
      jeu.update(1 / 30);
    }
    jeu.input.down.clear();
    const h0 = jeu.kerbs.hits,
      v0 = b.speed,
      z0 = b.z;
    let leve = 0;
    for (let i = 0; i < 60 && b.z < -94; i++) {
      degager();
      jeu.update(1 / 30);
      leve = Math.max(leve, b.y ?? 0);
    }
    const voiture = {
      depart: z0,
      leve,
      roues: jeu.kerbs.hits - h0,
      perdu: (v0 - b.speed) * 3.6,
      moteur: !!b.dyn,
    };
    // La moto, à 7° de la bordure, lancée à 43 km/h.
    const cap = Math.atan2(14, 1.6);
    const m = monter("moto", 172, -101, cap);
    m.vx = Math.sin(cap) * 12;
    m.vz = Math.cos(cap) * 12;
    jeu.input.down.add("KeyW");
    let tombe = false;
    for (let i = 0; i < 45 && !tombe; i++) {
      degager();
      jeu.update(1 / 30);
      tombe = !pl.vehicle;
    }
    jeu.input.down.clear();
    // La même, de face, à 36 km/h : elle passe.
    const m2 = monter("moto", 183, -105, 0);
    m2.vz = 10;
    jeu.input.down.add("KeyW");
    let passe = true;
    for (let i = 0; i < 30 && m2.z < -96; i++) {
      degager();
      jeu.update(1 / 30);
      if (!pl.vehicle) passe = false;
    }
    jeu.input.down.clear();
    return { voiture, tombe, passe, deFace: m2.z };
  });
  // La berline a monté le trottoir en se soulevant, chaque roue a touché la pierre.
  expect(essai.voiture.moteur).toBe(true);
  expect(essai.voiture.depart).toBeLessThan(-101);
  expect(essai.voiture.leve).toBeGreaterThan(0.03);
  expect(essai.voiture.roues).toBeGreaterThanOrEqual(2);
  expect(essai.voiture.perdu).toBeGreaterThan(1);
  expect(essai.tombe).toBe(true);
  expect(essai.passe).toBe(true);
  expect(essai.deFace).toBeGreaterThan(-96);
});

// Les tonneaux sur la bordure (17 décembre 2026). Une voiture jetée de travers contre une
// bordure montait sur le trottoir sur ses quatre roues, même à 70 km/h : les roues du moteur
// physique ne voyaient qu'une marche à gravir. La pierre arrête maintenant les pneus qui
// glissent de côté, la caisse continue : à 25 km/h de travers deux roues se lèvent et
// retombent, à 50 km/h la voiture bascule sur le flanc ou sur le toit. Le héros ne sort plus
// par une portière qui touche la route : il casse la vitre et sort en rampant (ou par la vitre
// du dessus si la voiture est sur le flanc), puis se relève dans la rue.
test("une voiture qui glisse de travers contre une bordure bascule, et le héros sort par la fenêtre", async ({
  page,
}) => {
  test.setTimeout(240_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Voiture = {
      x: number;
      y?: number;
      z: number;
      vx: number;
      vz: number;
      speed: number;
      upY: number;
      halfW: number;
      isBoat?: boolean;
      dyn?: { vel: { set(x: number, y: number, z: number): void } } | null;
      contains(x: number, z: number, m: number): boolean;
    };
    type Vec = { Set(x: number, y: number, z: number): void };
    type Quat = { Set(x: number, y: number, z: number, w: number): void };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      vehicles: Voiture[];
      player: {
        x: number;
        z: number;
        vehicle: Voiture | null;
        rag: unknown;
        getup?: unknown;
        escape?: { kind: string } | null;
        prone?: unknown;
        dead?: boolean;
        enterVehicle(v: Voiture): void;
        exitVehicle(force?: boolean): void;
      };
      bodies: {
        ready: boolean;
        broken?: boolean;
        dyn: {
          cars: Map<Voiture, { id: unknown }>;
          world: {
            tmpR: Vec;
            tmpQ: Quat;
            bi: { SetPositionAndRotation(id: unknown, p: Vec, q: Quat, activer: number): void };
          };
        };
      };
      peds: { list: { x: number; z: number; inVehicle?: unknown }[] };
      kerbs: { ready(): boolean; segs: Float32Array };
      grid: { blocked(x: number, z: number): boolean; reachable?(x: number, z: number): boolean };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    jeu.newGame(false);
    const pause = () => new Promise((r) => setTimeout(r, 0));
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      await pause();
    }
    // Une bordure droite d'au moins 16 m près du départ (relevé de la Métropole), la chaussée
    // libre sur 14 m devant elle et le trottoir libre sur 4 m derrière.
    jeu.kerbs.ready();
    const S = jeu.kerbs.segs;
    let o = -1,
      best = 1e9;
    for (let i = 0; i < S.length / 8; i++) {
      const j = i * 8;
      if (S[j + 6] < 16) continue;
      const cx = (S[j] + S[j + 2]) / 2,
        cz = (S[j + 1] + S[j + 3]) / 2;
      const d = Math.hypot(cx - jeu.player.x, cz - jeu.player.z);
      if (d >= best) continue;
      const tx = (S[j + 2] - S[j]) / S[j + 6],
        tz = (S[j + 3] - S[j + 1]) / S[j + 6];
      let libre = true;
      for (let a = -14; a <= 4 && libre; a += 0.5)
        for (let b = -6; b <= 6 && libre; b += 1.5)
          if (jeu.grid.blocked(cx + S[j + 4] * a + tx * b, cz + S[j + 5] * a + tz * b))
            libre = false;
      if (libre) {
        best = d;
        o = j;
      }
    }
    const L = S[o + 6],
      ex = (S[o + 2] - S[o]) / L,
      ez = (S[o + 3] - S[o + 1]) / L,
      nx = S[o + 4],
      nz = S[o + 5];
    const mx = (S[o] + S[o + 2]) / 2,
      mz = (S[o + 1] + S[o + 3]) / 2;
    const Modele = jeu.vehicles.find((v) => !v.isBoat)!.constructor as new (
      type: string,
      x: number,
      z: number,
      cap: number,
    ) => Voiture;
    const pl = jeu.player;
    let mien: Voiture | null = null;
    const degager = () => {
      for (const v of [...jeu.vehicles])
        if (v !== mien && !v.isBoat && Math.hypot(v.x - mx, v.z - mz) < 35) jeu.removeVehicle(v);
      for (const p of jeu.peds.list)
        if (!p.inVehicle && Math.hypot(p.x - mx, p.z - mz) < 30) p.x += 90;
    };
    // La berline à 1,3 m de la bordure, dans l'axe de la rue, lancée de travers vers elle.
    const lancer = (travers: number) => {
      if (pl.vehicle) pl.exitVehicle(true);
      for (let i = 0; i < 300 && (pl.rag || pl.getup || pl.escape || pl.prone); i++)
        jeu.update(1 / 30);
      if (mien) jeu.removeVehicle(mien);
      mien = null;
      degager();
      const x = mx - nx * 1.3,
        z = mz - nz * 1.3;
      const v = new Modele("berline", x, z, Math.atan2(ex, ez));
      mien = v;
      jeu.addVehicle(v);
      pl.x = x;
      pl.z = z;
      pl.enterVehicle(v);
      for (let i = 0; i < 10; i++) {
        degager();
        jeu.update(1 / 30);
      }
      const vx = (nx * travers + ex * 20) / 3.6,
        vz = (nz * travers + ez * 20) / 3.6;
      v.vx = vx;
      v.vz = vz;
      if (v.dyn) v.dyn.vel.set(vx, 0, vz);
      let bas = 1,
        haut = 0;
      for (let i = 0; i < 105; i++) {
        degager();
        jeu.update(1 / 30);
        bas = Math.min(bas, v.upY ?? 1);
        haut = Math.max(haut, v.y ?? 0);
      }
      return { v, bas, haut, fin: v.upY ?? 1, moteur: !!v.dyn };
    };
    // 25 km/h de travers : elle se soulève et retombe sur ses roues.
    const doux = lancer(25);
    const lent = { moteur: doux.moteur, bas: doux.bas, haut: doux.haut, fin: doux.fin };
    // 50 km/h de travers : elle bascule.
    const fort = lancer(50);
    const v = fort.v;
    const vite = { moteur: fort.moteur, bas: fort.bas, fin: fort.fin };
    for (let i = 0; i < 120 && v.speed > 0.8; i++) {
      degager();
      jeu.update(1 / 30);
    }
    // (retombée sur ses roues après un tour complet : posée sur le toit pour la sortie)
    const D = jeu.bodies.dyn,
      r = D.cars.get(v);
    if (!(v.upY < 0.55) && r) {
      const h = Math.atan2(ex, ez);
      D.world.tmpR.Set(v.x, 1.7, v.z);
      D.world.tmpQ.Set(Math.sin(h / 2), 0, Math.cos(h / 2), 0);
      D.world.bi.SetPositionAndRotation(r.id, D.world.tmpR, D.world.tmpQ, 0);
      for (let i = 0; i < 60; i++) jeu.update(1 / 30);
    }
    // Le héros sort : par la fenêtre, en rampant ou par le dessus, puis debout dans la rue.
    pl.exitVehicle();
    const facon = pl.escape ? pl.escape.kind : null;
    const dehors = pl.vehicle === null;
    let duree = 0;
    for (let i = 0; i < 240 && (pl.escape || pl.prone); i++) {
      jeu.update(1 / 30);
      duree = (i + 1) / 30;
    }
    const sortie = {
      facon,
      dehors,
      duree,
      debout: !pl.escape && !pl.prone && !pl.rag && !pl.dead,
      horsVoiture: !v.contains(pl.x, pl.z, 0),
      ecart: Math.hypot(pl.x - v.x, pl.z - v.z) - v.halfW,
      libre: !jeu.grid.blocked(pl.x, pl.z),
      rue: jeu.grid.reachable ? jeu.grid.reachable(pl.x, pl.z) : true,
    };
    return { lent, vite, sortie };
  });
  const msg = JSON.stringify(essai);
  // À 25 km/h : un coup de bordure, la caisse penche à peine et reste sur ses roues.
  expect(essai.lent.moteur).toBe(true);
  expect(essai.lent.bas, msg).toBeGreaterThan(0.7);
  expect(essai.lent.fin, msg).toBeGreaterThan(0.9);
  // À 50 km/h : sur le flanc ou plus loin.
  expect(essai.vite.bas, msg).toBeLessThan(0.3);
  // Par la fenêtre, puis debout dans la rue, hors de la carcasse.
  expect(["roof", "side"]).toContain(essai.sortie.facon);
  expect(essai.sortie.dehors).toBe(true);
  expect(essai.sortie.duree, msg).toBeGreaterThan(1);
  expect(essai.sortie.debout, msg).toBe(true);
  expect(essai.sortie.horsVoiture, msg).toBe(true);
  expect(essai.sortie.ecart, msg).toBeGreaterThan(0.3);
  expect(essai.sortie.libre, msg).toBe(true);
  expect(essai.sortie.rue, msg).toBe(true);
});

// Les pentes (16 décembre 2026). Le sol du moteur physique est plat, la ville est dessinée
// pliée sur le relief : rien ne pesait sur les pentes de la Croix-Rousse. Sur une rue à 11 %,
// une berline sans frein à main dévale seule, un vélo monte au pas, et la même voiture,
// conduite et arrêtée sans rien presser, tient sur place.
test("sur une pente, une voiture sans frein dévale et un vélo monte au pas", async ({ page }) => {
  test.setTimeout(240_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Engin = {
      x: number;
      z: number;
      vx: number;
      vz: number;
      speed: number;
      isBoat?: boolean;
      driver?: unknown;
      dyn?: { prop?: boolean; ctrl: unknown } | null;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Engin): void;
      removeVehicle(v: Engin): void;
      input: { down: Set<string> };
      vehicles: Engin[];
      player: {
        x: number;
        z: number;
        vehicle: Engin | null;
        rag: unknown;
        enterVehicle(v: Engin): void;
        exitVehicle(force?: boolean): void;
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
    ) => Engin;
    // Une rue droite de la Croix-Rousse qui descend vers l'est (x croissant), 11 % de pente.
    const X = -819,
      Z = -845,
      BAS = 1.551;
    const dx = Math.sin(BAS),
      dz = Math.cos(BAS);
    const le_long = (v: Engin) => (v.x - X) * dx + (v.z - Z) * dz;
    const descendre = () => {
      if (!jeu.player.vehicle) return;
      const o = jeu.player.vehicle;
      jeu.player.exitVehicle(true);
      for (let i = 0; i < 300 && jeu.player.rag; i++) jeu.update(1 / 30);
      for (let i = 0; i < 30; i++) jeu.update(1 / 30);
      jeu.removeVehicle(o);
    };
    const monter = (type: string, t: number, cap: number) => {
      descendre();
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && Math.hypot(v.x - X, v.z - Z) < 90) jeu.removeVehicle(v);
      const m = new Modele(type, X + dx * t, Z + dz * t, cap);
      jeu.addVehicle(m);
      jeu.player.x = m.x + 3 * dz;
      jeu.player.z = m.z - 3 * dx;
      jeu.player.enterVehicle(m);
      for (let i = 0; i < 300 && m.driver !== "player"; i++) jeu.update(1 / 30);
      for (let i = 0; i < 15; i++) jeu.update(1 / 30);
      return m;
    };
    // Arrêtée au volant sans rien presser : elle tient.
    const tenue = monter("berline", -30, BAS);
    const t0 = le_long(tenue);
    for (let i = 0; i < 90; i++) jeu.update(1 / 30);
    const tient = Math.abs(le_long(tenue) - t0);
    // Puis laissée sans frein à main : elle dévale.
    jeu.player.exitVehicle(true);
    for (let i = 0; i < 60; i++) jeu.update(1 / 30);
    // (à 8 m sur le côté : assez près pour que la voiture reste simulée, même en qualité basse)
    jeu.player.x = tenue.x - 8 * dz;
    jeu.player.z = tenue.z + 8 * dx;
    const t1 = le_long(tenue);
    let simulee = false;
    for (let i = 0; i < 150; i++) {
      if (tenue.dyn && !tenue.dyn.prop) {
        tenue.dyn.ctrl = { throttle: 0, steer: 0, handbrake: false };
        simulee = true;
      }
      jeu.update(1 / 30);
    }
    const devale = le_long(tenue) - t1;
    jeu.removeVehicle(tenue);
    // Un vélo, pédales à fond vers le haut, huit secondes.
    const velo = monter("velo", 30, BAS + Math.PI);
    jeu.input.down.add("KeyW");
    for (let i = 0; i < 240; i++) jeu.update(1 / 30);
    jeu.input.down.clear();
    const veloKmh = velo.speed * 3.6;
    descendre();
    return { tient, simulee, devale, veloKmh };
  });
  expect(essai.simulee).toBe(true);
  expect(essai.tient).toBeLessThan(0.3);
  expect(essai.devale).toBeGreaterThan(5);
  expect(essai.veloKmh).toBeGreaterThan(4);
  expect(essai.veloKmh).toBeLessThan(16);
});

test("un hélicoptère abattu part en vrille, s'écrase au vrai niveau du toit et reste en épave", async ({
  page,
}) => {
  test.setTimeout(240_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Chute = {
      phase: string;
      y: number;
      wMax?: number;
      landY?: number;
      landFloor?: number;
      jb: unknown;
      exploded?: boolean;
      gone?: boolean;
    };
    type Helico = { x: number; y: number; z: number; vx: number; vz: number };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      player: { x: number; z: number };
      bodies: { ready: boolean; broken?: boolean };
      police: {
        heli: Helico | null;
        heliCd: number;
        setWanted(n: number, x: number, z: number): void;
        heliHit(dmg: number, from: string): void;
      };
      heliCrash: { list: Chute[]; pieces: unknown[] };
      world: { roofTops: { top(x: number, z: number): number } };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    jeu.newGame(false);
    const pause = () => new Promise((r) => setTimeout(r, 0));
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      await pause();
    }
    // Abattu à (x, z, y) : la chute, suivie jusqu'à l'épave.
    const abattre = async (x: number, z: number, y: number) => {
      jeu.police.heliCd = 0;
      jeu.police.setWanted(4, jeu.player.x, jeu.player.z);
      for (let i = 0; i < 120 && !jeu.police.heli; i++) jeu.update(1 / 30);
      const h = jeu.police.heli!;
      h.x = x;
      h.z = z;
      h.y = y;
      h.vx = h.vz = 0;
      jeu.police.heliHit(99999, "player");
      const c = jeu.heliCrash.list[jeu.heliCrash.list.length - 1];
      let tombe = 0;
      for (let i = 0; i < 600 && c.phase === "fall"; i++) {
        jeu.update(1 / 30);
        tombe = (i + 1) / 30;
        if (i % 10 === 0) await pause();
      }
      const physique = !!c.jb;
      for (let i = 0; i < 240 && !c.exploded; i++) jeu.update(1 / 30);
      for (let i = 0; i < 60; i++) jeu.update(1 / 30);
      return {
        tombe,
        vrille: c.wMax ?? 0,
        posee: c.landY ?? -1,
        sol: c.landFloor ?? -1,
        physique,
        explose: !!c.exploded,
        reste: !c.gone,
        couchee: c.y,
        pales: jeu.heliCrash.pieces.length,
      };
    };
    // Au-dessus d'une rue de la Presqu'île, puis du milieu d'un toit plat (28 m, plus de 18 m
    // de toit tout autour : la vrille le déporte d'un à deux mètres).
    jeu.player.x = 200;
    jeu.player.z = -104.4;
    const rue = await abattre(150, -104.4, 40);
    const toit = await abattre(144, -72, 55);
    return { rue, toit, hautToit: jeu.world.roofTops.top(144, -72) };
  });
  // Il part en vrille, tombe en quelques secondes et finit en épave physique qui explose.
  expect(essai.rue.vrille).toBeGreaterThan(2);
  expect(essai.rue.tombe).toBeGreaterThan(2.5);
  expect(essai.rue.tombe).toBeLessThan(12);
  expect(essai.rue.sol).toBe(0);
  expect(essai.rue.physique).toBe(true);
  expect(essai.rue.explose).toBe(true);
  expect(essai.rue.reste).toBe(true);
  expect(essai.rue.couchee).toBeLessThan(3);
  expect(essai.rue.pales).toBeGreaterThanOrEqual(4);
  // Sur un toit : posé à la vraie hauteur de l'immeuble, pas à une hauteur unique.
  expect(essai.hautToit).toBeGreaterThan(15);
  expect(essai.toit.sol).toBeGreaterThan(15);
  expect(Math.abs(essai.toit.sol - essai.hautToit)).toBeLessThan(4);
  expect(essai.toit.posee).toBeGreaterThan(essai.toit.sol - 1.5);
});

test("un feu tricolore cède sous une voiture lancée et l'arrête au pas", async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Voiture = { x: number; z: number; speed: number; isBoat?: boolean; driver?: unknown };
    type Objet = { x: number; z: number; down?: boolean };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      input: { down: Set<string> };
      vehicles: Voiture[];
      grid: { blocked(x: number, z: number): boolean };
      world: { furniture: { items: { signal: Objet[] } } };
      player: {
        x: number;
        z: number;
        vehicle: unknown;
        enterVehicle(v: Voiture): void;
        exitVehicle(): void;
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
    const pl = jeu.player;
    // Un feu au bord d'une rue droite : la voie libre sur 36 m avant lui
    // (largeur d'une voiture) et 14 m après.
    const libre = (o: Objet, cap: number) => {
      const fx = Math.sin(cap),
        fz = Math.cos(cap);
      for (let s = -36; s < 14; s += 0.5) {
        if (Math.abs(s) < 1.2) continue;
        for (const l of [-1.1, 0, 1.1])
          if (jeu.grid.blocked(o.x + fx * s + fz * l, o.z + fz * s - fx * l)) return false;
      }
      return true;
    };
    const feux = jeu.world.furniture.items.signal
      .filter((o) => !o.down)
      .sort((a, b) => Math.hypot(a.x - pl.x, a.z - pl.z) - Math.hypot(b.x - pl.x, b.z - pl.z));
    const choix: { o: Objet; cap: number }[] = [];
    for (const o of feux.slice(0, 120)) {
      for (let k = 0; k < 32 && choix.length < 2; k++) {
        const cap = (k / 32) * Math.PI * 2;
        if (libre(o, cap) && !choix.some((c) => c.o === o)) {
          choix.push({ o, cap });
          break;
        }
      }
      if (choix.length === 2) break;
    }
    if (choix.length < 2) return null;
    const lancer = (c: { o: Objet; cap: number }, recul: number) => {
      const fx = Math.sin(c.cap),
        fz = Math.cos(c.cap);
      if (pl.vehicle) pl.exitVehicle();
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && Math.hypot(v.x - c.o.x, v.z - c.o.z) < 50) jeu.removeVehicle(v);
      const v = new Modele("berline", c.o.x - fx * recul, c.o.z - fz * recul, c.cap);
      jeu.addVehicle(v);
      pl.x = v.x;
      pl.z = v.z;
      pl.enterVehicle(v);
      for (let i = 0; i < 300 && v.driver !== "player"; i++) jeu.update(1 / 30);
      return v;
    };
    // Lancée à plus de 50 km/h : le feu tombe, la voiture passe.
    const c1 = choix[0]!;
    const v1 = lancer(c1, 34);
    jeu.input.down.add("KeyW");
    let avant = 0,
      apres = -1,
      t = -1;
    for (let i = 0; i < 360; i++) {
      jeu.update(1 / 60);
      if (!c1.o.down) avant = v1.speed * 3.6;
      else if (t < 0) t = i;
      // (l'ancien jeu : le feu ne tombe jamais, la voiture s'écrase dessus)
      if (t < 0 && Math.hypot(v1.x - c1.o.x, v1.z - c1.o.z) < 1) t = i;
      if (t >= 0 && i === t + 30) {
        apres = v1.speed * 3.6;
        break;
      }
    }
    jeu.input.down.clear();
    const vite = { tombe: !!c1.o.down, avant, apres, ejecte: pl.vehicle !== v1 };
    for (let i = 0; i < 120; i++) jeu.update(1 / 30);
    // Au pas, à quelques mètres : il tient, la voiture s'arrête contre lui.
    const c2 = choix[1]!;
    const v2 = lancer(c2, 6.5);
    jeu.input.down.add("KeyW");
    let pointe = 0;
    for (let i = 0; i < 150; i++) {
      jeu.update(1 / 60);
      pointe = Math.max(pointe, v2.speed * 3.6);
    }
    jeu.input.down.clear();
    const avance = Math.hypot(v2.x - c2.o.x, v2.z - c2.o.z);
    return { vite, lent: { tombe: !!c2.o.down, pointe, distance: avance } };
  });
  expect(essai).not.toBeNull();
  expect(essai!.vite.tombe).toBe(true);
  expect(essai!.vite.avant).toBeGreaterThan(50);
  expect(essai!.vite.apres).toBeGreaterThan(essai!.vite.avant * 0.6);
  expect(essai!.vite.ejecte).toBe(false);
  expect(essai!.lent.tombe).toBe(false);
  expect(essai!.lent.distance).toBeGreaterThan(2);
});

// Bancs et abribus (16 décembre 2026) : les bancs en bois étaient des fantômes que les voitures
// traversaient, et un abribus n'avait qu'un mètre solide en son milieu. Un banc en bois cède
// maintenant sous une voiture lancée qui passe, la vitre d'un abribus éclate au premier choc.
test("un banc en bois cède sous une voiture lancée et la vitre d'un abribus éclate au choc", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Voiture = { x: number; z: number; speed: number; isBoat?: boolean; driver?: unknown };
    type Objet = {
      x: number;
      z: number;
      ry: number;
      kind: string;
      down?: boolean;
      broken?: boolean;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      input: { down: Set<string> };
      vehicles: Voiture[];
      grid: { blocked(x: number, z: number): boolean };
      world: { furniture: { knockables: Objet[] }; knockExtra?: { items: Objet[] } };
      player: {
        x: number;
        z: number;
        vehicle: unknown;
        enterVehicle(v: Voiture): void;
        exitVehicle(): void;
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
    const pl = jeu.player;
    // La voie libre (largeur d'une voiture) de `av` m avant l'objet à `ap` m après : ni mur, ni
    // autre mobilier (un banc de granit arrête une voiture).
    const tous = jeu.world.furniture.knockables.concat(
      jeu.world.knockExtra ? jeu.world.knockExtra.items : [],
    );
    const libre = (o: Objet, cap: number, av: number, ap: number) => {
      const fx = Math.sin(cap),
        fz = Math.cos(cap);
      for (let s = -av; s < ap; s += 0.5) {
        if (Math.abs(s) < 1.6) continue;
        for (const l of [-1.1, 0, 1.1])
          if (jeu.grid.blocked(o.x + fx * s + fz * l, o.z + fz * s - fx * l)) return false;
      }
      for (const q of tous) {
        if (q === o || q.down || Math.abs(q.x - o.x) > av + 3 || Math.abs(q.z - o.z) > av + 3)
          continue;
        const le = (q.x - o.x) * fx + (q.z - o.z) * fz,
          tr = (q.x - o.x) * fz - (q.z - o.z) * fx;
        if (le > -av - 3 && le < ap + 3 && Math.abs(tr) < 2.6) return false;
      }
      return true;
    };
    const proches = (l: Objet[]) =>
      l
        .filter((o) => !o.down)
        .sort((a, b) => Math.hypot(a.x - pl.x, a.z - pl.z) - Math.hypot(b.x - pl.x, b.z - pl.z))
        .slice(0, 300);
    const trouver = (l: Objet[], av: number, ap: number, face: boolean) => {
      for (const o of proches(l)) {
        const caps = face ? [o.ry + Math.PI] : [0, 1, 2, 3].map((k) => o.ry + (k * Math.PI) / 2);
        for (const cap of caps) if (libre(o, cap, av, ap)) return { o, cap };
      }
      return null;
    };
    const lancer = (c: { o: Objet; cap: number }, recul: number) => {
      const fx = Math.sin(c.cap),
        fz = Math.cos(c.cap);
      if (pl.vehicle) pl.exitVehicle();
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && Math.hypot(v.x - c.o.x, v.z - c.o.z) < 50) jeu.removeVehicle(v);
      const v = new Modele("berline", c.o.x - fx * recul, c.o.z - fz * recul, c.cap);
      jeu.addVehicle(v);
      pl.x = v.x;
      pl.z = v.z;
      pl.enterVehicle(v);
      for (let i = 0; i < 300 && v.driver !== "player"; i++) jeu.update(1 / 30);
      return v;
    };
    const bancs = (jeu.world.knockExtra ? jeu.world.knockExtra.items : []).filter(
      (o) => o.kind === "bench",
    );
    const abris = jeu.world.furniture.knockables.filter((o) => o.kind === "shelter");
    const b = trouver(bancs, 36, 14, false);
    const a = trouver(abris, 8, 0, true);
    if (!b || !a) return { b: !!b, a: !!a };
    // Lancée à plus de 40 km/h : le banc cède, la voiture passe.
    const v1 = lancer(b, 34);
    jeu.input.down.add("KeyW");
    let avant = 0,
      apres = -1,
      t = -1;
    for (let i = 0; i < 360; i++) {
      jeu.update(1 / 60);
      if (!b.o.down) avant = v1.speed * 3.6;
      else if (t < 0) t = i;
      // (l'ancien jeu : le banc ne tombe jamais, la voiture le traverse)
      if (t < 0 && Math.hypot(v1.x - b.o.x, v1.z - b.o.z) < 1) t = i;
      if (t >= 0 && i === t + 30) {
        apres = v1.speed * 3.6;
        break;
      }
    }
    jeu.input.down.clear();
    const banc = { tombe: !!b.o.down, avant, apres };
    for (let i = 0; i < 120; i++) jeu.update(1 / 30);
    // Au pas, de face : la vitre éclate, l'abribus tient, la voiture s'arrête contre lui.
    const v2 = lancer(a, 7);
    jeu.input.down.add("KeyW");
    let pointe = 0;
    for (let i = 0; i < 150; i++) {
      jeu.update(1 / 60);
      pointe = Math.max(pointe, v2.speed * 3.6);
    }
    jeu.input.down.clear();
    const abri = {
      vitre: !!a.o.broken,
      tombe: !!a.o.down,
      pointe,
      distance: Math.hypot(v2.x - a.o.x, v2.z - a.o.z),
    };
    return { b: true, a: true, banc, abri };
  });
  expect(essai.b && essai.a).toBe(true);
  expect(essai.banc!.tombe).toBe(true);
  expect(essai.banc!.avant).toBeGreaterThan(40);
  expect(essai.banc!.apres).toBeGreaterThan(essai.banc!.avant * 0.7);
  expect(essai.abri!.vitre).toBe(true);
  expect(essai.abri!.tombe).toBe(false);
  expect(essai.abri!.distance).toBeGreaterThan(1.5);
});

// Vitrines, bancs et balles (16 décembre 2026) : une voiture lancée dans une boutique s'arrêtait
// contre une vitrine intacte, le héros à pied traversait les bancs, et le mètre solide au milieu
// d'un abribus arrêtait les balles avant sa vitre. La vitrine éclate maintenant sous le choc, le
// héros bute contre le banc, et la vitre de l'abribus prend la balle tirée de face.
test("une voiture brise une vitrine, le héros bute sur un banc, la balle touche la vitre de l'abribus", async ({
  page,
}) => {
  test.setTimeout(180_000);
  // Scène réglée sur un trottoir sans le mobilier du relevé de voirie (potelets, barrières) :
  // un potelet réel arrêterait la voiture avant ce qu'elle doit percuter.
  await page.goto(`${CHEMIN_JEU}?sanspcrs`);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Voiture = {
      x: number;
      z: number;
      speed: number;
      halfL: number;
      isBoat?: boolean;
      driver?: unknown;
    };
    type Objet = {
      x: number;
      z: number;
      ry: number;
      kind: string;
      down?: boolean;
      broken?: boolean;
    };
    type Vitre = {
      x: number;
      z: number;
      a: number;
      b: number;
      v0: number;
      broken: boolean;
      f: { nx: number; nz: number };
    };
    type Vec = { x: number; y: number; z: number };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      input: { down: Set<string> };
      vehicles: Voiture[];
      grid: { blocked(x: number, z: number): boolean };
      cam: { yaw: number };
      world: { furniture: { knockables: Objet[] }; knockExtra?: { items: Objet[] } };
      shotGlass: { index(): void; cells: Map<string, Vitre[]> };
      weapons: {
        trace(
          o: Vec,
          d: Vec,
          max: number,
          ignore: unknown,
        ): { kind: string; target?: { glassOf?: Objet } } | null;
      };
      player: {
        x: number;
        z: number;
        y: number;
        heading: number;
        h: { root: { position: { constructor: new (x: number, y: number, z: number) => Vec } } };
        vehicle: unknown;
        enterVehicle(v: Voiture): void;
        exitVehicle(): void;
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
    const pl = jeu.player;
    const Vec3 = pl.h.root.position.constructor;
    const tous = jeu.world.furniture.knockables.concat(
      jeu.world.knockExtra ? jeu.world.knockExtra.items : [],
    );
    // Une vitrine large, basse, avec 30 m de chaussée libre devant (ni mur, ni mobilier).
    jeu.shotGlass.index();
    const vitres: Vitre[] = [];
    for (const l of jeu.shotGlass.cells.values()) vitres.push(...l);
    vitres.sort((a, b) => Math.hypot(a.x - pl.x, a.z - pl.z) - Math.hypot(b.x - pl.x, b.z - pl.z));
    const libre = (p: Vitre) => {
      const nx = p.f.nx,
        nz = p.f.nz;
      if (p.b - p.a < 1.2 || p.v0 > 1) return false;
      for (let s = 1.2; s < 33; s += 0.5)
        for (const l of [-1.1, 0, 1.1])
          if (jeu.grid.blocked(p.x + nx * s + nz * l, p.z + nz * s - nx * l)) return false;
      for (const q of tous) {
        if (q.down) continue;
        const le = (q.x - p.x) * nx + (q.z - p.z) * nz,
          tr = (q.x - p.x) * nz - (q.z - p.z) * nx;
        if (le > 0 && le < 33 && Math.abs(tr) < 2.4) return false;
      }
      return true;
    };
    const vitre = vitres.find(libre);
    if (!vitre) return { vitre: false };
    const nx = vitre.f.nx,
      nz = vitre.f.nz;
    for (const v of [...jeu.vehicles])
      if (!v.isBoat && Math.hypot(v.x - vitre.x, v.z - vitre.z) < 60) jeu.removeVehicle(v);
    const Modele = jeu.vehicles.find((v) => !v.isBoat)!.constructor as new (
      type: string,
      x: number,
      z: number,
      cap: number,
    ) => Voiture;
    const v = new Modele("berline", vitre.x + nx * 25, vitre.z + nz * 25, Math.atan2(-nx, -nz));
    jeu.addVehicle(v);
    pl.x = v.x;
    pl.z = v.z;
    pl.enterVehicle(v);
    for (let i = 0; i < 300 && v.driver !== "player"; i++) jeu.update(1 / 30);
    // Lancée à 35 km/h droit dans la vitrine.
    let pointe = 0;
    for (let i = 0; i < 480 && !vitre.broken; i++) {
      const d = (v.x - vitre.x) * nx + (v.z - vitre.z) * nz;
      if (v.speed * 3.6 < 35 && d > v.halfL + 0.6) jeu.input.down.add("KeyW");
      else jeu.input.down.delete("KeyW");
      jeu.update(1 / 60);
      pointe = Math.max(pointe, v.speed * 3.6);
    }
    jeu.input.down.clear();
    const brisee = vitre.broken;
    pl.exitVehicle();
    for (let i = 0; i < 60; i++) jeu.update(1 / 30);
    // À pied, droit sur un banc en bois, de face : il bute contre lui.
    const bancs = tous
      .filter((o) => o.kind === "bench" && !o.down)
      .sort((a, b) => Math.hypot(a.x - pl.x, a.z - pl.z) - Math.hypot(b.x - pl.x, b.z - pl.z));
    let bute = -1;
    for (const b of bancs.slice(0, 40)) {
      const fx = Math.sin(b.ry),
        fz = Math.cos(b.ry);
      let ok = true;
      for (let s = -3; s <= 3.5; s += 0.5)
        if (jeu.grid.blocked(b.x + fx * s, b.z + fz * s)) ok = false;
      if (!ok) continue;
      pl.x = b.x + fx * 3;
      pl.z = b.z + fz * 3;
      pl.y = 0;
      jeu.cam.yaw = Math.atan2(fx, fz);
      pl.heading = jeu.cam.yaw + Math.PI;
      jeu.input.down.add("KeyW");
      let min = 9;
      for (let i = 0; i < 150; i++) {
        jeu.cam.yaw = Math.atan2(fx, fz);
        jeu.update(1 / 60);
        min = Math.min(min, (pl.x - b.x) * fx + (pl.z - b.z) * fz);
      }
      jeu.input.down.clear();
      bute = min;
      break;
    }
    // Une balle tirée de face au milieu d'un abribus : sa vitre du fond la prend.
    const abris = jeu.world.furniture.knockables
      .filter((o) => o.kind === "shelter" && !o.down && !o.broken)
      .sort((a, b) => Math.hypot(a.x - pl.x, a.z - pl.z) - Math.hypot(b.x - pl.x, b.z - pl.z));
    let vitreAbri = false;
    for (const a of abris.slice(0, 10)) {
      const fx = Math.sin(a.ry),
        fz = Math.cos(a.ry);
      const h = jeu.weapons.trace(
        new Vec3(a.x + fx * 6, 1.3, a.z + fz * 6),
        new Vec3(-fx, 0, -fz),
        10,
        pl,
      );
      // (un mur, ou un passant, une voiture de la circulation dans la ligne de tir : l'abribus
      // suivant)
      if (h && ["wall", "ped", "dog", "vehicle", "player"].includes(h.kind)) continue;
      vitreAbri = !!(h && h.kind === "debris" && h.target && h.target.glassOf === a);
      break;
    }
    return { vitre: true, brisee, pointe, bute, vitreAbri };
  });
  expect(essai.vitre).toBe(true);
  expect(essai.pointe).toBeGreaterThan(25);
  expect(essai.brisee).toBe(true);
  // (le banc : 0,3 m de demi-profondeur, le héros 0,35 m de rayon)
  expect(essai.bute).toBeGreaterThan(0.4);
  expect(essai.vitreAbri).toBe(true);
});

// Physique de l'eau (16 décembre 2026). Rien ne pouvait tomber dans le Rhône ni la Saône : pour
// le moteur physique, l'eau était un mur de 24 m au ras du parapet, et un corps projeté par-dessus
// restait couché en l'air sur le parapet. Désormais un corps qui passe le parapet tombe les quatre
// mètres jusqu'à l'eau, flotte et dérive avec le courant ; le héros, lui, se met à nager.
test("un corps projeté par-dessus le parapet tombe dans le Rhône et le héros se met à nager", async ({
  page,
}) => {
  test.setTimeout(240_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Corps = {
      pp?: { x: number; y: number; z: number };
      asleep?: boolean;
      kick(v: { x: number; y: number; z: number }, s: number): void;
    };
    type Passant = { rag: Corps | null; dead: boolean; die(de: null): void };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      player: {
        x: number;
        y: number;
        z: number;
        heading: number;
        swim?: boolean;
        rag: unknown;
        knockDown(v: { x: number; y: number; z: number }, spin: number): boolean;
      };
      peds: { spawnCiv(x: number, z: number, o: object): Passant };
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
    // Le quai du Rhône côté Presqu'île (parapet en x = 235, l'eau au-delà, pas de péniche ici).
    const pl = jeu.player;
    pl.x = 232.2;
    pl.z = -15;
    pl.y = 0;
    pl.heading = Math.PI / 2;
    const p = jeu.peds.spawnCiv(233.3, -10.5, {});
    for (let i = 0; i < 30; i++) jeu.update(1 / 30);
    p.die(null);
    jeu.update(1 / 30);
    p.rag?.kick({ x: 6, y: 4.2, z: 0 }, 1);
    const renverse = pl.knockDown({ x: 7, y: 4.5, z: 0 }, 2);
    for (let i = 0; i < 150; i++) {
      jeu.update(1 / 30);
      if (i % 10 === 0) await pause();
    }
    const c1 = p.rag?.pp ? { ...p.rag.pp } : null;
    for (let i = 0; i < 90; i++) jeu.update(1 / 30);
    const c2 = p.rag?.pp ? { ...p.rag.pp } : null;
    return {
      renverse,
      nage: !!pl.swim,
      xHeros: pl.x,
      yHeros: pl.y,
      corps: c1,
      derive: c1 && c2 ? Math.hypot(c2.x - c1.x, c2.z - c1.z) : 0,
      fige: !!p.rag?.asleep,
    };
  });
  expect(essai.renverse).toBe(true);
  // Le héros est passé par-dessus le parapet et nage dans le fleuve.
  expect(essai.nage).toBe(true);
  expect(essai.xHeros).toBeGreaterThan(236);
  expect(essai.yHeros).toBeLessThan(-3.5);
  // Le passant est tombé dans l'eau (6,6 m sous la rue, son vrai niveau depuis le 17 décembre),
  // y flotte et dérive avec le courant.
  expect(essai.corps).not.toBeNull();
  expect(essai.corps!.x).toBeGreaterThan(236);
  expect(essai.corps!.y).toBeLessThan(-5.5);
  expect(essai.corps!.y).toBeGreaterThan(-8.5);
  expect(essai.derive).toBeGreaterThan(0.3);
  expect(essai.fige).toBe(false);
});

// Les objets de la rue se prennent et se lancent : une chaise de terrasse jetée sur un passant le
// renverse, une autre jetée sur le flanc d'une voiture la cabosse ou en brise la vitre.
test("une chaise de terrasse lancée renverse un passant et cabosse une voiture", async ({
  page,
}) => {
  test.setTimeout(240_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Objet = { kind: string; x: number; z: number; down?: boolean; off?: boolean };
    type Passant = {
      health: number;
      dead: boolean;
      fly: unknown;
      rag: unknown;
      state: string;
      speed: number;
      timer: number;
      remove(): void;
    };
    type Vehicule = {
      rev: number;
      doors?: { glassGone?: boolean }[];
      screenBroken?: boolean;
      isBoat?: boolean;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      player: { x: number; z: number; heading: number; speed: number; vx: number; vz: number };
      peds: {
        list: (Passant & { x: number; z: number; persistent?: boolean })[];
        spawnCiv(x: number, z: number, o: object): Passant | null;
      };
      bodies: { ready: boolean; broken?: boolean };
      debris: { hash: Map<string, Objet[]> };
      carry: { held: unknown; throwIt(): void };
      input: { pressed: Set<string> };
      camera: {
        position: { set(x: number, y: number, z: number): void };
        lookAt(x: number, y: number, z: number): void;
        updateMatrixWorld(): void;
      };
      vehicles: (Vehicule & { x: number; z: number })[];
      addVehicle(v: Vehicule): void;
      removeVehicle(v: Vehicule): void;
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    jeu.newGame(false);
    const pause = () => new Promise((r) => setTimeout(r, 0));
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      await pause();
    }
    const pl = jeu.player;
    const pris = new Set<Objet>();
    // Le héros va prendre une chaise debout (la plus proche), puis revient l'arme à la main dans
    // une rue droite et dégagée vers le nord (x = 14,5).
    const prendre = async () => {
      const chaises: Objet[] = [];
      for (const l of jeu.debris.hash.values())
        for (const o of l)
          if (o.kind === "chair" && !o.down && !o.off && !pris.has(o)) chaises.push(o);
      chaises.sort(
        (a, b) => Math.hypot(a.x - pl.x, a.z - pl.z) - Math.hypot(b.x - pl.x, b.z - pl.z),
      );
      for (const c of chaises.slice(0, 40))
        for (let a = 0; a < 8; a++) {
          const h = (a * Math.PI) / 4;
          pris.add(c);
          pl.x = c.x - Math.sin(h) * 0.9;
          pl.z = c.z - Math.cos(h) * 0.9;
          pl.heading = h;
          pl.speed = pl.vx = pl.vz = 0;
          jeu.update(1 / 60);
          jeu.input.pressed.add("KeyG");
          jeu.update(1 / 60);
          jeu.input.pressed.clear();
          if (jeu.carry.held) {
            pl.x = 14.5;
            pl.z = -377.5;
            pl.heading = 0;
            for (let i = 0; i < 3; i++) jeu.update(1 / 60);
            await pause();
            return true;
          }
        }
      return false;
    };
    const degager = () => {
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && Math.abs(v.x - 14.5) < 12 && v.z > -390 && v.z < -350)
          jeu.removeVehicle(v);
      for (const p of [...jeu.peds.list])
        if (!p.persistent && Math.abs(p.x - 14.5) < 12 && p.z > -390 && p.z < -350) {
          p.remove();
          jeu.peds.list.splice(jeu.peds.list.indexOf(p), 1);
        }
    };
    const viser = (x: number, y: number, z: number) => {
      jeu.camera.position.set(pl.x, 1.9, pl.z - 3);
      jeu.camera.lookAt(x, y, z);
      jeu.camera.updateMatrixWorld();
    };
    // 1. Sur un passant à 5 m.
    if (!(await prendre())) return { chaise: false };
    degager();
    const passant = jeu.peds.spawnCiv(14.5, -372.5, {});
    if (!passant) return { chaise: true, passant: false };
    passant.state = "idle";
    passant.speed = 0;
    passant.timer = 99;
    const sante = passant.health;
    viser(14.5, 1.1, -372.5);
    jeu.carry.throwIt();
    let tombe = false;
    for (let i = 0; i < 120; i++) {
      jeu.update(1 / 60);
      if (passant.fly || passant.rag || passant.dead) tombe = true;
      if (i % 10 === 0) await pause();
    }
    const blesse = passant.health < sante;
    // 2. Sur le flanc d'une voiture garée en travers à 5,5 m.
    if (!(await prendre())) return { chaise: true, passant: true, tombe, blesse, voiture: false };
    degager();
    const Modele = jeu.vehicles.find((v) => !v.isBoat)!.constructor as new (
      t: string,
      x: number,
      z: number,
      h: number,
    ) => Vehicule & { x: number; z: number };
    const v = new Modele("berline", 14.5, -372, Math.PI / 2);
    jeu.addVehicle(v);
    for (let i = 0; i < 3; i++) jeu.update(1 / 60);
    viser(14.5, 1.0, -372);
    jeu.carry.throwIt();
    for (let i = 0; i < 150; i++) {
      jeu.update(1 / 60);
      if (i % 10 === 0) await pause();
    }
    const vitres = (v.doors || []).filter((d) => d.glassGone).length;
    return {
      chaise: true,
      passant: true,
      tombe,
      blesse,
      voiture: true,
      touchee: v.rev > 0 || vitres > 0 || !!v.screenBroken,
    };
  });
  expect(essai.chaise).toBe(true);
  expect(essai.passant).toBe(true);
  // Le passant touché par la chaise est renversé et blessé.
  expect(essai.tombe).toBe(true);
  expect(essai.blesse).toBe(true);
  // La voiture touchée au flanc est cabossée ou a perdu une vitre.
  expect(essai.voiture).toBe(true);
  expect(essai.touchee).toBe(true);
});

// Les portières et les capots arrachés (17 décembre 2026). Ils tombaient tout droit, traversaient
// les murs et les passants et se posaient à plat au même endroit. Ce sont maintenant des pièces du
// moteur physique : la tôle prend le vent, vole, retombe, glisse en étincelles, renverse qui elle
// touche, se ramasse et se lance comme les autres objets de la rue.
test("une portière arrachée renverse un passant, un capot soufflé vole haut et tout retombe à plat", async ({
  page,
}) => {
  test.setTimeout(240_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Point = { x: number; y: number; z: number };
    type Panneau = { s: number; front: boolean; hood: boolean; a: number };
    type Piece = { it: { kind: string }; piece: { position: Point } | null };
    type Passant = {
      x: number;
      z: number;
      health: number;
      dead: boolean;
      fly: unknown;
      rag: unknown;
      state: string;
      speed: number;
      timer: number;
      persistent?: boolean;
      remove(): void;
    };
    type Voiture = {
      x: number;
      z: number;
      isBoat?: boolean;
      def: { bike?: boolean };
      doors: Panneau[];
      door(cote: number, avant: boolean): Panneau | null;
      tearDoor(d: Panneau, elan: number, haut: number): void;
      explode(): void;
      repairBody(): void;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      vehicles: Voiture[];
      player: { x: number; z: number; heading: number; speed: number; vx: number; vz: number };
      peds: { list: Passant[]; spawnCiv(x: number, z: number, o: object): Passant | null };
      bodies: { ready: boolean; broken?: boolean };
      grid: { blocked(x: number, z: number): boolean };
      loosePanels: { count: number; last: { d: Piece } | null; live: { d: Piece }[] };
      carry: { held: { it: { kind: string } } | null; throwIt(): void };
      input: { pressed: Set<string> };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    jeu.newGame(false);
    const pause = () => new Promise((r) => setTimeout(r, 0));
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      await pause();
    }
    const pl = jeu.player;
    // La rue droite et dégagée vers le nord (x = 14,5).
    const X = 14.5,
      Z = -385;
    const degager = () => {
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && Math.abs(v.x - X) < 14 && Math.abs(v.z - Z) < 25) jeu.removeVehicle(v);
      for (const p of [...jeu.peds.list])
        if (!p.persistent && Math.abs(p.x - X) < 14 && Math.abs(p.z - Z) < 25) {
          p.remove();
          jeu.peds.list.splice(jeu.peds.list.indexOf(p), 1);
        }
    };
    // Le modèle est pris avant de vider la rue : il peut ne rester aucune voiture ensuite.
    const Modele = jeu.vehicles.find((v) => !v.isBoat)!.constructor as new (
      type: string,
      x: number,
      z: number,
      cap: number,
    ) => Voiture;
    pl.x = X - 6;
    pl.z = Z - 6;
    for (let i = 0; i < 20; i++) jeu.update(1 / 30);
    degager();
    // 1. La portière avant gauche, grande ouverte, arrachée d'un coup vers un passant à 2,6 m.
    const v = new Modele("berline", X, Z, 0);
    jeu.addVehicle(v);
    const passant = jeu.peds.spawnCiv(X + 2.6, Z + 0.9, {});
    if (!passant) return { passant: false };
    passant.state = "idle";
    passant.speed = 0;
    passant.timer = 99;
    const sante = passant.health;
    const n0 = jeu.loosePanels.count;
    const porte = v.door(1, true)!;
    porte.a = 0.9;
    v.tearDoor(porte, 7, 1);
    const piece = jeu.loosePanels.count > n0 ? jeu.loosePanels.last!.d : null;
    if (!piece) return { passant: true, piece: false };
    let tombe = false;
    for (let i = 0; i < 150; i++) {
      jeu.update(1 / 30);
      if (passant.fly || passant.rag || passant.dead) tombe = true;
      if (i % 10 === 0) await pause();
    }
    const P = piece.piece!.position;
    // Couchée à plat sur la chaussée (debout sur sa tranche, son milieu serait à 0,38 m).
    const porteAPlat = P.y < 0.25 && !jeu.grid.blocked(P.x, P.z);
    // 2. Ramassée et lancée (le passant à terre écarté : la touche G le bousculerait).
    passant.remove();
    jeu.peds.list.splice(jeu.peds.list.indexOf(passant), 1);
    pl.x = P.x - 0.8;
    pl.z = P.z;
    pl.heading = Math.PI / 2;
    pl.speed = pl.vx = pl.vz = 0;
    jeu.update(1 / 60);
    jeu.input.pressed.add("KeyG");
    jeu.update(1 / 60);
    jeu.input.pressed.clear();
    const tenue = jeu.carry.held ? jeu.carry.held.it.kind : null;
    if (jeu.carry.held) {
      for (let i = 0; i < 10; i++) jeu.update(1 / 60);
      jeu.carry.throwIt();
      for (let i = 0; i < 60; i++) jeu.update(1 / 30);
    }
    // 3. Une autre voiture explose : le capot part haut, tout retombe à plat hors des murs.
    v.repairBody();
    const reparee = v.doors.length;
    jeu.removeVehicle(v);
    const w = new Modele("berline", X, Z + 8, 0);
    jeu.addVehicle(w);
    pl.x = X - 6;
    pl.z = Z - 6;
    const n1 = jeu.loosePanels.count;
    w.explode();
    const vol = jeu.loosePanels.live.map((o) => o.d).filter((d) => d.piece && d !== piece);
    const haut = vol.map(() => 0);
    for (let i = 0; i < 300; i++) {
      jeu.update(1 / 30);
      vol.forEach((d, k) => {
        if (d.piece) haut[k] = Math.max(haut[k], d.piece.position.y);
      });
      if (i % 10 === 0) await pause();
    }
    const capot = vol.findIndex((d) => d.it.kind === "hood");
    const posees = vol.filter(
      (d) =>
        d.piece &&
        d.piece.position.y < 0.7 &&
        !jeu.grid.blocked(d.piece.position.x, d.piece.position.z),
    ).length;
    return {
      passant: true,
      piece: true,
      tombe,
      blesse: passant.health < sante,
      porteAPlat,
      tenue,
      reparee,
      arraches: jeu.loosePanels.count - n1,
      capotHaut: capot >= 0 ? haut[capot] : 0,
      posees,
      envol: vol.length,
    };
  });
  expect(essai.passant).toBe(true);
  expect(essai.piece).toBe(true);
  // Le passant touché par la portière est renversé et blessé.
  expect(essai.tombe, JSON.stringify(essai)).toBe(true);
  expect(essai.blesse).toBe(true);
  // La portière finit couchée à plat, hors des murs, et se ramasse.
  expect(essai.porteAPlat, JSON.stringify(essai)).toBe(true);
  expect(essai.tenue).toBe("door");
  // Au garage, la voiture retrouve ses six panneaux (quatre portières, capot, coffre).
  expect(essai.reparee).toBe(6);
  // L'explosion arrache le capot (toujours) qui monte à plus de 2,5 m, et tout retombe.
  expect(essai.arraches!).toBeGreaterThanOrEqual(1);
  expect(essai.capotHaut!, JSON.stringify(essai)).toBeGreaterThan(2.5);
  expect(essai.posees).toBe(essai.envol);
});

// Deux-roues de la circulation (17 décembre 2026). Un scooter, une moto ou un vélo de la
// circulation roule sur le même modèle penché que celui du héros et tombe pour de vrai : lancé
// dans le flanc d'une voiture, le motard passe par-dessus le guidon, la moto se couche ; pas trop
// blessé, il se relève, revient à sa moto, la relève et repart. Un cycliste qui arrive sur une
// portière qui s'ouvre passe par-dessus, et la portière est rabattue ou arrachée. Avant, le
// pilote restait assis sur sa selle quand ce n'était pas la voiture du héros qui le heurtait.
test("un motard renversé se relève et repart, un cycliste passe par-dessus une portière", async ({
  page,
}) => {
  test.setTimeout(240_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Quat = { x: number; y: number; z: number; w: number };
    type Pilote = {
      x: number;
      z: number;
      health: number;
      dead: boolean;
      rag: unknown;
      inVehicle: unknown;
    };
    type Porte = { s: number; front: boolean; hood: boolean; a: number };
    type Engin = {
      x: number;
      z: number;
      vx: number;
      vz: number;
      heading: number;
      speed: number;
      isBoat?: boolean;
      parked?: boolean;
      ai: unknown;
      driver: Pilote | "player" | null;
      lean?: number;
      q?: Quat | null;
      doors: Porte[];
      torn?: unknown[];
      physics(
        dt: number,
        c: { throttle: number; steer: number; handbrake: boolean },
        grille: unknown,
      ): number;
      openDoor(cote: number, avant: boolean, tenue: number): unknown;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Engin): void;
      removeVehicle(v: Engin): void;
      vehicles: Engin[];
      grid: unknown;
      player: { x: number; z: number };
      bodies: { ready: boolean; broken?: boolean };
      peds: { list: { x: number; z: number; inVehicle?: unknown }[] };
      traffic: { spawnTraffic(x: number, z: number, type: string): Engin | null };
      spills: { n: Record<string, number> };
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
    ) => Engin;
    // La rue droite vers l'ouest de l'essai de la moto, gardée vide.
    const X = 231.5,
      Z = -104.4,
      CAP = (3 * Math.PI) / 2;
    jeu.player.x = X - 20;
    jeu.player.z = Z + 6;
    const garder = new Set<Engin>();
    const degager = () => {
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && !garder.has(v) && Math.abs(v.z - Z) < 9 && v.x < X + 10 && v.x > X - 120)
          jeu.removeVehicle(v);
      for (const p of jeu.peds.list)
        if (!p.inVehicle && Math.abs(p.z - Z) < 7 && p.x < X + 10 && p.x > X - 120) p.z += 30;
    };
    const debout = (q?: Quat | null) => (q ? 1 - 2 * (q.x * q.x + q.z * q.z) : 1);
    // Un engin de la circulation, conduit par l'essai (son pilote reste en selle).
    const lancer = (type: string, vitesse: number) => {
      degager();
      const m = jeu.traffic.spawnTraffic(X, Z, type)!;
      garder.add(m);
      m.ai = null;
      m.x = X;
      m.z = Z;
      m.heading = CAP;
      m.vx = -vitesse;
      m.vz = 0;
      return m;
    };
    const rouler = (
      m: Engin,
      pilote: Pilote,
      n: number,
      gaz: number,
      chaque?: (i: number) => void,
    ) => {
      for (let i = 0; i < n; i++) {
        degager();
        if (chaque) chaque(i);
        // (gaz : la vitesse tenue, en m/s)
        if (m.driver === pilote)
          m.physics(
            1 / 30,
            { throttle: m.speed < gaz ? 0.6 : 0, steer: 0, handbrake: false },
            jeu.grid,
          );
        jeu.update(1 / 30);
      }
    };
    // 1. Une moto à 30 km/h dans le flanc d'une berline arrêtée en travers, 30 m plus loin.
    const moto = lancer("moto", 8.5);
    const motard = moto.driver as Pilote;
    const berline = new Modele("berline", X - 30, Z, 0);
    garder.add(berline);
    jeu.addVehicle(berline);
    let tombe = false,
      couchee = false;
    rouler(moto, motard, 150, 8.5, () => {
      if (moto.driver !== motard) tombe = true;
      if (tombe && (debout(moto.q) < 0.5 || Math.abs(moto.lean ?? 0) > 1)) couchee = true;
    });
    const auSol = { tombe, couchee, pv: Math.round(motard.health), mort: motard.dead };
    // Il se relève, va à sa moto, la relève et repart (au plus 30 s).
    garder.delete(berline);
    jeu.removeVehicle(berline);
    let remonte = -1;
    for (let i = 0; i < 900 && remonte < 0; i++) {
      jeu.update(1 / 30);
      if (moto.driver === motard) remonte = i / 30;
    }
    const x0 = moto.x,
      z0 = moto.z;
    for (let i = 0; i < 300; i++) jeu.update(1 / 30);
    const repart = Math.hypot(moto.x - x0, moto.z - z0);
    garder.delete(moto);
    // 2. Un vélo à 25 km/h le long d'une berline garée dont la portière s'ouvre devant lui.
    const velo = lancer("velo", 7);
    const cycliste = velo.driver as Pilote;
    const garee = new Modele("berline", X - 25, Z - 1.9, CAP);
    garee.parked = true;
    garder.add(garee);
    jeu.addVehicle(garee);
    const portes0 = garee.doors.length;
    let ouverte = false;
    rouler(velo, cycliste, 120, 7, () => {
      // (la portière du conducteur, côté rue, quand le vélo arrive à 6 m)
      if (!ouverte && velo.x < garee.x + 6) ouverte = !!garee.openDoor(1, true, 3);
    });
    const porte = garee.doors.find((d) => !d.hood && d.s === 1 && d.front);
    return {
      auSol,
      remonte,
      repart,
      ouverte,
      cycliste: {
        tombe: velo.driver !== cycliste,
        rag: !!cycliste.rag,
        pv: Math.round(cycliste.health),
      },
      porte: { arrachee: garee.doors.length < portes0, angle: porte ? porte.a : null },
      chutes: jeu.spills.n,
    };
  });
  // Le motard est désarçonné et la moto finit couchée sur le flanc.
  expect(essai.auSol.tombe, JSON.stringify(essai)).toBe(true);
  expect(essai.auSol.couchee, JSON.stringify(essai)).toBe(true);
  expect(essai.auSol.mort).toBe(false);
  // Il remonte dessus en moins de 30 s et repart.
  expect(essai.remonte, JSON.stringify(essai)).toBeGreaterThan(0);
  expect(essai.repart).toBeGreaterThan(3);
  // Le cycliste passe par-dessus la portière, qui est rabattue (presque fermée) ou arrachée.
  expect(essai.ouverte).toBe(true);
  expect(essai.cycliste.tombe, JSON.stringify(essai)).toBe(true);
  expect(essai.porte.arrachee || (essai.porte.angle ?? 1) < 0.5, JSON.stringify(essai)).toBe(true);
});

// Pare-chocs (17 décembre 2026). Un choc franc sur l'avant ou l'arrière fait sauter les agrafes du
// coin touché ; plus fort, le pare-chocs pend de l'autre coin, son bout sur la chaussée. En roulant
// il traîne en étincelles, s'use et finit arraché : il reste sur la route comme une pièce du moteur
// physique, qu'on peut ramasser. Derrière, la poutre. Le garage le remet. La berline est lancée à
// près de 70 km/h dans l'immeuble qui ferme la rue droite ; si le choc ne l'a laissé que décroché
// (le hasard du choc), il est mis à pendre comme un second choc l'aurait fait ; arraché d'un coup,
// le garage le remet d'abord.
test("un pare-chocs arraché pend, racle la route en étincelles et reste sur la chaussée", async ({
  page,
}) => {
  test.setTimeout(240_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Point = { x: number; y: number; z: number };
    type PareChocs = {
      e: number;
      state: number;
      a: number;
      pivot: unknown;
      panel?: { it: { kind: string }; piece: { position: Point } | null } | null;
    };
    type Voiture = {
      x: number;
      z: number;
      vx: number;
      vz: number;
      heading: number;
      speed: number;
      health: number;
      forwardSpeed: number;
      isBoat?: boolean;
      driver?: unknown;
      stalled?: boolean;
      bumpDrag: unknown;
      bumpers: PareChocs[];
      parts: unknown[];
      loosenBumper(b: PareChocs, h: number, pend: boolean): void;
      tearBumper(b: PareChocs, elan: number): boolean;
      repairBody(): void;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      input: { down: Set<string> };
      vehicles: Voiture[];
      player: {
        x: number;
        z: number;
        vehicle: Voiture | null;
        enterVehicle(v: Voiture): void;
      };
      god: boolean;
      police: { crime: unknown };
      bodies: { ready: boolean; broken?: boolean };
      effects: { rimPts?: { visible: boolean } };
      grid: { blocked(x: number, z: number): boolean };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    jeu.newGame(false);
    // (ni blessure ni arrestation : seul le pare-chocs est jugé)
    jeu.god = true;
    jeu.police.crime = () => {};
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
    // La rue droite vers l'ouest que ferme un immeuble vers x = 0,75.
    const X = 95,
      Z = -104.4;
    for (const v of [...jeu.vehicles])
      if (!v.isBoat && Math.abs(v.z - Z) < 7 && v.x < X + 10 && v.x > -5) jeu.removeVehicle(v);
    const v = new Modele("berline", X, Z, (3 * Math.PI) / 2);
    jeu.addVehicle(v);
    jeu.player.x = X;
    jeu.player.z = Z - 1.5;
    jeu.player.enterVehicle(v);
    for (let i = 0; i < 300 && v.driver !== "player"; i++) jeu.update(1 / 30);
    const avant = v.bumpers.find((b) => b.e > 0)!;
    const pieces = v.parts.length;
    let kmh = 0;
    for (let i = 0; i < 450 && !(kmh > 50 && v.speed < 2.5); i++) {
      if (v.speed * 3.6 < 68) jeu.input.down.add("KeyW");
      else jeu.input.down.delete("KeyW");
      jeu.update(1 / 30);
      kmh = Math.max(kmh, v.speed * 3.6);
      if (i % 8 === 0) await pause();
    }
    jeu.input.down.clear();
    const choc = avant.state;
    // (arraché d'un coup par le choc : le garage le remet, puis il est mis à pendre)
    if (avant.state === 3) v.repairBody();
    if (avant.state < 2) v.loosenBumper(avant, 1, true);
    for (let j = 0; j < 60; j++) jeu.update(1 / 30);
    const penche = avant.a;
    const pendant = v.parts.length;
    // Le choc laisse la voiture contre l'immeuble, et le jeu refuse d'arracher une pièce qui
    // tomberait dans un mur : on la remet dans l'axe de la rue, loin des façades.
    const degage = () => {
      v.x = 26;
      v.z = Z;
      v.heading = (3 * Math.PI) / 2;
      v.vx = v.vz = 0;
    };
    degage();
    // Marche arrière : le bout pendant traîne sur la chaussée. À 70 km/h, le conducteur passe une
    // fois sur trois par le pare-brise : il reprend le volant.
    if (jeu.player.vehicle !== v) {
      jeu.player.x = v.x;
      jeu.player.z = v.z + 2;
      jeu.player.enterVehicle(v);
      for (let j = 0; j < 300 && v.driver !== "player"; j++) jeu.update(1 / 30);
    }
    v.stalled = false;
    v.health = Math.max(v.health, 400);
    let traine = 0,
      etincelles = 0;
    // (au pas de course en arrière : 30 km/h au plus, la rue derrière est longue)
    for (let j = 0; j < 150 && avant.state === 2; j++) {
      if (v.forwardSpeed > -8) jeu.input.down.add("KeyS");
      else jeu.input.down.delete("KeyS");
      jeu.update(1 / 30);
      if (v.bumpDrag) traine++;
      if (jeu.effects.rimPts && jeu.effects.rimPts.visible) etincelles++;
      if (j % 8 === 0) await pause();
    }
    jeu.input.down.clear();
    const recul = { x: v.x, z: v.z, cale: v.stalled, auVolant: jeu.player.vehicle === v };
    // (abîmée, elle recule de travers et peut finir contre une autre façade)
    degage();
    jeu.update(1 / 30);
    if (avant.state !== 3) v.tearBumper(avant, 1.5);
    for (let j = 0; j < 150; j++) {
      jeu.update(1 / 30);
      if (j % 8 === 0) await pause();
    }
    const p = avant.panel;
    const piece = p && p.piece ? p.piece.position : null;
    const resultat = {
      kmh,
      choc,
      penche,
      traine,
      etincelles,
      recul,
      arrache: avant.state === 3,
      sorte: p ? p.it.kind : null,
      hauteur: piece ? piece.y : 99,
      dansUnMur: piece ? jeu.grid.blocked(piece.x, piece.z) : true,
      moins: pendant > pieces && v.parts.length < pendant,
      repare: false,
    };
    v.repairBody();
    resultat.repare = avant.state === 0 && v.parts.length === pieces && !avant.pivot;
    return resultat;
  });
  expect(essai.kmh).toBeGreaterThan(60);
  // Un choc franc à près de 70 km/h décroche au moins le pare-chocs avant.
  expect(essai.choc, JSON.stringify(essai)).toBeGreaterThanOrEqual(1);
  // Pendant, son bout libre descend jusqu'à la chaussée (une dizaine de degrés).
  expect(essai.penche, JSON.stringify(essai)).toBeGreaterThan(0.06);
  // En marche arrière, il racle la route en étincelles.
  expect(essai.traine, JSON.stringify(essai)).toBeGreaterThan(10);
  expect(essai.etincelles).toBeGreaterThan(5);
  // Arraché, c'est une pièce posée sur la chaussée, hors des murs, qui a quitté la voiture.
  expect(essai.arrache, JSON.stringify(essai)).toBe(true);
  expect(essai.sorte).toBe("bumper");
  expect(essai.hauteur, JSON.stringify(essai)).toBeLessThan(0.45);
  expect(essai.dansUnMur).toBe(false);
  expect(essai.moins).toBe(true);
  // Le garage le remet en place.
  expect(essai.repare).toBe(true);
});

// Contacts entre voitures, corps et passants (17 décembre 2026). Une voiture au pas traversait les
// passants sans rien leur faire, roulait à travers les corps étendus (sortis du moteur physique une
// fois immobiles) et un corps projeté traversait la foule. Maintenant : au pas, le passant est
// repoussé hors de la voiture et recule en titubant ; un peu plus vite, il tombe sur le capot ; un
// corps couché revient dans le moteur physique quand une voiture arrive et la roue monte dessus ;
// un corps lancé renverse ceux qu'il rencontre. Rue droite et dégagée vers le nord (x = 14,5).
test("une voiture au pas pousse un passant puis le renverse, roule sur un corps, et un corps projeté renverse un passant", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Point = { x: number; y: number; z: number };
    type Corps = { rag: unknown; pp?: Point; headP?: Point };
    type Passant = {
      x: number;
      z: number;
      health: number;
      dead: boolean;
      fly: unknown;
      rag: Corps | null;
      state: string;
      speed: number;
      timer: number;
      persistent?: boolean;
      remove(): void;
      damage(n: number, de: null, sorte: string): void;
    };
    type Voiture = {
      x: number;
      z: number;
      heading: number;
      halfL: number;
      halfW: number;
      speed: number;
      driver?: unknown;
      isBoat?: boolean;
      bodyBumps?: number;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      input: { down: Set<string> };
      vehicles: Voiture[];
      peds: { list: Passant[]; spawnCiv(x: number, z: number, o: object): Passant | null };
      player: {
        x: number;
        z: number;
        health: number;
        enterVehicle(v: Voiture): void;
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
    const pl = jeu.player;
    const X = 14.5,
      Z = -390;
    const degager = () => {
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && Math.abs(v.x - X) < 12 && v.z > Z - 20 && v.z < Z + 60)
          jeu.removeVehicle(v);
      for (const p of [...jeu.peds.list])
        if (!p.persistent && Math.abs(p.x - X) < 12 && p.z > Z - 20 && p.z < Z + 60) {
          p.remove();
          jeu.peds.list.splice(jeu.peds.list.indexOf(p), 1);
        }
    };
    const Modele = jeu.vehicles.find((v) => !v.isBoat)!.constructor as new (
      type: string,
      x: number,
      z: number,
      cap: number,
    ) => Voiture;
    const passant = (x: number, z: number) => {
      const p = jeu.peds.spawnCiv(x, z, {})!;
      p.state = "idle";
      p.speed = 0;
      p.timer = 99;
      return p;
    };
    const auVolant = async (x: number, z: number) => {
      const v = new Modele("berline", x, z, 0);
      jeu.addVehicle(v);
      pl.x = x + 1.5;
      pl.z = z;
      pl.enterVehicle(v);
      for (let i = 0; i < 300 && v.driver !== "player"; i++) jeu.update(1 / 30);
      await pause();
      return v;
    };
    const descendre = async (v: Voiture) => {
      jeu.input.down.clear();
      pl.exitVehicle(true);
      for (let i = 0; i < 40; i++) jeu.update(1 / 30);
      jeu.removeVehicle(v);
      await pause();
    };
    // 1 et 2. Au pas (≈ 4 km/h) puis un peu plus vite (≈ 9 km/h) sur un passant arrêté devant.
    const auPas = async (cible: number) => {
      degager();
      pl.x = X + 4;
      pl.z = Z;
      const v = await auVolant(X, Z);
      const p = passant(X + 0.3, Z + 7);
      const sante = p.health;
      let ecart = 9,
        tombe = false;
      for (let i = 0; i < 240; i++) {
        if (v.speed < cible) jeu.input.down.add("KeyW");
        else jeu.input.down.delete("KeyW");
        jeu.update(1 / 60);
        const fx = Math.sin(v.heading),
          fz = Math.cos(v.heading);
        const devant = (p.x - v.x) * fx + (p.z - v.z) * fz - v.halfL;
        const cote = Math.abs((p.x - v.x) * fz - (p.z - v.z) * fx);
        if (p.fly || p.rag) tombe = true;
        else if (cote < v.halfW) ecart = Math.min(ecart, devant);
        if (i % 10 === 0) await pause();
      }
      await descendre(v);
      return { ecart, tombe, blessure: sante - p.health };
    };
    const pas = await auPas(1.1);
    const vite = await auPas(2.6);
    // 3. Un corps étendu en travers de la chaussée ; la voiture arrive à 30 km/h, une roue dans
    // l'axe du bassin. (Un corps tombé dans l'axe de la roue glisse sous la caisse au lieu d'être
    // franchi : on rejoue la chute, au plus 5 fois, jusqu'à ce qu'il tombe en travers.)
    const rouler = async () => {
      degager();
      let mort = passant(X, Z + 14);
      for (let tour = 0; tour < 5; tour++) {
        if (tour > 0) mort = passant(X, Z + 14);
        pl.x = X + 4;
        pl.z = Z + 10;
        mort.damage(500, null, "bullet");
        for (let i = 0; i < 400 && !(mort.rag && !mort.rag.rag); i++) {
          jeu.update(1 / 60);
          if (i % 20 === 0) await pause();
        }
        const r = mort.rag;
        if (!r || !r.pp || !r.headP) break;
        const dx = Math.abs(r.pp.x - r.headP.x),
          dz = Math.abs(r.pp.z - r.headP.z);
        if (dx > 0.5 * dz || tour === 4) break;
        degager();
      }
      const fige = !!(mort.rag && !mort.rag.rag);
      const bassin =
        mort.rag && mort.rag.pp ? { x: mort.rag.pp.x, z: mort.rag.pp.z } : { x: X, z: Z + 14 };
      const v3 = await auVolant(bassin.x + 0.78, Z - 4);
      let reveille = false,
        passe = false;
      for (let i = 0; i < 300 && !passe; i++) {
        if (v3.speed < 8.5) jeu.input.down.add("KeyW");
        else jeu.input.down.delete("KeyW");
        jeu.update(1 / 60);
        if (mort.rag && mort.rag.rag) reveille = true;
        passe = v3.z > bassin.z + 4;
        if (i % 10 === 0) await pause();
      }
      const bosses = v3.bodyBumps || 0;
      await descendre(v3);
      return { fige, reveille, passe, bosses };
    };
    // (il arrive que le corps ait tourné assez pour que la roue passe à côté : scène rejouée)
    let corps = await rouler();
    for (let k = 0; k < 2 && !corps.bosses; k++) corps = await rouler();
    // 4. Un passant lancé à 32 km/h vers un autre, 3 m plus loin.
    degager();
    pl.x = X - 8;
    pl.z = Z + 20;
    const lance = passant(X, Z + 20);
    const cible = passant(X, Z + 23);
    for (let i = 0; i < 2; i++) jeu.update(1 / 60);
    const santeCible = cible.health;
    (lance as unknown as { fly: object }).fly = { vx: 0, vz: 9, vy: 1.2, spin: 1 };
    let renverse = false;
    for (let i = 0; i < 150; i++) {
      jeu.update(1 / 60);
      if (cible.fly || cible.rag) renverse = true;
      if (i % 10 === 0) await pause();
    }
    return {
      pas,
      vite,
      corps,
      foule: { renverse, blessure: santeCible - cible.health },
    };
  });
  // Au pas : le passant reste hors de la voiture (l'avant ne le traverse pas) et ne tombe pas.
  expect(essai.pas.ecart, JSON.stringify(essai)).toBeGreaterThan(0.1);
  expect(essai.pas.tombe, JSON.stringify(essai)).toBe(false);
  // Un peu plus vite : renversé, légèrement blessé.
  expect(essai.vite.tombe, JSON.stringify(essai)).toBe(true);
  expect(essai.vite.blessure).toBeGreaterThan(0);
  expect(essai.vite.blessure).toBeLessThan(40);
  // Le corps immobile revient dans le moteur physique, la roue monte dessus.
  expect(essai.corps.fige, JSON.stringify(essai)).toBe(true);
  expect(essai.corps.reveille, JSON.stringify(essai)).toBe(true);
  expect(essai.corps.passe, JSON.stringify(essai)).toBe(true);
  expect(essai.corps.bosses, JSON.stringify(essai)).toBeGreaterThan(0);
  // Le corps lancé renverse le passant qu'il rencontre.
  expect(essai.foule.renverse, JSON.stringify(essai)).toBe(true);
  expect(essai.foule.blessure).toBeGreaterThan(0);
});

// Les arbres (18 décembre 2026). Un arbre percuté était un bloc d'un mètre qui ne bougeait pas :
// la voiture s'arrêtait net contre un jeune arbre de 6 m comme contre un platane centenaire, et
// le houppier restait immobile. Le tronc est maintenant dans le moteur physique à sa vraie
// grosseur ; un choc fait osciller le houppier et tomber des brindilles (des feuilles hors
// saison) ; un jeune arbre plie sous une voiture à 35 km/h et reste penché, et à 55 km/h il est
// arraché de sa fosse et tombe, la voiture perdant ce que l'arbre a pris et continuant sa route.
test("un jeune arbre plie à 35 km/h et s'arrache à 55 km/h, un platane percuté tremble et perd ses brindilles", async ({
  page,
}) => {
  test.setTimeout(300_000);
  // Scène réglée sur un trottoir sans le mobilier du relevé de voirie (potelets, barrières) :
  // un potelet réel arrêterait la voiture avant ce qu'elle doit percuter.
  await page.goto(`${CHEMIN_JEU}?sanspcrs`);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Voiture = {
      x: number;
      z: number;
      vx: number;
      vz: number;
      heading: number;
      speed: number;
      isBoat?: boolean;
    };
    type Arbre = {
      x: number;
      z: number;
      height?: number;
      ti?: unknown;
      down?: boolean;
      sw?: { leanTo: number } | null;
      lean?: { a: number } | null;
      m: { H: number; vSnap: number };
    };
    type Chute = {
      t: Arbre;
      q?: { x: number; y: number; z: number; w: number };
      p?: { y: number };
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      vehicles: Voiture[];
      grid: { blocked(x: number, z: number): boolean };
      world: { trees: Arbre[] };
      treeFall: { ensure(): void; fallen: Chute[]; leaves: { n: number } | null };
      player: {
        x: number;
        z: number;
        enterVehicle(v: Voiture): void;
        exitVehicle(force?: boolean): void;
      };
      bodies: {
        ready: boolean;
        broken?: boolean;
        dyn: { cars: Map<Voiture, { vel: { set(x: number, y: number, z: number): void } }> };
      };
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
    const pl = jeu.player;
    jeu.treeFall.ensure();
    const lancer = (v: Voiture, vx: number, vz: number) => {
      v.vx = vx;
      v.vz = vz;
      const r = jeu.bodies.dyn.cars.get(v);
      if (r) r.vel.set(vx, 0, vz);
    };
    const pris = new Set<Arbre>();
    // Un arbre de la hauteur voulue, 14 m de voie libre devant lui et 7 m derrière (ni mur, ni
    // autre arbre).
    const trouver = (h0: number, h1: number) => {
      const liste = jeu.world.trees
        .filter((t) => t.ti && !pris.has(t) && (t.height || 0) >= h0 && (t.height || 0) <= h1)
        .sort((a, b) => Math.hypot(a.x - pl.x, a.z - pl.z) - Math.hypot(b.x - pl.x, b.z - pl.z));
      for (const t of liste) {
        if (Math.hypot(t.x - pl.x, t.z - pl.z) > 700) break;
        for (let h = 0; h < 8; h++) {
          const a = (h / 8) * Math.PI * 2,
            ux = Math.sin(a),
            uz = Math.cos(a);
          let libre = true;
          for (let s = -7; s < 14 && libre; s += 0.5)
            for (let l = -1.6; l <= 1.6; l += 0.4)
              if (jeu.grid.blocked(t.x + ux * s + uz * l, t.z + uz * s - ux * l)) {
                libre = false;
                break;
              }
          if (
            libre &&
            jeu.world.trees.some(
              (o) =>
                o !== t &&
                Math.hypot(o.x - t.x, o.z - t.z) < 15 &&
                Math.abs((o.x - t.x) * uz - (o.z - t.z) * ux) < 2 &&
                (o.x - t.x) * ux + (o.z - t.z) * uz > -7,
            )
          )
            libre = false;
          if (libre) {
            pris.add(t);
            return { t, ux, uz };
          }
        }
      }
      return null;
    };
    // La berline lancée à kmh sur l'arbre depuis 11 m ; n images ensuite.
    const foncer = (c: { t: Arbre; ux: number; uz: number }, kmh: number, n: number) => {
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && Math.hypot(v.x - c.t.x, v.z - c.t.z) < 40) jeu.removeVehicle(v);
      const cap = Math.atan2(-c.ux, -c.uz);
      const v = new Modele("berline", c.t.x + c.ux * 11, c.t.z + c.uz * 11, cap);
      jeu.addVehicle(v);
      pl.x = v.x;
      pl.z = v.z;
      pl.enterVehicle(v);
      for (let i = 0; i < 30; i++) jeu.update(1 / 60);
      v.heading = cap;
      lancer(v, (-c.ux * kmh) / 3.6, (-c.uz * kmh) / 3.6);
      let vitesse = 0;
      for (let i = 0; i < n; i++) {
        jeu.update(1 / 60);
        // (la vitesse un tiers de seconde après le choc : l'arbre est à 11 m, ~0,7 s à 55 km/h)
        if (i === 62) vitesse = v.speed * 3.6;
      }
      const fin = v.speed * 3.6;
      pl.exitVehicle(true);
      for (let i = 0; i < 20; i++) jeu.update(1 / 60);
      return { v, vitesse, fin };
    };
    // 1. Un jeune arbre (4 à 6,5 m) à 55 km/h : arraché, il tombe, la voiture continue.
    const jeune = trouver(4, 6.5);
    if (!jeune) return { jeune: false };
    const a1 = foncer(jeune, 55, 220);
    const chute = jeu.treeFall.fallen.find((d) => d.t === jeune.t);
    let penche = 0;
    if (chute && chute.q) {
      const q = chute.q;
      // (la hauteur de l'axe du tronc : y de l'image de (0, 1, 0) par le quaternion)
      penche = (Math.acos(Math.min(1, 1 - 2 * (q.x * q.x + q.z * q.z))) * 180) / Math.PI;
    }
    // 2. Un autre jeune arbre à 35 km/h : il plie et reste debout, la voiture s'arrête.
    const second = trouver(4, 6.5);
    if (!second) return { jeune: true, second: false };
    const a2 = foncer(second, 35, 240);
    const plie = second.t.sw ? second.t.sw.leanTo : second.t.lean ? second.t.lean.a : 0;
    // 3. Un grand arbre (plus de 14 m) à 40 km/h : il tient, son houppier tremble et s'effeuille.
    const grand = trouver(14, 40);
    if (!grand) return { jeune: true, second: true, grand: false };
    const avant = jeu.treeFall.leaves ? jeu.treeFall.leaves.n : 0;
    const a3 = foncer(grand, 40, 90);
    return {
      jeune: true,
      second: true,
      grand: true,
      h1: jeune.t.height,
      arrache: !!jeune.t.down,
      vitesse1: a1.vitesse,
      penche,
      h2: second.t.height,
      debout2: !second.t.down,
      plie,
      fin2: a2.fin,
      debout3: !grand.t.down,
      tremble: !!grand.t.sw,
      brindilles: (jeu.treeFall.leaves ? jeu.treeFall.leaves.n : 0) - avant,
      fin3: a3.fin,
    };
  });
  const info = JSON.stringify(essai);
  expect(essai.jeune, info).toBe(true);
  expect(essai.second, info).toBe(true);
  expect(essai.grand, info).toBe(true);
  expect(essai.arrache, info).toBe(true);
  expect(essai.vitesse1, info).toBeGreaterThan(5);
  expect(essai.vitesse1, info).toBeLessThan(45);
  expect(essai.penche, info).toBeGreaterThan(45);
  expect(essai.debout2, info).toBe(true);
  expect(essai.plie, info).toBeGreaterThan(0.08);
  expect(essai.fin2, info).toBeLessThan(5);
  expect(essai.debout3, info).toBe(true);
  expect(essai.tremble, info).toBe(true);
  expect(essai.brindilles, info).toBeGreaterThan(0);
  expect(essai.fin3, info).toBeLessThan(5);
});

// Une bouche d'incendie arrachée par une voiture crache une colonne d'eau d'une dizaine de mètres
// (jet de 100 mm à ~14 m/s) : sa poussée soulève ce qui passe dessus. Un passant posé sur la
// bouche est projeté en l'air, le héros qui marche dessus tombe et se fait tremper, une poubelle
// monte dans la colonne, et l'eau s'étale sur la chaussée.
test("une bouche d'incendie arrachée crache une colonne d'eau qui soulève passant, héros et poubelle", async ({
  page,
}) => {
  test.setTimeout(300_000);
  // Scène réglée sur un trottoir sans le mobilier du relevé de voirie (potelets, barrières) :
  // un potelet réel arrêterait la voiture avant ce qu'elle doit percuter.
  await page.goto(`${CHEMIN_JEU}?sanspcrs`);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Voiture = {
      x: number;
      z: number;
      vx: number;
      vz: number;
      heading: number;
      isBoat?: boolean;
    };
    type Objet = { x: number; z: number; kind: string; down: boolean };
    type Morceau = { piece: { position: { x: number; y: number; z: number } } };
    type Vecteur = {
      x: number;
      y: number;
      z: number;
      set(x: number, y: number, z: number): Vecteur;
      clone(): Vecteur;
    };
    type Corps = { pelvisY?: number } | null;
    type Passant = { x: number; z: number; rag: Corps; persistent?: boolean };
    type Jet = { it: Objet | null; p: number; top: number; wetR: number };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      vehicles: Voiture[];
      grid: { blocked(x: number, z: number): boolean };
      world: { furniture: { knockables: Objet[] } };
      geysers: { list: Jet[] };
      debris: {
        pieceOf(o: Objet): { position: Vecteur };
        setDown(o: Objet, bas: boolean): void;
        boxOf(o: Objet): unknown;
        addBody(
          p: { position: Vecteur },
          o: Objet,
          b: unknown,
          v: Vecteur,
          s: Vecteur,
          neuf: boolean,
        ): Morceau;
      };
      peds: { list: Passant[]; spawnCiv(x: number, z: number): Passant };
      player: {
        x: number;
        z: number;
        rag: Corps;
        stains: { wet: number };
        enterVehicle(v: Voiture): void;
        exitVehicle(force?: boolean): void;
      };
      bodies: {
        ready: boolean;
        broken?: boolean;
        dyn: { cars: Map<Voiture, { vel: { set(x: number, y: number, z: number): void } }> };
      };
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
    const pl = jeu.player;
    // Une bouche avec 16 m de voie libre devant elle et 4 m derrière.
    const bouches = jeu.world.furniture.knockables
      .filter((o) => o.kind === "hydrant" && !o.down)
      .sort((a, b) => Math.hypot(a.x - pl.x, a.z - pl.z) - Math.hypot(b.x - pl.x, b.z - pl.z));
    let c: { it: Objet; ux: number; uz: number } | null = null;
    for (const it of bouches) {
      if (Math.hypot(it.x - pl.x, it.z - pl.z) > 700) break;
      for (let h = 0; h < 8 && !c; h++) {
        const a = (h / 8) * Math.PI * 2,
          ux = Math.sin(a),
          uz = Math.cos(a);
        let libre = true;
        for (let s = -4; s < 16 && libre; s += 0.5) {
          if (s > -0.8 && s < 1) continue;
          for (let l = -1.3; l <= 1.3; l += 0.4)
            if (jeu.grid.blocked(it.x + ux * s + uz * l, it.z + uz * s - ux * l)) {
              libre = false;
              break;
            }
        }
        if (libre) c = { it, ux, uz };
      }
      if (c) break;
    }
    if (!c) return { bouche: false };
    const it = c.it;
    // 1. Une berline à 32 km/h dans la bouche : arrachée, l'eau jaillit.
    for (const v of [...jeu.vehicles])
      if (!v.isBoat && Math.hypot(v.x - it.x, v.z - it.z) < 40) jeu.removeVehicle(v);
    const cap = Math.atan2(-c.ux, -c.uz);
    const v = new Modele("berline", it.x + c.ux * 12, it.z + c.uz * 12, cap);
    jeu.addVehicle(v);
    pl.x = v.x;
    pl.z = v.z;
    pl.enterVehicle(v);
    for (let i = 0; i < 30; i++) jeu.update(1 / 60);
    v.heading = cap;
    const vx = (-c.ux * 32) / 3.6,
      vz = (-c.uz * 32) / 3.6;
    v.vx = vx;
    v.vz = vz;
    const r = jeu.bodies.dyn.cars.get(v);
    if (r) r.vel.set(vx, 0, vz);
    for (let i = 0; i < 100; i++) jeu.update(1 / 60);
    pl.exitVehicle(true);
    for (let i = 0; i < 20; i++) jeu.update(1 / 60);
    jeu.removeVehicle(v);
    const jet = jeu.geysers.list.find((q) => q.it === it);
    if (!jet) return { bouche: true, cassee: it.down, jet: false };
    for (let i = 0; i < 60; i++) jeu.update(1 / 60);
    const pression = jet.p,
      colonne = jet.top;
    // 2. Un passant posé sur la bouche.
    for (const p of jeu.peds.list)
      if (!p.persistent && Math.hypot(p.x - it.x, p.z - it.z) < 6) {
        p.x += 30;
        p.z += 30;
      }
    const passant = jeu.peds.spawnCiv(it.x + 0.05, it.z + 0.04);
    let bassin = 0;
    for (let i = 0; i < 90; i++) {
      jeu.update(1 / 60);
      if (passant.rag) bassin = Math.max(bassin, passant.rag.pelvisY || 0);
    }
    // 3. Le héros arrive à pied sur la bouche.
    pl.x = it.x - c.ux * 3;
    pl.z = it.z - c.uz * 3;
    for (let i = 0; i < 30; i++) jeu.update(1 / 60);
    pl.x = it.x + 0.03;
    pl.z = it.z - 0.03;
    let tombe = false;
    for (let i = 0; i < 90; i++) {
      jeu.update(1 / 60);
      if (pl.rag) tombe = true;
    }
    const mouille = pl.stains.wet;
    for (let i = 0; i < 240 && pl.rag; i++) jeu.update(1 / 60);
    // 4. Une poubelle lâchée sur la bouche.
    const poubelle = jeu.world.furniture.knockables
      .filter((o) => o.kind === "bin" && !o.down)
      .sort((a, b) => Math.hypot(a.x - it.x, a.z - it.z) - Math.hypot(b.x - it.x, b.z - it.z))[0];
    let haut = 0;
    if (poubelle) {
      const D = jeu.debris;
      const piece = D.pieceOf(poubelle);
      D.setDown(poubelle, true);
      piece.position.set(it.x + 0.04, 0.45, it.z);
      const zero = piece.position.clone().set(0, 0, 0);
      const m = D.addBody(piece, poubelle, D.boxOf(poubelle), zero, zero.clone(), true);
      for (let i = 0; i < 120; i++) {
        jeu.update(1 / 60);
        haut = Math.max(haut, m.piece.position.y);
      }
    }
    return {
      bouche: true,
      cassee: it.down,
      jet: true,
      pression,
      colonne,
      bassin,
      tombe,
      mouille,
      poubelle: !!poubelle,
      haut,
      flaque: jet.wetR,
    };
  });
  const info = JSON.stringify(essai);
  expect(essai.bouche, info).toBe(true);
  expect(essai.cassee, info).toBe(true);
  expect(essai.jet, info).toBe(true);
  expect(essai.pression, info).toBeGreaterThan(0.8);
  // (~10 m de haut à pleine pression)
  expect(essai.colonne, info).toBeGreaterThan(7);
  // (le bassin d'un passant debout est à ~0,95 m)
  expect(essai.bassin, info).toBeGreaterThan(1.3);
  expect(essai.tombe, info).toBe(true);
  expect(essai.mouille, info).toBeGreaterThan(0.2);
  expect(essai.poubelle, info).toBe(true);
  expect(essai.haut, info).toBeGreaterThan(2);
  expect(essai.flaque, info).toBeGreaterThan(3);
});

// Le souffle d'un rotor : un hélicoptère de deux tonnes en vol stationnaire jette l'air vers le bas
// (théorie de la quantité de mouvement, ~10 m/s dans le disque, ~20 m/s dans le sillage) et cet air
// file au ras du sol. À 3 m de haut au-dessus du gravier de Bellecour, la poussière monte, les
// passants s'en écartent ou titubent ; au-dessus d'une terrasse, les chaises se renversent ; à 40 m
// de haut, il ne reste qu'une brise.
test("le souffle d'un hélicoptère soulève la poussière, chasse les passants et renverse les chaises", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Objet = { x: number; z: number; kind: string; down: boolean; off?: boolean };
    type Helico = {
      x: number;
      y: number;
      z: number;
      vy: number;
      rotorK: number;
      engine: boolean;
      landed: boolean;
      sync(): void;
      m: { rotor: { rotation: { y: number } } };
    };
    type Passant = { x: number; z: number; rag: unknown; fly: unknown; removed?: boolean };
    type Vent = { x: number; y: number; z: number; u: number };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      helis: {
        list: Helico[];
        fly: (h: Helico, dt: number, c: unknown) => number;
      };
      downwash: {
        src: { Ug: number }[];
        windAt(x: number, y: number, z: number): Vent;
        puffs: { n: number } | null;
        level: number;
        stats: { tipped: number; people: number; staggered: number; knocked: number };
      };
      world: { furniture: { knockables: Objet[] }; knockExtra?: { items: Objet[] } };
      peds: { list: Passant[]; spawnCiv(x: number, z: number): Passant };
      player: { x: number; z: number; vehicle: unknown };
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
    const pas = async (n: number) => {
      for (let i = 0; i < n; i++) {
        jeu.update(1 / 60);
        if (i % 30 === 0) await pause();
      }
    };
    const h = jeu.helis.list[0];
    if (!h) return { helico: false };
    // L'hélicoptère tenu en vol stationnaire à `alt` m au-dessus de (x, z).
    const tenu = { alt: 3, x: h.x, z: h.z, on: true };
    const vole = jeu.helis.fly;
    jeu.helis.fly = function (hh: Helico, dt: number, c: unknown) {
      if (hh !== h || !tenu.on) return vole.call(this, hh, dt, c);
      hh.rotorK = 1;
      hh.engine = true;
      hh.landed = false;
      hh.vy = 0;
      hh.y = 1.07 + tenu.alt;
      hh.x = tenu.x;
      hh.z = tenu.z;
      hh.sync();
      hh.m.rotor.rotation.y += dt * 42;
      return 0;
    };
    h.rotorK = 1;
    h.landed = false;
    const pl = jeu.player;
    const x0 = h.x,
      z0 = h.z;
    // 1. À 3 m au-dessus de son aire sur Bellecour, des passants autour, le héros à 10 m.
    pl.x = x0 + 10;
    pl.z = z0;
    const passants: { p: Passant; r: number; a: number }[] = [];
    for (let i = 0; i < 8; i++) {
      const a = i * 0.785,
        r = 5 + (i % 4) * 2;
      passants.push({ p: jeu.peds.spawnCiv(x0 + Math.sin(a) * r, z0 + Math.cos(a) * r), r, a });
    }
    await pas(240);
    const vent = jeu.downwash.windAt(x0 + 8, 1, z0).u;
    const poussiere = jeu.downwash.puffs ? jeu.downwash.puffs.n : 0;
    const ressenti = jeu.downwash.level;
    let chasses = 0;
    for (const q of passants)
      if (q.p.removed || q.p.rag || q.p.fly || Math.hypot(q.p.x - x0, q.p.z - z0) > q.r + 3)
        chasses++;
    // 2. À 40 m de haut : une brise.
    tenu.alt = 40;
    await pas(60);
    const haut = jeu.downwash.src.length ? jeu.downwash.src[0].Ug : 0;
    // 3. À 3 m au-dessus d'une terrasse (ou de ce qui tient debout sans être fixé).
    const legers = ["chair", "table", "parasol", "bucket", "bloom", "fruit"];
    const tous = jeu.world.furniture.knockables
      .concat(jeu.world.knockExtra ? jeu.world.knockExtra.items : [])
      .filter((o) => legers.includes(o.kind) && !o.down && !o.off);
    // (une terrasse d'abord : le dimanche, le plus gros groupe est le marché aux fleurs, des seaux
    // pleins d'eau que le souffle ne renverse pas)
    const terrasse = tous.filter((o) => ["chair", "table", "parasol"].includes(o.kind));
    const choix = terrasse.length >= 4 ? terrasse : tous;
    let cible: Objet | null = null,
      mieux = 0;
    for (const o of choix) {
      let n = 0;
      for (const q of choix) if (Math.abs(q.x - o.x) < 5 && Math.abs(q.z - o.z) < 5) n++;
      if (n > mieux) {
        mieux = n;
        cible = o;
      }
    }
    let renverses = 0;
    if (cible) {
      const proches = tous.filter((q) => Math.hypot(q.x - cible!.x, q.z - cible!.z) < 10);
      tenu.alt = 3;
      tenu.x = cible.x;
      tenu.z = cible.z;
      pl.x = cible.x + 15;
      pl.z = cible.z;
      await pas(180);
      renverses = proches.filter((q) => q.down).length;
    }
    tenu.on = false;
    return {
      helico: true,
      vent,
      poussiere,
      ressenti,
      chasses,
      haut,
      legers: tous.length,
      renverses,
      stats: jeu.downwash.stats,
    };
  });
  const info = JSON.stringify(essai);
  expect(essai.helico, info).toBe(true);
  // (~16 m/s au ras du sol à 3 m de haut, à 8 m de l'axe ~12 m/s)
  expect(essai.vent, info).toBeGreaterThan(8);
  expect(essai.poussiere, info).toBeGreaterThan(20);
  expect(essai.ressenti, info).toBeGreaterThan(0.1);
  expect(essai.chasses, info).toBeGreaterThanOrEqual(4);
  expect(essai.haut, info).toBeLessThan(7);
  if (essai.legers) expect(essai.renverses, info).toBeGreaterThanOrEqual(1);
});

// Le vent de Lyon : la bise ou le vent du sud soufflent par rafales qui courent sur la ville.
// Dans la rue, une part du vent des toits (moins entre deux façades, presque tout sur une place) ;
// les cimes se couchent sous le vent, les feuilles mortes et les papiers glissent, sautent et
// s'envolent, une rafale d'orage renverse les chaises d'une terrasse et retourne les parapluies.
test("le vent de Lyon couche les cimes, fait voler feuilles et papiers, renverse une chaise et retourne un parapluie", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Objet = { x: number; z: number; kind: string; down: boolean; off?: boolean };
    type Vent = { x: number; y: number; z: number; u: number };
    type Papier = { fly: boolean; gone: boolean } | null;
    type Passant = {
      x: number;
      z: number;
      lostUmb?: boolean;
      umbrellaK: number;
      h: { umbrella?: { visible: boolean; userData: { inside?: boolean } } };
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      wind: {
        set(U: number | null, a?: number, sig?: number): void;
        at(x: number, y: number, z: number): Vent;
        here: number;
        lit: { list: Papier[] } | null;
        fx: { uWindD: { value: { z: number } } };
        stats: { tipped: number; lifted: number; kicked: number; inverted: number; litter: number };
      };
      weather: { setMode(m: string): void; rain: number; overcast: number };
      world: { furniture: { knockables: Objet[] }; knockExtra?: { items: Objet[] } };
      peds: { spawnCiv(x: number, z: number): Passant | null };
      player: { x: number; z: number };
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
    const pluie = { on: false };
    const pas = async (n: number) => {
      for (let i = 0; i < n; i++) {
        if (pluie.on) {
          jeu.weather.rain = 0.8;
          jeu.weather.overcast = 1;
        }
        jeu.update(1 / 60);
        if (i % 30 === 0) await pause();
      }
    };
    const W = jeu.wind,
      pl = jeu.player;
    const volent = () => (W.lit ? W.lit.list.filter((o) => o && !o.gone && o.fly).length : 0);
    const papiers = () => (W.lit ? W.lit.list.filter((o) => o && !o.gone).length : 0);
    // 1. Un jour calme : une brise, les papiers restent par terre.
    W.set(1.5, Math.PI / 2, 0.3);
    await pas(240);
    const calme = { ici: W.here, cimes: W.fx.uWindD.value.z, papiers: papiers(), volent: volent() };
    // 2. Un coup de vent du nord (bise forte) : rafales le long d'une ligne de 200 m.
    W.set(14, Math.PI / 2, 0.42);
    const leves0 = W.stats.lifted;
    await pas(240);
    let fort = 0,
      faible = 1e9;
    for (let k = -100; k <= 100; k += 4) {
      const u = W.at(pl.x + k * 0.3, 1.5, pl.z + k).u;
      fort = Math.max(fort, u);
      faible = Math.min(faible, u);
    }
    const bise = {
      ici: W.here,
      cimes: W.fx.uWindD.value.z,
      fort,
      faible,
      leves: W.stats.lifted - leves0,
      volent: volent(),
    };
    // 3. Une terrasse (ou ce qui tient debout sans être fixé) dans une rafale d'orage.
    const legers = ["chair", "table", "parasol", "bucket", "bloom", "fruit"];
    const tous = jeu.world.furniture.knockables
      .concat(jeu.world.knockExtra ? jeu.world.knockExtra.items : [])
      .filter((o) => legers.includes(o.kind) && !o.down && !o.off);
    let cible: Objet | null = null,
      mieux = 0;
    for (const o of tous) {
      let n = 0;
      for (const q of tous) if (Math.abs(q.x - o.x) < 5 && Math.abs(q.z - o.z) < 5) n++;
      if (n > mieux) {
        mieux = n;
        cible = o;
      }
    }
    let renverses = 0;
    W.set(20, Math.PI / 2, 0.45);
    if (cible) {
      const proches = tous.filter((q) => Math.hypot(q.x - cible!.x, q.z - cible!.z) < 12);
      pl.x = cible.x + 8;
      pl.z = cible.z;
      await pas(360);
      renverses = proches.filter((q) => q.down).length;
    }
    // 4. Des passants sous la pluie, parapluie ouvert, pris dans la rafale.
    jeu.weather.setMode("pluie");
    pluie.on = true;
    W.set(2, Math.PI / 2, 0.3);
    const gens: Passant[] = [];
    for (let i = 0; i < 8; i++) {
      const p = jeu.peds.spawnCiv(
        pl.x + Math.sin(i * 0.8) * (3 + i),
        pl.z + Math.cos(i * 0.8) * (3 + i),
      );
      if (p) {
        p.umbrellaK = 0;
        gens.push(p);
      }
    }
    await pas(120);
    const ouverts = gens.filter((p) => p.h.umbrella && p.h.umbrella.visible).length;
    const retournes0 = W.stats.inverted;
    W.set(22, Math.PI / 2, 0.45);
    await pas(360);
    const retournes = W.stats.inverted - retournes0;
    // (la rafale peut aussi jeter le passant à terre avant : son parapluie lui échappe)
    const arraches = gens.filter((p) => p.lostUmb).length;
    W.set(null);
    pluie.on = false;
    jeu.weather.setMode("auto");
    return {
      calme,
      bise,
      legers: tous.length,
      renverses,
      ouverts,
      retournes,
      arraches,
      stats: W.stats,
    };
  });
  const info = JSON.stringify(essai);
  expect(essai.calme.cimes, info).toBeLessThan(2);
  expect(essai.calme.papiers, info).toBeGreaterThan(5);
  expect(essai.calme.volent, info).toBeLessThan(3);
  // (sur une place, ~70 % des 14 m/s des toits ; les rafales le double des accalmies)
  expect(essai.bise.cimes, info).toBeGreaterThan(10);
  expect(essai.bise.ici, info).toBeGreaterThan(3);
  expect(essai.bise.fort, info).toBeGreaterThan(essai.bise.faible * 1.8);
  expect(essai.bise.leves, info).toBeGreaterThan(5);
  if (essai.legers) expect(essai.renverses, info).toBeGreaterThanOrEqual(1);
  if (essai.ouverts) expect(essai.retournes + essai.arraches, info).toBeGreaterThanOrEqual(1);
});

// Le feu dans le vent : la fumée d'une épave en feu monte sur sa chaleur et se couche sous le vent
// (avant, fumées, flammes, gaz et parachute suivaient un « vent » tiré au hasard, sans rapport avec
// celui des arbres), les flammes s'inclinent (corrélation AGA), et la voiture garée sous le vent
// à un mètre prend feu en quelques dizaines de secondes, celle au vent non. Par temps calme, les
// flammes restent droites.
test("la fumée et les flammes suivent le vent et l'épave en feu embrase la voiture garée sous le vent, pas celle au vent", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Voiture = {
      x: number;
      z: number;
      dead: boolean;
      isBoat?: boolean;
      isHeli?: boolean;
      burnTimer?: number;
      wreckFire?: number;
      fireDose?: number;
      def: { bike?: boolean };
      explode(): void;
      constructor: new (genre: string, x: number, z: number, cap: number) => Voiture;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      vehicles: Voiture[];
      grid: { type(x: number, z: number): number };
      wind: {
        set(U: number | null, a?: number, sig?: number): void;
        at(x: number, y: number, z: number): { u: number };
      };
      effects: {
        plumes: {
          cloud: { n: number; pos: Float32Array; age: Float32Array; b0: Float32Array } | null;
          flames: { n: number; ax: Float32Array } | null;
        };
      };
      fireSpread: { stats: { caught: number } };
      player: { x: number; z: number };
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
    const pas = async (n: number) => {
      for (let i = 0; i < n; i++) {
        jeu.update(1 / 60);
        if (i % 30 === 0) await pause();
      }
    };
    const pl = jeu.player;
    // Un endroit dégagé de 20 × 14 m près du joueur (ni mur, ni eau, ni obstacle, ni voiture).
    let lieu: [number, number] | null = null;
    for (let r = 0; r < 200 && !lieu; r += 4)
      for (let a = 0; a < 24 && !lieu; a++) {
        const x = Math.round(pl.x + Math.cos(a * 0.2618) * r),
          z = Math.round(pl.z + Math.sin(a * 0.2618) * r);
        let ok = true;
        for (let dx = -10; dx <= 10 && ok; dx++)
          for (let dz = -7; dz <= 7 && ok; dz++) if (jeu.grid.type(x + dx, z + dz) > 1) ok = false;
        if (ok && !jeu.vehicles.some((v) => Math.abs(v.x - x) < 14 && Math.abs(v.z - z) < 12))
          lieu = [x, z];
      }
    if (!lieu) return null;
    const [x, z] = lieu;
    pl.x = x;
    pl.z = z + 12;
    await pas(30);
    // (une voiture de la circulation, pour sa classe : la rue peut être vide un instant)
    const voiture = () => jeu.vehicles.find((v) => !v.isBoat && !v.isHeli && !v.def.bike);
    for (let k = 0; k < 40 && !voiture(); k++) await pas(30);
    const V = voiture()!.constructor;
    const gare = (px: number) => {
      const v = new V("berline", px, z, 0);
      jeu.addVehicle(v);
      return v;
    };
    // L'épave entre deux voitures garées flanc contre flanc, un mètre d'écart ; le vent souffle vers +x.
    const A = gare(x),
      B = gare(x + 2.85),
      C = gare(x - 2.85);
    jeu.wind.set(6, 0, 0.3);
    await pas(60);
    A.explode();
    A.wreckFire = 120;
    const P = jeu.effects.plumes;
    const inclinaison = () => {
      const F = P.flames;
      if (!F || !F.n) return -1;
      let s = 0;
      for (let i = 0; i < F.n; i++) s += Math.acos(Math.min(1, F.ax[i * 3 + 1]));
      return ((s / F.n) * 180) / Math.PI;
    };
    let prisB = -1,
      dosesC = 0,
      flammes = 0;
    const panache = { n: 0, haut: 0, loin: 0 };
    for (let s = 0; s < 45 * 4 && prisB < 0; s++) {
      await pas(15);
      if (s === 20) {
        flammes = inclinaison();
        const C2 = P.cloud!;
        for (let i = 0; i < C2.n; i++)
          if (C2.age[i] > 2.5 && C2.b0[i] > 4 && Math.abs(C2.pos[i * 3 + 2] - z) < 12) {
            panache.n++;
            panache.haut += C2.pos[i * 3 + 1];
            panache.loin += C2.pos[i * 3] - A.x;
          }
      }
      if ((B.burnTimer || 0) > 0 || B.dead) prisB = s / 4;
      dosesC = Math.max(dosesC, C.fireDose || 0);
    }
    const prisC = (C.burnTimer || 0) > 0 || C.dead;
    // Le vent tombe : les flammes de l'épave se redressent.
    jeu.wind.set(0.3, 0, 0.2);
    await pas(90);
    const calme = inclinaison();
    jeu.wind.set(null);
    return {
      rue: jeu.wind.at(x, 1.5, z).u,
      flammes,
      calme,
      panache: {
        n: panache.n,
        haut: panache.haut / Math.max(1, panache.n),
        loin: panache.loin / Math.max(1, panache.n),
      },
      prisB,
      prisC,
      dosesC,
      propages: jeu.fireSpread.stats.caught,
    };
  });
  test.skip(!essai, "pas d'endroit dégagé près du départ");
  const info = JSON.stringify(essai);
  // (6 m/s sur les toits, une place : flammes couchées à 50-70°, panache emporté à plusieurs mètres)
  expect(essai!.flammes, info).toBeGreaterThan(40);
  expect(essai!.panache.n, info).toBeGreaterThan(2);
  expect(essai!.panache.loin, info).toBeGreaterThan(4);
  expect(essai!.panache.haut, info).toBeGreaterThan(3);
  expect(essai!.prisB, info).toBeGreaterThan(3);
  expect(essai!.prisC, info).toBe(false);
  expect(essai!.dosesC, info).toBeLessThan(0.5);
  expect(essai!.calme, info).toBeGreaterThanOrEqual(0);
  expect(essai!.calme, info).toBeLessThan(15);
});

// Des balles dans un arbre : elles rencontrent le tronc à sa vraie grosseur (avant, une boîte
// invisible d'un mètre les arrêtait en l'air à côté d'un tronc mince, avec la poussière et le bruit
// de la pierre, et tout passait au-dessus de 3 m). Une balle tirée à 45 cm du tronc passe ; celle
// qui le touche laisse une cicatrice. À travers la cime, la plupart passent en coupant des feuilles
// (des brindilles en hiver), quelques-unes s'arrêtent dans une branche ; viser deux fois le même
// point donne la même réponse.
test("une balle touche le vrai tronc d'un arbre, passe à côté, coupe des feuilles dans la cime et y laisse une cicatrice", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Vec = { x: number; y: number; z: number; clone(): Vec };
    type VecCtor = new (x: number, y: number, z: number) => Vec;
    type Arbre = {
      x: number;
      z: number;
      k: number;
      tall?: number;
      ti?: unknown;
      shrub?: boolean;
      down?: boolean;
      m: { H: number };
    };
    type Coup = { kind: string; part?: string; dist: number; target: unknown } | null;
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      grid: { type(x: number, z: number): number };
      world: { trees: Arbre[] };
      weapons: {
        trace(o: Vec, d: Vec, max: number, qui: unknown): Coup;
        applyHit(h: Coup, dmg: number, de: string, d: Vec): void;
        passes: unknown[];
      };
      treeFall: {
        ensure(): void;
        leaves: { n: number } | null;
        scars: { im: { count: number } } | null;
        stats: { shots: number; limbs: number; cuts: number };
      };
      player: { x: number; z: number; h: { root: { position: { constructor: VecCtor } } } };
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
    const V = jeu.player.h.root.position.constructor;
    const pl = jeu.player;
    const tf = jeu.treeFall;
    tf.ensure();
    // Un arbre d'au moins 6 m, et une direction de tir dégagée sur 15 m (ni mur, ni obstacle).
    const libre = (t: Arbre, a: number) => {
      for (let r = 1; r <= 15; r++) {
        const ty = jeu.grid.type(t.x + Math.sin(a) * r, t.z + Math.cos(a) * r);
        if (ty !== 0 && ty !== 1) return false;
      }
      return true;
    };
    let arbre: Arbre | null = null,
      cap = 0;
    const tries = jeu.world.trees
      .filter((t) => t.ti && !t.shrub && !t.down && t.k >= 0.5)
      .sort((a, b) => Math.hypot(a.x - pl.x, a.z - pl.z) - Math.hypot(b.x - pl.x, b.z - pl.z));
    for (const t of tries.slice(0, 80)) {
      for (let i = 0; i < 16 && !arbre; i++) {
        if (libre(t, (i * Math.PI) / 8)) {
          arbre = t;
          cap = (i * Math.PI) / 8;
        }
      }
      if (arbre) break;
    }
    if (!arbre) return { arbre: false };
    const t = arbre;
    // (le tir part du côté dégagé, vers le tronc)
    const fx = -Math.sin(cap),
      fz = -Math.cos(cap);
    const tir = (dec: number, y: number, appliquer = false) => {
      const o = new V(t.x - fx * 8 + fz * dec, y, t.z - fz * 8 - fx * dec),
        d = new V(fx, 0, fz);
      const h = jeu.weapons.trace(o, d, 14, pl);
      if (appliquer) jeu.weapons.applyHit(h, 20, "player", d);
      return h;
    };
    const plein = tir(0, 1.2);
    const rayon = 0.165 * t.k;
    const tronc = !!plein && plein.kind === "tree" && plein.part === "trunk" && plein.target === t;
    const ecart = plein ? Math.abs(plein.dist - (8 - rayon)) : 99;
    const cote = tir(0.45 + rayon, 1.2);
    const passe = !(cote && cote.kind === "tree" && cote.target === t && cote.dist < 8.5);
    // Une cicatrice.
    const s0 = tf.scars ? tf.scars.im.count : 0;
    tir(0, 1.3, true);
    const cicatrices = (tf.scars ? tf.scars.im.count : 0) - s0;
    // La cime : 60 tirs à travers, à hauteur de son cœur.
    const haut = 8.9 * t.k * (t.tall || 1);
    let branches = 0,
      traversees = 0,
      varie = 0;
    const f0 = tf.leaves ? tf.leaves.n : 0;
    for (let i = 0; i < 60; i++) {
      const a = cap + Math.PI + (i - 30) * 0.05,
        dx = Math.sin(a),
        dz = Math.cos(a);
      const o = new V(
        t.x - dx * 14 + dz * ((i % 7) - 3) * 0.4,
        haut + ((i % 5) - 2) * 0.5,
        t.z - dz * 14 - dx * ((i % 7) - 3) * 0.4,
      );
      const d = new V(dx, 0, dz);
      const h = jeu.weapons.trace(o, d, 28, pl);
      const h2 = jeu.weapons.trace(o.clone(), d.clone(), 28, pl);
      if ((h && h.kind) !== (h2 && h2.kind) || (h && h2 && Math.abs(h.dist - h2.dist) > 1e-6))
        varie++;
      if (h && h.kind === "tree" && h.part === "limb") branches++;
      else if (jeu.weapons.passes.length) traversees++;
      jeu.weapons.applyHit(h, 20, "player", d);
    }
    for (let i = 0; i < 30; i++) jeu.update(1 / 60);
    const feuilles = (tf.leaves ? tf.leaves.n : 0) - f0;
    return {
      arbre: true,
      k: t.k,
      tronc,
      ecart,
      passe,
      cicatrices,
      branches,
      traversees,
      varie,
      feuilles,
      stats: tf.stats,
    };
  });
  const info = JSON.stringify(essai);
  expect(essai.arbre, info).toBe(true);
  expect(essai.tronc, info).toBe(true);
  expect(essai.ecart, info).toBeLessThan(0.08);
  expect(essai.passe, info).toBe(true);
  expect(essai.cicatrices, info).toBe(1);
  expect(essai.varie, info).toBe(0);
  // (environ une balle sur cinq arrêtée par une branche dans la cime)
  expect(essai.branches, info).toBeGreaterThanOrEqual(1);
  expect(essai.traversees, info).toBeGreaterThan(essai.branches!);
  expect(essai.feuilles, info).toBeGreaterThan(5);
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
        // (ce qui reste en vie : les objets abandonnés ne mettent pas la mémoire à bout)
        (window as unknown as { gc?: () => void }).gc?.();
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

// Des vagues sur les fleuves : le vent lève sur le Rhône une mer à la mesure de l'eau libre qu'il
// a devant lui (le long du fleuve, quelques centaines de mètres : plus haute qu'un vent de travers),
// plus forte contre le courant (le vent du sud) qu'avec lui (la bise). Un hors-bord qui passe laisse
// un sillage qui gagne la rive en quelques secondes et revient des quais. Un bateau laissé moteur
// coupé dérive sous le vent, au-delà du courant.
test("le vent lève des vagues sur le Rhône, plus fortes contre le courant, et un hors-bord y laisse un sillage", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Cadre = {
      at(u: number): {
        x: number;
        z: number;
        tx: number;
        tz: number;
        nx: number;
        nz: number;
        wl: number;
        wr: number;
      };
      point(u: number, d: number): { x: number; z: number; heading: number };
      project(x: number, z: number): { u: number; d: number };
    };
    type Bateau = {
      x: number;
      z: number;
      vx: number;
      vz: number;
      heading: number;
      driver: unknown;
      ai: unknown;
      removed?: boolean;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      wind: { set(U: number | null, a?: number, sig?: number): void };
      waves: {
        riv: {
          r: { u0: number; u1: number; flow: number; frame: Cadre };
          hs: number;
          init: boolean;
          sets: unknown[];
        }[];
        height(x: number, z: number): number;
        wakeAt(x: number, z: number): number;
        reset(): void;
        stats: { emitted: number; bounces: number };
      };
      river: {
        addBoat(genre: string, x: number, z: number, cap: number): Bateau;
        removeBoat(b: Bateau): void;
        boats: Bateau[];
        flowAt(x: number, z: number): { x: number; z: number };
      };
      player: { x: number; z: number };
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
    const pas = async (n: number, f?: () => void) => {
      for (let i = 0; i < n; i++) {
        if (f) f();
        jeu.update(1 / 60);
        if (i % 30 === 0) await pause();
      }
    };
    const W = jeu.waves,
      R = jeu.river,
      rh = W.riv[0].r,
      F = rh.frame;
    const u = (rh.u0 + rh.u1) / 2,
      f = F.at(u),
      mid = (f.wr - f.wl) / 2,
      M = F.point(u, mid);
    // Le joueur sur le quai, la rive la plus proche.
    const quai = F.point(u, f.wr + 3);
    jeu.player.x = quai.x;
    jeu.player.z = quai.z;
    for (const b of [...R.boats]) if (Math.hypot(b.x - M.x, b.z - M.z) < 400) R.removeBoat(b);
    // Une mer pour un vent (roof U, soufflant vers a), mesurée au milieu du fleuve : 4 écarts types.
    const mer = async (U: number, a: number) => {
      jeu.wind.set(U, a, 0.3);
      for (const s of W.riv) {
        s.init = false;
        s.sets.length = 0;
      }
      W.reset();
      await pas(30);
      let n = 0,
        s1 = 0,
        s2 = 0;
      for (let i = 0; i < 360; i++) {
        jeu.update(1 / 60);
        if (i % 30 === 0) await pause();
        if (i % 3 === 0) {
          const h = W.height(M.x, M.z);
          n++;
          s1 += h;
          s2 += h * h;
        }
      }
      return { hs: W.riv[0].hs, mesure: 4 * Math.sqrt(s2 / n - (s1 / n) ** 2) };
    };
    // (le fleuve court vers +z : la bise souffle vers +z, le vent du sud vers −z, le vent d'ouest vers +x)
    const bise = await mer(8, Math.PI / 2);
    const sud = await mer(8, -Math.PI / 2);
    const travers = await mer(8, 0);
    // Un hors-bord à 9 m/s au milieu du fleuve, sans vent ; le sillage mesuré à 25 m sur le côté.
    jeu.wind.set(0.4, 0, 0.1);
    W.reset();
    const depart = F.point(u - 140, mid),
      cap = Math.atan2(f.tx, f.tz);
    const b = R.addBoat("horsbord", depart.x, depart.z, cap);
    b.driver = null;
    b.ai = { kind: "aucun" };
    const fl = R.flowAt(b.x, b.z);
    const sonde = F.point(u, mid + 25);
    let haut = 0,
      bas = 0;
    const emis0 = W.stats.emitted,
      rebonds0 = W.stats.bounces;
    await pas(60 * 34, () => {
      b.heading = cap;
      b.vx = f.tx * 9 + fl.x;
      b.vz = f.tz * 9 + fl.z;
      const h = W.wakeAt(sonde.x, sonde.z);
      haut = Math.max(haut, h);
      bas = Math.min(bas, h);
    });
    R.removeBoat(b);
    // Un bateau moteur coupé, vent de travers de 9 m/s : il dérive sous le vent (vers +x).
    jeu.wind.set(9, 0, 0.2);
    const c = R.addBoat("semirigide", M.x, M.z, cap);
    c.driver = null;
    c.ai = { kind: "aucun" };
    const x0 = c.x;
    await pas(60 * 15);
    const derive = (c.x - x0 - fl.x * 0.4 * 15) / 15;
    R.removeBoat(c);
    jeu.wind.set(null);
    return {
      bise,
      sud,
      travers,
      sillage: haut - bas,
      paquets: W.stats.emitted - emis0,
      rebonds: W.stats.bounces - rebonds0,
      derive,
    };
  });
  const info = JSON.stringify(essai);
  // (8 m/s sur les toits, quelques centaines de mètres de fleuve : 6 à 15 cm)
  expect(essai.bise.hs, info).toBeGreaterThan(0.05);
  expect(essai.bise.hs, info).toBeLessThan(0.2);
  expect(essai.bise.mesure, info).toBeGreaterThan(0.04);
  expect(essai.sud.hs, info).toBeGreaterThan(essai.bise.hs * 1.1);
  expect(essai.travers.hs, info).toBeLessThan(essai.bise.hs * 0.8);
  expect(essai.sillage, info).toBeGreaterThan(0.06);
  expect(essai.sillage, info).toBeLessThan(0.8);
  expect(essai.paquets, info).toBeGreaterThan(20);
  expect(essai.derive, info).toBeGreaterThan(0.12);
  expect(essai.derive, info).toBeLessThan(1.2);
});

test("une voiture lancée dans une flaque l'éclabousse sur le passant, l'eau la ralentit et elle y freine plus long", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Voiture = {
      x: number;
      z: number;
      heading: number;
      speed: number;
      isBoat?: boolean;
      driver?: unknown;
      pud?: { any: boolean; k: Float32Array } | null;
    };
    type Rect = { x0: number; x1: number; z0: number; z1: number; h: number };
    type Passant = {
      x: number;
      z: number;
      state: string;
      timer: number;
      persistent: boolean;
      splashAt?: number;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      input: { down: Set<string> };
      vehicles: Voiture[];
      god: boolean;
      police: { crime(...a: unknown[]): void; setWanted(...a: unknown[]): void };
      wind: { set(U: number, a: number, sig: number): void };
      weather: { setMode(m: string): void; wet: number; rain: number };
      puddles: {
        test: Rect[] | null;
        depth(x: number, z: number): number;
        stats: { drops: number; lift: number; drag: number };
      };
      peds: { spawnCiv(x: number, z: number): Passant; list: Passant[] };
      player: {
        x: number;
        z: number;
        enterVehicle(v: Voiture): void;
        exitVehicle(force?: boolean): void;
        vehicle: unknown;
      };
      bodies: { ready: boolean; broken?: boolean };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    jeu.god = true;
    jeu.police.crime = () => {};
    jeu.police.setWanted = () => {};
    jeu.newGame(false);
    const pause = () => new Promise((r) => setTimeout(r, 0));
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      await pause();
    }
    const P = jeu.puddles,
      M = jeu.weather;
    M.setMode("nuageux");
    // (ni blessé ni recherché, et air calme : le vent de travers pousse la voiture hors de sa ligne)
    jeu.wind.set(0, 0, 0);
    // Les vraies flaques : sur la rue droite de x = 14,5 (250 m vers le nord), une chaussée
    // détrempée en a, une chaussée sèche aucune.
    const flaques = (mouille: number) => {
      M.wet = mouille;
      M.rain = 0;
      jeu.update(1 / 60);
      M.wet = mouille;
      let n = 0,
        dans = 0;
      for (let z = -377; z < -150; z += 0.5)
        for (const x of [13.2, 14.5, 15.8]) {
          n++;
          if (P.depth(x, z) > 0.005) dans++;
        }
      return dans / n;
    };
    const detrempee = flaques(1),
      seche = flaques(0);
    M.wet = 0.2;
    const Modele = jeu.vehicles.find((v) => !v.isBoat)!.constructor as new (
      type: string,
      x: number,
      z: number,
      cap: number,
    ) => Voiture;
    // Une berline lancée vers le nord ; de l'eau posée devant elle (rectangles), z0 l'entrée.
    const essayer = async (
      kmh: number,
      eau: Rect[],
      freiner: boolean,
      garder: (v: Voiture) => void,
    ) => {
      if (jeu.player.vehicle) jeu.player.exitVehicle(true);
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && Math.abs(v.x - 14.5) < 12 && v.z > -390 && v.z < -120)
          jeu.removeVehicle(v);
      const v = new Modele("berline", 14.5, -377.5, 0);
      jeu.addVehicle(v);
      jeu.player.x = 12;
      jeu.player.z = -377.5;
      jeu.player.enterVehicle(v);
      for (let i = 0; i < 20; i++) jeu.update(1 / 30);
      P.test = eau;
      let entre: { x: number; z: number; heading: number; v: number } | null = null,
        ecart = 0,
        arret = -1,
        apres = -1;
      for (let i = 0; i < 1500; i++) {
        jeu.input.down.delete("KeyW");
        jeu.input.down.delete("KeyS");
        jeu.input.down.delete("KeyA");
        jeu.input.down.delete("KeyD");
        if (!entre && v.speed * 3.6 < kmh) jeu.input.down.add("KeyW");
        // (le conducteur tient sa ligne : écart prévu dans 0,8 s ; il ne touche plus au volant dans
        // les 20 derniers mètres, un coup de volant juste avant de freiner mettait la voiture en
        // travers et c'est un mur qui l'arrêtait)
        const prevu = v.x - 14.5 + Math.sin(v.heading) * v.speed * 0.8;
        if (!entre && v.z < -282 && v.speed > 3 && Math.abs(prevu) > 0.08)
          jeu.input.down.add(prevu > 0 ? "KeyD" : "KeyA");
        if (!entre && v.z > -262) entre = { x: v.x, z: v.z, heading: v.heading, v: v.speed * 3.6 };
        if (entre && freiner) jeu.input.down.add("KeyS");
        // (la circulation qui entre dans la rue devant elle en est retirée : un choc l'arrêtait)
        if (i % 10 === 0)
          for (const o of [...jeu.vehicles])
            if (o !== v && !o.isBoat && Math.abs(o.x - 14.5) < 8 && o.z > v.z - 6 && o.z < v.z + 80)
              jeu.removeVehicle(o);
        jeu.update(1 / 60);
        garder(v);
        if (entre && v.speed > 1) ecart = Math.max(ecart, Math.abs(Math.sin(v.heading)));
        if (i % 30 === 0) await pause();
        if (entre && freiner && v.speed < 0.3) {
          arret = v.z - entre.z;
          break;
        }
        if (entre && !freiner && v.z > entre.z + 26) {
          apres = v.speed * 3.6;
          break;
        }
      }
      jeu.input.down.clear();
      P.test = null;
      return { v, entre: entre!, arret, ecart, perte: entre!.v - apres };
    };
    // (une course où la voiture est partie en travers ne mesure rien : elle est rejouée)
    const lancer = async (...course: Parameters<typeof essayer>) => {
      let r = await essayer(...course);
      for (let i = 0; i < 4 && r.ecart > 0.35; i++) r = await essayer(...course);
      return r;
    };
    // 1. 20 m de 15 mm d'eau en travers de la rue, abordés à 70 km/h en roue libre, un passant
    // au bord.
    const passant = jeu.peds.spawnCiv(17.1, -255);
    passant.state = "idle";
    passant.timer = 99;
    // (posté là pour l'essai : la foule ne le rappelle pas, même loin du héros)
    passant.persistent = true;
    const gouttes0 = P.stats.drops;
    let leve = 0,
      trainee = 0;
    const flaque = await lancer(
      70,
      [{ x0: 10, x1: 19, z0: -258, z1: -238, h: 0.015 }],
      false,
      () => {
        leve = Math.max(leve, P.stats.lift);
        trainee = Math.max(trainee, P.stats.drag);
      },
    );
    const gouttes = P.stats.drops - gouttes0;
    // (sans eau : la même course, ce que la voiture perd seule)
    const temoin = await lancer(70, [], false, () => {});
    // 2. Freinage de 90 km/h à l'arrêt : sur chaussée mouillée, puis dans 15 mm d'eau (les pneus
    // flottent : à 90 km/h il ne leur reste qu'un cinquième de leur adhérence).
    const sec = await lancer(90, [], true, () => {});
    let flotte = 1;
    const eau = await lancer(90, [{ x0: 10, x1: 19, z0: -265, z1: -100, h: 0.015 }], true, (v) => {
      if (v.pud && v.pud.any) flotte = Math.min(flotte, ...v.pud.k);
    });
    return {
      detrempee,
      seche,
      gouttes,
      leve,
      trainee,
      arrose: passant.splashAt != null,
      perteEau: flaque.perte,
      perteSec: temoin.perte,
      freinSec: sec.arret,
      freinEau: eau.arret,
      flotte,
      vitesses: [flaque.entre.v, temoin.entre.v, sec.entre.v, eau.entre.v],
    };
  });
  const info = JSON.stringify(essai);
  expect(essai.detrempee, info).toBeGreaterThan(0.03);
  expect(essai.detrempee, info).toBeLessThan(0.5);
  expect(essai.seche, info).toBe(0);
  expect(essai.gouttes, info).toBeGreaterThan(80);
  expect(essai.leve, info).toBeGreaterThan(0.3);
  expect(essai.trainee, info).toBeGreaterThan(300);
  expect(essai.arrose, info).toBe(true);
  // (l'eau chassée par les pneus emporte leur élan, même si le frein moteur passe moins bien par des
  // pneus qui flottent : un peu plus d'un km/h perdu de plus sur 20 m)
  expect(essai.perteEau - essai.perteSec, info).toBeGreaterThan(0.6);
  expect(essai.freinSec, info).toBeGreaterThan(10);
  expect(essai.flotte, info).toBeLessThan(0.35);
  expect(essai.freinEau, info).toBeGreaterThan(essai.freinSec * 1.05);
});

test("sur le gravier de Bellecour une voiture freine plus long, creuse des ornières et soulève gravillons et poussière, sans gomme noire", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Voiture = {
      x: number;
      z: number;
      heading: number;
      speed: number;
      isBoat?: boolean;
      driver?: unknown;
      surf?: { any: boolean; k: Float32Array } | null;
    };
    type Rect = { x0: number; x1: number; z0: number; z1: number; s: number };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      input: { down: Set<string> };
      vehicles: Voiture[];
      grid: { type(x: number, z: number): number; blocked(x: number, z: number): boolean };
      weather: { setMode(m: string): void; wet: number; rain: number };
      surfaces: {
        test: Rect[] | null;
        at(x: number, z: number): number;
        squeal: number;
        rutN?: number;
        stats: { chips: number; dust: number; ruts: number };
      };
      effects: { skidI?: number };
      peds: { list: { x: number; z: number }[] };
      player: {
        x: number;
        z: number;
        enterVehicle(v: Voiture): void;
        exitVehicle(force?: boolean): void;
        vehicle: unknown;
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
    const S = jeu.surfaces,
      M = jeu.weather;
    M.setMode("soleil");
    M.wet = 0;
    M.rain = 0;
    // Le sol réel sous les roues : la chaussée, le gravier et les pelouses de Bellecour.
    const vus = [0, 0, 0, 0, 0, 0];
    for (let x = -330; x < 30; x += 3)
      for (let z = 420; z < 680; z += 3) vus[Math.max(0, S.at(x, z))]++;
    const Modele = jeu.vehicles.find((v) => !v.isBoat)!.constructor as new (
      type: string,
      x: number,
      z: number,
      cap: number,
    ) => Voiture;
    // 1. Freinage de 60 km/h à l'arrêt sur la rue droite de x = 14,5 : asphalte, puis gravier
    // posé sur la chaussée (rectangle d'essai).
    const freiner = async (sol: number | null) => {
      if (jeu.player.vehicle) jeu.player.exitVehicle(true);
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && Math.abs(v.x - 14.5) < 12 && v.z > -390 && v.z < -120)
          jeu.removeVehicle(v);
      const v = new Modele("berline", 14.5, -377.5, 0);
      jeu.addVehicle(v);
      jeu.player.x = 12;
      jeu.player.z = -377.5;
      jeu.player.enterVehicle(v);
      for (let i = 0; i < 20; i++) jeu.update(1 / 30);
      S.test = sol == null ? null : [{ x0: 8, x1: 21, z0: -300, z1: -100, s: sol }];
      let entre = -1e9,
        arret = -1,
        prise = 1;
      for (let i = 0; i < 1500; i++) {
        // La circulation qui s'engage dans la rue pendant l'essai en est retirée.
        if (i % 10 === 0)
          for (const o of [...jeu.vehicles])
            if (
              o !== v &&
              !o.isBoat &&
              Math.abs(o.x - 14.5) < 12 &&
              o.z > v.z - 20 &&
              o.z < v.z + 80
            )
              jeu.removeVehicle(o);
        jeu.input.down.clear();
        if (entre < -1e8 && v.speed * 3.6 < 60) jeu.input.down.add("KeyW");
        const prevu = v.x - 14.5 + Math.sin(v.heading) * v.speed * 0.8;
        if (entre < -1e8 && v.speed > 3 && Math.abs(prevu) > 0.08)
          jeu.input.down.add(prevu > 0 ? "KeyD" : "KeyA");
        if (entre < -1e8 && v.z > -262) entre = v.z;
        if (entre > -1e8) jeu.input.down.add("KeyS");
        jeu.update(1 / 60);
        if (v.surf && v.surf.any) prise = Math.min(prise, ...v.surf.k);
        if (i % 30 === 0) await pause();
        if (entre > -1e8 && v.speed < 0.3) {
          arret = v.z - entre;
          break;
        }
      }
      jeu.input.down.clear();
      S.test = null;
      return { arret, prise };
    };
    const asphalte = await freiner(null);
    const gravier = await freiner(4);
    // 2. Un tête-à-queue sur place (frein à main et accélérateur) sur le vrai gravier de la place.
    const libre = (x: number, z: number) => jeu.grid.type(x, z) === 5 && !jeu.grid.blocked(x, z);
    let C: [number, number] | null = null;
    for (let x = -330; x < 30 && !C; x += 4)
      for (let z = 420; z < 680 && !C; z += 4) {
        let ok = S.at(x, z) === 4;
        for (let dx = -14; dx <= 14 && ok; dx += 2)
          for (let dz = -14; dz <= 14 && ok; dz += 2) if (!libre(x + dx, z + dz)) ok = false;
        if (ok) C = [x, z];
      }
    if (!C) return { vus, asphalte, gravier, place: null };
    if (jeu.player.vehicle) jeu.player.exitVehicle(true);
    for (const v of [...jeu.vehicles])
      if (!v.isBoat && Math.hypot(v.x - C[0], v.z - C[1]) < 40) jeu.removeVehicle(v);
    for (const p of jeu.peds.list) if (Math.hypot(p.x - C[0], p.z - C[1]) < 20) p.x += 200;
    const v = new Modele("sportive", C[0], C[1], Math.PI / 2);
    jeu.addVehicle(v);
    jeu.player.x = v.x;
    jeu.player.z = v.z;
    jeu.player.enterVehicle(v);
    for (let i = 0; i < 20; i++) jeu.update(1 / 30);
    const s0 = { ...S.stats },
      gomme0 = jeu.effects.skidI ?? 0;
    let crisse = 1;
    for (let i = 0; i < 200; i++) {
      jeu.input.down.clear();
      jeu.input.down.add("KeyW");
      jeu.input.down.add("Space");
      jeu.input.down.add("KeyA");
      jeu.update(1 / 60);
      if (i > 30) crisse = Math.min(crisse, S.squeal);
      if (i % 30 === 0) await pause();
    }
    jeu.input.down.clear();
    return {
      vus,
      asphalte,
      gravier,
      place: C,
      ornieres: S.stats.ruts - s0.ruts,
      gravillons: S.stats.chips - s0.chips,
      poussiere: S.stats.dust - s0.dust,
      gomme: (jeu.effects.skidI ?? 0) - gomme0,
      crisse,
    };
  });
  const info = JSON.stringify(essai);
  // (asphalte, gravier, pelouse : tous lus sous les roues dans le quartier de Bellecour)
  expect(essai.vus[0], info).toBeGreaterThan(200);
  expect(essai.vus[4], info).toBeGreaterThan(200);
  expect(essai.vus[5], info).toBeGreaterThan(50);
  expect(essai.asphalte.arret, info).toBeGreaterThan(10);
  expect(essai.gravier.prise, info).toBeLessThan(0.8);
  expect(essai.gravier.arret, info).toBeGreaterThan(essai.asphalte.arret * 1.15);
  expect(essai.place, info).not.toBeNull();
  expect(essai.ornieres, info).toBeGreaterThan(20);
  expect(essai.gravillons, info).toBeGreaterThan(20);
  expect(essai.poussiere, info).toBeGreaterThan(5);
  // (ni marques noires ni crissement sur le gravier)
  expect(essai.gomme, info).toBe(0);
  expect(essai.crisse, info).toBe(0);
});

test("par une nuit de gel les pelouses blanchissent de givre, une voiture freine bien plus long sur le verglas et le passant qui y court glisse et tombe", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Voiture = {
      x: number;
      z: number;
      heading: number;
      speed: number;
      isBoat?: boolean;
      surf?: { any: boolean; k: Float32Array } | null;
    };
    type Glace = {
      x0: number;
      x1: number;
      z0: number;
      z1: number;
      t: number;
      black?: number;
      rime?: number;
    };
    type Site = {
      road: number;
      grass: number;
      film: number;
      pud: number;
      rime: number;
      rimeG: number;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      input: { down: Set<string> };
      vehicles: Voiture[];
      cam: { yaw: number };
      sky: { date: Date; time: number };
      weather: { setMode(m: string): void; wet: number; rain: number; overcast: number };
      frost: {
        test: Glace[] | null;
        warmed: boolean;
        on: boolean;
        sh: Site;
        air(): number;
        set(o: Record<string, number> | null): void;
        stats: { slips: number; falls: number };
      };
      player: {
        x: number;
        z: number;
        y: number;
        vx: number;
        vz: number;
        speed: number;
        heading: number;
        stamina: number;
        health: number;
        rag: unknown;
        enterVehicle(v: Voiture): void;
        exitVehicle(force?: boolean): void;
        vehicle: unknown;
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
    const F = jeu.frost,
      M = jeu.weather;
    // 1. Le 18 décembre à 6 h 30, après une nuit claire de gel : la nuit est rejouée au
    // premier pas (refroidissement sous le ciel clair, point de givre).
    jeu.sky.date = new Date(2026, 11, 18, 12);
    jeu.sky.time = 6.5;
    M.setMode("gel");
    M.wet = 0;
    M.rain = 0;
    F.set(null);
    F.warmed = false;
    for (let i = 0; i < 10; i++) jeu.update(1 / 30);
    const nuit = { air: F.air(), sol: F.sh.road, givre: F.sh.rime, pelouse: F.sh.rimeG, gel: F.on };
    // Puis un sol tenu à 5 °C sans glace pour les essais : la glace n'est que dans les rectangles.
    F.set({ ta: 5, road: 5, film: 0, pud: 0, rime: 0 });
    M.setMode("nuageux");
    // 2. Freinage de 40 km/h sur la rue droite de x = 14,5 : chaussée sèche, puis verglas.
    const Modele = jeu.vehicles.find((v) => !v.isBoat)!.constructor as new (
      type: string,
      x: number,
      z: number,
      cap: number,
    ) => Voiture;
    const freiner = async (glace: boolean) => {
      if (jeu.player.vehicle) jeu.player.exitVehicle(true);
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && Math.abs(v.x - 14.5) < 12 && v.z > -390 && v.z < -120)
          jeu.removeVehicle(v);
      const v = new Modele("berline", 14.5, -377.5, 0);
      jeu.addVehicle(v);
      jeu.player.x = 12;
      jeu.player.z = -377.5;
      jeu.player.enterVehicle(v);
      for (let i = 0; i < 20; i++) jeu.update(1 / 30);
      F.test = glace ? [{ x0: 8, x1: 21, z0: -300, z1: -100, t: -3, black: 1 }] : null;
      let entre = -1e9,
        arret = -1,
        prise = 1;
      for (let i = 0; i < 1500; i++) {
        // (la circulation qui s'engage dans la rue pendant l'essai en est retirée)
        if (i % 10 === 0)
          for (const o of [...jeu.vehicles])
            if (
              o !== v &&
              !o.isBoat &&
              Math.abs(o.x - 14.5) < 12 &&
              o.z > v.z - 20 &&
              o.z < v.z + 90
            )
              jeu.removeVehicle(o);
        jeu.input.down.clear();
        if (entre < -1e8 && v.speed * 3.6 < 40) jeu.input.down.add("KeyW");
        const prevu = v.x - 14.5 + Math.sin(v.heading) * v.speed * 0.8;
        if (entre < -1e8 && v.speed > 3 && Math.abs(prevu) > 0.08)
          jeu.input.down.add(prevu > 0 ? "KeyD" : "KeyA");
        if (entre < -1e8 && v.z > -262) entre = v.z;
        if (entre > -1e8) jeu.input.down.add("KeyS");
        jeu.update(1 / 60);
        if (v.surf && v.surf.any) prise = Math.min(prise, ...v.surf.k);
        if (i % 30 === 0) await pause();
        if (entre > -1e8 && v.speed < 0.3) {
          arret = v.z - entre;
          break;
        }
      }
      jeu.input.down.clear();
      F.test = null;
      return { arret, prise };
    };
    const sec = await freiner(false);
    const verglas = await freiner(true);
    if (jeu.player.vehicle) jeu.player.exitVehicle(true);
    for (let i = 0; i < 30; i++) jeu.update(1 / 30);
    // 3. À pied vers le nord sur la même rue verglacée : au pas il tient, en sprint il tombe.
    const pl = jeu.player;
    const courir = async (touches: string[]) => {
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && Math.abs(v.x - 14.5) < 14 && v.z > -390 && v.z < -200)
          jeu.removeVehicle(v);
      F.test = [{ x0: 8, x1: 21, z0: -380, z1: -200, t: -3, black: 1 }];
      pl.x = 14.5;
      pl.z = -372;
      pl.y = 0;
      pl.vx = pl.vz = pl.speed = 0;
      pl.heading = 0;
      pl.stamina = 1;
      pl.health = 100;
      let tombe = false,
        chemin = 0;
      const z0 = pl.z;
      for (let i = 0; i < 360 && !tombe; i++) {
        jeu.cam.yaw = Math.PI;
        jeu.input.down.clear();
        for (const t of touches) jeu.input.down.add(t);
        jeu.update(1 / 60);
        if (pl.rag) tombe = true;
        chemin = pl.z - z0;
        if (i % 30 === 0) await pause();
      }
      jeu.input.down.clear();
      for (let i = 0; i < 600 && pl.rag; i++) {
        jeu.update(1 / 30);
        if (i % 30 === 0) await pause();
      }
      F.test = null;
      return { tombe, chemin };
    };
    const pas = await courir(["KeyW", "AltLeft"]);
    let sprint = { tombe: false, chemin: 0 },
      essais = 0;
    while (!sprint.tombe && essais < 3) {
      sprint = await courir(["KeyW", "ShiftLeft"]);
      essais++;
    }
    F.set(null);
    return { nuit, sec, verglas, pas, sprint, essais, chutes: F.stats.falls };
  });
  const info = JSON.stringify(essai);
  // (une nuit de gel : l'air sous zéro, le givre sur les pelouses et la glace annoncée)
  expect(essai.nuit.air, info).toBeLessThan(0);
  expect(essai.nuit.gel, info).toBe(true);
  expect(essai.nuit.pelouse, info).toBeGreaterThan(0.5);
  // (sur le verglas les pneus n'ont plus qu'une fraction de leur prise : arrêt deux fois plus long)
  expect(essai.sec.arret, info).toBeGreaterThan(3);
  expect(essai.verglas.prise, info).toBeLessThan(0.35);
  expect(essai.verglas.arret, info).toBeGreaterThan(essai.sec.arret * 2);
  // (au pas on traverse le verglas debout, en sprint on y tombe)
  expect(essai.pas.tombe, info).toBe(false);
  expect(essai.pas.chemin, info).toBeGreaterThan(3);
  expect(essai.sprint.tombe, info).toBe(true);
});

test("sous la neige les pelouses blanchissent avant la chaussée, une voiture y freine plus long en y laissant ses traces et le héros s'y enfonce", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Voiture = {
      x: number;
      z: number;
      heading: number;
      speed: number;
      isBoat?: boolean;
      surf?: { any: boolean; k: Float32Array } | null;
    };
    type Site = { road: number; grass: number };
    type Couche = { pave: number; grass: number; road: number };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      police: { crime(...a: unknown[]): void; setWanted(...a: unknown[]): void };
      god: boolean;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      input: { down: Set<string> };
      vehicles: Voiture[];
      cam: { yaw: number };
      sky: { date: Date; time: number };
      weather: { setMode(m: string): void };
      frost: { sh: Site; lt: Site; dk: Site; set(o: Record<string, number> | null): void };
      snow: {
        sh: Couche;
        car: number;
        fall: number;
        flakes: { visible: boolean } | null;
        test: Record<string, number>[] | null;
        stats: { tracks: number; prints: number };
        set(o: Record<string, number> | null): void;
      };
      player: {
        x: number;
        z: number;
        y: number;
        vx: number;
        vz: number;
        speed: number;
        heading: number;
        stamina: number;
        health: number;
        rag: unknown;
        enterVehicle(v: Voiture): void;
        exitVehicle(force?: boolean): void;
        vehicle: unknown;
      };
      bodies: { ready: boolean; broken?: boolean };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    // (ni blessé ni recherché pendant l'essai, dès avant la partie : un témoin qui appelait déjà
    // la police suffisait à le faire menotter)
    jeu.god = true;
    jeu.police.crime = () => {};
    jeu.police.setWanted = () => {};
    jeu.newGame(false);
    const pause = () => new Promise((r) => setTimeout(r, 0));
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      await pause();
    }
    const F = jeu.frost,
      N = jeu.snow,
      M = jeu.weather;
    // 1. Le 18 décembre à 9 h, il neige par 0,3 °C sur une ville encore tiède de la nuit
    // (chaussée à 3,5 °C, pelouses à 1 °C) : une heure de jeu.
    jeu.sky.date = new Date(2026, 11, 18, 12);
    jeu.sky.time = 9;
    M.setMode("neige");
    F.set({ ta: 0.3 });
    for (const S of [F.sh, F.lt, F.dk]) {
      S.road = 3.5;
      S.grass = 1;
    }
    N.set(null);
    N.fall = 0.75;
    for (let i = 0; i < 1350; i++) {
      jeu.update(1 / 30);
      if (i % 30 === 0) await pause();
    }
    const tombee = {
      pelouse: N.sh.grass,
      chaussee: N.sh.road,
      voitures: N.car,
      flocons: !!N.flakes?.visible,
    };
    // 2. Freinage de 40 km/h sur la rue droite de x = 14,5 : chaussée sèche, puis 5 cm de neige.
    N.set({ fall: 0, pave: 0, grass: 0, road: 0, wear: 0, trod: 0, roof: 0, tree: 0, car: 0 });
    F.set({ ta: 5, road: 5, film: 0, pud: 0, rime: 0 });
    M.setMode("nuageux");
    const Modele = jeu.vehicles.find((v) => !v.isBoat)!.constructor as new (
      type: string,
      x: number,
      z: number,
      cap: number,
    ) => Voiture;
    const freiner = async (neige: boolean) => {
      if (jeu.player.vehicle) jeu.player.exitVehicle(true);
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && Math.abs(v.x - 14.5) < 12 && v.z > -390 && v.z < -120)
          jeu.removeVehicle(v);
      const v = new Modele("berline", 14.5, -377.5, 0);
      jeu.addVehicle(v);
      jeu.player.x = 12;
      jeu.player.z = -377.5;
      jeu.player.enterVehicle(v);
      for (let i = 0; i < 20; i++) jeu.update(1 / 30);
      N.test = neige ? [{ x0: 8, x1: 21, z0: -300, z1: -100, d: 5 }] : null;
      const t0 = N.stats.tracks;
      let entre = -1e9,
        arret = -1,
        prise = 1;
      for (let i = 0; i < 1500; i++) {
        // (la circulation qui s'engage dans la rue pendant l'essai en est retirée)
        if (i % 10 === 0)
          for (const o of [...jeu.vehicles])
            if (
              o !== v &&
              !o.isBoat &&
              Math.abs(o.x - 14.5) < 12 &&
              o.z > v.z - 20 &&
              o.z < v.z + 90
            )
              jeu.removeVehicle(o);
        jeu.input.down.clear();
        if (entre < -1e8 && v.speed * 3.6 < 40) jeu.input.down.add("KeyW");
        const prevu = v.x - 14.5 + Math.sin(v.heading) * v.speed * 0.8;
        if (entre < -1e8 && v.speed > 3 && Math.abs(prevu) > 0.08)
          jeu.input.down.add(prevu > 0 ? "KeyD" : "KeyA");
        if (entre < -1e8 && v.z > -262) entre = v.z;
        if (entre > -1e8) jeu.input.down.add("KeyS");
        jeu.update(1 / 60);
        if (v.surf && v.surf.any) prise = Math.min(prise, ...v.surf.k);
        if (i % 30 === 0) await pause();
        if (entre > -1e8 && v.speed < 0.3) {
          arret = v.z - entre;
          break;
        }
      }
      jeu.input.down.clear();
      N.test = null;
      return { arret, prise, traces: N.stats.tracks - t0 };
    };
    const sec = await freiner(false);
    const neige = await freiner(true);
    if (jeu.player.vehicle) jeu.player.exitVehicle(true);
    for (let i = 0; i < 30; i++) jeu.update(1 / 30);
    // 3. À pied vers le nord pendant 4 s : rue nue, puis 20 cm de neige.
    const pl = jeu.player;
    // (la circulation est tenue hors de la rue pendant toute la marche : une voiture qui s'y
    // engageait renversait le héros, et sa chute comptait dans la distance)
    const videRue = () => {
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && Math.abs(v.x - 14.5) < 14 && v.z > -420 && v.z < -200)
          jeu.removeVehicle(v);
    };
    const marcher = async (d: number) => {
      // (relevé d'abord, s'il était à terre)
      for (let i = 0; i < 300 && (i < 10 || pl.rag); i++) {
        videRue();
        jeu.update(1 / 30);
      }
      N.test = d ? [{ x0: 8, x1: 21, z0: -380, z1: -200, d }] : null;
      pl.x = 14.5;
      pl.z = -372;
      pl.y = 0;
      pl.vx = pl.vz = pl.speed = 0;
      pl.heading = 0;
      pl.stamina = 1;
      pl.health = 100;
      const p0 = N.stats.prints,
        z0 = pl.z;
      for (let i = 0; i < 240; i++) {
        if (i % 10 === 0) videRue();
        jeu.cam.yaw = Math.PI;
        jeu.input.down.clear();
        jeu.input.down.add("KeyW");
        jeu.update(1 / 60);
        if (i % 30 === 0) await pause();
      }
      jeu.input.down.clear();
      N.test = null;
      return { metres: pl.z - z0, pas: N.stats.prints - p0 };
    };
    const nue = await marcher(0);
    const profonde = await marcher(20);
    F.set(null);
    N.set(null);
    return { tombee, sec, neige, nue, profonde };
  });
  const info = JSON.stringify(essai);
  // (les pelouses blanchissent les premières, la chaussée tiède reste noire ; les toits des
  // voitures se chargent ; les flocons tombent)
  expect(essai.tombee.flocons, info).toBe(true);
  expect(essai.tombee.pelouse, info).toBeGreaterThan(0.5);
  expect(essai.tombee.chaussee, info).toBeLessThan(essai.tombee.pelouse * 0.5);
  expect(essai.tombee.voitures, info).toBeGreaterThan(0.5);
  // (dans la neige fraîche les pneus n'ont plus qu'un tiers de leur prise : arrêt plus de deux
  // fois plus long, et la voiture y imprime ses traces)
  expect(essai.sec.arret, info).toBeGreaterThan(3);
  expect(essai.neige.prise, info).toBeLessThan(0.45);
  expect(essai.neige.arret, info).toBeGreaterThan(essai.sec.arret * 2);
  expect(essai.neige.traces, info).toBeGreaterThan(50);
  // (dans 20 cm de neige le héros avance bien moins vite, et laisse ses pas)
  expect(essai.nue.metres, info).toBeGreaterThan(5);
  expect(essai.profonde.metres, info).toBeLessThan(essai.nue.metres * 0.75);
  expect(essai.profonde.pas, info).toBeGreaterThan(4);
});

test("à l'aube de décembre les pare-brise des voitures garées sont givrés par 2,5 °C quand la rue ne l'est pas, le dégivrage les dégage par le bas et les essuie-glaces chassent la neige et la pluie", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Vitres = {
      rime: number;
      def: number;
      rear: number;
      snow: number;
      wiped: number;
      water: number;
      on: boolean;
    };
    type Voiture = {
      x: number;
      z: number;
      vx: number;
      vz: number;
      isBoat?: boolean;
      parked?: boolean;
      playerOwned?: boolean;
      snowC?: number;
      gz?: Vitres | null;
      wipeHz?: number;
      wipeAmp?: number;
    };
    type Site = { road: number; rime: number; glass: number; rimeV: number };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      police: { crime(...a: unknown[]): void; setWanted(...a: unknown[]): void };
      god: boolean;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      vehicles: Voiture[];
      sky: { date: Date; time: number };
      weather: { setMode(m: string): void; rain: number; wet: number; overcast: number };
      frost: { ta: number; sh: Site; warmed: boolean; set(o: Record<string, number> | null): void };
      snow: { set(o: Record<string, number> | null): void };
      glazing: { stats: { frosted: number } };
      wind: { set(u: number | null, a?: number, sig?: number): void };
      player: {
        x: number;
        z: number;
        enterVehicle(v: Voiture): void;
        exitVehicle(force?: boolean): void;
        vehicle: unknown;
      };
      bodies: { ready: boolean; broken?: boolean };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    // (ni blessé ni recherché pendant l'essai, dès avant la partie : un témoin qui appelait déjà
    // la police suffisait à le faire menotter : la
    // voiture perd son conducteur et les essuie-glaces s'arrêtent)
    jeu.god = true;
    jeu.police.crime = () => {};
    jeu.police.setWanted = () => {};
    jeu.newGame(false);
    const pause = () => new Promise((r) => setTimeout(r, 0));
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      await pause();
    }
    const F = jeu.frost,
      M = jeu.weather,
      N = jeu.snow;
    // 1. Le 18 décembre à 6 h 30 après une nuit claire et calme, l'air à 2,5 °C : la nuit est
    // rejouée (warm), la chaussée reste au-dessus de zéro, le verre des voitures garées (qui
    // rayonne vers le ciel sans sol dessous) passe en dessous et se couvre de givre.
    jeu.sky.date = new Date(2026, 11, 18, 12);
    jeu.sky.time = 6.5;
    M.setMode("soleil");
    M.overcast = 0;
    jeu.wind.set(0.8, 0, 0.3);
    // (le héros au milieu de la rue de l'essai, loin des portes : les vitres suivies sont celles
    // des voitures proches)
    jeu.player.x = 14.5;
    jeu.player.z = -386;
    for (let i = 0; i < 5; i++) jeu.update(1 / 30);
    F.set(null);
    F.set({ ta: 2.5 });
    F.warmed = false;
    jeu.update(1 / 30);
    const aube = {
      air: F.ta,
      chaussee: F.sh.road,
      givreRue: F.sh.rime,
      verre: F.sh.glass,
      givreVerre: F.sh.rimeV,
    };
    const Modele = jeu.vehicles.find((v) => !v.isBoat)!.constructor as new (
      type: string,
      x: number,
      z: number,
      cap: number,
    ) => Voiture;
    const degager = () => {
      for (const o of [...jeu.vehicles])
        if (!o.isBoat && o !== v && Math.abs(o.x - 14.5) < 14 && o.z > -400 && o.z < -340)
          jeu.removeVehicle(o);
    };
    let v: Voiture | null = null;
    degager();
    v = new Modele("berline", 14.5, -377.5, 0);
    v.parked = true;
    // (la voiture du héros : la prendre n'est pas un vol, sans police ni fils à brancher)
    v.playerOwned = true;
    jeu.addVehicle(v);
    for (let i = 0; i < 10; i++) jeu.update(1 / 30);
    const garee = { givre: v.gz?.rime ?? 0, degivre: v.gz?.def ?? -1, dessine: !!v.gz?.on };
    // 2. Le héros prend le volant, moteur au ralenti : l'air chaud monte du bas du pare-brise
    // à mesure que le moteur chauffe ; les essuie-glaces restent au repos sur le givre.
    jeu.player.x = 12;
    jeu.player.z = -377.5;
    jeu.player.enterVehicle(v);
    let essuieGivre = 0;
    const tourner = async (n: number, f?: () => void) => {
      for (let i = 0; i < n; i++) {
        if (i % 10 === 0) degager();
        if (f) f();
        v!.vx = v!.vz = 0;
        jeu.update(1 / 60);
        if (i % 30 === 0) await pause();
      }
    };
    await tourner(600, () => {
      essuieGivre = Math.max(essuieGivre, v!.wipeHz ?? 0);
    });
    const dixSecondes = {
      degivre: v.gz?.def ?? -1,
      givre: v.gz?.rime ?? -1,
      lunette: v.gz?.rear ?? -1,
    };
    await tourner(3000);
    const uneMinute = { degivre: v.gz?.def ?? -1, givre: v.gz?.rime ?? -1 };
    // 3. Il neige par -1 °C, 6 cm sur la voiture : les balais tournent, dégagent leur éventail
    // et, chargés, balaient un arc plus court ; 12 cm les retiennent davantage.
    // (une autre voiture, restée garée sous la neige : verre froid)
    jeu.player.exitVehicle(true);
    jeu.removeVehicle(v);
    M.setMode("neige");
    F.set({ ta: -1 });
    N.set({ fall: 0.6, car: 6 });
    degager();
    v = new Modele("berline", 14.5, -377.5, 0);
    v.parked = true;
    // (la voiture du héros : la prendre n'est pas un vol, sans police ni fils à brancher)
    v.playerOwned = true;
    v.snowC = 6;
    jeu.addVehicle(v);
    for (let i = 0; i < 5; i++) jeu.update(1 / 30);
    jeu.player.x = 12;
    jeu.player.z = -377.5;
    jeu.player.enterVehicle(v);
    await tourner(360, () => {
      v!.snowC = Math.max(v!.snowC ?? 0, 6);
    });
    const neige = {
      essuie: v.wipeHz ?? 0,
      arc: v.wipeAmp ?? 0,
      balaye: v.gz?.wiped ?? 0,
      neige: v.gz?.snow ?? 0,
    };
    v.snowC = 12;
    await tourner(60, () => {
      v!.snowC = 12;
    });
    const lourde = { arc: v.wipeAmp ?? 0 };
    // 4. La pluie : les gouttes couvrent le verre et les essuie-glaces battent.
    N.set(null);
    N.set({ fall: 0, pave: 0, grass: 0, road: 0, wear: 0, trod: 0, roof: 0, tree: 0, car: 0 });
    v.snowC = 0;
    F.set({ ta: 8, road: 8, film: 0, pud: 0, rime: 0 });
    M.setMode("pluie");
    await tourner(240, () => {
      M.rain = 0.6;
    });
    const pluie = { essuie: v.wipeHz ?? 0, eau: v.gz?.water ?? 0, dessine: !!v.gz?.on };
    jeu.player.exitVehicle(true);
    F.set(null);
    N.set(null);
    jeu.wind.set(null);
    return { aube, garee, essuieGivre, dixSecondes, uneMinute, neige, lourde, pluie };
  });
  const info = JSON.stringify(essai);
  // (au-dessus de zéro dans l'air, la rue sans givre, le verre des voitures garées sous zéro et
  // blanc ; la voiture garée trouvée givrée, dessinée avec ses vitres)
  expect(essai.aube.air, info).toBeGreaterThan(2);
  expect(essai.aube.givreRue, info).toBeLessThan(0.05);
  expect(essai.aube.verre, info).toBeLessThan(0);
  expect(essai.aube.givreVerre, info).toBeGreaterThan(0.6);
  expect(essai.garee.givre, info).toBeGreaterThan(0.4);
  expect(essai.garee.degivre, info).toBe(0);
  expect(essai.garee.dessine, info).toBe(true);
  // (dix secondes : le bas du pare-brise seulement ; une minute : dégagé, le givre fondu ; les
  // essuie-glaces n'ont pas tourné sur le givre)
  expect(essai.dixSecondes.degivre, info).toBeGreaterThan(0.05);
  expect(essai.dixSecondes.degivre, info).toBeLessThan(0.6);
  expect(essai.dixSecondes.givre, info).toBeGreaterThan(0.4);
  expect(essai.uneMinute.degivre, info).toBeGreaterThan(1.2);
  expect(essai.uneMinute.givre, info).toBeLessThan(0.2);
  expect(essai.essuieGivre, info).toBe(0);
  // (dans la neige les balais tournent et dégagent leur éventail ; sous une couche lourde l'arc
  // raccourcit)
  expect(essai.neige.essuie, info).toBeGreaterThan(0);
  expect(essai.neige.neige, info).toBeGreaterThan(3);
  expect(essai.neige.balaye, info).toBeGreaterThan(0.6);
  expect(essai.lourde.arc, info).toBeLessThan(essai.neige.arc * 0.8);
  // (sous la pluie, l'eau sur le verre et les balais qui battent)
  expect(essai.pluie.essuie, info).toBeGreaterThan(0.4);
  expect(essai.pluie.eau, info).toBeGreaterThan(0.9);
  expect(essai.pluie.dessine, info).toBe(true);
});

test("par un matin froid et humide les pots d'échappement fument blanc, un moteur froid fume même par 16 °C, le vent emporte le nuage et une voiture électrique n'en a pas", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Pot = { pt: string | null; w: number; on: boolean; vis: number };
    type Voiture = {
      x: number;
      z: number;
      vx: number;
      vz: number;
      isBoat?: boolean;
      parked?: boolean;
      playerOwned?: boolean;
      ex?: Pot;
    };
    type Nuage = { n: number; pos: Float32Array };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      addVehicle(v: Voiture): void;
      removeVehicle(v: Voiture): void;
      vehicles: Voiture[];
      sky: { date: Date; time: number };
      weather: { setMode(m: string): void; rain: number; wet: number; overcast: number };
      frost: { set(o: Record<string, number> | null): void };
      exhaust: {
        set(o: Record<string, number> | null): void;
        meet(v: Voiture): Pot;
        stats: { emitted: number };
      };
      effects: { plumes: { cloud: Nuage | null } };
      wind: { set(u: number | null, a?: number, sig?: number): void };
      camera: {
        position: { set(x: number, y: number, z: number): void };
        lookAt(x: number, y: number, z: number): void;
      };
      player: {
        x: number;
        z: number;
        vehicle: Voiture | null;
        enterVehicle(v: Voiture): void;
        exitVehicle(force?: boolean): void;
      };
      bodies: { ready: boolean; broken?: boolean };
      god: boolean;
      police: { crime(...a: unknown[]): void };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    jeu.newGame(false);
    const pause = () => new Promise((r) => setTimeout(r, 0));
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      await pause();
    }
    // (ni blessé ni recherché pendant l'essai : la police sortirait le héros de la voiture)
    jeu.god = true;
    jeu.police.crime = () => {};
    const E = jeu.exhaust;
    jeu.sky.date = new Date(2026, 11, 18, 12);
    jeu.sky.time = 8.5;
    jeu.weather.setMode("nuageux");
    jeu.weather.rain = 0;
    jeu.wind.set(0.3, 0, 0.1);
    jeu.player.x = 14.5;
    jeu.player.z = -386;
    for (let i = 0; i < 5; i++) jeu.update(1 / 30);
    const Modele = jeu.vehicles.find((v) => !v.isBoat)!.constructor as new (
      type: string,
      x: number,
      z: number,
      cap: number,
    ) => Voiture;
    let v: Voiture | null = null;
    const degager = () => {
      for (const o of [...jeu.vehicles])
        // (toute autre voiture à moins de 60 m : seules les bouffées de v doivent compter)
        if (!o.isBoat && o !== v && Math.hypot(o.x - 14.5, o.z + 377.5) < 60) jeu.removeVehicle(o);
    };
    // (la caméra derrière la voiture, qui la regarde : seuls les pots vus fument)
    const camera = () => {
      jeu.camera.position.set(14.5, 1.6, -386);
      jeu.camera.lookAt(14.5, 0.5, -377.5);
    };
    const tourner = async (n: number, f?: () => void) => {
      for (let i = 0; i < n; i++) {
        if (i % 10 === 0) degager();
        if (f) f();
        if (v) v.vx = v.vz = 0;
        // (le héros reste au volant : sorti par un passant ou un agent, le moteur s'arrêterait)
        if (v && jeu.player.vehicle !== v) jeu.player.enterVehicle(v);
        jeu.update(1 / 60);
        camera();
        if (i % 30 === 0) await pause();
      }
    };
    // Une voiture (essence) garée depuis la nuit, que le héros démarre.
    const prendre = async (pt: string, chaud: boolean) => {
      if (v) {
        jeu.player.exitVehicle(true);
        jeu.removeVehicle(v);
      }
      degager();
      v = new Modele("berline", 14.5, -377.5, 0);
      v.parked = true;
      // (la voiture du héros : la prendre n'est pas un vol)
      v.playerOwned = true;
      jeu.addVehicle(v);
      const s = E.meet(v);
      s.pt = pt;
      s.w = chaud ? 1 : 0;
      jeu.player.x = 12;
      jeu.player.z = -377.5;
      jeu.player.enterVehicle(v);
      for (let i = 0; i < 300 && !v.ex!.on; i++) await tourner(1);
      if (chaud) v.ex!.w = 1;
    };
    // Les bouffées du nuage à moins de 6 m du pot : où elles sont en moyenne.
    const nuage = () => {
      const C = jeu.effects.plumes.cloud;
      let n = 0,
        dx = 0,
        dz = 0;
      if (C)
        for (let i = 0; i < C.n; i++) {
          // (le pot : à gauche sous le pare-chocs arrière, x + 0,555, z − 2,36)
          const x = C.pos[i * 3] - (v!.x + 0.555),
            z = C.pos[i * 3 + 2] - (v!.z - 2.36);
          if (Math.hypot(x, z) < 6) {
            n++;
            dx += x;
            dz += z;
          }
        }
      return { n, dx: n ? dx / n : 0, dz: n ? dz / n : 0 };
    };
    const regarder = async (n: number) => {
      const e0 = E.stats.emitted;
      await tourner(n);
      return { bouffees: E.stats.emitted - e0, vu: v!.ex!.vis, chaud: v!.ex!.w, ...nuage() };
    };
    // 1. Par 2 °C et 90 % d'humidité, moteur chaud au ralenti : un panache blanc derrière.
    E.set({ ta: 2, rh: 0.9 });
    jeu.frost.set({ ta: 2, road: 3, film: 0, pud: 0, rime: 0 });
    await prendre("p", true);
    const froid = await regarder(180);
    // 2. Par 16 °C et 65 % : le moteur chaud ne laisse rien voir, un moteur froid fume blanc
    // (l'eau condensée dans le silencieux) puis plus rien une fois chaud.
    E.set({ ta: 16, rh: 0.65 });
    jeu.frost.set({ ta: 16, road: 16, film: 0, pud: 0, rime: 0 });
    const doux = await regarder(120);
    await prendre("p", false);
    const demarrage = await regarder(120);
    await tourner(7500);
    const chauffe = await regarder(120);
    // 3. Par 2 °C, vent de 7 m/s vers l'est (+x) : le nuage part sous le vent.
    E.set({ ta: 2, rh: 0.9 });
    jeu.frost.set({ ta: 2, road: 3, film: 0, pud: 0, rime: 0 });
    jeu.wind.set(7, 0, 0.1);
    const vent = await regarder(150);
    jeu.wind.set(0.3, 0, 0.1);
    // 4. Une voiture électrique, même froide et par 2 °C : rien.
    await prendre("e", false);
    const electrique = await regarder(150);
    jeu.player.exitVehicle(true);
    E.set(null);
    jeu.frost.set(null);
    jeu.wind.set(null);
    return { froid, doux, demarrage, chauffe, vent, electrique };
  });
  const info = JSON.stringify(essai);
  // (par 2 °C le moteur chaud fume, les bouffées derrière la voiture)
  expect(essai.froid.vu, info).toBeGreaterThan(0.3);
  expect(essai.froid.bouffees, info).toBeGreaterThan(8);
  expect(essai.froid.n, info).toBeGreaterThan(3);
  expect(essai.froid.dz, info).toBeLessThan(0);
  // (par 16 °C rien d'un moteur chaud ; un moteur froid fume, puis plus une fois chaud)
  expect(essai.doux.vu, info).toBe(0);
  expect(essai.doux.bouffees, info).toBe(0);
  expect(essai.demarrage.vu, info).toBeGreaterThan(0.2);
  expect(essai.demarrage.bouffees, info).toBeGreaterThan(5);
  expect(essai.chauffe.chaud, info).toBeGreaterThan(0.9);
  expect(essai.chauffe.bouffees, info).toBe(0);
  // (le vent d'ouest pousse le nuage vers l'est)
  expect(essai.vent.n, info).toBeGreaterThan(2);
  expect(essai.vent.dx, info).toBeGreaterThan(0.4);
  // (une voiture électrique n'a pas de pot)
  expect(essai.electrique.bouffees, info).toBe(0);
});

test("le vent soulève les stores bannes et fait claquer leur lambrequin, le capteur les replie dans la rafale puis les ressort au calme, et il balance les guirlandes de Noël", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Store = {
      U: number;
      lift: number;
      belly: number;
      valance: number;
      ext: number;
      windIn: boolean;
      motor: boolean;
      open: boolean;
      share: number;
      x: number;
      z: number;
    };
    type Guirlande = { U: number; lean: number; r: number; omega: number };
    type Devanture = {
      nx: number;
      nz: number;
      awn: [number, number];
      closed?: boolean;
      awnGeo: { u0: number; u1: number };
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      sky: { date: Date; time: number };
      weather: { setMode(m: string): void; rain: number };
      wind: { set(u: number | null, a?: number, sig?: number): void };
      player: { x: number; z: number };
      bodies: { ready: boolean; broken?: boolean };
      police: { crime(...a: unknown[]): void };
      god: boolean;
      hanging: {
        A: {
          n: number;
          list: Devanture[];
          share: Float32Array;
          motor: Uint8Array;
          s: ({ down: boolean } | undefined)[];
          hours: {
            awnings: {
              geometry: { index: { array: ArrayLike<number> }; drawRange: { count: number } };
            };
          };
        };
        S: { of: number[][]; share: Float32Array };
        awning(i: number): Store;
        string(j: number): Guirlande;
        stats: { trips: number; claps: number };
      };
      world: {
        illuminations: {
          spans: { mx: number; mz: number; l: number }[];
          swing: { bulbs: { geometry: { attributes: { aSw: { array: Float32Array } } } } };
        };
      };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    jeu.newGame(false);
    // Diagnostic, lu seulement quand une assertion échoue : l'état du jeu à chaque phase et les
    // appels qui peuvent envoyer le héros à l'intérieur (poste, hôpital, porte), où le vent ne
    // souffle plus. Deux échecs en CI ont vu le vent tomber à zéro pour les stores et les
    // guirlandes à la fin de l'essai.
    const vu = jeu as unknown as {
      interior: { def?: { id?: string } } | null;
      wind: { on: boolean; U: number };
      player: { dead?: boolean; cuffed?: unknown; rag?: unknown };
      police: { wanted?: number };
      custody?: { C?: { ph?: string } | null };
      interiors?: object;
      arrest?: object;
    };
    let phase = "chargement",
      images = 0;
    const t0 = performance.now();
    const etats: Record<string, unknown>[] = [];
    const appels: Record<string, unknown>[] = [];
    const releve = () =>
      etats.push({
        phase,
        images,
        ms: Math.round(performance.now() - t0),
        interieur: vu.interior ? (vu.interior.def?.id ?? "?") : null,
        ventOn: vu.wind.on,
        U: vu.wind.U,
        mort: !!vu.player.dead,
        menottes: !!vu.player.cuffed,
        terre: !!vu.player.rag,
        recherche: vu.police.wanted ?? 0,
        garde: vu.custody?.C?.ph ?? null,
      });
    const espionne = (o: object | undefined, m: string, nom: string) => {
      const cible = o as Record<string, unknown> | undefined;
      const f = cible?.[m];
      if (!cible || typeof f !== "function") return;
      cible[m] = function (this: unknown, ...a: unknown[]) {
        appels.push({ appel: nom, phase, images, ms: Math.round(performance.now() - t0) });
        return (f as (...b: unknown[]) => unknown).apply(this, a);
      };
    };
    espionne(jeu, "busted", "busted");
    espionne(jeu, "wasted", "wasted");
    espionne(jeu, "endLife", "endLife");
    espionne(jeu, "comeBack", "comeBack");
    espionne(vu.interiors, "enterNow", "interiors.enterNow");
    espionne(vu.interiors, "leave", "interiors.leave");
    espionne(vu.custody, "begin", "custody.begin");
    espionne(vu.arrest, "begin", "arrest.begin");
    espionne(vu.player, "startCuffs", "player.startCuffs");
    const pause = () => new Promise((r) => setTimeout(r, 0));
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      images++;
      await pause();
    }
    // (ni blessé ni arrêté pendant la tempête : enfermé au poste, l'horloge saute et les stores
    // repartent de zéro)
    jeu.god = true;
    jeu.police.crime = () => {};
    // Un lundi de décembre en fin de matinée : les cafés sont ouverts, leurs stores sortis.
    jeu.sky.date = new Date(2026, 11, 21, 12);
    jeu.sky.time = 11.5;
    jeu.weather.setMode("nuageux");
    jeu.weather.rain = 0;
    jeu.wind.set(0.3, 0, 0.1);
    const tourner = async (n: number, f?: () => void) => {
      for (let i = 0; i < n; i++) {
        if (f) f();
        jeu.update(1 / 30);
        images++;
        if (i % 20 === 0) await pause();
      }
    };
    await tourner(30);
    const H = jeu.hanging,
      A = H.A;
    // Le store motorisé, ouvert, large, dans une rue bien ouverte au vent, le plus proche du
    // héros (près de lui il s'enroule et se déroule à la vitesse de son moteur).
    let i = -1,
      d0 = Infinity;
    for (let k = 0; k < A.n; k++) {
      const f = A.list[k];
      if (!A.motor[k] || !A.s[k] || A.s[k]!.down || A.share[k] < 0.5) continue;
      if (f.awnGeo.u1 - f.awnGeo.u0 < 3) continue;
      const s = H.awning(k),
        d = Math.hypot(s.x - jeu.player.x, s.z - jeu.player.z);
      if (d < d0) {
        d0 = d;
        i = k;
      }
    }
    const f = A.list[i];
    // (le vent souffle vers la façade : il s'engouffre sous la toile)
    const versLeMur = Math.atan2(-f.nz, -f.nx);
    const affiche = () => {
      const ix = A.hours.awnings.geometry.index.array,
        n = A.hours.awnings.geometry.drawRange.count;
      for (let k = 0; k < n; k++) if (ix[k] === f.awn[0]) return true;
      return false;
    };
    // 1. Au calme : la toile au repos.
    phase = "calme";
    releve();
    const calme = { ...H.awning(i), affiche: affiche() };
    // 2. Une bise de 6 m/s sous la toile : la barre se soulève, la toile se gonfle,
    // le lambrequin est rabattu vers le mur ; sur les rafales les plus fortes on l'entend claquer.
    jeu.wind.set(6, versLeMur, 0.3);
    phase = "brise";
    let maxi = 0,
      lambrequin = 0;
    await tourner(450, () => {
      const s = H.awning(i);
      if (s.lift > maxi) {
        maxi = s.lift;
        lambrequin = s.valance;
      }
    });
    releve();
    const brise = { ...H.awning(i), maxi, lambrequin };
    // 3. Une tempête de 14 m/s : le capteur de la barre fait rentrer le store en une vingtaine
    // de secondes ; rentré, il ne protège plus de la pluie et n'est plus dessiné.
    jeu.wind.set(14, versLeMur, 0.4);
    phase = "tempête";
    const declenches0 = H.stats.trips;
    await tourner(8 * 30);
    const enroule = H.awning(i).ext;
    await tourner(22 * 30);
    releve();
    const tempete = {
      ...H.awning(i),
      ferme: !!f.closed,
      affiche: affiche(),
      declenches: H.stats.trips - declenches0,
      enroule,
      loin: d0,
    };
    // 4. Le vent tombe : le capteur le garde rentré douze minutes, puis il ressort.
    jeu.wind.set(0.3, versLeMur, 0.1);
    phase = "retour au calme";
    await tourner(60);
    releve();
    const verrou = H.awning(i);
    for (let k = 0; k < 30; k++) {
      jeu.sky.time += 0.01;
      await tourner(2);
    }
    await tourner(30 * 30);
    releve();
    const ressorti = { ...H.awning(i), ferme: !!f.closed, affiche: affiche() };
    // 5. Les guirlandes : un rideau de stalactites (léger) penche bien plus qu'une guirlande
    // chargée de motifs, par le même vent en travers de la rue.
    const L = H.S,
      sp = jeu.world.illuminations.spans;
    let rideau = -1,
      motifs = -1;
    for (let j = 0; j < sp.length && (rideau < 0 || motifs < 0); j++) {
      if (sp[j].l < 10) continue;
      if (L.of[j][4] > 0.009 && rideau < 0) rideau = j;
      if (L.of[j][4] < 0.007 && motifs < 0) motifs = j;
    }
    const travers = (j: number) => {
      const s = sp[j] as unknown as { ax: number; az: number; bx: number; bz: number; l: number };
      return Math.atan2((s.bx - s.ax) / s.l, -(s.bz - s.az) / s.l);
    };
    phase = "guirlandes";
    jeu.wind.set(8, travers(rideau), 0.3);
    await tourner(10);
    const gR = H.string(rideau);
    jeu.wind.set(8, travers(motifs), 0.3);
    await tourner(10);
    const gM = H.string(motifs);
    // (le shader reçoit la profondeur de chaque ampoule sous la corde de sa guirlande)
    const aSw = jeu.world.illuminations.swing.bulbs.geometry.attributes.aSw.array;
    const [b0, b1] = L.of[rideau];
    let prof = 0;
    for (let k = b0; k < b1; k++) prof = Math.max(prof, aSw[k * 4]);
    releve();
    jeu.wind.set(null);
    return {
      diagnostic: { etats, appels },
      calme,
      brise,
      tempete,
      verrou,
      ressorti,
      // (tan θ / U² : la traînée sur le poids de chaque guirlande, au même vent)
      rideau: {
        lean: Math.tan(Math.abs(gR.lean)) / (gR.U * gR.U || 1),
        brut: gR.lean,
        omega: gR.omega,
        prof,
      },
      motifs: {
        lean: Math.tan(Math.abs(gM.lean)) / (gM.U * gM.U || 1),
        brut: gM.lean,
        omega: gM.omega,
      },
    };
  });
  const info = JSON.stringify(essai);
  // (au calme, rien ne bouge ; le store est sorti et dessiné)
  expect(essai.calme.ext, info).toBe(1);
  expect(essai.calme.affiche, info).toBe(true);
  expect(essai.calme.lift, info).toBeLessThan(0.002);
  // (par 6 m/s la barre se lève de quelques centimètres, la toile se creuse, le lambrequin se rabat)
  expect(essai.brise.maxi, info).toBeGreaterThan(0.02);
  expect(essai.brise.maxi, info).toBeLessThan(0.2);
  expect(essai.brise.belly, info).toBeGreaterThan(0.003);
  expect(essai.brise.lambrequin, info).toBeLessThan(-0.3);
  // (dans la tempête le capteur l'a rentré : plus d'abri, plus dessiné)
  expect(essai.tempete.windIn, info).toBe(true);
  // (près du héros : à mi-course après 8 s, pas d'un coup)
  expect(essai.tempete.enroule, info).toBeGreaterThan(0.2);
  expect(essai.tempete.enroule, info).toBeLessThan(0.9);
  expect(essai.tempete.ext, info).toBe(0);
  expect(essai.tempete.ferme, info).toBe(true);
  expect(essai.tempete.affiche, info).toBe(false);
  // (le vent tombé, il reste rentré le temps du verrou, puis ressort)
  expect(essai.verrou.ext, info).toBe(0);
  expect(essai.ressorti.ext, info).toBe(1);
  expect(essai.ressorti.ferme, info).toBe(false);
  expect(essai.ressorti.affiche, info).toBe(true);
  // (les guirlandes penchent avec le vent, un rideau léger bien plus qu'une guirlande à motifs)
  expect(Math.abs(essai.rideau.brut), info).toBeGreaterThan(0.08);
  expect(essai.rideau.lean, info).toBeGreaterThan(1.5 * essai.motifs.lean);
  expect(essai.rideau.prof, info).toBeGreaterThan(0.5);
  expect(essai.rideau.omega, info).toBeGreaterThan(1.5);
  expect(essai.rideau.omega, info).toBeLessThan(8);
});

test("le vent pousse les gens : dans la tempête le héros se penche et marche moins vite contre lui, les passants se penchent, un vélo laissé à lui-même dérive sous le vent de travers", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Penche = { pitch: number; roll: number };
    type Pieton = {
      x: number;
      z: number;
      removed?: boolean;
      dead?: boolean;
      inVehicle?: unknown;
      wlP?: number;
      wlR?: number;
    };
    type Vehicule = {
      x: number;
      z: number;
      heading: number;
      vx: number;
      vz: number;
      isBoat?: boolean;
      driver?: unknown;
      bikeLean?: number;
      constructor: new (type: string, x: number, z: number, h: number) => Vehicule;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      sky: { time: number };
      weather: { setMode(m: string): void; rain: number };
      wind: {
        set(u: number | null, a?: number, sig?: number): void;
        exposure(x: number, z: number): number;
        here: number;
      };
      windPush: { on: boolean; stats: Record<string, number> };
      grid: { blocked(x: number, z: number): boolean };
      cam: { yaw: number };
      input: { down: Set<string> };
      bodies: { ready: boolean; broken?: boolean };
      peds: { list: Pieton[] };
      vehicles: Vehicule[];
      addVehicle(v: Vehicule): void;
      removeVehicle(v: Vehicule): void;
      player: {
        x: number;
        z: number;
        vx: number;
        vz: number;
        speed: number;
        heading: number;
        lean: Penche | null;
        vehicle: unknown;
        enterVehicle(v: Vehicule): void;
        exitVehicle(): void;
      };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    jeu.newGame(false);
    const pause = () => new Promise((r) => setTimeout(r, 0));
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      if (i % 8 === 0) await pause();
    }
    jeu.sky.time = 11.5;
    jeu.weather.setMode("nuageux");
    jeu.weather.rain = 0;
    const W = jeu.wind,
      P = jeu.windPush,
      pl = jeu.player,
      clavier = jeu.input.down;
    const tourner = async (n: number, f?: () => void) => {
      for (let i = 0; i < n; i++) {
        if (f) f();
        jeu.update(1 / 30);
        if (i % 20 === 0) await pause();
      }
    };
    // Un lieu bien ouvert au vent (une place, un quai) : 40 m libres en long et en travers
    // (case par case : un poteau d'une case passerait entre deux mesures tous les 2 m).
    let lieu: { x: number; z: number } | null = null;
    for (let r = 0; r < 300 && !lieu; r += 6)
      for (let a = 0; a < 6.28 && !lieu; a += 0.3) {
        const x = pl.x + Math.cos(a) * r,
          z = pl.z + Math.sin(a) * r;
        if (W.exposure(x, z) < 0.9) continue;
        let libre = true;
        for (let d = -20; d <= 20 && libre; d += 1)
          for (const l of [-3, 0, 3])
            if (jeu.grid.blocked(x + l, z + d) || jeu.grid.blocked(x + d, z + l)) {
              libre = false;
              break;
            }
        if (libre) lieu = { x, z };
      }
    if (!lieu) throw new Error("aucun lieu ouvert au vent près du héros");
    const L = lieu;
    // 1. Le héros marche 4 s face à une tempête de 13 m/s (elle souffle vers le sud, +z),
    // le vent senti ou non par les corps.
    const marche = async (senti: boolean) => {
      P.on = senti;
      W.set(13, Math.PI / 2, 0.35);
      if (pl.vehicle) pl.exitVehicle();
      pl.x = L.x;
      pl.z = L.z + 16;
      pl.vx = pl.vz = 0;
      pl.speed = 0;
      pl.heading = Math.PI;
      clavier.clear();
      clavier.add("KeyW");
      await tourner(120, () => {
        jeu.cam.yaw = 0;
      });
      let v = 0,
        pente = 0;
      for (let i = 0; i < 60; i++) {
        jeu.cam.yaw = 0;
        jeu.update(1 / 30);
        v += pl.speed;
        pente += pl.lean ? pl.lean.pitch : 0;
        if (i % 20 === 0) await pause();
      }
      clavier.clear();
      return { v: v / 60, pente: pente / 60, vent: W.here };
    };
    const sansVent = await marche(false);
    const avecVent = await marche(true);
    // 2. Les passants autour de lui se penchent dans le vent.
    const passants = jeu.peds.list.filter(
      (p) => !p.removed && !p.dead && !p.inVehicle && Math.hypot(p.x - pl.x, p.z - pl.z) < 60,
    );
    const penches = passants.filter(
      (p) => Math.abs(p.wlP || 0) + Math.abs(p.wlR || 0) > 0.03,
    ).length;
    // 3. À vélo en travers du vent (vers l'est, +x), le guidon laissé droit.
    const Modele = jeu.vehicles.find((v) => !v.isBoat)!.constructor;
    const velo = async (senti: boolean) => {
      P.on = senti;
      W.set(12, Math.PI / 2, 0.3);
      if (pl.vehicle) pl.exitVehicle();
      for (const v of [...jeu.vehicles])
        if (!v.isBoat && Math.hypot(v.x - L.x, v.z - L.z) < 60) jeu.removeVehicle(v);
      const v = new Modele("velo", L.x - 18, L.z, Math.PI / 2);
      jeu.addVehicle(v);
      pl.x = v.x;
      pl.z = v.z;
      pl.enterVehicle(v);
      for (let i = 0; i < 300 && v.driver !== "player"; i++) jeu.update(1 / 30);
      v.x = L.x - 18;
      v.z = L.z;
      v.heading = Math.PI / 2;
      v.vx = v.vz = 0;
      clavier.clear();
      clavier.add("KeyW");
      let pench = 0,
        n = 0;
      await tourner(105, () => {
        if (v.bikeLean !== undefined) {
          pench += v.bikeLean;
          n++;
        }
      });
      clavier.clear();
      const r = { dz: v.z - L.z, dx: v.x - (L.x - 18), pench: pench / Math.max(1, n) };
      pl.exitVehicle();
      jeu.removeVehicle(v);
      return r;
    };
    const veloSans = await velo(false);
    const veloAvec = await velo(true);
    P.on = true;
    W.set(null);
    return {
      lieu,
      sansVent,
      avecVent,
      passants: passants.length,
      penches,
      veloSans,
      veloAvec,
      stats: { ...P.stats },
    };
  });
  const info = JSON.stringify(essai);
  const e = essai;
  // (sans le vent sur les corps : il marche droit, à son pas)
  expect(Math.abs(e.sansVent.pente), info).toBeLessThan(0.02);
  // (face à la tempête : penché en avant de plusieurs degrés, nettement ralenti)
  expect(e.avecVent.pente, info).toBeGreaterThan(0.06);
  expect(e.avecVent.pente, info).toBeLessThan(0.3);
  expect(e.avecVent.v, info).toBeLessThan(0.88 * e.sansVent.v);
  expect(e.avecVent.v, info).toBeGreaterThan(0.4 * e.sansVent.v);
  // (les passants se penchent eux aussi)
  expect(e.penches, info).toBeGreaterThan(0);
  // (à vélo : tout droit sans le vent ; avec, le corps penche dans le vent (vers −z, côté +s du
  // vélo qui roule vers +x) et le vélo dérive tout de même sous le vent)
  expect(Math.abs(e.veloSans.dz), info).toBeLessThan(0.1);
  expect(e.veloAvec.pench, info).toBeGreaterThan(0.01);
  expect(e.veloAvec.dz, info).toBeGreaterThan(0.25);
  expect(e.veloAvec.dx, info).toBeGreaterThan(8);
});

test("les cheveux longs bougent : une queue de cheval rebondit à la course, part en avant à l'arrêt net et s'envole sous le vent de travers, sans jamais traverser le sol", async ({
  page,
}) => {
  test.setTimeout(300_000);
  // (petite fenêtre : seul le calcul des poses compte, rien n'est dessiné)
  await page.setViewportSize({ width: 320, height: 180 });
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type V3 = { x: number; y: number; z: number };
    type Cheveux = { dev: number; P: V3; A0: V3; j: { quaternion: { w: number } } };
    type Pieton = {
      x: number;
      z: number;
      y: number;
      heading: number;
      vh: number;
      speed: number;
      vs: number;
      anim: string;
      brain: ((p: Pieton, dt: number) => void) | null;
      h: { avatar: { hair: Cheveux | null } | null; root: { position: V3 } };
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      sky: { time: number; night: number };
      weather: { setMode(m: string): void; rain: number };
      wind: {
        set(u: number | null, a?: number, sig?: number): void;
        exposure(x: number, z: number): number;
      };
      grid: { blocked(x: number, z: number): boolean };
      bodies: { ready: boolean; broken?: boolean };
      gfx: { poses(): void };
      hair: { on: boolean; n: number };
      partner: { make(x: number, z: number, tenue: object, nom: string): Pieton };
      player: { x: number; z: number };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    // (rien n'est dessiné : les poses des avatars sont calculées comme avant une image, sans charger
    // les textures de la ville dans le rendu logiciel)
    const P = WebGL2RenderingContext.prototype as unknown as Record<string, unknown>;
    for (const k of [
      "drawElements",
      "drawArrays",
      "drawElementsInstanced",
      "drawArraysInstanced",
      "drawRangeElements",
    ])
      P[k] = () => {};
    jeu.newGame(false);
    const pause = () => new Promise((r) => setTimeout(r, 0));
    const image = () => {
      jeu.update(1 / 60);
      jeu.gfx.poses();
    };
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      if (i % 8 === 0) await pause();
    }
    jeu.sky.time = 11.5;
    jeu.weather.setMode("nuageux");
    jeu.weather.rain = 0;
    jeu.wind.set(0.2, 0, 0.1);
    // Un lieu dégagé : 30 m libres vers +z.
    const pl = jeu.player;
    let lieu: { x: number; z: number } | null = null;
    for (let r = 0; r < 300 && !lieu; r += 6)
      for (let a = 0; a < 6.28 && !lieu; a += 0.3) {
        const x = pl.x + Math.cos(a) * r,
          z = pl.z + Math.sin(a) * r;
        let libre = true;
        for (let d = -2; d <= 32 && libre; d += 1)
          for (const l of [-2, 0, 2])
            if (jeu.grid.blocked(x + l, z + d)) {
              libre = false;
              break;
            }
        if (libre) lieu = { x, z };
      }
    if (!lieu) throw new Error("aucun lieu dégagé près du héros");
    const L = lieu;
    // Une femme à la queue de cheval (avatar Female_Adult_02), menée à la main.
    const jo = jeu.partner.make(
      L.x,
      L.z,
      {
        female: true,
        avatar: "Female_Adult_02",
        legs: "pants",
        sleeves: "long",
        build: 1,
        hairStyle: "long",
      },
      "Jo",
    );
    let vitesse = 0;
    jo.brain = (p, dt) => {
      p.speed = p.vs = vitesse;
      p.anim = vitesse > 3 ? "run" : vitesse > 0.2 ? "walk" : "idle";
      p.heading = p.vh = 0;
      p.z += vitesse * dt;
    };
    for (let i = 0; i < 900 && !(jo.h.avatar && jo.h.avatar.hair); i++) {
      image();
      if (i % 5 === 0) await pause();
    }
    const H = jo.h.avatar && jo.h.avatar.hair;
    if (!H) throw new Error("pas de cheveux simulés sur l'avatar");
    const ecart = async (n: number) => {
      let s = 0,
        m = 0;
      for (let i = 0; i < n; i++) {
        image();
        s += H.dev;
        m = Math.max(m, H.dev);
        if (i % 10 === 0) await pause();
      }
      return { moy: s / n, max: m };
    };
    // 1. Debout, l'air calme : au repos. (Le balancement du départ met deux secondes à s'éteindre
    // et un mouvement de tête relance la mèche : on garde le moment le plus calme.)
    await ecart(60);
    let repos = await ecart(40);
    for (let i = 0; i < 7; i++) {
      const r = await ecart(40);
      if (r.max < repos.max) repos = r;
    }
    // 2. Elle court : la queue de cheval traîne et rebondit.
    vitesse = 4.8;
    const course = await ecart(90);
    // 3. Arrêt net : elle part en avant.
    vitesse = 0;
    const arret = await ecart(30);
    await ecart(60);
    // 4. Vent de travers de 13 m/s (vers +x) : poussée sous le vent.
    const versX = () => H.P.x - H.A0.x;
    let calme = 0;
    for (let i = 0; i < 20; i++) {
      image();
      calme += versX() / 20;
    }
    jeu.wind.set(13, 0, 0.3);
    await ecart(90);
    let venteux = 0;
    let sol = Infinity;
    for (let i = 0; i < 40; i++) {
      image();
      venteux += versX() / 40;
      sol = Math.min(sol, H.P.y - jo.h.root.position.y);
    }
    // 5. Coupé : la mèche reste où le modèle la met.
    jeu.hair.on = false;
    image();
    const coupe = jo.h.avatar!.hair!.j.quaternion.w;
    jeu.hair.on = true;
    jeu.wind.set(null);
    return { repos, course, arret, calme, venteux, sol, coupe };
  });
  const info = JSON.stringify(essai);
  const e = essai;
  // (au repos, la mèche reste où elle tombe)
  expect(e.repos.max, info).toBeLessThan(0.15);
  // (à la course : elle bouge nettement, sans sortir de son cône)
  expect(e.course.max, info).toBeGreaterThan(0.12);
  expect(e.course.max, info).toBeLessThan(1.3);
  // (à l'arrêt net : elle part de plus de 0,15 rad)
  expect(e.arret.max, info).toBeGreaterThan(0.15);
  // (sous le vent de travers : la pointe part d'au moins 4 cm vers l'aval)
  expect(e.venteux - e.calme, info).toBeGreaterThan(0.04);
  // (jamais sous le sol, et rien quand c'est coupé)
  expect(e.sol, info).toBeGreaterThanOrEqual(0);
  expect(e.coupe, info).toBeCloseTo(1, 5);
});

test("les affaires des passants : un sac se balance à la main et sous le vent, une passante renversée lâche son sac et son sac à main qui volent puis retombent, un parapluie au sol s'envole dans la tempête", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.setViewportSize({ width: 320, height: 180 });
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type V3 = { x: number; y: number; z: number };
    type Sac = {
      slot: string;
      sw?: { dev: number; P: V3; A0: V3; live: boolean };
      mesh: { parent: unknown };
    };
    type Pieton = {
      x: number;
      z: number;
      y: number;
      heading: number;
      vh: number;
      speed: number;
      vs: number;
      anim: string;
      fly: { vx: number; vy: number; vz: number; spin: number } | null;
      brain: ((p: Pieton, dt: number) => void) | null;
      h: {
        carry: Sac[];
        addCarry(slot: string, couleur: number): Sac;
        setUmbrella(on: boolean): void;
        umbrella: { visible: boolean } | null;
        root: { position: V3 };
      };
    };
    type Piece = { piece: { position: V3 } | null };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      sky: { time: number; night: number };
      weather: { setMode(m: string): void; rain: number };
      wind: { set(u: number | null, a?: number, sig?: number): void };
      grid: { blocked(x: number, z: number): boolean };
      bodies: { ready: boolean; broken?: boolean };
      gfx: { poses(): void };
      belongings: {
        on: boolean;
        count: number;
        byKind: Record<string, number>;
        ours: { d: Piece; kind: string; owner: unknown }[];
        throwMesh(m: unknown, kind: string, v: V3, s: V3, owner: unknown): Piece | null;
      };
      partner: { make(x: number, z: number, tenue: object, nom: string): Pieton };
      player: { x: number; z: number };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    const THREE = (
      window as unknown as { __THREE: { Vector3: new (x?: number, y?: number, z?: number) => V3 } }
    ).__THREE;
    jeu.renderer.setAnimationLoop(null);
    const P = WebGL2RenderingContext.prototype as unknown as Record<string, unknown>;
    for (const k of [
      "drawElements",
      "drawArrays",
      "drawElementsInstanced",
      "drawArraysInstanced",
      "drawRangeElements",
    ])
      P[k] = () => {};
    jeu.newGame(false);
    const pause = () => new Promise((r) => setTimeout(r, 0));
    const image = () => {
      jeu.update(1 / 60);
      jeu.gfx.poses();
    };
    const images = async (n: number, f?: () => void) => {
      for (let i = 0; i < n; i++) {
        image();
        if (f) f();
        if (i % 10 === 0) await pause();
      }
    };
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      if (i % 8 === 0) await pause();
    }
    if (!jeu.bodies.ready) throw new Error("moteur physique absent");
    jeu.sky.time = 11.5;
    jeu.weather.setMode("nuageux");
    jeu.weather.rain = 0;
    jeu.wind.set(0.2, 0, 0.1);
    // Un lieu dégagé : 40 m libres vers +z.
    const pl = jeu.player;
    let lieu: { x: number; z: number } | null = null;
    for (let r = 0; r < 300 && !lieu; r += 6)
      for (let a = 0; a < 6.28 && !lieu; a += 0.3) {
        const x = pl.x + Math.cos(a) * r,
          z = pl.z + Math.sin(a) * r;
        let libre = true;
        for (let d = -2; d <= 42 && libre; d += 1)
          for (const l of [-3, 0, 3])
            if (jeu.grid.blocked(x + l, z + d)) {
              libre = false;
              break;
            }
        if (libre) lieu = { x, z };
      }
    if (!lieu) throw new Error("aucun lieu dégagé près du héros");
    const L = lieu;
    pl.x = L.x - 6;
    pl.z = L.z + 4;
    const jo = jeu.partner.make(
      L.x,
      L.z,
      { female: true, legs: "pants", sleeves: "long", build: 1 },
      "Jo",
    );
    let vitesse = 0;
    jo.brain = (p, dt) => {
      p.speed = p.vs = vitesse;
      p.anim = vitesse > 3 ? "run" : vitesse > 0.2 ? "walk" : "idle";
      p.heading = p.vh = 0;
      p.z += vitesse * dt;
    };
    const sac = jo.h.addCarry("handL", 0xc8b8a0);
    jo.h.addCarry("side", 0x5a3a22);
    const ecart = async (n: number) => {
      let m = 0;
      for (let i = 0; i < n; i++) {
        image();
        m = Math.max(m, (sac.sw && sac.sw.dev) || 0);
        if (i % 10 === 0) await pause();
      }
      return m;
    };
    // 1. Debout au calme, puis elle court, puis s'arrête net : le sac en papier se balance.
    // (le balancement du départ met deux secondes à s'éteindre et un geste relance le sac : on
    // garde le moment le plus calme)
    await ecart(60);
    let repos = await ecart(30);
    for (let i = 0; i < 9; i++) repos = Math.min(repos, await ecart(30));
    vitesse = 4.5;
    await ecart(60);
    vitesse = 0;
    const arret = await ecart(40);
    await ecart(240);
    // 2. Vent de travers de 12 m/s vers +x : le sac part sous le vent. (Moyennes sur quatre
    // secondes, soit plusieurs balancements.)
    // (mesuré depuis la main qui le tient, qui bouge elle aussi)
    const versX = () => (sac.sw ? sac.sw.P.x - sac.sw.A0.x : 0);
    let calme = 0;
    for (let i = 0; i < 240; i++) {
      image();
      calme += versX() / 240;
      if (i % 10 === 0) await pause();
    }
    jeu.wind.set(12, 0, 0.2);
    await ecart(90);
    let venteux = 0;
    for (let i = 0; i < 240; i++) {
      image();
      venteux += versX() / 240;
      if (i % 10 === 0) await pause();
    }
    jeu.wind.set(0.2, 0, 0.1);
    await ecart(60);
    // 3. Renversée à 9 m/s : ses sacs la quittent et retombent plus loin.
    const n0 = jeu.belongings.count;
    jo.brain = null;
    jo.fly = { vx: 0, vy: 2.5, vz: 9, spin: 4 };
    await images(12);
    const laches = jeu.belongings.count - n0;
    const restes = jo.h.carry.filter((c) => c.slot === "handL" || c.slot === "side").length;
    await images(240);
    const objets = jeu.belongings.ours
      // (les sacs de Jo seulement : un autre passant renversé ailleurs lâche aussi les siens)
      .filter((o) => o.owner === jo && (o.kind === "paperbag" || o.kind === "handbag"))
      .map((o) => (o.d.piece ? { y: o.d.piece.position.y, dz: o.d.piece.position.z - L.z } : null))
      .filter((o): o is { y: number; dz: number } => !!o);
    // 4. Un parapluie ouvert au sol, puis une tempête de 14 m/s vers +z : il s'envole sous le vent.
    const autre = jeu.partner.make(
      L.x + 2,
      L.z + 30,
      { female: false, legs: "pants", sleeves: "long", build: 1 },
      "Témoin",
    );
    autre.brain = (p) => {
      p.speed = p.vs = 0;
      p.anim = "idle";
    };
    autre.h.setUmbrella(true);
    await images(5);
    const u = jeu.belongings.throwMesh(
      autre.h.umbrella,
      "umbrella",
      new THREE.Vector3(0, 0.5, 0),
      new THREE.Vector3(0, 0, 0),
      autre,
    );
    autre.h.setUmbrella(false);
    if (!u || !u.piece) throw new Error("parapluie non lâché");
    await images(120);
    const z0 = u.piece.position.z;
    jeu.wind.set(14, Math.PI / 2, 0.3);
    await images(240);
    const vole = u.piece ? u.piece.position.z - z0 : 0;
    jeu.wind.set(null);
    return { repos, arret, calme, venteux, laches, restes, objets, vole };
  });
  const info = JSON.stringify(essai);
  const e = essai;
  // (au calme, debout : le sac pend droit)
  expect(e.repos, info).toBeLessThan(0.12);
  // (à l'arrêt net : il part en avant)
  expect(e.arret, info).toBeGreaterThan(0.15);
  // (sous le vent de travers : il part d'au moins 3 cm vers l'aval)
  expect(e.venteux - e.calme, info).toBeGreaterThan(0.03);
  // (renversée : au moins un sac la quitte, il retombe au sol plus loin dans le sens du choc)
  expect(e.laches, info).toBeGreaterThanOrEqual(1);
  expect(e.objets.length, info).toBeGreaterThanOrEqual(1);
  for (const o of e.objets) {
    expect(o.y, info).toBeLessThan(0.4);
    expect(o.dz, info).toBeGreaterThan(1.5);
  }
  // (le parapluie au sol part d'au moins 3 m sous le vent de la tempête)
  expect(e.vole, info).toBeGreaterThan(3);
});

test("sous la pluie rien ne tombe sous un store ni sous une voiture garée : le sol y reste sec, une voiture partie laisse un rectangle sec qui se mouille peu à peu, et sous la neige un rectangle nu", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.setViewportSize({ width: 320, height: 180 });
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type Store = {
      x: number;
      z: number;
      nx: number;
      nz: number;
      closed: boolean;
      awnExt: number;
      awnGeo: { d0: number; out: number; u0: number; u1: number } | null;
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      sky: { time: number };
      weather: { setMode(m: string): void; rain: number; wet: number };
      wind: { set(u: number | null, a?: number, sig?: number): void };
      frost: { set(o: object | null): void };
      snow: { set(o: object | null): void; at(x: number, z: number): { d: number } };
      grid: { blocked(x: number, z: number): boolean };
      bodies: { ready: boolean; broken?: boolean };
      gfx: { poses(): void };
      world: { awnings: { list: Store[] } };
      parkedCars: {
        state: Uint8Array;
        dirty: boolean;
        d: { X: Float32Array; Z: Float32Array };
        near(x: number, z: number, r: number, f: (i: number, d2: number) => void): void;
      };
      shelter: {
        on: boolean;
        over(x: number, z: number, y: number): number;
        wetAt(x: number, z: number): number;
        snowAt(x: number, z: number): number;
      };
      player: { x: number; z: number };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    const P = WebGL2RenderingContext.prototype as unknown as Record<string, unknown>;
    for (const k of [
      "drawElements",
      "drawArrays",
      "drawElementsInstanced",
      "drawArraysInstanced",
      "drawRangeElements",
    ])
      P[k] = () => {};
    jeu.newGame(false);
    const pause = () => new Promise((r) => setTimeout(r, 0));
    const images = async (n: number) => {
      for (let i = 0; i < n; i++) {
        jeu.update(1 / 60);
        jeu.gfx.poses();
        if (i % 10 === 0) await pause();
      }
    };
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      if (i % 8 === 0) await pause();
    }
    const pl = jeu.player,
      S = jeu.shelter,
      PC = jeu.parkedCars;
    jeu.sky.time = 11.5;
    jeu.weather.setMode("nuageux");
    jeu.weather.rain = 0;
    jeu.wind.set(0.3, 0, 0.1);
    await images(30);
    // Un store ouvert près du joueur, le trottoir dessous et la rue devant libres.
    const libre = (x: number, z: number) => !jeu.grid.blocked(x, z);
    let sous: number[] | null = null,
      devant: number[] | null = null;
    const stores = jeu.world.awnings.list
      .filter((f) => !f.closed && f.awnExt > 0.9 && f.awnGeo)
      .map((f) => [Math.hypot(f.x - pl.x, f.z - pl.z), f] as [number, Store])
      .sort((a, b) => a[0] - b[0]);
    for (const [, f] of stores) {
      const G = f.awnGeo!,
        um = (G.u0 + G.u1) / 2;
      const a = (u: number, d: number) => [f.x + f.nz * u + f.nx * d, f.z - f.nx * u + f.nz * d];
      const s = a(um, G.d0 + G.out * 0.5),
        e = a(um, G.d0 + G.out + 3);
      if (G.u1 - G.u0 > 2 && libre(s[0], s[1]) && libre(e[0], e[1])) {
        sous = s;
        devant = e;
        break;
      }
    }
    if (!sous || !devant) throw new Error("aucun store ouvert");
    // Une voiture garée (sa copie immobile) à 35-90 m.
    let voiture = -1,
      bd = 1e9;
    PC.near(pl.x, pl.z, 90, (i, d2) => {
      if (PC.state[i] === 0 && d2 > 35 * 35 && d2 < bd) {
        bd = d2;
        voiture = i;
      }
    });
    if (voiture < 0) throw new Error("aucune voiture garée");
    const vx = PC.d.X[voiture],
      vz = PC.d.Z[voiture];
    jeu.weather.setMode("pluie");
    jeu.weather.rain = 0.9;
    await images(600);
    const r = {
      actif: S.on,
      goutteSous: S.over(sous[0], sous[1], 1),
      goutteDevant: S.over(devant[0], devant[1], 1),
      solSous: S.wetAt(sous[0], sous[1]),
      solDevant: S.wetAt(devant[0], devant[1]),
      goutteVoiture: S.over(vx, vz, 0.4),
      solVoiture: S.wetAt(vx, vz),
      partie: 0,
      apres: 0,
      neigeLibre: 0,
      neigeVoiture: 0,
    };
    // Elle part : sa place sèche se mouille peu à peu.
    PC.state[voiture] = 2;
    PC.dirty = true;
    await images(120);
    r.partie = S.wetAt(vx, vz);
    await images(60 * 30);
    r.apres = S.wetAt(vx, vz);
    // Sous la neige : une autre garée part, sa place reste nue.
    let v2 = -1;
    bd = 1e9;
    PC.near(pl.x, pl.z, 90, (i, d2) => {
      if (
        PC.state[i] === 0 &&
        d2 > 35 * 35 &&
        d2 < bd &&
        Math.hypot(PC.d.X[i] - vx, PC.d.Z[i] - vz) > 6
      ) {
        bd = d2;
        v2 = i;
      }
    });
    if (v2 < 0) throw new Error("pas de seconde voiture garée");
    const nx = PC.d.X[v2],
      nz = PC.d.Z[v2];
    jeu.weather.setMode("neige");
    jeu.frost.set({ ta: -1, road: -1.5 });
    jeu.snow.set({ pave: 5, road: 4, grass: 7, fall: 0.2, roof: 4, car: 4, tree: 1 });
    await images(240);
    PC.state[v2] = 2;
    PC.dirty = true;
    await images(120);
    r.neigeVoiture = S.snowAt(nx, nz);
    r.neigeLibre = S.snowAt(devant[0], devant[1]);
    jeu.snow.set(null);
    jeu.frost.set(null);
    jeu.wind.set(null);
    return r;
  });
  const info = JSON.stringify(essai);
  const e = essai;
  expect(e.actif, info).toBe(true);
  // (les gouttes s'arrêtent au store, pas devant)
  expect(e.goutteSous, info).toBeGreaterThan(0.9);
  expect(e.goutteDevant, info).toBeLessThan(0.1);
  // (sec dessous, trempé devant)
  expect(e.solSous, info).toBeLessThan(0.2);
  expect(e.solDevant, info).toBeGreaterThan(0.75);
  // (rien sous la voiture garée)
  expect(e.goutteVoiture, info).toBeGreaterThan(0.9);
  expect(e.solVoiture, info).toBeLessThan(0.2);
  // (partie : sa place reste sèche un moment puis se mouille)
  expect(e.partie, info).toBeLessThan(0.45);
  expect(e.apres, info).toBeGreaterThan(0.8);
  // (sous la neige : sa place reste nue, la rue blanche)
  expect(e.neigeVoiture, info).toBeLessThan(0.3);
  expect(e.neigeLibre, info).toBeGreaterThan(0.7);
});

test("une douille éjectée tombe à droite du tireur, rebondit et reste au sol, un mur l'arrête, le chargeur vide tombe au rechargement, une roue et une explosion balaient ce qui traîne", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await page.setViewportSize({ width: 320, height: 180 });
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const essai = await page.evaluate(async () => {
    type V3 = { x: number; y: number; z: number };
    type Objet = { p: V3; v: V3; fly: boolean; gone?: boolean; hits: number };
    type Lot = { userData: { pieces: Objet[] } };
    type Voiture = {
      x: number;
      y: number;
      z: number;
      vx: number;
      vz: number;
      heading: number;
      speed: number;
      removed?: boolean;
      isBoat?: boolean;
      def: { bike?: boolean };
      wheels: { parent: { position: V3 } }[];
    };
    type Jeu = {
      renderer: { setAnimationLoop(f: null): void };
      newGame(charger: boolean): void;
      update(dt: number): void;
      time: number;
      camera: { position: V3 & { set(x: number, y: number, z: number): void } };
      gfx: { poses(): void };
      grid: { type(x: number, z: number): number; blocked(x: number, z: number): boolean };
      bodies: { ready: boolean; broken?: boolean };
      police: { crime(...a: unknown[]): void };
      god: boolean;
      input: { aiming(): boolean; firing(): boolean; clicked: number };
      weapons: { cd: number; reloadT: number; reload(): void };
      vehicles: Voiture[];
      bits: {
        init(): void;
        update(dt: number): void;
        blast(x: number, y: number, z: number, r: number): void;
        add(lot: Lot, o: object): Objet;
        pools: Record<string, Lot>;
        lying: number;
        stats: { cases: number; mags: number; wheels: number };
      };
      player: {
        x: number;
        z: number;
        heading: number;
        weapon: string;
        ammo: Record<string, { clip: number; reserve: number }>;
      };
    };
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    const THREE = (
      window as unknown as {
        __THREE: {
          Vector3: new (x?: number, y?: number, z?: number) => V3;
          Quaternion: new () => object;
        };
      }
    ).__THREE;
    jeu.renderer.setAnimationLoop(null);
    const P = WebGL2RenderingContext.prototype as unknown as Record<string, unknown>;
    for (const k of [
      "drawElements",
      "drawArrays",
      "drawElementsInstanced",
      "drawArraysInstanced",
      "drawRangeElements",
    ])
      P[k] = () => {};
    jeu.newGame(false);
    const pause = () => new Promise((r) => setTimeout(r, 0));
    const images = async (n: number) => {
      for (let i = 0; i < n; i++) {
        jeu.update(1 / 60);
        jeu.gfx.poses();
        if (i % 10 === 0) await pause();
      }
    };
    for (let i = 0; i < 600 && !jeu.bodies.ready && !jeu.bodies.broken; i++) {
      jeu.update(1 / 30);
      if (i % 8 === 0) await pause();
    }
    const pl = jeu.player,
      B = jeu.bits;
    jeu.police.crime = () => {};
    jeu.god = true;
    // 1. Un coup de pistolet : la douille part à droite et reste au sol.
    pl.ammo.pistol = { clip: 6, reserve: 12 };
    pl.weapon = "pistol";
    let feu = false;
    jeu.input.aiming = () => true;
    Object.defineProperty(jeu.input, "clicked", {
      get: () => (feu ? 1 : 0),
      set: () => {},
      configurable: true,
    });
    jeu.weapons.cd = 0;
    jeu.weapons.reloadT = 0;
    await images(40);
    feu = true;
    await images(1);
    feu = false;
    const douille = B.pools.c9.userData.pieces[0];
    const depart = douille.p.y;
    let basse = 9,
      rebond = 0;
    for (let i = 0; i < 80; i++) {
      await images(1);
      basse = Math.min(basse, douille.p.y);
      if (basse < 0.05) rebond = Math.max(rebond, douille.p.y);
    }
    // (tirée encore 4 s : elle ne disparaît plus)
    await images(240);
    const cote =
      -Math.cos(pl.heading) * (douille.p.x - pl.x) + Math.sin(pl.heading) * (douille.p.z - pl.z);
    const pose = { y: douille.p.y, bouge: douille.fly, partie: !!douille.gone };
    // 2. Le chargeur vide.
    pl.ammo.pistol.clip = 0;
    jeu.weapons.reload();
    await images(240);
    const chargeur = B.pools.magP.userData.pieces[0];
    const mag = { n: B.stats.mags, y: chargeur ? chargeur.p.y : -1 };
    // Les cas suivants : la physique des douilles seule, la ville arrêtée.
    const seule = (n: number, f?: () => void) => {
      for (let i = 0; i < n; i++) {
        if (f) f();
        B.update(1 / 60);
      }
    };
    const jette = (x: number, y: number, z: number, vx: number, vy: number, vz: number) =>
      B.add(B.pools.c9, {
        rigid: true,
        p: new THREE.Vector3(x, y, z),
        v: new THREE.Vector3(vx, vy, vz),
        q: new THREE.Quaternion(),
        w: new THREE.Vector3(12, 3, 9),
        hits: 0,
      });
    // 3. Lancée contre un immeuble : elle n'entre pas dedans.
    let mur: { x: number; z: number } | null = null;
    for (let r = 1; r < 150 && !mur; r++)
      for (let a = 0; a < 6.28 && !mur; a += 0.1) {
        const x = Math.floor(pl.x + Math.cos(a) * r) + 0.5,
          z = Math.floor(pl.z + Math.sin(a) * r) + 0.5;
        if (jeu.grid.type(x, z) !== 2) continue;
        if ([1, 2, 3].every((d) => !jeu.grid.blocked(x - d, z))) mur = { x, z };
      }
    if (!mur) throw new Error("aucun mur près du héros");
    jeu.camera.position.set(mur.x, 3, mur.z);
    const contre = jette(mur.x - 1.5, 1.3, mur.z, 5, 1, 0);
    let entree = -9;
    seule(300, () => (entree = Math.max(entree, contre.p.x - (mur!.x - 0.5))));
    // 4. Une voiture roule sur une rangée de douilles.
    const v = jeu.vehicles.find(
      (c) => !c.removed && !c.isBoat && !c.def.bike && c.wheels.length >= 4,
    );
    if (!v) throw new Error("aucune voiture");
    let lieu: { x: number; z: number } | null = null;
    for (let r = 0; r < 300 && !lieu; r += 4)
      for (let a = 0; a < 6.28 && !lieu; a += 0.2) {
        const x = pl.x + Math.cos(a) * r,
          z = pl.z + Math.sin(a) * r;
        let libre = true;
        for (let d = -4; d <= 14 && libre; d++)
          for (const l of [-3, -1, 0, 1, 3]) if (jeu.grid.blocked(x + l, z + d)) libre = false;
        if (libre) lieu = { x, z };
      }
    if (!lieu) throw new Error("aucun lieu dégagé");
    const L = lieu;
    v.x = L.x;
    v.y = 0;
    v.z = L.z - 2;
    v.heading = 0;
    v.vx = v.vz = 0;
    v.speed = 0;
    const roue = v.wheels[0].parent.position.x;
    jeu.camera.position.set(L.x, 4, L.z);
    const rangee: Objet[] = [];
    for (let i = 0; i < 12; i++) rangee.push(jette(L.x + roue, 0.03, L.z + 2 + i * 0.4, 0, 0, 0));
    seule(240);
    const avant = rangee.map((b) => [b.p.x, b.p.z]);
    const w0 = B.stats.wheels;
    v.speed = v.vz = 10;
    seule(60, () => (v.z += 10 / 60));
    v.speed = v.vz = 0;
    v.x += 40;
    seule(300);
    const ecartes = rangee.filter(
      (b, i) => Math.hypot(b.p.x - avant[i][0], b.p.z - avant[i][1]) > 0.3,
    ).length;
    const roues = B.stats.wheels - w0;
    // 5. Une explosion les souffle.
    const l0 = rangee.map((b) => Math.hypot(b.p.x - L.x, b.p.z - (L.z + 3)));
    B.blast(L.x, 0.3, L.z + 3, 7.5);
    seule(400);
    const souffle = rangee.reduce(
      (m, b, i) => Math.max(m, Math.hypot(b.p.x - L.x, b.p.z - (L.z + 3)) - l0[i]),
      0,
    );
    return { depart, basse, rebond, cote, pose, mag, entree, roues, ecartes, souffle };
  });
  const info = JSON.stringify(essai);
  const e = essai;
  // (elle sort de l'arme à hauteur d'épaule, à droite, touche le sol et rebondit)
  expect(e.depart, info).toBeGreaterThan(1);
  expect(e.basse, info).toBeLessThan(0.03);
  expect(e.rebond, info).toBeGreaterThan(0.015);
  expect(e.cote, info).toBeGreaterThan(0.8);
  // (cinq secondes plus tard elle est toujours là, couchée)
  expect(e.pose.partie, info).toBe(false);
  expect(e.pose.bouge, info).toBe(false);
  expect(e.pose.y, info).toBeLessThan(0.02);
  // (le chargeur vide est au sol)
  expect(e.mag.n, info).toBeGreaterThanOrEqual(1);
  expect(e.mag.y, info).toBeGreaterThan(0);
  expect(e.mag.y, info).toBeLessThan(0.08);
  // (le mur l'arrête)
  expect(e.entree, info).toBeLessThan(0.05);
  // (les roues, puis le souffle, en déplacent)
  expect(e.roues, info).toBeGreaterThanOrEqual(6);
  expect(e.ecartes, info).toBeGreaterThanOrEqual(5);
  expect(e.souffle, info).toBeGreaterThan(1.5);
});

// La carte graphique peut lâcher la page (mémoire pleine, pilote relancé) : la ville revenait noire
// et déchirée. La partie est mise de côté, la page se recharge et l'on repart du même endroit.
test("la carte graphique lâche la page : le jeu se recharge et la partie reprend au même endroit, avec le même argent", async ({
  page,
}) => {
  test.setTimeout(420_000);
  type Jeu = {
    renderer: { setAnimationLoop(f: null): void; getContext(): WebGL2RenderingContext };
    newGame(charger: boolean): void;
    update(dt: number): void;
    state: string;
    money: number;
    player: { x: number; z: number };
    safeGround: { land(o: { x: number; z: number }, motif: string): void };
  };
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  await expect(page.locator("#btn-continue")).toBeHidden();
  const avant = await page.evaluate(() => {
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    jeu.newGame(false);
    for (let i = 0; i < 10; i++) jeu.update(1 / 60);
    jeu.money = 4321;
    jeu.player.x += 60;
    jeu.player.z += 30;
    jeu.safeGround.land(jeu.player, "essai");
    return { x: jeu.player.x, z: jeu.player.z };
  });
  const recharge = page.waitForEvent("load", { timeout: 60_000 });
  await page.evaluate(() => {
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.getContext().getExtension("WEBGL_lose_context")?.loseContext();
  });
  await recharge;
  const reprendre = page.locator("#btn-continue");
  await expect(reprendre).toBeVisible({ timeout: 120_000 });
  await expect(reprendre).toHaveText("Reprendre la partie");
  const apres = await page.evaluate(() => {
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    document.getElementById("btn-continue")?.click();
    return { etat: jeu.state, argent: jeu.money, x: jeu.player.x, z: jeu.player.z };
  });
  expect(apres.etat).toBe("play");
  expect(apres.argent).toBe(4321);
  expect(Math.hypot(apres.x - avant.x, apres.z - avant.z)).toBeLessThan(2);
});

// Mission ratée : on la reprend au dernier point de contrôle au lieu de tout refaire depuis le bar
// de Lulu. Et la finale, qui plantait à l'approche du Baron, va jusqu'au bout.
test("une mission ratée reprend au dernier point de contrôle, et la dernière mission se termine", async ({
  page,
}) => {
  test.setTimeout(420_000);
  type Lieu = { x: number; z: number };
  type Homme = Lieu & { dead: boolean; damage(n: number, par: string): void };
  type Active = {
    step: number;
    def: { id: string };
    d: { boss: Lieu & { health: number; maxHealth: number }; baron: Lieu; goons: Homme[] };
  };
  type Jeu = {
    renderer: { setAnimationLoop(f: null): void };
    newGame(charger: boolean): void;
    update(dt: number): void;
    god: boolean;
    money: number;
    paused: boolean;
    errors?: Map<string, number>;
    input: { pressed: Set<string>; endFrame(): void };
    police: { crime(): void; setWanted(n: number): void };
    player: Lieu & {
      dead: boolean;
      armor: number;
      vehicle: unknown;
      hurt(n: number): void;
      exitVehicle(force: boolean): void;
    };
    retry: { open: boolean; keys(entrees: unknown): void };
    missions: { index: number; active: Active | null; start(i: number): void };
  };
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const pose = await page.evaluate(() => {
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    jeu.god = true;
    jeu.police.crime = () => {};
    jeu.police.setWanted = () => {};
    jeu.newGame(false);
    const pas = (n: number) => {
      for (let i = 0; i < n; i++) {
        jeu.update(1 / 60);
        jeu.input.endFrame();
      }
    };
    pas(30);
    jeu.missions.index = 9;
    jeu.missions.start(9);
    // (le briefing, passé à la touche Entrée)
    for (let i = 0; i < 40 && jeu.missions.active?.step === 0; i++) {
      jeu.input.pressed.add("Enter");
      pas(2);
    }
    // (la voiture du Baron hors d'état : ses gros bras sortent, nouveau point de contrôle)
    const boss = jeu.missions.active!.d.boss;
    boss.health = boss.maxHealth * 0.4;
    pas(5);
    const etape = jeu.missions.active!.step;
    const pl = jeu.player;
    const lieu = { x: pl.x, z: pl.z, argent: jeu.money, etape };
    pl.x += 12;
    jeu.god = false;
    pl.armor = 0;
    pl.hurt(9999);
    jeu.god = true;
    return { ...lieu, mort: pl.dead, active: jeu.missions.active !== null };
  });
  expect(pose.etape).toBe(3);
  expect(pose.mort).toBe(true);
  expect(pose.active).toBe(false);
  // L'écran noir, et le choix.
  const ecran = page.locator("#retry");
  await expect(ecran).toBeVisible({ timeout: 60_000 });
  await expect(ecran).toContainText("La chute du Baron");
  await ecran.getByText("Reprendre au point de contrôle").click();
  await expect(ecran).toBeHidden();
  const fin = await page.evaluate(() => {
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    const pl = jeu.player;
    const a = jeu.missions.active;
    const reprise = {
      etape: a?.step,
      gros: a?.d.goons.length ?? 0,
      mort: pl.dead,
      pause: jeu.paused,
      x: pl.x,
      z: pl.z,
      argent: jeu.money,
    };
    // Les gros bras à terre, le Baron rejoint à pied, son arrestation écoutée jusqu'au bout.
    for (let i = 0; i < 400 && jeu.missions.active; i++) {
      const m = jeu.missions.active;
      if (m.step === 3) for (const p of m.d.goons) if (!p.dead) p.damage(500, "player");
      if (m.step === 4) {
        if (pl.vehicle) pl.exitVehicle(true);
        pl.x = m.d.baron.x + 1;
        pl.z = m.d.baron.z;
      }
      if (m.step === 6) jeu.input.pressed.add("Enter");
      for (let k = 0; k < 3; k++) {
        jeu.update(1 / 60);
        jeu.input.endFrame();
      }
    }
    return { reprise, index: jeu.missions.index, encore: jeu.missions.active?.step ?? null };
  });
  const info = JSON.stringify({ pose, fin });
  expect(fin.reprise.etape, info).toBe(3);
  expect(fin.reprise.gros, info).toBeGreaterThan(0);
  expect(fin.reprise.mort, info).toBe(false);
  expect(fin.reprise.pause, info).toBe(false);
  expect(fin.reprise.argent, info).toBe(pose.argent);
  expect(Math.hypot(fin.reprise.x - pose.x, fin.reprise.z - pose.z), info).toBeLessThan(5);
  // L'histoire est finie.
  expect(fin.encore, info).toBeNull();
  expect(fin.index, info).toBe(10);
});

// Tué au milieu d'une activité, avec en plus une panne dans un des systèmes de la ville : le héros
// revient quand même debout, dans la rue, rien ne reste à l'écran, et les touches répondent. Et la
// partie se sauvegarde quand on quitte la page.
test("après une mort en pleine activité, le jeu rend la main, et il se sauvegarde en quittant", async ({
  page,
}) => {
  test.setTimeout(300_000);
  type Lieu = { x: number; z: number };
  type Voiture = Lieu & { parked: boolean };
  type Jeu = {
    renderer: { setAnimationLoop(f: null): void };
    newGame(charger: boolean): void;
    update(dt: number): void;
    god: boolean;
    money: number;
    time: number;
    vehicles: Voiture[];
    addVehicle(v: Voiture): void;
    errors?: Map<string, number>;
    grid: { reachable(x: number, z: number): boolean };
    cam: { yaw: number };
    input: { pressed: Set<string>; down: Set<string>; endFrame(): void };
    police: { crime(): void; setWanted(n: number): void };
    news: { update(): void; reset(): void };
    charges: { plant: unknown; startPlant(p: { kind: string; v: Voiture }): void };
    hud: { el: { progress: HTMLElement; fade: HTMLElement } };
    player: Lieu & {
      dead: boolean;
      busy: boolean;
      armor: number;
      weapon: string;
      hurt(n: number): void;
      giveWeapon(id: string, n: number): void;
    };
  };
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  const pose = await page.evaluate(() => {
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    jeu.god = true;
    jeu.police.crime = () => {};
    jeu.police.setWanted = () => {};
    jeu.newGame(false);
    const pas = (n: number) => {
      for (let i = 0; i < n; i++) {
        jeu.update(1 / 60);
        jeu.input.endFrame();
      }
    };
    pas(30);
    // La page quittée : la partie est gardée.
    jeu.money = 1234;
    window.dispatchEvent(new Event("pagehide"));
    const garde = Object.keys(localStorage)
      .filter((k) => k.includes("save"))
      .map((k) => (JSON.parse(localStorage.getItem(k)!) as { money: number }).money);
    // Un pain de plastic posé sous une voiture, un système en panne, et il meurt.
    const pl = jeu.player;
    const Modele = jeu.vehicles[0].constructor as new (
      type: string,
      x: number,
      z: number,
      cap: number,
    ) => Voiture;
    const v = new Modele("citadine", pl.x + 2.2, pl.z, 0);
    v.parked = true;
    jeu.addVehicle(v);
    pl.giveWeapon("c4", 2);
    pl.weapon = "c4";
    jeu.charges.startPlant({ kind: "car", v });
    pas(20);
    const pendant = {
      pose: jeu.charges.plant !== null,
      barre: jeu.hud.el.progress.style.display,
    };
    const panne = () => {
      throw new Error("panne d'essai");
    };
    jeu.news.update = panne;
    jeu.news.reset = panne;
    const t0 = jeu.time;
    pas(5);
    jeu.god = false;
    pl.armor = 0;
    pl.hurt(9999);
    jeu.god = true;
    return { garde, pendant, avance: jeu.time > t0, mort: pl.dead, x: pl.x, z: pl.z };
  });
  expect(pose.garde).toEqual([1234]);
  expect(pose.pendant.pose).toBe(true);
  expect(pose.pendant.barre).not.toBe("none");
  expect(pose.mort).toBe(true);
  await page.waitForFunction(
    () => !(window as unknown as { __gtp: Jeu }).__gtp.player.dead,
    undefined,
    { timeout: 60_000 },
  );
  await page.waitForFunction(
    () => +(window as unknown as { __gtp: Jeu }).__gtp.hud.el.fade.style.opacity < 0.01,
    undefined,
    { timeout: 60_000 },
  );
  const fin = await page.evaluate(() => {
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    const pl = jeu.player;
    const pas = (n: number) => {
      for (let i = 0; i < n; i++) {
        jeu.update(1 / 60);
        jeu.input.endFrame();
      }
    };
    pas(30);
    const etat = {
      occupe: !!pl.busy,
      pose: jeu.charges.plant,
      barre: jeu.hud.el.progress.style.display,
      rue: jeu.grid.reachable(pl.x, pl.z),
      pannes: [...(jeu.errors?.keys() ?? [])],
    };
    // Dans les quatre directions : un mur peut être devant lui, pas tout autour.
    let marche = 0;
    for (let k = 0; k < 4 && marche < 2; k++) {
      const x = pl.x;
      const z = pl.z;
      jeu.cam.yaw += Math.PI / 2;
      jeu.input.down.add("KeyW");
      pas(90);
      jeu.input.down.delete("KeyW");
      marche = Math.max(marche, Math.hypot(pl.x - x, pl.z - z));
    }
    return { ...etat, marche };
  });
  const info = JSON.stringify({ pose, fin });
  expect(fin.occupe, info).toBe(false);
  expect(fin.pose, info).toBeNull();
  expect(fin.barre, info).toBe("none");
  expect(fin.rue, info).toBe(true);
  expect(fin.marche, info).toBeGreaterThan(2);
  // (la seule panne est celle de l'essai)
  expect(fin.pannes, info).toEqual(["panne d'essai"]);
});

// Les commandes au vrai clavier : Tab maintenu (l'appareil le répète) ouvre la roue des armes et
// n'envoie plus la page dans la barre du navigateur ; le M d'un clavier français ouvre la carte ;
// un geste de trackpad (des dizaines d'événements) ne change d'arme qu'une ou deux fois ; une
// touche relâchée pendant Cmd ne reste pas enfoncée ; la touche affichée est celle qui agit.
test("les commandes : roue des armes à Tab maintenu, clavier français, trackpad, touche affichée et page des commandes", async ({
  page,
}) => {
  test.setTimeout(240_000);
  type Voiture = {
    x: number;
    z: number;
    heading: number;
    halfW: number;
    speed: number;
    driver: unknown;
    isBoat?: boolean;
    def: { bike?: boolean };
  };
  type Jeu = {
    renderer: { setAnimationLoop(f: null): void };
    gfx: { render(): void };
    newGame(charger: boolean): void;
    update(dt: number): void;
    frame(): void;
    lastT: number;
    god: boolean;
    paused: boolean;
    vehicles: (Voiture & {
      constructor: new (t: string, x: number, z: number, a: number) => Voiture;
    })[];
    addVehicle(v: Voiture): void;
    police: { crime(): void; setWanted(n: number): void };
    hud: { mapOpen: boolean };
    input: { down: Set<string>; wheelOpen?: boolean; lock(): void };
    player: {
      x: number;
      z: number;
      speed: number;
      weapon: string;
      vehicle: unknown;
      giveWeapon(id: string, n: number): void;
    };
  };
  await page.goto(CHEMIN_JEU);
  await expect(page.locator("#btn-new")).toBeVisible({ timeout: 120_000 });
  await page.evaluate(() => {
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    jeu.renderer.setAnimationLoop(null);
    // (l'image n'est pas jugée ici : aucune n'est dessinée)
    jeu.gfx.render = () => {};
    jeu.god = true;
    jeu.police.crime = () => {};
    jeu.police.setWanted = () => {};
    // Le vrai clic sur « Nouvelle partie » permet au jeu de capturer la souris. Chromium sans
    // écran répond à cette capture par un flot de mouvements de souris (plus de 30 000 par
    // seconde) qui sature le fil principal : chaque touche attend son tour, et sous la charge de
    // la CI les appuis sur Tab dépassaient le délai du test. Rien ici ne dépend de la capture.
    jeu.input.lock = () => {};
  });
  // La page des commandes, par situation.
  const commandes = page.locator("#title .controls");
  await expect(commandes.getByRole("tab")).toHaveCount(7);
  await commandes.getByRole("tab", { name: "Voiture" }).click();
  await expect(commandes).toContainText("frein à main");
  await page.locator("#btn-new").click();
  expect(await page.evaluate(() => document.pointerLockElement)).toBeNull();
  const pas = (n: number) =>
    page.evaluate((k) => {
      const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
      for (let i = 0; i < k; i++) {
        jeu.lastT = performance.now() - 1000 / 60;
        jeu.frame();
      }
    }, n);
  const etat = () =>
    page.evaluate(() => {
      const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
      return {
        arme: jeu.player.weapon,
        pause: jeu.paused,
        carte: jeu.hud.mapOpen,
        roue: getComputedStyle(document.getElementById("wheel")!).display !== "none",
        touches: [...jeu.input.down],
        vitesse: jeu.player.speed,
        voiture: jeu.player.vehicle !== null,
      };
    });
  await pas(10);
  await page.evaluate(() => {
    const pl = (window as unknown as { __gtp: Jeu }).__gtp.player;
    for (const arme of ["pistol", "smg", "rifle", "bat"]) pl.giveWeapon(arme, 60);
  });
  // 1. La roue : Tab tenu et répété vingt fois, puis la quatrième arme au chiffre.
  await page.keyboard.down("Tab");
  for (let i = 0; i < 20; i++) await page.keyboard.down("Tab");
  await pas(4);
  const tenue = await etat();
  expect(tenue.roue, JSON.stringify(tenue)).toBe(true);
  expect(tenue.pause).toBe(false);
  await page.keyboard.up("Tab");
  await pas(4);
  const lachee = await etat();
  expect(lachee.roue).toBe(false);
  expect(lachee.pause).toBe(false);
  await page.keyboard.press("Digit2");
  await pas(2);
  expect((await etat()).arme).toBe("pistol");
  // 2. Un geste de trackpad : trente événements d'affilée.
  const changements = await page.evaluate(() => {
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    let n = 0;
    let avant = jeu.player.weapon;
    // Le jeu reconnaît un geste à l'écart entre ses événements (timeStamp). Les images sont
    // simulées ici, pas le temps : chaque événement reçoit l'instant d'une image à 60 par seconde,
    // sinon une machine chargée espace les événements de plus de 180 ms et chacun devient un
    // nouveau cran.
    const t0 = performance.now();
    for (let i = 0; i < 30; i++) {
      const y = i < 6 ? 4 + i * 6 : Math.max(1, 40 - (i - 6) * 1.7);
      const molette = new WheelEvent("wheel", { deltaY: y, cancelable: true });
      Object.defineProperty(molette, "timeStamp", { value: t0 + (i * 1000) / 60 });
      window.dispatchEvent(molette);
      jeu.lastT = performance.now() - 1000 / 60;
      jeu.frame();
      if (jeu.player.weapon !== avant) n++;
      avant = jeu.player.weapon;
    }
    return n;
  });
  expect(changements).toBeGreaterThan(0);
  expect(changements).toBeLessThan(5);
  // 3. Le M d'un clavier français (à la place du point-virgule américain).
  const touche = (code: string, lettre: string) =>
    page.evaluate(
      ([c, l]) => {
        for (const t of ["keydown", "keyup"])
          document.body.dispatchEvent(
            new KeyboardEvent(t, { code: c, key: l, bubbles: true, cancelable: true }),
          );
      },
      [code, lettre],
    );
  await touche("KeyM", ",");
  await pas(2);
  expect((await etat()).carte).toBe(false);
  await touche("Semicolon", "m");
  await pas(2);
  expect((await etat()).carte).toBe(true);
  await touche("Semicolon", "m");
  await pas(2);
  expect((await etat()).carte).toBe(false);
  // 4. Cmd : macOS ne dit pas que la touche a été relâchée.
  await page.keyboard.down("KeyW");
  await page.keyboard.down("Meta");
  await page.evaluate(() => {
    window.dispatchEvent(new KeyboardEvent("keyup", { code: "MetaLeft", key: "Meta" }));
  });
  await pas(1);
  expect((await etat()).touches).toEqual([]);
  await page.keyboard.up("Meta");
  await page.keyboard.up("KeyW");
  // 5. À côté d'une voiture, F est affiché, et F y monte. (La circulation arrive peu à peu : la
  // rue peut être encore vide à cet instant.)
  const circule = () =>
    page.evaluate(() =>
      (window as unknown as { __gtp: Jeu }).__gtp.vehicles.some((v) => !v.isBoat && !v.def.bike),
    );
  for (let i = 0; i < 60 && !(await circule()); i++) await pas(30);
  expect(await circule()).toBe(true);
  await page.evaluate(() => {
    const jeu = (window as unknown as { __gtp: Jeu }).__gtp;
    const pl = jeu.player;
    const V = jeu.vehicles.find((v) => !v.isBoat && !v.def.bike)!.constructor;
    for (const v of jeu.vehicles) if (Math.hypot(v.x - pl.x, v.z - pl.z) < 12) v.x += 400;
    const v = new V("citadine", pl.x + 1.7, pl.z, 0);
    jeu.addVehicle(v);
  });
  await pas(20);
  const aide = page.locator("#prompts .row").first();
  await expect(aide).toContainText("citadine");
  await expect(aide.locator("kbd")).toHaveText("F");
  await page.keyboard.press("KeyF");
  await pas(240);
  expect((await etat()).voiture).toBe(true);
});
