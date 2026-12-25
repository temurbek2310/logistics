// World 3 (tease): a rain-soaked alley, home of the submachine gun. Teal night, amber signs.
import * as THREE from 'three';
import * as L from './lib.js';
import { smg } from './guns.js';
const { mesh, metal, lacquer, glow, V, TAU, key, ramp } = L;
export const IN = V(0, 5, 24);
export function build(R, fonts) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#03272c'); s.fog = new THREE.Fog('#07444a', 14, 78);
  s.environment = L.makeEnv(R, '#052226', [['#ffb040', 9, 4, 12, -10, 3, 5], ['#3dffe0', 6, 5, 12, 10, 3, 4], ['#ffffff', 7, 8, 2, 0, 10, 6], ['#ff4a20', 5, 12, 4, 0, 2, -12], ['#1fb8a8', 2, 14, 6, 0, -9, 4]]);
  for (const [c, x, y, z, i] of [['#ffa030', -5, 7, 4, 200], ['#30ffd8', 6, 11, 4, 110], ['#ff5a20', 0, 8, -18, 300], ['#ffb040', -5, 6, -14, 160]]) { const p = new THREE.PointLight(c, i, 34); p.position.set(x, y, z); s.add(p); }
  const d = new THREE.DirectionalLight('#c8fff4', 1.1); d.position.set(3, 12, 12); s.add(d);
  const rnd = L.rng(21), W = new THREE.Group(); s.add(W);
  const wall = ['#0f6b6b', '#14505c', '#1c7a68', '#0d4a58'], trim = lacquer('#0a2e36', .3), warm = glow('#ffb648', 1.6), cool = glow('#58ffe0', .9), off = lacquer('#06232a', .15), pipe = metal('#5d9a94', .3);
  for (const q of [-1, 1]) for (let i = 0; i < 7; i++) {
    const g = new THREE.Group(), z = 17 - i * 9; g.position.set(q * 7.2, 0, z); g.rotation.y = -q * Math.PI / 2; W.add(g); const h = 20 + rnd() * 9;
    mesh(L.rbox(8.8, h, 3, .2), lacquer(wall[(i + (q > 0 ? 2 : 0)) % 4], .4), g, 0, h / 2, -1.6);
    for (let r = 0; r < 5; r++) { mesh(L.rbox(8.9, .22, .5, .08), trim, g, 0, 3.7 + r * 3.7, .05); for (let c = -1; c <= 1; c++) { const m = rnd(); mesh(L.rbox(1.9, 2.3, .25, .1), trim, g, c * 2.8, 5.6 + r * 3.7, -.05); mesh(L.rbox(1.5, 1.9, .28, .06), m < .42 ? warm : m < .55 ? cool : off, g, c * 2.8, 5.6 + r * 3.7, .0, false); } }
    mesh(L.rbox(3.4, 2.7, .3, .1), i % 2 ? warm : cool, g, -1.9, 1.7, -.05, false); for (let k = 0; k < 6; k++) mesh(L.rbox(3.5, .12, .36, .04), trim, g, -1.9, .55 + k * .46, 0); mesh(L.rbox(1.8, 3, .3, .1), lacquer('#ff5a1f', .3), g, 2.2, 1.5, 0);
    const aw = mesh(L.rbox(4.2, .18, 1.6, .08), lacquer(i % 2 ? '#ff7a1f' : '#ffc02e', .3), g, -1.9, 3.35, .7); aw.rotation.x = .3; mesh(L.cyl(.12, .12, h, 12), pipe, g, 4.1, h / 2, .15);
  }
  // hanging signs
  const sg = (x, y, z, c, fn) => { const g = new THREE.Group(); g.position.set(x, y, z); W.add(g); mesh(L.rbox(2.5, 2.5, .4, .2), trim, g); fn(g, glow(c, 2.6)); mesh(L.cylX(.05, .05, 2, 8), pipe, g, Math.sign(x) * 1.9, 1.0, 0); return g; };
  const tb = (g, m, p, cl) => mesh(L.tube(p.map(q => [q[0], q[1], .26]), .075, cl), m, g, 0, 0, 0, false);
  const arrow = (g, m) => { tb(g, m, [[-.8, 0], [0, .02], [.8, 0]]); tb(g, m, [[.3, .5], [.6, .25], [.85, 0]]); tb(g, m, [[.3, -.5], [.6, -.25], [.85, 0]]); };
  const bowl = (g, m) => { tb(g, m, [[-.85, .05], [-.6, -.55], [0, -.8], [.6, -.55], [.85, .05]]); tb(g, m, [[-.9, .1], [0, .11], [.9, .1]]); for (const x of [-.4, 0, .4]) tb(g, m, [[x, .35], [x + .12, .55], [x - .08, .75], [x + .05, .95]]); };
  const moon = (g, m) => tb(g, m, [[.3, .85], [-.5, .6], [-.8, 0], [-.5, -.6], [.3, -.85], [-.15, -.35], [-.2, .35]], true);
  const bolt = (g, m) => tb(g, m, [[.25, .9], [-.45, .0], [.05, .02], [-.25, -.9], [.5, .15], [.02, .13]], true);
  sg(-4.5, 9.2, 5, '#ffb02e', bowl); sg(4.5, 8.1, 1.5, '#ff4a20', arrow).scale.x = -1; sg(-4.4, 7.8, -6, '#3dffe0', moon); sg(4.5, 10.6, -9, '#ffb02e', bolt); sg(-4.5, 10.8, -16, '#ff4a20', bowl); sg(4.4, 7.4, -19, '#3dffe0', arrow);
  // paper lanterns on wires
  const lan = []; for (const z of [11, -3, -15, -27]) { const p = []; for (let i = 0; i <= 12; i++) { const t = i / 12; p.push([L.lerp(-6, 6, t), 13.6 - 1.7 * Math.sin(t * Math.PI), z]); if (i % 3 === 0 && i && i < 12) { const g = new THREE.Group(); g.position.set(p[i][0], p[i][1], z); W.add(g); lan.push(g); const m = mesh(new THREE.SphereGeometry(.55, 24, 16), glow('#ff5a1c', 1.7), g, 0, -.7, 0, false); m.scale.y = .85; mesh(L.cyl(.25, .25, .14, 16), trim, g, 0, -.2, 0); mesh(L.cyl(.25, .25, .14, 16), trim, g, 0, -1.2, 0); } } mesh(L.tube(p, .03), trim, W, 0, 0, 0, false); }
  // end of the alley: a huge amber moon between the roofs
  mesh(new THREE.CircleGeometry(8, 72), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.1, .95, .22), fog: false }), W, 0, 8, -62, false); L.sprite('#ff9a30', .3, 30, W, 0, 9, -61);
  for (const [x, y, z] of [[-4.6, .7, 9], [4.7, .7, -4], [-4.7, .7, -12]]) { const g = new THREE.Group(); g.position.set(x, y, z); W.add(g); mesh(L.rbox(1.5, 1.4, 2.2, .15), lacquer('#ff7a1f', .3), g); const l = mesh(L.rbox(1.65, .2, 2.35, .08), lacquer('#ffc02e', .3), g, 0, .78, 0); l.rotation.z = x * .02; }
  const gun = smg(); W.add(gun.root); gun.root.rotation.order = 'YZX'; gun.root.scale.setScalar(1.05);
  const M = W.clone(true); M.scale.y = -1; s.add(M); const A = [], B = []; W.traverse(o => A.push(o)); M.traverse(o => B.push(o)); const live = new Map(A.map((o, i) => [o, B[i]]));
  const pud = L.canvasTex(512, 512, (g, w) => { g.fillStyle = '#b8b8b8'; g.fillRect(0, 0, w, w); for (let i = 0; i < 46; i++) { const x = rnd() * w, y = rnd() * w, r = 20 + rnd() * 70, q = g.createRadialGradient(x, y, r * .6, x, y, r); q.addColorStop(0, 'rgba(70,70,70,.8)'); q.addColorStop(1, 'rgba(70,70,70,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); } }, 2, 9, false);
  mesh(new THREE.PlaneGeometry(16, 110).rotateX(-Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#0a3238', alphaMap: pud, transparent: true, roughness: .5, clearcoat: .6, envMapIntensity: .3 }), s, 0, 0, -25, false);
  // rain
  const drops = Array.from({ length: 1100 }, () => ({ x: (rnd() - .5) * 13, z: 20 - rnd() * 50, p: rnd(), v: .9 + rnd() * .3 })), O = new THREE.Object3D();
  const rain = new THREE.InstancedMesh(new THREE.BoxGeometry(.018, .75, .018), L.add('#a8fff0', .55), drops.length); rain.frustumCulled = false; s.add(rain);
  const rip = Array.from({ length: 60 }, () => { const m = mesh(new THREE.RingGeometry(.86, 1, 30).rotateX(-Math.PI / 2), L.add('#90fff0', .7), s, (rnd() - .5) * 10, .02, 14 - rnd() * 32, false); m.userData = rnd(); return m; });
  const mist = Array.from({ length: 9 }, (_, i) => L.sprite(i % 2 ? '#2ab0a0' : '#c07030', .16, 9, s, (rnd() - .5) * 9, 1.5, 2 - i * 5));
  const hud = new THREE.Group(); s.add(hud);
  const name = L.word(fonts.bungee, 'RATATAT', .2, lacquer('#fff4dc', .3, { emissive: '#ffe2b0', emissiveIntensity: .5, clearcoat: .4 }), .35); name.scale.setScalar(1.25 / name.width); name.position.set(-.86, -.86, 0); hud.add(name);
  const sub = L.word(fonts.bungee, 'SUBMACHINE GUN', .07, glow('#ffb02e', 1.5), .15, .25); sub.position.set(-.85, -1.02, 0); hud.add(sub);
  return { scene: s, hud, update(b) {
    const inn = ramp(b, 23.5, 26.8, 'out3'), r = gun.root; r.position.set(.1, 5.5 + Math.sin(b * 1.3) * .14, -7); r.rotation.set(Math.sin(b * .9) * .07, Math.PI + .5 - (1 - inn) * 4.5 - (b - 26) * .13, .1 + Math.sin(b * 1.1) * .04 + (1 - inn) * .6);
    gun.drum.rotation.z = -TAU / 9 * key(b, [[26, 0], [27, 0], [27.18, 1, 'back'], [27.5, 1], [27.68, 2, 'back'], [28.5, 2]]); gun.bolt.position.x = .4 + key(b, [[27.8, 0], [28, -.75, 'out2'], [28.2, -.75], [28.3, 0, 'in2']]);
    lan.forEach((g, i) => g.rotation.z = Math.sin(b * 1.1 + i * 1.7) * .12);
    for (const o of [r, gun.drum, gun.bolt, ...lan]) { const m = live.get(o); m.position.copy(o.position); m.quaternion.copy(o.quaternion); }
    drops.forEach((q, i) => { const y = 16 * (1 - ((q.p + b * q.v * .62) % 1)); O.position.set(q.x + (y - 8) * .06, y, q.z); O.rotation.z = -.06; O.updateMatrix(); rain.setMatrixAt(i, O.matrix); }); rain.instanceMatrix.needsUpdate = true;
    rip.forEach(m => { const t = (m.userData + b * .8) % 1; m.scale.setScalar(.05 + t * .55); m.material.opacity = (1 - t) * .8; });
    mist.forEach((m, i) => m.position.x += 0 * i);
    L.popWord(name, b, 26.3, 40); L.popWord(sub, b, 26.8, 40);
  } };
}
