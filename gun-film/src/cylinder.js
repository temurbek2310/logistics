// World 0: a giant six-shot cylinder looks straight at us.
import * as THREE from 'three';
import * as L from './lib.js';
const { mesh, metal, glow, V, TAU, key, ramp } = L;
export const COLORS = ['#ffa02e', '#ff2e88', '#19e6d2', '#8fd3ff', '#ff5a1f', '#8a4bff'];
export function build(R) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#070510'); s.fog = new THREE.Fog('#0b0818', 14, 34);
  s.environment = L.makeEnv(R, '#0a0814', [['#7d8cff', 1.5, 16, 16, 2, 5, 13], ['#ffb070', 3.5, 5, 7, -5, -1, 11], ['#ffd2a0', 9, 5, 14, -9, 5, 8], ['#59e0ff', 6, 4, 14, 10, 1, 7], ['#ffffff', 7, 12, 3, 0, 11, 6], ['#ff3d8b', 4, 10, 3, 0, -10, 5], ['#a070ff', 3, 6, 6, 5, 6, -9]]);
  const key1 = new THREE.DirectionalLight('#ffe0b8', 2.2); key1.position.set(-6, 9, 12); s.add(key1);
  const l2 = new THREE.PointLight('#2ee0ff', 90, 30); l2.position.set(8, -2, 5); s.add(l2);

  const steel = metal('#8a93b8', .34), dark = metal('#5a5680', .4), gold = metal('#ffb84a', .2), copper = metal('#ff8a55', .2), brass = metal('#ffcf66', .22);
  // origin of this world = centre of the portal chamber; the cylinder axis is 2.2 below it
  const axis = new THREE.Group(); axis.position.y = -2.2; s.add(axis);
  const drum = new THREE.Group(); axis.add(drum);
  mesh(L.ext(L.sixShape(3.6, .98, 2.2), 2.2, .12, 5), steel, drum, 0, 0, 1.1);
  mesh(new THREE.TorusGeometry(.72, .07, 16, 60), gold, drum, 0, 0, 2.22);
  mesh(L.cylZ(.55, .62, .5), dark, drum, 0, 0, 2.3); mesh(L.cylZ(.3, .34, .35), gold, drum, 0, 0, 2.6);
  for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + TAU / 12; const t = mesh(L.ext(L.poly([[-.12, 0], [0, .42], [.12, 0], [0, -.14]]), .08, .02), gold, drum, Math.sin(a) * 1.15, Math.cos(a) * 1.15, 2.22); t.rotation.z = -a; }
  const nose = new THREE.LatheGeometry([[0, 1.5], [.16, 1.46], [.4, 1.25], [.62, .85], [.76, .4], [.8, 0], [.8, -.25], [.76, -.28], [.76, -.36], [.8, -.4], [.8, -1.2], [0, -1.2]].map(p => new THREE.Vector2(...p)), 48).rotateX(Math.PI / 2);
  const rounds = [];
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 2 - i * TAU / 6, c = new THREE.Group(); c.position.set(Math.cos(a) * 2.2, Math.sin(a) * 2.2, 0); drum.add(c);
    mesh(new THREE.TorusGeometry(1.0, .055, 14, 72), glow(COLORS[i], 2.6), c, 0, 0, 2.2, false);
    mesh(L.cylZ(.985, .985, 2.1, 56, true), new THREE.MeshPhysicalMaterial({ color: '#3a3444', metalness: 1, roughness: .3, side: THREE.BackSide, emissive: COLORS[i], emissiveIntensity: .12 }), c, 0, 0, 1.08);
    const b = new THREE.Group(); c.add(b); mesh(nose, copper, b); mesh(new THREE.TorusGeometry(.79, .05, 12, 60), brass, b, 0, 0, -.32); b.position.z = 1.35; rounds.push(b);
  }
  // vault behind the cylinder: counter-rotating rings with neon ticks
  const rings = [];
  [[4.0, 5.2, -.2], [5.5, 6.9, .5], [7.2, 9.2, 1.3], [9.5, 12.5, 2.3]].forEach(([a, b, z], k) => {
    const g = new THREE.Group(); g.position.z = z; axis.add(g); rings.push(g);
    const sh = new THREE.Shape(); sh.absarc(0, 0, b, 0, TAU); const h = new THREE.Path(); h.absarc(0, 0, a, 0, TAU, true); sh.holes.push(h);
    mesh(L.ext(sh, .8, .12, 4, 90), k % 2 ? metal('#2f2a48', .3) : dark, g);
    const n = 12 + k * 6; for (let i = 0; i < n; i++) {
      const t = i / n * TAU, lit = i % 3 === 0, m = mesh(L.rbox(.16, (b - a) * .5, .12, .06), lit ? glow(COLORS[(i / 3 + k) % 6], 2.2) : gold, g, Math.cos(t) * (a + b) / 2, Math.sin(t) * (a + b) / 2, .42, false); m.rotation.z = t - Math.PI / 2;
    }
  });
  mesh(new THREE.TorusGeometry(3.86, .05, 12, 120), glow('#ffa02e', 2.4), axis, 0, 0, .3, false);
  const pm = L.portalMat(); const portal = mesh(new THREE.CircleGeometry(1.0, 64), pm, s, 0, 0, 0, false);
  const flash = L.sprite('#ffb45a', 3, 6, s, 0, 0, 2.4);
  return { scene: s, portal, update(b) {
    // three hard clicks of 60 degrees, then a long free spin that locks exactly on beat 3
    drum.rotation.z = -TAU / 6 * key(b, [[0, -9], [.55, -9.12, 'io'], [.8, -8, 'back'], [1, -8], [1.3, -7, 'back'], [1.5, -7], [2.92, .1, 'io'], [3.06, 0, 'out2']]);
    rings.forEach((r, i) => r.rotation.z = (i % 2 ? 1 : -1) * (.12 * b + ramp(b, 1.5, 3, 'io') * .9));
    const k = L.clamp((b - 3.1) / .75); const r = rounds[0]; r.position.z = 1.35 + 30 * k ** 1.6; r.rotation.z = k * 9; r.visible = k < 1;
    portal.visible = b > 3.05;
    const f = b < 3.05 ? 0 : Math.exp(-(b - 3.05) * 7); flash.material.opacity = f; flash.visible = f > .01;
  } };
}
