/** node uret.mjs resim <çıktı.png> [genişlik] [örnek] [pozJSON]  |  node uret.mjs video <hareket.mjs> <çıktı.mp4> [genişlik] [örnek] [ilkKare-sonKare]  |  node uret.mjs serit <hareket.mjs> <klasör> [genişlik] [örnek] <saniye,saniye,...> */
import { readFile, writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '../../node_modules/playwright-core/index.mjs';
import { duzen } from './poz.mjs';
const B = import.meta.dirname, [is, ...a] = process.argv.slice(2), video = is === 'video' || is === 'serit';
const cikti = video ? a[1] : a[0], G = Number((video ? a[2] : a[1]) ?? 540), N = Number((video ? a[3] : a[2]) ?? 24), Y = Math.round(G * 16 / 9 / 2) * 2;
const t = await chromium.launch({ channel: 'msedge', headless: true, ignoreDefaultArgs: ['--disable-gpu', '--enable-unsafe-swiftshader'], args: ['--use-angle=vulkan', '--enable-features=Vulkan', '--enable-gpu', '--ignore-gpu-blocklist', '--force_high_performance_gpu'] });
try {
  const s = await t.newPage(); await s.goto(pathToFileURL(join(B, 'motor.html')).href); let z = Date.now();
  console.log(await s.evaluate(([f, w, h]) => window.kur(f, w, h), [await readFile(join(B, 'nuri.frag'), 'utf8'), G, Y]), 'hazırlık', Date.now() - z, 'ms'); z = Date.now();
  const kare = async (p, o) => Buffer.from(await s.evaluate(([d, n, k]) => window.ciz(d, n, k), [duzen(p), N, o]), 'base64');
  if (!video) { await writeFile(cikti, await kare(a[3] ? JSON.parse(a[3]) : {}, 0)); console.log('çizildi', Date.now() - z, 'ms'); }
  else if (is === 'serit') { const { poz } = await import(pathToFileURL(join(process.cwd(), a[0])).href); let i = 0; for (const x of a[4].split(',')) await writeFile(join(cikti, `s${String(i++).padStart(2, '0')}.png`), await kare(poz(Number(x)), i * 101)); console.log('çizildi', Date.now() - z, 'ms'); }
  else {
    const { SURE, FPS, poz } = await import(pathToFileURL(join(process.cwd(), a[0])).href), T = Math.round(SURE * FPS), [K0, K] = a[4] ? a[4].split('-').map(Number) : [0, T];
    const f = spawn(join(B, '../../parcalar/ffmpeg-9.1/ffmpeg.exe'), ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-', '-vf', 'hqdn3d=2.5:2:5:5', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', cikti], { stdio: ['pipe', 'inherit', 'inherit'] }), bitti = new Promise((r) => f.on('close', r));
    for (let i = K0; i < K; i++) { const b = await kare(poz(i / FPS), i * 101); if (!f.stdin.write(b)) await new Promise((r) => f.stdin.once('drain', r)); if (i % 12 === 0) console.log(`${i}/${K}`, Math.round((Date.now() - z) / (i - K0 + 1)), 'ms/kare'); }
    f.stdin.end(); console.log('bitti', await bitti);
  }
} finally { await t.close(); }
