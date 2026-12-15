import { expect, test } from "@playwright/test";
import { CHEMIN_JEU } from "../src/lib/jeu";

// Ces tests dessinent vraiment le jeu (rendu logiciel) : le Chromium complet, dont le processus
// tient la mémoire d'un jeu en 3D, quand le navigateur sans interface allégé plante au bout de
// quelques images. (Réglage du fichier entier : Playwright le refuse dans un groupe.)
test.use({
  channel: "chromium",
  launchOptions: {
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  },
});

// Régression du 14 décembre 2026 : des images entièrement noires en jouant. Le jeu dessine en
// demi-flottants (65 504 au plus) ; un reflet du soleil vu en rasant sur une carrosserie, une vitre
// ou du chrome dépassait cette limite (infini, puis NaN), et le halo lumineux étalait ce seul
// pixel sur tout l'écran, noir. On passe en qualité haute (toute la chaîne d'après-rendu, sans
// l'occlusion de l'ultra, trop lente en rendu logiciel sur la CI), sans les photos des rues, on pose
// devant la caméra un point infini puis un point NaN : l'image doit garder sa lumière ; puis un
// plan chromé éclairé en rasant, vu dans l'axe du reflet : la scène ne doit contenir ni infini ni
// NaN. (Le code de page est en JavaScript : il manipule les objets three.js du jeu.)
const ESSAI_IMAGES_NOIRES = `(async () => {
  const g = window.__gtp, THREE = window.__THREE, R = g.renderer, gl = R.getContext();
  R.setAnimationLoop(null);
  g.newGame(false);
  g.gfx.software = false;
  g.gfx.setQuality('haute');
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
  for (let i = 0; i < 3; i++) { image(); await pause(); }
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
    for (let i = 0; i < 2; i++) { l = image(devant); await pause(); }
    points[mode] = l;
    g.scene.remove(m);
    image();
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
  for (let i = 0; i < 3; i++) {
    image(() => {
      cam.position.copy(c).addScaledVector(reflet, 40);
      cam.fov = 4; cam.updateProjectionMatrix();
      cam.lookAt(c); cam.updateMatrixWorld(true);
    });
    if (i >= 1) infinisReflet += lu;
    await pause();
  }
  return { reference, points, infinisReflet };
})()`;

test("aucune image noire : un point trop lumineux ne noircit pas l'écran", async ({ page }) => {
  test.setTimeout(420_000);
  await page.setViewportSize({ width: 320, height: 180 });
  await page.goto(`${CHEMIN_JEU}?sansphotos`);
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
