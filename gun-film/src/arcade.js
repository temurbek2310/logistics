// World 2: the neon arcade. Load, aim, two blasts of confetti, out through the ejection port.
import * as THREE from 'three';
import * as L from './lib.js';
import { shotgun, PORT } from './guns.js';
const { mesh, metal, lacquer, glow, V, TAU, key, ramp } = L;
export const PP = V(0, 4.6, 6), SC = .68, BOOM = [19, 21], OPEN = 23.5;
const INV = [['00100100', '10111101', '11011011', '11111111', '01111110', '00100100', '01000010'], ['00011000', '00111100', '01111110', '11011011', '11111111', '00100100', '11011011'], ['00111100', '01111110', '11011011', '11111111', '01111110', '01011010', '10000001']];
export function build(R, fonts) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#12052a'); s.fog = new THREE.Fog('#2a0a55', 22, 70);
  s.environment = L.makeEnv(R, '#160832', [['#ff3d9a', 9, 5, 14, -10, 3, 5], ['#28f0ff', 8, 5, 14, 10, 3, 5], ['#ffffff', 7, 9, 2, 0, 10, 6], ['#8a4bff', 5, 16, 5, 0, 3, -12], ['#ff3d9a', 3, 12, 4, 0, -9, 4]]);
  for (const [c, x, y, z, i] of [['#ff2f90', -7, 6, 10, 260], ['#28e0ff', 7, 5, 9, 230], ['#a050ff', 0, 17, -5, 260]]) { const p = new THREE.PointLight(c, i, 40); p.position.set(x, y, z); s.add(p); }
  const d = new THREE.DirectionalLight('#ffd8f0', 1.4); d.position.set(-3, 10, 14); s.add(d);
  const rnd = L.rng(3), W = new THREE.Group(); s.add(W);
  const cols = ['#ff2f90', '#28e0ff', '#ffd23a', '#7dff5a', '#ff6a2a', '#a050ff'];
  const scr = [], screen = (c, i) => L.canvasTex(64, 80, (g, w, h) => { g.fillStyle = '#0a0420'; g.fillRect(0, 0, w, h); g.fillStyle = c;
    if (i % 3 === 0) { for (let r = 0; r < 4; r++) for (let q = 0; q < 6; q++) if ((r * 7 + q * 3 + i) % 5) g.fillRect(6 + q * 9, 10 + r * 9, 6, 5); g.fillStyle = '#fff'; g.fillRect(28, 68, 9, 4); }
    else if (i % 3 === 1) { const p = ['00111110', '11111111', '11111000', '11110000', '11111000', '11111111', '00111110']; p.forEach((l, y) => [...l].forEach((v, x) => +v && g.fillRect(8 + x * 4, 24 + y * 4, 4, 4))); for (let k = 0; k < 3; k++) g.fillRect(44 + k * 7, 36, 3, 3); }
    else { for (let k = 0; k < 9; k++) g.fillRect(4 + k * 6.4, 70 - (8 + (k * 29 + i * 13) % 46), 5, 60); } });
  const cab = (x, z, i) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = x < 0 ? Math.PI / 2 - .25 : -Math.PI / 2 + .25; W.add(g); const c = cols[i % 6], c2 = cols[(i + 2) % 6];
    const p = L.poly([[-1.4, 0], [1.5, 0], [1.5, 2.3], [2.0, 2.6], [1.9, 2.95], [.9, 3.2], [.5, 5.2], [1.5, 5.6], [1.5, 6.5], [-1.4, 6.5]]);
    const side = L.ext(p, .25, .08); side.rotateY(-Math.PI / 2); for (const q of [-1.5, 1.5]) mesh(side, lacquer(c, .25), g, q, 0, 0);
    mesh(L.rbox(2.8, 6.3, 1.8, .1), lacquer('#1d0f45', .3), g, 0, 3.15, -.5); mesh(L.rbox(2.8, 2.2, 1.6, .1), lacquer('#2a1460', .3), g, 0, 1.15, .6);
    const sc = mesh(new THREE.PlaneGeometry(2.4, 2.1), new THREE.MeshBasicMaterial({ map: screen(c2, i), color: new THREE.Color(1.7, 1.7, 1.7) }), g, 0, 4.2, .72, false); sc.rotation.x = -.2; scr.push(sc.material);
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
  // invaders made of real cubes: 15 of them, one instanced mesh
  const box = L.rbox(.94, .94, .94, .14), vox = []; const VS = .23;
  const invC = ['#ffb300', '#3dff2a', '#00b8ff'];
  for (let n = 0; n < 15; n++) { const row = n / 5 | 0, col = n % 5; INV[row].forEach((l, y) => [...l].forEach((v, x) => { if (+v) { const a = rnd() * TAU, q = rnd(); vox.push({ n, row, col, o: V((x - 3.5) * VS, (3 - y) * VS, 0), d: V(Math.cos(a) * (1 + q * 5), Math.sin(a) * (1 + q * 5) + 2, -3 + rnd() * 13), w: V(rnd() * 8, rnd() * 8, rnd() * 8) }); } })); }
  const im = new THREE.InstancedMesh(box, new THREE.MeshPhysicalMaterial({ roughness: .3, clearcoat: 1, emissive: '#ffffff', emissiveIntensity: .0 }), vox.length); im.frustumCulled = false; W.add(im); vox.forEach((v, i) => im.setColorAt(i, new THREE.Color(invC[v.row]).multiplyScalar(v.n === 12 ? 1.5 : 1.25)));
  const LAST = 12; // bottom row, middle: the one that surrenders
  const conf = Array.from({ length: 900 }, (_, i) => { const a = rnd() * TAU, r = Math.sqrt(rnd()) * .62, k = 9 + rnd() * 26; return { s: i % 2, v: V(Math.cos(a) * r * k, Math.sin(a) * r * k * .8 + 3, -k * (.35 + rnd() * .75)), w: V(rnd() * 7 - 3, rnd() * 7 - 3, rnd() * 5), p: rnd() * 6 }; });
  const cm = new THREE.InstancedMesh(L.rbox(.26, .17, .025, .01), new THREE.MeshPhysicalMaterial({ roughness: .3, clearcoat: .8 }), conf.length); cm.frustumCulled = false; W.add(cm); conf.forEach((c, i) => cm.setColorAt(i, new THREE.Color(cols[(i * 7 + (i >> 3)) % 6]).multiplyScalar(1.4)));
  const flag = new THREE.Group(); W.add(flag); mesh(L.cyl(.035, .035, 1.5, 10), lacquer('#ffd23a'), flag, 0, .75, 0); const cloth = mesh(new THREE.PlaneGeometry(.95, .62, 12, 4).translate(.475, 0, 0), new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: .75, side: THREE.DoubleSide }), flag, 0, 1.15, 0); const cp = cloth.geometry.attributes.position;
  // shells
  const shell = k => { const g = new THREE.Group(); W.add(g); const red = lacquer(k ? '#ff2a86' : '#ff2a86', .2); mesh(L.cylX(.2, .2, .8), red, g, .12, 0, 0); for (let i = 0; i < 3; i++) mesh(new THREE.TorusGeometry(.2, .014, 6, 30).rotateY(Math.PI / 2), red, g, .1 + i * .16, 0, 0); mesh(L.cylX(.22, .22, .3), metal('#ffcf4a', .16), g, -.4, 0, 0); mesh(L.cylX(.25, .25, .06), metal('#ffcf4a', .16), g, -.56, 0, 0); return g; };
  const load = [shell(0), shell(1)], spent = [shell(1), shell(1)];
  // muzzle flash
  const fl = new THREE.Group(); W.add(fl); const fA = L.add('#ff3d9a', 4, { side: THREE.DoubleSide }), fB = L.add('#ffe9c0', 6, { side: THREE.DoubleSide });
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, dd = V(Math.cos(a), Math.sin(a), -.6).normalize(), c = mesh(new THREE.ConeGeometry(.35, 2.6 + (i % 3) * .8, 8, 1, true), fA, fl, 0, 0, 0, false); c.position.copy(dd).multiplyScalar(1.4); c.quaternion.setFromUnitVectors(V(0, 1, 0), dd); }
  const jet = mesh(new THREE.ConeGeometry(1.1, 5.5, 16, 1, true), fB, fl, 0, 0, -2.7, false); jet.rotation.x = Math.PI / 2; const fs = L.sprite('#ff70b0', 4, 7, fl);
  const boomL = new THREE.PointLight('#ff7ab0', 0, 50); s.add(boomL);
  const wave = BOOM.map(() => mesh(new THREE.TorusGeometry(1, .05, 10, 80), L.add('#ff9ad0', 2), W, 0, 0, 0, false));
  // mirrored copy under a dark glass floor = honest reflection
  const M = W.clone(true); M.scale.y = -1; s.add(M);
  const chk = L.canvasTex(128, 128, (g) => { g.fillStyle = '#1a0838'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#3a1068'; g.fillRect(0, 0, 64, 64); g.fillRect(64, 64, 64, 64); }, 12, 16);
  mesh(new THREE.PlaneGeometry(48, 64).rotateX(-Math.PI / 2), new THREE.MeshPhysicalMaterial({ map: chk, roughness: .45, clearcoat: .5, envMapIntensity: .35, transparent: true, opacity: .7 }), s, 0, 0, 0, false);
  const orig = [], mir = []; W.traverse(o => orig.push(o)); M.traverse(o => mir.push(o)); const live = new Map(orig.map((o, i) => [o, mir[i]]));
  for (const o of [im, cm]) { const m = live.get(o); m.instanceMatrix = o.instanceMatrix; m.instanceColor = o.instanceColor; m.frustumCulled = false; }
  const moving = [rays, disc, gun.root, gun.pump, ...gun.bolts, ...coin, flag, ...load, ...spent, fl, ...wave];
  const pw = PORT.w * SC, ph = PORT.h * SC, ps = new THREE.Shape(), rr = .17 * SC; ps.moveTo(-pw / 2 + rr, -ph / 2); ps.absarc(pw / 2 - rr, -ph / 2 + rr, rr, -Math.PI / 2, 0); ps.absarc(pw / 2 - rr, ph / 2 - rr, rr, 0, Math.PI / 2); ps.absarc(-pw / 2 + rr, ph / 2 - rr, rr, Math.PI / 2, Math.PI); ps.absarc(-pw / 2 + rr, -ph / 2 + rr, rr, Math.PI, Math.PI * 1.5);
  const portal = mesh(new THREE.ShapeGeometry(ps), L.portalMat(), s, PP.x, PP.y, PP.z, false);
  const steam = Array.from({ length: 12 }, (_, i) => { const p = L.sprite(i % 2 ? '#8fe8ff' : '#ffb0dc', .5, 1, s, 0, 0, 0, false); p.userData = V(rnd() - .5, rnd() * .9, .3 + rnd()); return p; });
  const hud = new THREE.Group(); s.add(hud);
  const name = L.word(fonts.bungee, 'BOOMBOX', .2, lacquer('#fff0fb', .2, { emissive: '#ffe0f4', emissiveIntensity: .5, clearcoat: .4 }), .35); name.scale.setScalar(1.3 / name.width); name.position.set(-.86, -.86, 0); hud.add(name);
  const sub = L.word(fonts.bungee, 'PUMP SHOTGUN', .07, glow('#28f0ff', 1.4), .15, .25); sub.position.set(-.85, -1.02, 0); hud.add(sub);
  const pips = [0, 1].map(i => { const g = new THREE.Group(); g.position.set(.22 + i * .13, -1.0, 0); hud.add(g); mesh(L.cyl(.03, .03, .11, 18), lacquer('#ff2a86', .25, { emissive: '#ff2a86', emissiveIntensity: .7 }), g, 0, .05, 0, false); mesh(L.cyl(.034, .034, .035, 18), metal('#ffcf4a', .2, { emissive: '#ffb030', emissiveIntensity: .4 }), g, 0, -.02, 0, false); return g; });
  const O = new THREE.Object3D(), MZ = V(0, 4.62, -.1), tmp = V(0, 0, 0);
  const invPos = (v, b) => { const st = Math.floor(Math.max(0, b - 17.25) * 2), fr = ramp((b - 17.25) * 2 - st, 0, .35, 'out3'), at = k => [((k % 4) < 2 ? k % 4 : 4 - k % 4) * .5 - .5, 0]; const x = b < 17.25 ? at(0)[0] : L.lerp(at(Math.max(0, st - 1))[0], at(st)[0], fr); return V((v.col - 2) * 2.35 + x, 21 - 12.6 * ramp(b, 16.4, 17.5, 'back') - v.row * 1.95, -9); };
  const rest = V(PP.x - .6 * SC, PP.y - .48 * SC, PP.z - .53 * SC);
  return { scene: s, hud, portal, update(b) {
    const inn = ramp(b, 12.6, 14.6, 'out3'), rack = key(b, [[15, 0], [15.22, -1, 'out2'], [15.5, -1], [15.68, 0, 'in2'], [19.85, 0], [20.0, -1, 'out2'], [20.25, -1], [20.4, 0, 'in2'], [23.3, 0], [OPEN, -1, 'in2']]);
    const aim = key(b, [[16.95, 0], [17.2, -.06], [17.85, 1, 'back']]), back = ramp(b, 21.8, 23.1, 'io5');
    const thump = [16, 16.5].reduce((q, t) => q + (b > t ? Math.exp(-(b - t) * 6) * Math.sin(Math.min(1, (b - t) * 9) * Math.PI / 2) : 0), 0);
    const rec = BOOM.reduce((q, t) => q + (b > t ? Math.exp(-(b - t) * 2.8) * Math.sin(Math.min(1, (b - t) * 9) * Math.PI / 2) : 0), 0);
    const r = gun.root, hover = Math.sin(b * 1.2) * .12;
    r.position.set(0, 5.1 + hover, 1.5).lerp(tmp.set(-.1, 4.2 + hover * .4, 4.2), aim).lerp(rest, back); r.position.y += rack * -.0 + (rack * .12) * (1 - back) + thump * .28 + rec * .55 * (1 - back); r.position.z += rec * 1.5 * (1 - back);
    const yaw = L.lerp(Math.PI - .62 + (1 - inn) * 2.6 + (Math.min(b, 17) - 14) * .1, Math.PI / 2, aim), pit = L.lerp(.13 + (1 - inn) * .3, .04, aim) + rack * .07 + thump * .06 + rec * .5;
    r.rotation.set(L.lerp(Math.sin(b) * .06 * (1 - aim), 0, back), L.lerp(yaw, Math.PI, back), pit * (1 - back)); r.scale.setScalar(SC);
    gun.pump.position.x = rack * .95; gun.bolts.forEach(q => q.position.x = rack * (b > 22 ? 1.62 : 1.0));
    r.updateMatrixWorld(true);
    // two shells slam in from below
    load.forEach((g, i) => { const t = 16 + i * .5, k = (b - (t - .8)) / .8; g.visible = k > 0 && k < 1.15; if (!g.visible) return; const up = ramp(k, .72, 1, 'in2'), a = ramp(k, 0, .74, 'out2'); const e = gun.root.localToWorld(tmp.set(-.25, -1.75 + up * 1.7, 0)); g.position.set(L.lerp(i ? -5 : 5, e.x, a), L.lerp(2, e.y, a), L.lerp(15, e.z, a)); g.quaternion.copy(r.quaternion); g.rotateX(0).rotateZ((1 - a) * 9); });
    // blasts
    const f = BOOM.reduce((q, t) => Math.max(q, b < t ? 0 : Math.exp(-(b - t) * 6)), 0); fl.visible = f > .02; fl.position.copy(MZ); fl.scale.setScalar(.5 + (1 - f)); fA.opacity = fB.opacity = f; fs.material.opacity = f * .8; boomL.position.copy(MZ); boomL.intensity = f * 900;
    wave.forEach((m, i) => { const t = (b - BOOM[i]) / 1.1; m.visible = t > 0 && t < 1; if (m.visible) { m.position.set(0, 5, -1 - t * 13); m.scale.setScalar(.4 + t * 8); m.material.opacity = (1 - t) ** 2; } });
    const T1 = b - BOOM[0] - .12, T2 = b - BOOM[1] - .12;
    vox.forEach((v, i) => { const last = v.n === LAST, t = Math.max(0, last ? T2 : T1), hold = Math.min(b, last ? 21.12 : 19.12), p = last && b > 19 ? invPos(v, 19) : invPos(v, hold);
      if (last && b > 19.1) { const tr = ramp(b, 19.1, 19.3) * (b < 21.12 ? 1 : 0); p.x += Math.sin(b * 60) * .05 * tr; p.y += Math.sin(b * 47) * .03 * tr + 1.2 * ramp(b, 19.3, 20.2); const g = ramp(b, 19.3, 20.2); p.x = L.lerp(p.x, .55, g); p.z += 6 * g; }
      const e = 1 - Math.exp(-t * 1.6), leg = v.o.y < -.3 && t === 0 ? Math.sin(Math.floor(b * 2) * Math.PI) * .1 : 0; O.position.copy(p).add(v.o).addScaledVector(v.d, e * 1.2); O.position.x += leg; O.position.y -= t * t * 1.9; O.rotation.set(v.w.x * e, v.w.y * e, v.w.z * e); if (O.position.y < .12) O.position.y = .12; O.scale.setScalar(VS); O.updateMatrix(); im.setMatrixAt(i, O.matrix); }); im.instanceMatrix.needsUpdate = true;
    conf.forEach((c, i) => { const t = b - BOOM[c.s]; if (t <= 0) O.scale.setScalar(0); else { const e = (1 - Math.exp(-t * 1.5)) / 1.5; O.scale.setScalar(1); O.position.copy(MZ).addScaledVector(c.v, e); O.position.x += Math.sin(t * 2 + c.p) * .3 * Math.min(t, 1); O.position.y -= Math.max(0, t - .3) * 2.2; if (O.position.y < .03) { O.position.y = .03; O.rotation.set(Math.PI / 2, 0, c.p); } else O.rotation.set(c.w.x * t + c.p, c.w.y * t, c.w.z * t); } O.updateMatrix(); cm.setMatrixAt(i, O.matrix); }); cm.instanceMatrix.needsUpdate = true;
    // the white flag: too late
    const up = ramp(b, 20.0, 20.4, 'back'), ft = Math.max(0, b - 21.12); flag.visible = b > 20; const lp = invPos({ row: 2, col: 2 }, 19); flag.position.set(1.5 + Math.sin(ft * 2.4) * .5 * Math.min(1, ft) + (ft ? 0 : Math.sin(b * 60) * .04), lp.y - .1 + 1.2 + ramp(ft, 0, .8, 'out2') * 1.3 - Math.max(0, ft - .4) * 1.1, -2.8); flag.scale.setScalar(Math.max(.001, up) * 1.25); flag.rotation.z = Math.sin(b * 5.5) * .28 + Math.sin(ft * 2) * .4; for (let i = 0; i < cp.count; i++) cp.setZ(i, Math.sin(cp.getX(i) * 5 - b * 8) * .1 * cp.getX(i)); cp.needsUpdate = true;
    // spent shells: one off to the side, the last one straight at the lens
    spent.forEach((g, i) => { const t0 = i ? OPEN - .04 : 19.98, t = b - t0; g.visible = t > 0 && t < 2; if (!g.visible) return; if (i) { g.position.set(PP.x + t * 1.0, PP.y + t * 1.7 - t * t * .5, PP.z + .1 + t * 7.5); g.scale.setScalar(.9); g.rotation.set(0, t * 6, .4 + t * 5); } else { g.position.set(.5 + t * 4.4, 4.7 + t * 3.4 - t * t * 4.2, 4.6 + t * .8); g.rotation.set(t * 3, t * 8, t * 6); } });
    portal.visible = b > 23.32; steam.forEach((p, i) => { const t = b - OPEN; p.visible = t > 0 && t < 1.6; p.position.copy(PP).addScaledVector(p.userData, 1.6 * (1 - Math.exp(-t * 2))); p.position.x += (i / 11 - .5) * .9; p.scale.setScalar(.3 + t * 1.1); p.material.opacity = .22 * Math.exp(-t * 2.6); });
    const pulse = 1.35 + .7 * Math.exp(-(b % 1) * 4) + f * 2; scr.forEach(m => m.color.setScalar(pulse)); rays.rotation.z = b * .12; rays.scale.setScalar(1 + .05 * Math.exp(-(b % 1) * 5) + f * .15);
    coin.forEach((m, i) => { const u = m.userData, q = i % 2 ? 1 : 1; m.position.set(u.p.x * q, u.p.y + Math.sin(b * .8 + i) * .4, u.p.z); m.rotation.set(1.2 + u.r + b * .9, 0, u.r + b * .5); });
    for (const o of moving) { const m = live.get(o); m.position.copy(o.position); m.quaternion.copy(o.quaternion); m.scale.copy(o.scale); m.visible = o.visible; }
    L.popWord(name, b, 14.4, 17.0); L.popWord(sub, b, 14.9, 17.05);
    pips.forEach((p, i) => { const a = ramp(b, 16 + i * .5, 16.4 + i * .5, 'back'), z = ramp(b, 17.2, 17.5, 'in2'); p.visible = a > .01 && z < 1; p.scale.setScalar(Math.max(.001, a)); p.position.y = -1.0 - z * .8; });
  } };
}
