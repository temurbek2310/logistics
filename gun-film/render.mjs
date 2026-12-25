// node render.mjs [--w 720] [--fps 30] [--jobs 3] [--beats 1,2,3 (stills)] [--n 8] [--out frames]
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const a = Object.fromEntries(process.argv.slice(2).join(' ').split('--').filter(Boolean).map(s => s.trim().split(' ')));
const w = +(a.w || 720), fps = +(a.fps || 30), jobs = +(a.jobs || 3), out = a.out || 'frames', root = import.meta.dirname; fs.mkdirSync(out, { recursive: true });
const mime = { '.js': 'text/javascript', '.html': 'text/html' };
const srv = http.createServer((q, r) => { const f = path.join(root, path.normalize(new URL(q.url, 'http://x').pathname)); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0, '127.0.0.1');
await new Promise(r => srv.on('listening', r));
const total = Math.round(30 * 60 / 140 * fps), list = a.beats ? a.beats.split(',').map(b => Math.round(+b * 60 / 140 * fps)) : [...Array(total).keys()].filter(f => !fs.existsSync(`${out}/${String(f).padStart(5, '0')}.png`));
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); let done = 0; const t0 = Date.now();
await Promise.all([...Array(Math.min(jobs, list.length))].map(async () => {
  const p = await browser.newPage({ viewport: { width: w, height: w * 1.25 } }); p.on('console', m => m.type() === 'error' && console.log(m.text().slice(0, 600))); p.on('pageerror', e => console.log('ERR', e.stack));
  await p.goto(`http://127.0.0.1:${srv.address().port}/index.html?w=${w}`); await p.waitForFunction('window.ready', null, { timeout: 180000 });
  while (list.length) { const f = list.shift(); const n = a.n ? +a.n : await p.evaluate(([f, fps]) => Math.min(20, Math.max(6, Math.round(4 + window.speed(f, fps) * 2.2))), [f, fps]);
    const d = await p.evaluate(([f, fps, n]) => window.frame(f, fps, n), [f, fps, n]); fs.writeFileSync(`${out}/${String(f).padStart(5, '0')}.png`, Buffer.from(d.split(',')[1], 'base64')); done++; if (done % 20 === 0 || a.beats) console.log(f, 'n', n, ((Date.now() - t0) / done | 0) + ' ms/frame'); }
}));
await browser.close(); srv.close();
