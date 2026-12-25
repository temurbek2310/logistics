// Invented guns. Local +x is the muzzle direction, y is up.
import * as THREE from 'three';
import * as L from './lib.js';
const { mesh, metal, lacquer, glow, TAU } = L;
const both = (p, fn) => { for (const s of [1, -1]) { const g = new THREE.Group(); g.scale.z = s; p.add(g); fn(g); } };

export function revolver() {
  const g = new THREE.Group();
  const steel = metal('#7b84a8', .24), blue = metal('#4a5488', .22), gold = metal('#ffb545', .18), red = lacquer('#b3102c', .25), neon = glow('#ff9a2a', 2.6);
  const oct = r => { const p = []; for (let i = 0; i < 8; i++) { const a = (i + .5) * TAU / 8; p.push([Math.cos(a) * r, Math.sin(a) * r]); } return L.poly(p); };
  const bore = (s, r) => { const h = new THREE.Path(); h.absarc(0, 0, r, 0, TAU, true); s.holes.push(h); return s; };
  const AX = s => s.rotateY(Math.PI / 2);
  // barrel
  mesh(AX(L.ext(bore(oct(.56), .26), 5, .06)), steel, g, 4.0, .75, 0);
  mesh(AX(L.ext(bore(oct(.66), .27), .42, .07)), gold, g, 6.45, .75, 0);
  mesh(AX(L.ext(bore(oct(.66), .3), .3, .06)), gold, g, 1.75, .75, 0);
  mesh(L.cylX(.25, .25, .1), new THREE.MeshBasicMaterial({ color: '#050308' }), g, 5.9, .75, 0);
  mesh(L.rbox(4.7, .2, .3, .06), blue, g, 4.05, 1.33, 0);
  for (let i = 0; i < 9; i++) mesh(L.rbox(.2, .12, .34, .03), steel, g, 2.2 + i * .42, 1.46, 0);
  mesh(L.ext(L.smooth([[-.35, 0], [.3, 0], [.28, .3], [.1, .5], [-.05, .4]]), .14, .04), gold, g, 6.2, 1.45, 0);
  // rod under the barrel
  mesh(L.cylX(.2, .2, 3.6), blue, g, 3.4, .02, 0); mesh(L.cylX(.27, .23, .5), gold, g, 5.2, .02, 0);
  both(g, h => { mesh(L.rbox(3.7, .1, .06, .03), neon, h, 4.0, .75, .53, false); });
  // frame with a window for the cylinder
  const fr = L.smooth([[-2.0, .7], [-1.75, 1.25], [-1.2, 1.62], [0, 1.72], [1.4, 1.72], [1.78, 1.5], [1.82, .6], [1.8, -.5], [1.55, -.82], [.4, -.92], [-.9, -1.0], [-1.7, -1.25], [-2.15, -1.0], [-1.95, -.2]], 120);
  const win = new THREE.Path(); [[-.98, -.55], [1.18, -.55], [1.18, 1.38], [-.98, 1.38]].reverse().forEach((p, i) => i ? win.lineTo(...p) : win.moveTo(...p)); win.closePath(); fr.holes.push(win);
  mesh(L.ext(fr, .92, .13, 5), steel, g);
  both(g, h => {
    // gold scrollwork
    const sp = (cx, cy, r, d) => { const p = []; for (let i = 0; i <= 26; i++) { const t = i / 26, a = d * t * TAU * 1.4; p.push([cx + Math.cos(a) * r * (1 - t * .85), cy + Math.sin(a) * r * (1 - t * .85), .47]); } return L.tube(p, .028, false, 60); };
    mesh(sp(-1.42, .35, .32, 1), gold, h); mesh(sp(-1.45, -.45, .3, -1), gold, h); mesh(sp(1.5, .1, .19, 1), gold, h);
    for (const [x, y] of [[-1.35, 1.12], [1.5, 1.2], [1.4, -.55], [-.3, -.76]]) mesh(L.cylZ(.1, .1, .08), gold, h, x, y, .47);
    mesh(L.tube([[-.85, 1.55, .46], [0, 1.6, .46], [1.3, 1.6, .46]], .03), neon, h, 0, 0, 0, false);
  });
  // cylinder: 6 chambers, axis x
  const drum = new THREE.Group(); drum.position.set(.1, .42, 0); g.add(drum);
  mesh(AX(L.ext(L.sixShape(1.0, .24, .62), 2.0, .07)), blue, drum);
  mesh(L.cylX(.16, .16, 2.12), gold, drum);
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 2 + i * TAU / 6, y = Math.sin(a) * .62, z = -Math.cos(a) * .62;
    mesh(L.cylX(.23, .23, 1.9), metal('#ffcf66', .22), drum, -.06, y, z); mesh(new THREE.SphereGeometry(.21, 20, 14), metal('#ff8a55', .22), drum, .86, y, z);
    const b = a + TAU / 12, bar = mesh(L.rbox(1.1, .05, .1, .02), neon, drum, -.1, Math.sin(b) * .905, -Math.cos(b) * .905, false); bar.rotation.x = -(b - Math.PI / 2) ;
  }
  // hammer
  const ham = new THREE.Group(); ham.position.set(-1.55, .75, 0); g.add(ham);
  mesh(L.ext(L.smooth([[-.2, -.2], [.2, -.2], [.3, .5], [.42, .85], [.2, 1.05], [-.15, .95], [-.75, 1.15], [-.85, .98], [-.35, .65], [-.2, .3]]), .3, .07), gold, ham);
  // trigger and guard
  mesh(L.tube([[1.0, -.85], [1.05, -1.5], [.65, -1.98], [-.1, -2.08], [-.75, -1.75], [-.9, -1.05]], .13), steel, g);
  const trig = new THREE.Group(); trig.position.set(-.05, -.85, 0); g.add(trig);
  mesh(L.ext(L.smooth([[-.14, .05], [.14, .05], [.12, -.4], [.3, -.85], [.16, -.88], [-.06, -.5]]), .22, .06), gold, trig);
  // grip
  mesh(L.ext(L.smooth([[-2.15, .1], [-1.35, -.95], [-1.4, -1.6], [-1.85, -2.6], [-2.1, -3.6], [-2.6, -3.95], [-3.35, -3.7], [-3.5, -3.2], [-3.05, -2.2], [-2.75, -1.1], [-2.6, -.3]], 100), 1.02, .28, 7), red, g);
  mesh(L.ext(L.smooth([[-2.02, -3.45], [-2.55, -3.85], [-3.3, -3.62], [-3.5, -3.3], [-3.62, -3.7], [-3.4, -4.0], [-2.55, -4.18], [-2.0, -3.85]], 60), .9, .12), gold, g);
  both(g, h => { mesh(L.cylZ(.33, .33, .08), gold, h, -2.35, -1.75, .52); const st = []; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + Math.PI / 2, r = i % 2 ? .11 : .25; st.push([Math.cos(a) * r, Math.sin(a) * r]); } mesh(L.ext(L.poly(st), .06, .015), red, h, -2.35, -1.75, .59); });
  g.position.set(-.9, .2, 0); const root = new THREE.Group(); root.add(g);
  return { root, drum, ham, trig, muzzle: new THREE.Vector3(5.8, .95, 0) };
}

export const PORT = { x: -.6, y: .48, z: .53, w: 1.6, h: .7 };
export function shotgun() {
  const g = new THREE.Group();
  const steel = metal('#4a3a78', .2), dark = metal('#262040', .28), chrome = metal('#dfe6ff', .12), pink = lacquer('#ff2a86', .2), neon = glow('#ff3d9a', 2.6), cy = glow('#28f0ff', 2.2);
  mesh(L.cylX(.36, .36, 6.2), steel, g, 3.2, .62, 0); mesh(L.cylX(.44, .44, .5), chrome, g, 6.1, .62, 0); mesh(L.cylX(.27, .27, .06), new THREE.MeshBasicMaterial({ color: '#050308' }), g, 6.36, .62, 0);
  mesh(L.cylX(.32, .32, 5.0), dark, g, 2.6, -.1, 0); mesh(L.cylX(.37, .3, .4), chrome, g, 5.2, -.1, 0);
  mesh(L.rbox(.3, 1.2, .5, .1), chrome, g, 4.7, .27, 0);
  mesh(L.rbox(5.6, .08, .16, .03), neon, g, 3.2, 1.02, 0, false);
  mesh(L.ext(L.smooth([[-2.4, .9], [-1.6, 1.12], [.5, 1.1], [.75, .8], [.75, -.4], [.4, -.62], [-1.6, -.7], [-2.4, -.4]], 90), .95, .16), steel, g);
  const bolts = [];
  both(g, h => {
    const slot = (w, hh, r) => { const p = new THREE.Shape(), x = w / 2, y = hh / 2; p.moveTo(-x + r, -y); p.lineTo(x - r, -y); p.absarc(x - r, -y + r, r, -Math.PI / 2, 0); p.lineTo(x, y - r); p.absarc(x - r, y - r, r, 0, Math.PI / 2); p.lineTo(-x + r, y); p.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); p.lineTo(-x, -y + r); p.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5); return p; };
    const f = slot(1.86, .92, .24); f.holes.push(new THREE.Path(slot(PORT.w, PORT.h, .17).getPoints(8).reverse())); mesh(L.ext(f, .16, .04), chrome, h, PORT.x, PORT.y, .53);
    mesh(new THREE.ShapeGeometry(slot(PORT.w, PORT.h, .17)), new THREE.MeshBasicMaterial({ color: '#0a0612' }), h, PORT.x, PORT.y, .485, false);
    const bolt = new THREE.Group(); h.add(bolt); bolts.push(bolt); mesh(L.rbox(PORT.w + .06, PORT.h + .04, .05, .02), steel, bolt, PORT.x, PORT.y, .515); for (let i = 0; i < 4; i++) mesh(L.rbox(.05, .4, .05, .02), chrome, bolt, PORT.x - .45 + i * .12, PORT.y, .55); mesh(L.cylZ(.09, .11, .3), chrome, bolt, PORT.x + .5, PORT.y, .68);
    for (let i = 0; i < 5; i++) { mesh(L.cyl(.13, .13, .62), pink, h, -1.75 + i * .34, -.3, .6); mesh(L.cyl(.14, .14, .2), metal('#ffcf66', .2), h, -1.75 + i * .34, -.58, .6); } 
    mesh(L.tube([[-2.2, .84, .47], [-1.6, 1.0, .46], [.5, 1.0, .46]], .035), cy, h, 0, 0, 0, false); });
  const pump = new THREE.Group(); g.add(pump); mesh(L.cylX(.58, .58, 1.9), pink, pump, 2.6, -.1, 0);
  for (let i = 0; i < 7; i++) mesh(new THREE.TorusGeometry(.58, .07, 12, 40).rotateY(Math.PI / 2), pink, pump, 1.85 + i * .25, -.1, 0);
  mesh(L.tube([[.3, -.6], [.3, -1.2], [-.3, -1.42], [-.95, -1.2], [-1.05, -.6]], .1), steel, g);
  mesh(L.ext(L.smooth([[-.3, -.5], [-.1, -.5], [-.14, -.85], [0, -1.12], [-.22, -1.0]]), .18, .04), chrome, g);
  mesh(L.ext(L.smooth([[-2.2, .8], [-2.1, -.55], [-2.7, -1.0], [-3.6, -.95], [-6.0, -1.75], [-6.15, -.2], [-6.05, .35], [-3.6, .45], [-2.8, .7]], 100), .8, .24, 6), pink, g);
  mesh(L.ext(L.poly([[-6.4, .4], [-6.0, .42], [-6.1, -1.8], [-6.5, -1.85]]), .74, .1), chrome, g);
  const root = new THREE.Group(); root.add(g); return { root, pump, bolts };
}

export function smg() {
  const g = new THREE.Group();
  const steel = metal('#5d7f86', .22), dark = metal('#233a40', .3), brassy = metal('#ffb545', .2), org = lacquer('#ff6a1a', .22), neon = glow('#ffb02e', 2.6), red = glow('#ff3020', 2.4);
  mesh(L.ext(L.smooth([[-2.6, .75], [-2.3, 1.0], [1.7, 1.0], [2.0, .8], [2.0, .1], [1.7, -.15], [-2.3, -.2], [-2.6, .1]], 90), .95, .14), steel, g);
  mesh(L.cylX(.44, .44, 2.3), dark, g, 3.0, .45, 0); for (let i = 0; i < 4; i++) for (let k = 0; k < 6; k++) { const a = k * TAU / 6; const v = mesh(L.rbox(.3, .06, .15, .03), neon, g, 2.3 + i * .46, .45 + Math.sin(a) * .43, Math.cos(a) * .43, false); v.rotation.x = -a + Math.PI / 2; }
  mesh(L.cylX(.3, .3, .5), steel, g, 4.3, .45, 0); mesh(L.cylX(.42, .36, .6), brassy, g, 4.75, .45, 0); mesh(L.cylX(.22, .22, .06), new THREE.MeshBasicMaterial({ color: '#040606' }), g, 5.04, .45, 0);
  const drum = new THREE.Group(); drum.position.set(.95, -1.25, 0); g.add(drum); mesh(L.cylZ(1.02, 1.02, 1.0, 56), org, drum); for (const q of [-1, 1]) { mesh(new THREE.TorusGeometry(.86, .07, 12, 56), brassy, drum, 0, 0, q * .5); mesh(L.cylZ(.28, .28, .12), brassy, drum, 0, 0, q * .53); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; mesh(new THREE.SphereGeometry(.1, 14, 10), brassy, drum, Math.cos(a) * .57, Math.sin(a) * .57, q * .5); } }
  mesh(L.rbox(.9, .5, .7, .08), dark, g, .95, -.25, 0);
  mesh(L.ext(L.smooth([[-1.7, -.1], [-.85, -.1], [-1.0, -.9], [-1.25, -1.9], [-1.95, -1.85], [-1.95, -1.0]]), .72, .18, 6), org, g);
  mesh(L.tube([[-.9, -.3], [-.75, -.95], [-.3, -1.0], [-.1, -.3]], .08), steel, g); mesh(L.ext(L.smooth([[-.6, -.15], [-.42, -.15], [-.4, -.5], [-.28, -.75], [-.46, -.68]]), .16, .04), brassy, g);
  mesh(L.ext(L.smooth([[2.5, .1], [3.15, .1], [3.05, -1.2], [2.6, -1.25]]), .6, .16, 5), org, g);
  mesh(L.tube([[-2.4, .7], [-3.6, .75], [-5.0, .7], [-5.3, .2], [-5.2, -1.2], [-4.9, -1.35], [-4.6, -.6], [-3.6, -.1], [-2.5, .1]], .12), steel, g); mesh(L.rbox(.35, 1.9, .7, .15), org, g, -5.3, -.35, 0);
  mesh(L.rbox(3.4, .14, .4, .05), dark, g, -.3, 1.08, 0); mesh(L.rbox(.7, .5, .5, .1), dark, g, -.6, 1.35, 0); mesh(L.cylX(.17, .17, .74), red, g, -.6, 1.4, 0, false);
  const bolt = mesh(L.cylZ(.1, .1, 1.5), brassy, g, .4, .62, 0);
  both(g, h => { mesh(L.tube([[-2.3, .8, .47], [-.5, .84, .48], [1.7, .8, .47]], .035), neon, h, 0, 0, 0, false); mesh(L.rbox(1.1, .3, .06, .06), dark, h, .7, .5, .47); });
  const root = new THREE.Group(); root.add(g); return { root, drum, bolt };
}
