import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { TexturePass } from 'three/addons/postprocessing/TexturePass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import * as L from './lib.js';
import * as W0 from './cylinder.js'; import * as W1 from './western.js'; import * as W2 from './arcade.js';
const { V } = L, q = new URLSearchParams(location.search), W = +(q.get('w') || 720), H = W * 1.25;
export const BPM = 140, BEATS = 18;
const R = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); R.setSize(W, H); document.body.append(R.domElement);
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.NoToneMapping;
const fonts = { rye: await L.font('./node_modules/@fontsource/rye/files/rye-latin-400-normal.woff'), bungee: await L.font('./node_modules/@fontsource/bungee/files/bungee-latin-400-normal.woff') };
/* Each world has its own units. toLocal maps the one global camera path into it,
   so the next world really sits, small and complete, in the opening of the one before. */
const A = V(0, 4, 34);
const worlds = [
  { ...W0.build(R), loc: p => p.clone().sub(A).divideScalar(4), gate: A.z },
  { ...W1.build(R, fonts), loc: p => p.clone(), gate: W1.HOLE.z },
  { ...W2.build(R, fonts), loc: p => p.clone().sub(W1.HOLE).multiplyScalar(3).add(V(0, 4.4, 26)), gate: -1e9 },
];
const sp = L.spline;
const cz = sp([[0, 92], [1.5, 88], [3, 82], [3.5, 74], [4.3, 36], [5.2, 19.5], [6, 17.6], [8.8, 16], [9.7, 11.5], [10.25, 11], [10.75, 5], [11, -3.5], [11.3, -9.5], [11.6, -19.5], [11.8, -28.5], [12.05, -37.5], [12.8, -42], [13.3, -45.5], [13.9, -51.5], [14.6, -53.3], [18, -53.9]]);
const cx = sp([[0, 0], [4.3, 0], [5.3, -1.6], [8.7, 1.6], [9.7, 2.5], [10.3, 2.4], [11.0, 1.3], [12, .8], [12.9, .3], [13.6, 0], [14.6, .15], [18, -.18]]);
const cy = sp([[0, -4.8], [3, -4.4], [3.9, 3.6], [4.3, 4], [5.3, 3.6], [8.7, 4.0], [9.7, 6.6], [10.4, 7.0], [11.4, 7.5], [12.1, 6.7], [13.4, 7], [14, 7], [18, 7.05]]);
// look-at target
const tx = sp([[0, 0], [8.7, 0], [18, 0]]), ty = sp([[0, -4.8], [2.9, -4.4], [3.5, 3], [4.1, 4], [5.3, 3.3], [8.7, 3.3], [9.7, 5.6], [10.6, 6], [11.6, 7], [18, 7]]);
const tz = sp([[0, 40], [3, 38], [4, 10], [5, 0], [8.7, 0], [9.7, -26], [11, -46], [12, -52], [13, -70], [18, -75]]);
const roll = b => L.key(b, [[0, -.05], [2.9, .05], [4.0, -.22], [5.3, .04], [8.8, -.03], [9.7, .05], [11.0, -.1], [12, .03], [13.4, .2], [14.6, -.03], [18, .03]]);
const fov = b => L.key(b, [[0, 42], [3.2, 42], [4.1, 62], [5.3, 44], [9, 44], [9.7, 48], [11.4, 60], [12.1, 46], [12.8, 46], [13.6, 64], [14.7, 44], [18, 42]]);
const shake = b => { let k = 0; for (const [t, a] of [[3.05, .012], [10, .035], [12, .03], [15.22, .008], [15.68, .012]]) if (b > t) k += a * Math.exp(-(b - t) * 4.5); return k; };
const type = { type: THREE.HalfFloatType, samples: 0 };
const rt = worlds.map(() => new THREE.WebGLRenderTarget(W, H, { ...type })), acc = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, depthBuffer: false });
worlds.forEach((w, i) => { if (w.portal) { w.portal.material.uniforms.t.value = rt[i + 1].texture; w.portal.material.uniforms.res.value.set(W, H); } });
const cam = worlds.map(() => new THREE.PerspectiveCamera(44, W / H, .02, 700));
const addQ = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: { value: null }, k: { value: 1 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;uniform sampler2D t;uniform float k;void main(){gl_FragColor=vec4(min(texture2D(t,u).rgb,vec3(24.))*k,1.);}', blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, depthTest: false, depthWrite: false, transparent: true }));
const comp = new EffectComposer(R, new THREE.WebGLRenderTarget(W, H, { ...type })); comp.addPass(new TexturePass(acc.texture)); comp.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), .13, .55, 1.3));
const fin = new ShaderPass({ uniforms: { tDiffuse: { value: null }, seed: { value: 0 }, ca: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `varying vec2 u;uniform sampler2D tDiffuse;uniform float seed,ca;
  vec3 aces(vec3 x){mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+seed)*43758.5453);}
  void main(){vec2 d=u-.5;vec3 c=vec3(texture2D(tDiffuse,u+d*ca).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-d*ca).b);
  c=aces(c*.95);c*=1.-.42*smoothstep(.35,.85,length(d));c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
  c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.08);c+=(h(gl_FragCoord.xy)-.5)*.022;gl_FragColor=vec4(c,1.);}` }); comp.addPass(fin);

const halton = (i, b) => { let f = 1, r = 0; while (i) { f /= b; r += f * (i % b); i = i / b | 0; } return r; };
function sub(b, i) {
  const p = V(cx(b), cy(b), cz(b)), tg = V(tx(b), ty(b), tz(b)), k = shake(b); let first = 0; while (p.z < worlds[first].gate) first++;
  const m = new THREE.Matrix4().lookAt(p, tg, V(0, 1, 0)), Q = new THREE.Quaternion().setFromRotationMatrix(m);
  Q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(k * Math.sin(b * 41), k * Math.sin(b * 53 + 1), roll(b) + k * Math.sin(b * 37 + 2))));
  let last = first; worlds.forEach((w, n) => { const c = cam[n]; c.fov = fov(b); c.position.copy(w.loc(p)); c.quaternion.copy(Q); c.setViewOffset(W, H, halton(i + 1, 2) - .5, halton(i + 1, 3) - .5, W, H); c.updateProjectionMatrix(); c.updateMatrixWorld(); });
  worlds[first].update(b); while (worlds[last].portal?.visible) { last++; worlds[last].update(b); }
  for (let n = last; n >= first; n--) { const w = worlds[n];
    if (w.hud) { w.hud.visible = n === first; const c = cam[n], s = Math.tan(c.fov * Math.PI / 360) / Math.tan(22 * Math.PI / 180); w.hud.quaternion.copy(c.quaternion); w.hud.scale.setScalar(1); w.hud.position.set(0, 0, -3 / s).applyQuaternion(c.quaternion).add(c.position); w.hud.updateMatrixWorld(); }
    R.setRenderTarget(rt[n]); R.clear(); R.render(w.scene, cam[n]); }
  return rt[first].texture;
}
window.frame = (f, fps, n, shutter = .5) => {
  const bpf = BPM / 60 / fps; R.autoClear = false; R.setRenderTarget(acc); R.setClearColor(0, 1); R.clear(); addQ.material.uniforms.k.value = 1 / n; let b0 = f * bpf;
  for (let i = 0; i < n; i++) { const t = sub(b0 + (i / n) * shutter * bpf, i); R.setRenderTarget(acc); addQ.material.uniforms.t.value = t; addQ.render(R); }
  fin.uniforms.seed.value = f % 97; fin.uniforms.ca.value = .0015 + shake(b0) * .35; R.setRenderTarget(null); comp.render(); return R.domElement.toDataURL('image/png');
};
/* fast frames get more motion-blur samples */
window.speed = (f, fps) => { const b = f * BPM / 60 / fps, d = .01, near = b < 4.3 ? Math.max(3, (cz(b) - A.z)) : 14; return Math.abs(cz(b + d) - cz(b)) / d / near + (b > 1.5 && b < 3 ? 3 : 0) + (b > 9 && b < 9.7 ? 3 : 0) + (b>4.3&&b<5.8?2:0); };
window.ready = true;
