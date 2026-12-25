// World 1: high noon at dusk. The revolver twirls, aims and shoots its own way out.
import * as THREE from 'three';
import * as L from './lib.js';
import { revolver } from './guns.js';
const { mesh, metal, lacquer, glow, V, TAU, key, ramp, clamp } = L;
export const HOLE = V(0, 7, -50), IMPACT = 12, FIRE = 10;
/* one ragged outline, used by the wood and by the portal behind it */
const r0 = L.rng(5), JAG = Array.from({ length: 26 }, (_, i) => { const a = i / 26 * TAU, r = .92 + (i % 2 ? .2 : 0) + r0() * .12; return [Math.cos(a) * r, Math.sin(a) * r]; });
export const HOLE_R = 1.1;

export function build(R, fonts) {
  const s = new THREE.Scene(); s.fog = new THREE.Fog('#7a1f4e', 45, 170);
  s.environment = L.makeEnv(R, '#2a1440', [['#ffb066', 10, 16, 6, 0, 3, -12], ['#ffd9a0', 9, 4, 12, -11, 5, 5], ['#ff4d7a', 4, 5, 12, 11, 2, 2], ['#6a5bff', 5, 14, 4, 0, 12, 3], ['#ffffff', 8, 7, 2.4, 3, 8, 10], ['#ff8a3a', 2, 20, 8, 0, -9, 0]]);
  s.environmentIntensity = .62;
  // sky
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p;void main(){float h=p.y;vec3 a=vec3(1.0,.27,.08),b=vec3(.6,.06,.18),c=vec3(.17,.05,.32),d=vec3(.03,.02,.12);
    vec3 k=mix(a,b,smoothstep(-.02,.16,h));k=mix(k,c,smoothstep(.12,.42,h));k=mix(k,d,smoothstep(.4,.9,h));
    float st=sin(h*62.+sin(p.x*7.)*1.6);k+=vec3(.5,.13,.08)*smoothstep(.72,1.,st)*smoothstep(.42,.05,h)*.55;gl_FragColor=vec4(k,1.);}` })); s.add(sky);
  const sun = mesh(new THREE.CircleGeometry(22, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, .72, .13), fog: false }), s, 0, 17, -135, false); L.sprite('#ff6a2a', .28, 100, s, 0, 17, -133);
  const mesa = L.lacquer('#5c1d55', .9, { clearcoat: 0 });
  [[-62, 26, 34, 14], [-40, 14, 18, 10], [48, 18, 26, 12], [74, 30, 30, 16], [30, 9, 12, 8]].forEach(([x, h, w, d], i) => { mesh(L.cyl(w * .42, w * .56, h, 9), mesa, s, x, h / 2 - 1, -118 + i * 2, false); mesh(L.cyl(w * .46, w * .44, h * .16, 9), mesa, s, x, h * .97, -118 + i * 2, false); });

  const S = new THREE.DirectionalLight('#ffa860', 1.9); S.position.set(-24, 26, 22); S.target.position.set(0, 0, -16); S.castShadow = true; S.shadow.mapSize.set(2048, 2048);
  Object.assign(S.shadow.camera, { left: -34, right: 34, top: 40, bottom: -40, near: 1, far: 110 }); S.shadow.bias = -.0004; S.shadow.normalBias = .06; s.add(S, S.target);
  s.add(new THREE.HemisphereLight('#7a5cff', '#ff6a4a', .42)); const rim = new THREE.DirectionalLight('#ff5a7a', 1.3); rim.position.set(10, 12, -40); s.add(rim);

  // street
  const rnd = L.rng(11), T = L.canvasTex;
  const sand = T(512, 512, (g, w) => { g.fillStyle = '#d9743c'; g.fillRect(0, 0, w, w); for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${rnd() > .5 ? '255,190,120' : '110,30,50'},${rnd() * .16})`; const r = rnd() * 5; g.fillRect(rnd() * w, rnd() * w, r * 3, r); } }, 10, 24);
  mesh(new THREE.PlaneGeometry(160, 260).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: sand, bumpMap: sand, bumpScale: 1.5, roughness: .8 }), s, 0, 0, -20);
  for (const x of [-1.5, 1.5]) mesh(L.rbox(.4, .06, 130, .03), new THREE.MeshStandardMaterial({ color: '#8c3a34', roughness: .9 }), s, x, .0, -10);
  const plank = v => T(256, 256, (g, w) => { g.fillStyle = v ? '#999' : '#fff'; g.fillRect(0, 0, w, w); for (let i = 0; i < 8; i++) { const k = 205 + rnd() * 50 | 0; g.fillStyle = `rgb(${k},${k},${k})`; g.fillRect(0, i * 32, w, 32); for (let j = 0; j < 14; j++) { g.fillStyle = `rgba(60,20,40,${rnd() * .2})`; g.fillRect(rnd() * w, i * 32 + rnd() * 30, 30 + rnd() * 90, 1.5); } g.fillStyle = '#4a2238'; g.fillRect(0, i * 32, w, 3); } });
  const pl = plank(0), wood = c => new THREE.MeshPhysicalMaterial({ color: c, map: pl, bumpMap: pl, bumpScale: 2, roughness: .45, clearcoat: .7, clearcoatRoughness: .25 });
  const cream = lacquer('#e8b888', .4), dk = lacquer('#4b1a3e', .35), win = glow('#ffb648', 1.7), brass = metal('#ffc25a', .2);
  const house = (x, z, w, h, c, side) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; s.add(g); const m = wood(c);
    mesh(L.rbox(w, h * .8, 7, .15), m, g, 0, h * .4, -3.5);
    const f = [[-w / 2, 0], [w / 2, 0], [w / 2, h * .85], [w * .32, h * .85], [w * .32, h], [w * .15, h * 1.1], [-w * .15, h * 1.1], [-w * .32, h], [-w * .32, h * .85], [-w / 2, h * .85]]; mesh(L.ext(L.poly(f), .4, .1), m, g, 0, 0, .2);
    mesh(L.rbox(w * .72, .3, .7, .1), cream, g, 0, h, .3); mesh(L.rbox(w + .3, .25, .7, .1), cream, g, 0, h * .85, .3);
    mesh(L.rbox(w, .3, 3, .1), dk, g, 0, .15, 1.8); mesh(L.rbox(w, .22, 3, .1), cream, g, 0, h * .48, 1.8).rotation.x = .12;
    for (const px of [-w / 2 + .3, 0, w / 2 - .3]) mesh(L.cyl(.13, .16, h * .46, 14), cream, g, px, h * .24, 3.0);
    for (const px of [-w * .27, w * .27]) for (const py of [h * .26, h * .67]) { mesh(L.rbox(w * .24, h * .2, .2, .08), cream, g, px, py, .42); mesh(L.rbox(w * .18, h * .15, .22, .04), win, g, px, py, .46, false); mesh(L.rbox(.08, h * .15, .3, .02), cream, g, px, py, .46); }
    mesh(L.rbox(w * .2, h * .32, .22, .08), dk, g, 0, h * .18, .44);
  };
  const C = ['#e2476a', '#2aa7a0', '#f0a030', '#7a49c9', '#e86a35', '#3c78d8'];
  [18, 6.5, -5, -16.5, -28, -39].forEach((z, i) => { house(-11.5, z, 10.4, 10 + (i * 37 % 5), C[i % 6], -1); house(11.5, z, 10.4, 10 + (i * 53 % 5), C[(i + 3) % 6], 1); });
  // props close to the flight path give speed
  const barrel = (x, z) => { const g = new THREE.Group(); g.position.set(x, 0, z); s.add(g); mesh(new THREE.LatheGeometry([[0, 0], [.6, 0], [.78, .5], [.82, .9], [.78, 1.3], [.6, 1.8], [0, 1.8]].map(p => new THREE.Vector2(...p)), 24), lacquer('#a8452c', .35), g); for (const y of [.35, 1.45]) mesh(new THREE.TorusGeometry(.74, .06, 8, 30).rotateX(Math.PI / 2), brass, g, 0, y, 0); };
  [[-6.2, 9], [-7, 10.6], [6.6, 2], [-6.4, -12], [6.3, -22], [7.1, -23.5], [-6.6, -33]].forEach(p => barrel(...p));
  const cactus = (x, z, k) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(k); s.add(g); const m = lacquer('#12a07a', .3); mesh(new THREE.CapsuleGeometry(.5, 3.4, 8, 20), m, g, 0, 2, 0); mesh(L.tube([[0, 1.6], [1.0, 1.65], [1.3, 2.1], [1.3, 3.1]], .3), m, g); mesh(new THREE.SphereGeometry(.3, 16, 12), m, g, 1.3, 3.1, 0); mesh(L.tube([[0, 2.3], [-.9, 2.35], [-1.15, 2.7], [-1.15, 3.5]], .27), m, g); mesh(new THREE.SphereGeometry(.27, 16, 12), m, g, -1.15, 3.5, 0); mesh(new THREE.SphereGeometry(.22, 12, 10), lacquer('#ff3d7a'), g, .1, 4.25, 0); };
  cactus(7, 11, 1.1); cactus(-6.6, -1, .9); cactus(6.4, -34, 1.1);
  for (const z of [10, -14, -30]) { const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14, x = L.lerp(-9, 9, t), y = 12.4 - 2.2 * Math.sin(t * Math.PI); pts.push([x, y, z]); if (i % 2) { mesh(new THREE.SphereGeometry(.2, 14, 10), glow(['#ffc060', '#ff4d8a', '#35e0d0'][i % 3], 3), s, x, y - .25, z, false); } } mesh(L.tube(pts, .035), dk, s, 0, 0, 0, false); }

  // saloon
  const sal = new THREE.Group(); sal.position.set(-1.5, 0, -50); s.add(sal); const sw = wood('#b32650');
  mesh(L.rbox(22, 5.2, 8, .2), sw, sal, 0, 2.6, -4.5); mesh(L.rbox(24, .4, 5, .15), dk, sal, 0, .2, 1.5); mesh(L.rbox(23.4, .4, 3.4, .15), cream, sal, 0, 4.9, 1.1);
  for (const x of [-11, -6.2, 6.2, 11]) mesh(L.cyl(.2, .24, 4.7, 16), cream, sal, x, 2.5, 2.4);
  for (const x of [-8.5, 8.5]) { mesh(L.rbox(3.2, 2.6, .3, .1), cream, sal, x, 2.7, -.45); mesh(L.rbox(2.7, 2.1, .34, .06), win, sal, x, 2.7, -.42, false); }
  const doors = [-1, 1].map(d => { const g = new THREE.Group(); g.position.set(d * 1.9, 2.3, -.3); sal.add(g); mesh(L.rbox(1.8, 2.8, .2, .1), cream, g, -d * .95, 0, 0); for (let i = 0; i < 5; i++) mesh(L.rbox(1.3, .12, .3, .04), dk, g, -d * .95, -.9 + i * .45, 0); return g; });
  mesh(L.rbox(4.2, 4.3, .2, .05), glow('#ff8a2a', 1.2), sal, 0, 2.3, -.5, false);
  // sign board with a real ragged hole behind the first O
  const board = new THREE.Group(); board.position.copy(HOLE); s.add(board);
  const bs = L.poly([[-12.6, -2.1], [9.6, -2.1], [9.6, 2.1], [4.8, 2.2], [2.5, 3.6], [-5.5, 3.6], [-7.8, 2.2], [-12.6, 2.1]]);
  const hp = new THREE.Path(); [...JAG].reverse().forEach((p, i) => i ? hp.lineTo(...p) : hp.moveTo(...p)); hp.closePath(); bs.holes.push(hp);
  const bw = lacquer('#2b1140', .28); mesh(new THREE.ExtrudeGeometry(bs, { depth: .5, bevelEnabled: false }), bw, board, 0, 0, 0);
  const plug = mesh(new THREE.CylinderGeometry(1.2, 1.2, .3, 40).rotateX(Math.PI / 2), bw, board, 0, 0, .2);
  const tubeN = c => glow(c, 3.0), pinkN = tubeN('#ff2f7d'), goldN = tubeN('#ffb02e');
  mesh(L.tube([[-12.3, -1.8, .56], [9.3, -1.8, .56]], .07), goldN, board, 0, 0, 0, false); mesh(new THREE.TubeGeometry(new THREE.CurvePath().add && (() => { const c = new THREE.CurvePath(); const q = [[-12.3, 1.8], [-7.7, 1.9], [-5.4, 3.3], [2.4, 3.3], [4.7, 1.9], [9.3, 1.8]].map(p => V(p[0], p[1], .56)); for (let i = 1; i < q.length; i++) c.add(new THREE.LineCurve3(q[i - 1], q[i])); return c; })(), 80, .07, 8), goldN, board, 0, 0, 0, false);
  const line = (x, pts, sm) => { const g = new THREE.Group(); g.position.set(x, 0, .62); board.add(g); if (sm) mesh(L.tube(pts, .15), pinkN, g, 0, 0, 0, false); else for (const seg of pts) { const a = V(...seg[0], 0), c = V(...seg[1], 0), m = mesh(new THREE.CapsuleGeometry(.15, a.distanceTo(c), 6, 12), pinkN, g, 0, 0, 0, false); m.position.copy(a).add(c).multiplyScalar(.5); m.rotation.z = Math.atan2(c.y - a.y, c.x - a.x) - Math.PI / 2; } };
  line(-9.6, [[.85, .95], [.3, 1.3], [-.5, 1.2], [-.85, .65], [-.45, .15], [.4, -.15], [.85, -.65], [.5, -1.2], [-.3, -1.3], [-.9, -.95]], true);
  line(-6.5, [[[-1, -1.25], [0, 1.25]], [[0, 1.25], [1, -1.25]], [[-.6, -.4], [.6, -.4]]]);
  line(-3.3, [[[-.75, 1.25], [-.75, -1.25]], [[-.75, -1.25], [.75, -1.25]]]);
  line(6.8, [[[-.9, -1.25], [-.9, 1.25]], [[-.9, 1.25], [.9, -1.25]], [[.9, -1.25], [.9, 1.25]]]);
  const oN = [0, 3.4].map(x => { const m = pinkN.clone(); mesh(new THREE.TorusGeometry(1.36, .15, 14, 60), m, board, x, 0, .62, false); return m; });
  // target painted on the plug: the bullet cannot miss
  mesh(new THREE.TorusGeometry(.7, .09, 10, 40), cream, plug, 0, 0, .16); mesh(new THREE.CircleGeometry(.34, 30), lacquer('#ff2f5a'), plug, 0, 0, .17);
  const lampP = new THREE.PointLight('#ff2f7d', 160, 40); lampP.position.set(0, 7, -46); s.add(lampP);
  const pm = L.portalMat(), ps = new THREE.Shape(JAG.map(p => new THREE.Vector2(p[0] * 1.02, p[1] * 1.02))); const portal = mesh(new THREE.ShapeGeometry(ps), pm, board, 0, 0, 0, false);
  const edge = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(JAG.map(p => V(p[0] * 1.03, p[1] * 1.03, .52)), true, 'catmullrom', 0), 260, .05, 8, true), glow('#ff6ab0', 4), board, 0, 0, 0, false);

  // gun
  const gun = revolver(); s.add(gun.root); gun.root.rotation.order = 'YZX';
  const fl = new THREE.Group(); s.add(fl); const flLight = new THREE.PointLight('#ffa040', 0, 60); s.add(flLight);
  const fm = L.add('#ffb040', 5, { side: THREE.DoubleSide }), fm2 = L.add('#fff0c0', 8, { side: THREE.DoubleSide });
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, c = mesh(new THREE.ConeGeometry(.42, 3.4 + (i % 3), 8, 1, true), fm, fl, 0, 0, 0, false), d = V(Math.cos(a), Math.sin(a), -.75).normalize(); c.position.copy(d).multiplyScalar(1.7); c.quaternion.setFromUnitVectors(V(0, 1, 0), d); }
  const jet = mesh(new THREE.ConeGeometry(.8, 7, 14, 1, true), fm2, fl, 0, 0, -3.4, false); jet.rotation.x = -Math.PI / 2; const fs = L.sprite('#ffc060', 6, 9, fl);
  const smoke = Array.from({ length: 22 }, (_, i) => { const p = L.sprite(i % 2 ? '#ffb48a' : '#c06aa0', .75, 1, s, 0, 0, 0, false); p.userData = { d: V(rnd() - .5, rnd() * .8, -rnd() * 1.6), r: rnd() }; return p; });
  // bullet
  const bul = new THREE.Group(); s.add(bul);
  mesh(new THREE.LatheGeometry([[0, 1.0], [.12, .95], [.27, .7], [.36, .3], [.38, 0], [.38, -.5], [0, -.5]].map(p => new THREE.Vector2(...p)), 32).rotateX(-Math.PI / 2), metal('#ff8a55', .16), bul); for (let i = 0; i < 6; i++) mesh(L.rbox(.05, .05, .45, .02), glow('#ffb040', 3), bul, Math.cos(i * TAU / 6) * .37, Math.sin(i * TAU / 6) * .37, .2, false);
  const trail = mesh(new THREE.CylinderGeometry(.3, .02, 9, 16, 1, true).rotateX(-Math.PI / 2), L.add('#ff8a30', .8, { vertexColors: true }), bul, 0, 0, 5, false);
  { const g = trail.geometry, z = g.attributes.position, c = []; for (let i = 0; i < z.count; i++) { const k = z.getZ(i) < 0 ? 1 : 0; c.push(k, k, k); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); }
  const rg = Array.from({ length: 5 }, () => mesh(new THREE.TorusGeometry(1, .035, 8, 50), L.add('#ffd0a0', 1.4), s, 0, 0, 0, false));
  const mz = V(0, 4.6, -5.9), to = HOLE.clone().add(V(0, 0, .6));
  const bpos = b => mz.clone().lerp(to, key(b, [[FIRE, 0], [10.35, .07, 'out2'], [10.9, .17, 'lin'], [IMPACT, 1, 'in2']]));
  // debris
  const chips = Array.from({ length: 90 }, (_, i) => { const a = rnd() * TAU, m = mesh(L.rbox(.1 + rnd() * .22, .3 + rnd() * .9, .12, .03), i % 4 ? bw : i % 8 ? pinkN : cream, s); m.userData = { d: V(Math.cos(a) * (1.5 + rnd() * 6), Math.sin(a) * (1.5 + rnd() * 6) + 1.5, 4 + rnd() * 22), o: V(Math.cos(a) * rnd(), Math.sin(a) * rnd(), .6), w: V(rnd() * 9, rnd() * 9, rnd() * 9) }; return m; });
  const boom = L.sprite('#ff4a9a', 3, 10, s, 0, 7, -49);
  // dust in the light, tumbleweed
  const dust = Array.from({ length: 70 }, () => { const p = L.sprite('#ffc080', .9, .08 + rnd() * .14, s); p.userData = V((rnd() - .5) * 18, rnd() * 11, 26 - rnd() * 72); return p; });
  const tw = new THREE.Group(); s.add(tw); for (let i = 0; i < 16; i++) { const t = mesh(new THREE.TorusGeometry(.8 + rnd() * .25, .045, 6, 26), lacquer('#e0924a', .6), tw); t.rotation.set(rnd() * 6, rnd() * 6, rnd() * 6); }

  // HUD
  const hud = new THREE.Group(); s.add(hud);
  const name = L.word(fonts.rye, 'DUSTWALKER', .2, lacquer('#fff0d0', .3, { emissive: '#ffd9a0', emissiveIntensity: .5, clearcoat: .4 }), .35); const k = 1.45 / name.width; name.scale.setScalar(k); name.position.set(-.86, -.86, 0); hud.add(name);
  const sub = L.word(fonts.bungee, 'SIX SHOOTER', .07, glow('#ffb545', 1.5), .15, .25); sub.position.set(-.85, -1.02, 0); hud.add(sub);
  const pips = Array.from({ length: 6 }, (_, i) => { const g = new THREE.Group(); g.position.set(.12 + i * .085, -1.02, 0); hud.add(g); const m = metal('#ffcf66', .22, { emissive: '#ff9a2a', emissiveIntensity: .5 }); mesh(new THREE.CapsuleGeometry(.023, .06, 6, 14), m, g, 0, .035, 0, false); return g; });

  return { scene: s, portal, hud, update(b) {
    const pre = b < FIRE;
    // gunslinger twirl, hang, cock, aim
    const twirl = key(b, [[3.0, -TAU * 4], [6.4, 0, 'out2']]);
    const rec = b < FIRE ? 0 : Math.exp(-(b - FIRE) * 2.6) * Math.sin(Math.min(1, (b - FIRE) * 7) * Math.PI / 2);
    const aim = key(b, [[8.75, 0], [9.0, -.08, 'io'], [9.65, 1, 'back']]);
    const yaw = L.lerp(Math.PI + .5 - .17 * (b - 5.5), Math.PI / 2, aim), pitch = L.lerp(.1 + Math.sin(b * 1.1) * .05, .052, aim);
    const r = gun.root; bul.scale.setScalar(1.7); r.position.set(1.0 * (1 - aim), 4.35 + Math.sin(b * 1.4) * .12 * (1 - aim) + rec * .5 - .65 * aim, rec * 2.0 - 2.5 * (1 - aim)); r.rotation.set((1 - aim) * Math.sin(b * .9) * .12, yaw, pitch + twirl * (b < 6.4 ? 1 : 0) + rec * .55);
    gun.drum.rotation.x = key(b, [[4.4, 26], [6.6, 0, 'out3'], [7.0, 0], [7.25, TAU / 6, 'back'], [8, TAU / 6], [8.25, TAU / 3, 'back']]);
    gun.ham.rotation.z = key(b, [[8, 0], [8.25, .75, 'back'], [9.93, .75], [10, -.1, 'in2'], [10.2, 0]]); gun.trig.rotation.z = key(b, [[9.7, 0], [10, -.3, 'in2'], [10.8, 0]]);
    // flash and smoke
    const f = pre ? 0 : Math.exp(-(b - FIRE) * 6.5); fl.visible = f > .02; fl.position.copy(mz); fl.scale.setScalar(.6 + (1 - f) * 1.0); fm.opacity = f; fm2.opacity = f; fs.material.opacity = f * .7; flLight.position.copy(mz); flLight.intensity = f * 800;
    smoke.forEach((p, i) => { const t = Math.max(0, b - FIRE), u = p.userData; p.visible = t > 0 && t < 3; p.position.copy(mz).addScaledVector(u.d, 3.2 * (1 - Math.exp(-t * 2.2))); p.scale.setScalar(.8 + 3.4 * (1 - Math.exp(-t * 1.6)) * (.5 + u.r)); p.material.opacity = .3 * Math.exp(-t * 1.5) * clamp(t * 6); });
    // bullet
    bul.visible = b >= FIRE + .02 && b < IMPACT; const bp = bpos(b); bul.position.copy(bp); bul.lookAt(bp.clone().multiplyScalar(2).sub(to)); bul.rotateZ(b * 16); trail.scale.z = ramp(b, 10, 11.2);
    rg.forEach((m, i) => { const t0 = 10.12 + i * .34, t = (b - t0) / .9; m.visible = t > 0 && t < 1; if (m.visible) { m.position.copy(bpos(t0)); m.scale.setScalar(.3 + t * 2.1); m.material.opacity = (1 - t) ** 2; } });
    // impact: slow-motion splinters
    const hit = b >= IMPACT, t = Math.max(0, b - IMPACT), st = 1 - Math.exp(-t * 1.5); plug.visible = !hit; portal.visible = edge.visible = hit; edge.material.color.set('#ff6ab0').multiplyScalar(2 + 14 * Math.exp(-t * 3));
    chips.forEach(m => { const u = m.userData; m.visible = hit && t < 3; m.position.copy(HOLE).add(u.o).addScaledVector(u.d, st * .8); m.position.y -= t * t * .35; m.rotation.set(u.w.x * st * 1.4, u.w.y * st * 1.4, u.w.z * st * 1.4); });
    boom.visible = hit && t < 1.2; boom.material.opacity = Math.exp(-t * 5); boom.scale.setScalar(8 + t * 14);
    board.rotation.z = hit ? Math.sin(t * 11) * .012 * Math.exp(-t * 2) : 0;
    const fk = hit ? (Math.sin(t * 47) > -.2 ? 1 : .12) : 1; oN[0].color.set('#ff2f7d').multiplyScalar(3 * fk); oN[1].color.set('#ff2f7d').multiplyScalar(hit && t > .25 && t < .75 ? .12 : 3); // the other O winks
    lampP.intensity = 70 + (hit ? 420 * Math.exp(-t * 2.5) : 0);
    doors.forEach((d, i) => d.rotation.y = (i ? -1 : 1) * (.18 * Math.sin(b * 1.3) + (hit ? .9 * Math.sin(t * 5) * Math.exp(-t) : 0)));
    dust.forEach((p, i) => { const u = p.userData; p.position.set(u.x + Math.sin(b * .4 + i) * .7, u.y + Math.sin(b * .3 + i * 2) * .4, u.z); });
    tw.position.set(-9 + (b - 4.5) * 2.9, 1 + Math.abs(Math.sin(b * 2.2)) * 1.2, -13); tw.rotation.z = -b * 2.6;
    // HUD
    popWord(name, b, 5.5, 9.35); popWord(sub, b, 5.95, 9.4); 
    pips.forEach((p, i) => { const a = ramp(b, 6.1 + i * .1, 6.5 + i * .1, 'back'), z = ramp(b, 9.5 + i * .03, 9.8 + i * .03, 'in2'); p.visible = a > .01 && b < 10.2; p.scale.setScalar(Math.max(.001, a)); p.position.y = -1.02 - z * .8; });
  } };
}
const popWord = L.popWord;
