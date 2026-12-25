// World 2 (tease): the neon arcade, home of the shotgun.
import * as THREE from 'three';
import * as L from './lib.js';
import { shotgun } from './guns.js';
const { mesh, metal, lacquer, glow, V, TAU, key, ramp } = L;
export function build(R, fonts) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#12052a'); s.fog = new THREE.Fog('#2a0a55', 22, 70);
  s.environment = L.makeEnv(R, '#160832', [['#ff3d9a', 9, 5, 14, -10, 3, 5], ['#28f0ff', 8, 5, 14, 10, 3, 5], ['#ffffff', 7, 9, 2, 0, 10, 6], ['#8a4bff', 5, 16, 5, 0, 3, -12], ['#ff3d9a', 3, 12, 4, 0, -9, 4]]);
  for (const [c, x, y, z, i] of [['#ff2f90', -7, 6, 10, 260], ['#28e0ff', 7, 5, 9, 230], ['#a050ff', 0, 9, -8, 300]]) { const p = new THREE.PointLight(c, i, 40); p.position.set(x, y, z); s.add(p); }
  const d = new THREE.DirectionalLight('#ffd8f0', 1.4); d.position.set(-3, 10, 14); s.add(d);
  const rnd = L.rng(3), W = new THREE.Group(); s.add(W);
  const cols = ['#ff2f90', '#28e0ff', '#ffd23a', '#7dff5a', '#ff6a2a', '#a050ff'];
  const screen = (c, i) => L.canvasTex(64, 80, (g, w, h) => { g.fillStyle = '#0a0420'; g.fillRect(0, 0, w, h); g.fillStyle = c;
    if (i % 3 === 0) { for (let r = 0; r < 4; r++) for (let q = 0; q < 6; q++) if ((r * 7 + q * 3 + i) % 5) g.fillRect(6 + q * 9, 10 + r * 9, 6, 5); g.fillStyle = '#fff'; g.fillRect(28, 68, 9, 4); }
    else if (i % 3 === 1) { const p = ['00111110', '11111111', '11111000', '11110000', '11111000', '11111111', '00111110']; p.forEach((l, y) => [...l].forEach((v, x) => +v && g.fillRect(8 + x * 4, 24 + y * 4, 4, 4))); for (let k = 0; k < 3; k++) g.fillRect(44 + k * 7, 36, 3, 3); }
    else { for (let k = 0; k < 9; k++) g.fillRect(4 + k * 6.4, 70 - (8 + (k * 29 + i * 13) % 46), 5, 60); } });
  const cab = (x, z, i) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = x < 0 ? Math.PI / 2 - .25 : -Math.PI / 2 + .25; W.add(g); const c = cols[i % 6], c2 = cols[(i + 2) % 6];
    const p = L.poly([[-1.4, 0], [1.5, 0], [1.5, 2.3], [2.0, 2.6], [1.9, 2.95], [.9, 3.2], [.5, 5.2], [1.5, 5.6], [1.5, 6.5], [-1.4, 6.5]]);
    const side = L.ext(p, .25, .08); side.rotateY(-Math.PI / 2); for (const q of [-1.5, 1.5]) mesh(side, lacquer(c, .25), g, q, 0, 0);
    mesh(L.rbox(2.8, 6.3, 1.8, .1), lacquer('#1d0f45', .3), g, 0, 3.15, -.5); mesh(L.rbox(2.8, 2.2, 1.6, .1), lacquer('#2a1460', .3), g, 0, 1.15, .6);
    const sc = mesh(new THREE.PlaneGeometry(2.4, 2.1), new THREE.MeshBasicMaterial({ map: screen(c2, i), color: new THREE.Color(1.7, 1.7, 1.7) }), g, 0, 4.2, .72, false); sc.rotation.x = -.2;
    mesh(L.rbox(2.7, .75, .3, .08), glow(c2, 1.7), g, 0, 6.02, 1.3, false); const pn = mesh(L.rbox(2.8, .25, 1.2, .08), lacquer(c, .3), g, 0, 2.7, 1.3); pn.rotation.x = .2;
    mesh(L.cyl(.05, .05, .5, 10), metal('#fff', .2), g, -.7, 3.0, 1.3); mesh(new THREE.SphereGeometry(.17, 16, 12), lacquer('#ff2040'), g, -.7, 3.3, 1.3); for (let k = 0; k < 3; k++) mesh(L.cyl(.14, .14, .14, 16), glow(cols[k], 1.6), g, .1 + k * .4, 2.92, 1.35, false);
    for (const q of [-1.65, 1.65]) mesh(L.rbox(.06, 5.8, .08, .02), glow(c2, 2), g, q, 3.2, -1.2 + .3, false);
  };
  for (let i = 0; i < 6; i++) { cab(-8.4, 18 - i * 5.4, i); cab(8.4, 18 - i * 5.4, i + 3); }
  // light arches down the hall
  for (let i = 0; i < 6; i++) { const z = 21 - i * 6.5, p = []; for (let k = 0; k <= 30; k++) { const a = k / 30 * Math.PI; p.push([Math.cos(a) * 11.5, 7 + Math.sin(a) * 6, z]); } mesh(L.tube(p, .11), glow(i % 2 ? '#28e0ff' : '#ff2f90', 2.4), W, 0, 0, 0, false); }
  // back wall: a sun of light bars around the gun
  const disc = new THREE.Group(); disc.position.set(0, 6, -17); W.add(disc); mesh(new THREE.CircleGeometry(4.6, 80), glow('#ff5a30', 1.25), disc, 0, 0, 0, false); mesh(new THREE.TorusGeometry(5.1, .13, 12, 100), glow('#ffd23a', 2.6), disc, 0, 0, 0, false);
  for (let i = 0; i < 5; i++) mesh(new THREE.PlaneGeometry(10, .16 + i * .1), new THREE.MeshBasicMaterial({ color: '#2a0a55' }), disc, 0, -.6 - i * .85, .05, false);
  const rays = new THREE.Group(); disc.add(rays); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, m = mesh(L.rbox(.16, 2.2 + (i % 2) * 1.4, .1, .05), glow(cols[i % 2], 1.8), rays, Math.cos(a) * 7.3, Math.sin(a) * 7.3, 0, false); m.rotation.z = a - Math.PI / 2; }
  mesh(new THREE.PlaneGeometry(60, 40), lacquer('#22094a', .5), W, 0, 12, -17.5, false);
  const coin = Array.from({ length: 26 }, () => { const m = mesh(L.cyl(.32, .32, .09, 26), metal('#ffcf4a', .18), W); m.userData = { p: V((rnd() < .5 ? -1 : 1) * (2.8 + rnd() * 3.4), 1 + rnd() * 9, 22 - rnd() * 28), r: rnd() * 6 }; return m; });
  const gun = shotgun(); W.add(gun.root); gun.root.rotation.order = 'YZX';
  // mirrored copy under a dark glass floor = honest reflection
  const M = W.clone(true); M.scale.y = -1; s.add(M);
  const chk = L.canvasTex(128, 128, (g) => { g.fillStyle = '#1a0838'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#3a1068'; g.fillRect(0, 0, 64, 64); g.fillRect(64, 64, 64, 64); }, 12, 16);
  mesh(new THREE.PlaneGeometry(48, 64).rotateX(-Math.PI / 2), new THREE.MeshPhysicalMaterial({ map: chk, roughness: .45, clearcoat: .5, envMapIntensity: .35, transparent: true, opacity: .7 }), s, 0, 0, 0, false);
  const orig = [], mir = []; W.traverse(o => orig.push(o)); M.traverse(o => mir.push(o)); const live = new Map(orig.map((o, i) => [o, mir[i]]));
  const moving = [rays, gun.root, gun.pump, ...coin];
  const hud = new THREE.Group(); s.add(hud);
  const name = L.word(fonts.bungee, 'BOOMBOX', .2, lacquer('#fff0fb', .2, { emissive: '#ffe0f4', emissiveIntensity: .5, clearcoat: .4 }), .35); name.scale.setScalar(1.3 / name.width); name.position.set(-.86, -.86, 0); hud.add(name);
  const sub = L.word(fonts.bungee, 'PUMP SHOTGUN', .07, glow('#28f0ff', 1.4), .15, .25); sub.position.set(-.85, -1.02, 0); hud.add(sub);
  return { scene: s, hud, update(b) {
    const inn = ramp(b, 12.6, 14.6, 'out3'), chk1 = key(b, [[15, 0], [15.22, -1, 'out2'], [15.5, -1], [15.68, 0, 'in2']]);
    gun.root.position.set(0, 5.1 + Math.sin(b * 1.2) * .12 + chk1 * .12, 1.5); gun.root.rotation.set(Math.sin(b) * .06, Math.PI - .62 + (1 - inn) * 2.6 + (b - 14) * .1, .13 + chk1 * .07 + (1 - inn) * .3); gun.root.scale.setScalar(.68);
    gun.pump.position.x = chk1 * .95; rays.rotation.z = b * .12;
    coin.forEach((m, i) => { const u = m.userData; m.position.set(u.p.x, u.p.y + Math.sin(b * .8 + i) * .4, u.p.z); m.rotation.set(1.2 + u.r + b * .9, 0, u.r + b * .5); });
    for (const o of moving) { const m = live.get(o); m.position.copy(o.position); m.quaternion.copy(o.quaternion); m.scale.copy(o.scale); }
    L.popWord(name, b, 14.4, 30); L.popWord(sub, b, 14.9, 30);
  } };
}
