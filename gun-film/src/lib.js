import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { TTFLoader } from 'three/addons/loaders/TTFLoader.js';
import { Font } from 'three/addons/loaders/FontLoader.js';

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const E = {
  lin: t => t, in2: t => t * t, in3: t => t ** 3, out2: t => 1 - (1 - t) ** 2, out3: t => 1 - (1 - t) ** 3, out5: t => 1 - (1 - t) ** 5,
  io: t => t * t * (3 - 2 * t), io5: t => t * t * t * (t * (t * 6 - 15) + 10),
  back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2,
};
export const ramp = (b, a, z, e = 'io') => E[e](clamp((b - a) / (z - a)));
/* keyframes: [beat, value, easeIntoThisKey] */
export function key(b, ks) {
  if (b <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (b < ks[i][0]) {
    const p = ks[i - 1], k = ks[i]; return lerp(p[1], k[1], E[k[2] || 'io']((b - p[0]) / (k[0] - p[0])));
  }
  return ks.at(-1)[1];
}
/* C1 spline (monotone cubic) for the camera, so its speed never jumps */
export function spline(ks) {
  const n = ks.length, x = ks.map(k => k[0]), y = ks.map(k => k[1]), d = [], m = Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) d[i] = (y[i + 1] - y[i]) / (x[i + 1] - x[i]);
  for (let i = 1; i < n - 1; i++) if (d[i - 1] * d[i] > 0) {
    const a = x[i] - x[i - 1], c = x[i + 1] - x[i], w1 = 2 * c + a, w2 = c + 2 * a;
    m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
  }
  m[0] = d[0]; m[n - 1] = d[n - 2];
  return b => {
    if (b <= x[0]) return y[0]; if (b >= x[n - 1]) return y[n - 1];
    let i = 0; while (b > x[i + 1]) i++;
    const h = x[i + 1] - x[i], t = (b - x[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * y[i] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * y[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

export const metal = (c, r = .25, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, metalness: 1, roughness: r, clearcoat: .6, clearcoatRoughness: .12, ...o });
export const lacquer = (c, r = .3, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, metalness: 0, roughness: r, clearcoat: 1, clearcoatRoughness: .08, ...o });
export const glow = (c, i = 3) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), fog: false });
export const add = (c, i = 1, o = {}) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, ...o });

export function mesh(g, m, p, x = 0, y = 0, z = 0, sh = true) {
  const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = sh; p && p.add(o); return o;
}
export const rbox = (w, h, d, r = .08) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export const cyl = (r1, r2, h, s = 40) => new THREE.CylinderGeometry(r1, r2, h, s);
export const cylX = (r1, r2, h, s = 40) => cyl(r1, r2, h, s).rotateZ(-Math.PI / 2); // r1 end points to +x
export const cylZ = (r1, r2, h, s = 40, open = false) => new THREE.CylinderGeometry(r1, r2, h, s, 1, open).rotateX(Math.PI / 2);
export function poly(pts) { const s = new THREE.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); s.closePath(); return s; }
export function smooth(pts, n = 80) { const c = new THREE.CatmullRomCurve3(pts.map(p => V(p[0], p[1], 0)), true, 'centripetal'); return new THREE.Shape(c.getPoints(n).map(p => new THREE.Vector2(p.x, p.y))); }
export function ext(shape, depth, bevel = .08, seg = 4, curve = 32) {
  const g = new THREE.ExtrudeGeometry(shape, { depth: depth - 2 * bevel, bevelEnabled: bevel > 0, bevelSize: bevel, bevelOffset: -bevel, bevelThickness: bevel, bevelSegments: seg, curveSegments: curve });
  g.translate(0, 0, -depth / 2 + bevel); return g;
}
export function tube(pts, r = .05, closed = false, n = 64) {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(p[0], p[1], p[2] || 0)), closed, 'centripetal'), n, r, 10, closed);
}
/* six-shot cylinder, axis z, radius 1 -> scaled by R */
export function sixShape(R, hole, ring) {
  const s = new THREE.Shape(), N = 240;
  for (let i = 0; i <= N; i++) {
    const a = i / N * TAU, f = Math.pow(Math.max(0, Math.cos((a + Math.PI / 6 - Math.PI / 2) * 6)), 3), r = R * (1 - .085 * f);
    i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  for (let i = 0; i < 6; i++) { const a = Math.PI / 2 + i * TAU / 6, h = new THREE.Path(); h.absarc(Math.cos(a) * ring, Math.sin(a) * ring, hole, 0, TAU, true); s.holes.push(h); }
  return s;
}
export function canvasTex(w, h, fn, rx = 1, ry = 1, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 4;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
}
export const softTex = canvasTex(128, 128, (g, w) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, '#fff'); r.addColorStop(.35, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); });
export function sprite(c, i, size, p, x = 0, y = 0, z = 0, additive = true) {
  const m = new THREE.SpriteMaterial({ map: softTex, color: new THREE.Color(c).multiplyScalar(i), transparent: true, depthWrite: false, fog: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
  const s = new THREE.Sprite(m); s.scale.setScalar(size); s.position.set(x, y, z); p && p.add(s); return s;
}
export async function font(url) { return new Font(await new TTFLoader().loadAsync(url)); }
/* puffy 3D word made of single letters, so each can jump */
export function word(f, txt, size, mat, depth = .3, track = .04) {
  const g = new THREE.Group(); let x = 0; g.letters = [];
  for (const ch of txt) {
    if (ch === ' ') { x += size * .4; continue; }
    const geo = new TextGeometry(ch, { font: f, size, depth: size * depth, curveSegments: 6, bevelEnabled: true, bevelSize: size * .025, bevelThickness: size * .06, bevelSegments: 3 });
    geo.computeBoundingBox(); const b = geo.boundingBox; geo.translate(-b.min.x, 0, 0);
    const m = mesh(geo, mat, g, x, 0, 0, false); m.userData.x = x; g.letters.push(m); x += b.max.x - b.min.x + size * (track + .06);
  }
  g.width = x; return g;
}
export function popWord(g, b, on, off) {
  g.visible = b > on && b < off + 1;
  g.letters.forEach((l, i) => {
    const a = ramp(b, on + i * .09, on + i * .09 + .55, 'back'), z = ramp(b, off + i * .035, off + i * .035 + .3, 'in2');
    l.scale.setScalar(Math.max(.001, a)); l.position.y = (1 - a) * -.25 - z * 1.3; l.rotation.x = (1 - a) * -1.2; l.visible = a > .01;
  });
}
/* environment made of soft boxes: the reflections are what makes metal look like metal */
export function makeEnv(renderer, bg, panels) {
  const s = new THREE.Scene(); s.background = new THREE.Color(bg);
  for (const [c, i, w, h, x, y, z] of panels) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); }
  const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(s, .02).texture; p.dispose(); return t;
}
export function portalMat() {
  return new THREE.ShaderMaterial({ uniforms: { t: { value: null }, res: { value: new THREE.Vector2() } }, side: THREE.DoubleSide,
    vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform sampler2D t;uniform vec2 res;void main(){gl_FragColor=vec4(texture2D(t,gl_FragCoord.xy/res).rgb,1.);}' });
}
