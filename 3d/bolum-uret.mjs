/** node 3d/bolum-uret.mjs <hareket.mjs> <bolum klasörü> [genişlik] [örnek] — her sahneyi ayrı üretir; hazır olanı atlar, sonra ses ve altyazıyla birleştirir. */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve, join } from 'node:path';
const [h, b, g = '1080', n = '12'] = process.argv.slice(2), { KESIM, FPS, SURE } = await import(pathToFileURL(resolve(h)).href), F = join(import.meta.dirname, '../../parcalar/ffmpeg-9.1/ffmpeg.exe');
const D = join(b, `sahneler-${g}`); mkdirSync(D, { recursive: true }); const L = [];
const kos = (c, a, o = {}) => { const r = spawnSync(c, a, { stdio: 'inherit', ...o }); if (r.status !== 0) { console.error('OLMADI', c, r.status); process.exit(1); } };
for (let i = 0; i < KESIM.length - 1; i++) {
  const a = Math.ceil(KESIM[i] * FPS - 1e-6), z = i === KESIM.length - 2 ? Math.round(SURE * FPS) : Math.ceil(KESIM[i + 1] * FPS - 1e-6), d = join(D, `s${String(i + 1).padStart(2, '0')}.mp4`); L.push(d);
  if (!existsSync(d)) { const y = d.replace('.mp4', '.yarim.mp4'); kos(process.execPath, [join(import.meta.dirname, 'uret.mjs'), 'video', h, y, g, n, `${a}-${z}`]); renameSync(y, d); } console.log('sahne', i + 1, a, z, 'hazır');
}
writeFileSync(join(D, 'liste.txt'), L.map((d) => `file '${resolve(d).replaceAll('\\', '/')}'`).join('\n'));
kos(F, ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', resolve(D, 'liste.txt'), '-i', 'ses.wav', '-vf', 'ass=altyazi.ass', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '48000', '-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', `bolum-${g}.mp4`], { cwd: b }); console.log('BİTTİ');
