/** 1. bölüm: Hayalet titreşim. Hareketler ses dosyasının sözcük zamanlarına (zaman.json) bağlıdır. */
import { readFileSync } from 'node:fs';
import { agizlar } from './agiz.mjs';
const Z = JSON.parse(readFileSync(new URL('../bolumler/01-hayalet-titresim/zaman.json', import.meta.url), 'utf8'));
export const FPS = 24, SURE = Z.sure;
const agizDizi = agizlar(Z, FPS), S = Z.satirlar, k = (i, j) => S[i].kelime[j].a;
const y = (t, a, b) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const yay = (t, a, s = 0.5) => { const x = (t - a) / s; return x <= 0 ? 0 : 1 - Math.exp(-5 * x) * Math.cos(9 * x); }; // hedefi biraz aşıp oturur
const ar = (a, b, q) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * q) : a + (b - a) * q);
const ek = (a, ...b) => a.map((v, i) => v + b.reduce((x, c) => x + c[i], 0));
const kirp = (t, ...an) => Math.max(...an.map((a) => Math.max(0, 1 - Math.abs(t - a) / 0.11)));
const darbe = (t, a, b, s = 0.25) => y(t, a, a + s) * (1 - y(t, b - s, b));
const dirsek = (O, H, l1, l2, ip) => { // omuz ile el arasına dirseği yerleştirir
  const v = H.map((x, i) => x - O[i]); let d = Math.hypot(...v); const m = l1 + l2 - 0.01, e = d > m ? O.map((o, i) => o + v[i] * m / d) : H; d = Math.min(d, m);
  const u = v.map((x) => x / Math.hypot(...v)), a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)), s = ip.reduce((x, c, i) => x + c * u[i], 0), p = ip.map((c, i) => c - u[i] * s), n = Math.hypot(...p);
  return [O.map((o, i) => o + u[i] * a + p[i] / n * h), e];
};
// kesim anları: sözden hemen önce
const C = [0, S[1].a - 0.14, S[2].a - 0.1, S[3].a - 0.16, S[4].a - 0.16, S[5].a - 0.17, S[6].a - 0.19, S[7].a - 0.2, S[8].a - 0.36, S[9].a - 0.2, S[10].a - 0.2, SURE];
export const KESIM = C;
const M = [1.2, 0, 0, -0.12]; // misafirin yeri
export function poz(t) {
  const c = Math.max(0, C.findIndex((x, i) => t < C[i + 1])), T0 = C[c], T1 = C[c + 1], q = (t - T0) / (T1 - T0), n = Math.sin(t * 2.3), n2 = Math.sin(t * 1.7 + 1);
  const f = Math.min(agizDizi.length - 1, Math.round(t * FPS)), ag = agizDizi[f], vur = ag * 0.5 + 0.5 * (agizDizi[Math.max(0, f - 3)] ?? 0);
  let N = { bas: [0, 0, 0], don: [0, 0, 0], bakis: [0.08, -0.06], kapak: 0.1, kas: 0, sag: [-0.42, 1.18, 0.2], ysag: [0.1, -1, 0.15], sol: [0.47, 1.14, 0.16], ysol: [-0.35, -1, 0.1], ip: [[-1, -0.35, -0.5], [1, -0.35, -0.5]], kok: [-0.12, 0, 0, 0], agiz: Math.min(0.85, ag * 1.05), dudak: 1 - ag * 0.35, zip: 0 };
  let G = { don: [0, 0, 0], bakis: [0, 0], kapak: 0.35, agiz: 0, kas: 0, sag: [-0.42, 1.02, 0.12], ysag: [0.1, -1, 0.1], sol: [0.44, 1.02, 0.12], ysol: [-0.1, -1, 0.1], yer: M };
  let tel = [0, -9, 0], td = [2.75, -0.35, -0.12], isik = 0, kutu = [0, 0, 0, -1], hay = [0, 0, 0, 0], kam, hedef, odak = null, bul = 0.05, mer = 1.62, sars = 0;
  const elTel = (g) => { const o = g ? G : N, w = g ? M : N.kok; return [w[0] + o.sag[0] + 0.09, w[1] + o.sag[1] + 0.12, w[2] + o.sag[2] + 0.03]; };
  const tit = (a, b) => (t > a && t < b ? Math.sin(t * 95) : 0);
  if (c === 0) { // cepteki elde titreyen telefon; yüz henüz görünmez
    const z = tit(0.12, 0.54) || tit(0.7, 1.12), kal = y(t, k(0, 2) - 0.1, k(0, 2) + 0.4);
    G.sag = ek(ar([-0.40, 1.08, 0.36], [-0.30, 1.52, 0.46], kal), [z * 0.012, z * 0.006, 0]); G.ysag = ar([0.3, 0.55, 0.5], [0.3, 0.9, 0.3], kal); tel = ek(elTel(1), [0, 0.10 * kal, 0.075 * kal]); td = [2.6 + z * 0.05 - kal * 2.2, -0.3, -0.15 + z * 0.07]; isik = (z ? 0.6 : 0) + y(t, 1.3, 1.5) * 0;
    kam = ek(ar([0.72, 1.4, 1.95], [0.94, 1.78, 2.05], kal), [z * 0.012, 0, 0]); hedef = ar([0.93, 1.2, 0.35], [1.0, 1.62, 0.4], kal); odak = tel; bul = 0.03; N.kok = [-1.2, 0, -0.6, 0];
  } else if (c === 1) { // Nuri gülünç bir ciddiyetle takdim eder
    const g = yay(t, k(1, 3) - 0.2, 0.55); N.don = [0.05 + 0.32 * g, 0.02 + vur * 0.05, 0.06 - 0.1 * g]; N.bakis = ar([0.05, -0.02], [0.3, -0.05], g); N.kas = 0.02 + g * 0.03; N.kapak = 0.18;
    N.sol = ar([0.47, 1.14, 0.16], [0.80, 1.82, 0.36], g); N.ysol = ar([-0.35, -1, 0.1], [0.9, 0.25, 0.3], g); N.ip[1] = [0.3, -1, -0.3];
    kam = ar([0.0, 2.15, 6.3], [0.42, 2.2, 5.5], y(t, T0, T1)); hedef = ar([-0.1, 1.95, 0], [0.38, 2.0, 0], y(t, k(1, 3), T1)); G.sag = [-0.30, 1.52, 0.46]; G.ysag = [0.3, 0.9, 0.3]; tel = elTel(1); G.don = [-0.1, 0.4, 0]; G.bakis = [-0.2, -0.45]; G.yer = [1.62, 0, -0.1, -0.1]; tel = ek(tel, [0.42, 0, -0.1]);
  } else if (c === 2) { // kamera misafirin yüzüne atılır
    const h = 1 - Math.pow(1 - Math.min(1, (t - T0) / 0.5), 3), s = yay(t, k(2, 2) - 0.05, 0.4); G.don = [-0.05, 0.32 - 0.36 * s, 0.05]; G.bakis = ar([-0.1, -0.45], [0, 0.0], s); G.kapak = 0.35 + 0.62 * s; G.kas = 0.05 * s; G.agiz = 0.45 * s;
    kam = ar([0.7, 2.25, 5.2], [1.22, 2.55, 2.55 - 0.25 * q], h); hedef = ar([0.7, 2.0, 0], [1.2, 2.46, 0], h); odak = [1.2, 2.5, 0.3]; G.sag = [-0.30, 1.42, 0.46]; G.ysag = [0.3, 0.9, 0.3]; tel = elTel(1);
  } else if (c === 3) { // misafir ekrandan kopmaz, Nuri yan gözle bakar
    const g = y(t, k(3, 3) - 0.15, k(3, 3) + 0.3), z = Math.sin(t * 9) * 0.006; G.sag = [-0.24, 1.74 + z, 0.50]; G.ysag = [0.3, 0.9, 0.3]; tel = elTel(1); td = [2.9, -0.35, -0.1]; G.don = [-0.12, 0.36 + 0.02 * n, 0.03 * n2]; G.bakis = [-0.18 + 0.12 * Math.sin(t * 3), -0.4]; G.kapak = 0.28; G.sol = [0.05, 1.62, 0.55]; G.ysol = [-0.7, 0.6, 0.2];
    N.don = [0.12 + 0.42 * g, vur * 0.05, 0.05 - 0.08 * g]; N.bakis = ar([0.02, 0], [0.42, -0.18], g); N.kas = g * 0.035; N.kapak = 0.12 - g * 0.05; N.sol = [0.22, 1.62, 0.42]; N.ysol = [-0.9, 0.15, 0.1]; N.sag = [-0.18, 1.52, 0.46]; N.ysag = [0.9, 0.15, 0.1];
    kam = ar([0.62, 2.1, 6.7], [0.68, 2.25, 5.7], y(t, T0, T1)); hedef = [0.52, 1.98, 0]; odak = [0.4, 2.6, 0.4];
  } else if (c === 4) { // alır, evirir, çevirir
    const a = yay(t, k(4, 0) - 0.05, 0.5), e = y(t, k(4, 1), k(4, 1) + 0.4), v = y(t, k(4, 2), k(4, 2) + 0.42), b = y(t, k(4, 4) - 0.1, k(4, 4) + 0.25);
    N.sag = ar(ar([-0.42, 1.3, 0.3], [-0.2, 2.02, 0.62], a), [-0.40, 1.86, 0.52], b); N.ysag = ar([0.2, 0.6, 0.5], [0.25, 0.95, 0.2], a); tel = elTel(0); td = [2.9 + e * 3.14, -0.25 + v * 3.14 * 2, -0.1 + e * 0.5 - v * 0.5];
    N.don = [-0.12 + 0.16 * e - 0.2 * v + 0.26 * b, 0.16 * (1 - b) + vur * 0.05, 0.14 * (e - v) + 0.08]; N.bakis = ar([-0.1, -0.35], [0.05, 0], b); N.kapak = 0.2 + 0.2 * (1 - b) - 0.12 * b; N.kas = 0.02 + 0.03 * e * (1 - v) + 0.03 * b; N.sol = ar([0.47, 1.14, 0.16], [0.66, 1.72, 0.4], yay(t, k(4, 4) - 0.1, 0.5)); N.ysol = ar([-0.35, -1, 0.1], [0.5, 0.8, 0.3], b);
    kam = ar([0.15, 2.3, 4.0], [0.3, 2.4, 4.5], b); hedef = ar([-0.15, 2.28, 0.1], [-0.1, 2.2, 0], b); odak = ar([-0.2, 2.1, 0.6], [-0.1, 2.75, 0.4], b); G.yer = [2.4, 0, -0.4, 0];
  } else if (c === 5) { // hayalet telefondan çıkar
    const h = y(t, k(5, 4) - 0.1, k(5, 4) + 0.75), s = yay(t, k(5, 4) + 0.1, 0.5); N.sag = [-0.52, 1.62, 0.52]; N.ysag = [0.2, 0.9, 0.35]; tel = ek(elTel(0), [0, 0.05, 0.075]); td = [0.15, -0.5, 0.05]; isik = 0.6 * darbe(t, k(5, 4) - 0.3, T1 + 1);
    hay = [tel[0] - 0.12 + 0.05 * Math.sin(t * 4), tel[1] + 0.05 + h * 0.62 + 0.04 * Math.sin(t * 5), tel[2] - 0.05, 0.9 * h]; N.don = [0.1 - 0.42 * s, 0.05 - 0.08 * s, 0.08 + 0.05 * s]; N.bakis = ar([0.05, 0], [-0.42, 0.02], s); N.kapak = 0.1 + 0.45 * s; N.kas = 0.05 * s;
    kam = ar([0.25, 1.95, 4.5], [-0.05, 2.45, 5.2], y(t, k(5, 3), T1)); hedef = ar([-0.4, 1.9, 0.2], [-0.36, 2.25, 0], y(t, k(5, 3), T1)); G.yer = [2.6, 0, -0.4, 0];
  } else if (c === 6) { // hayalet misafirin çevresinde döner, misafir donup kalır
    const g = y(t, k(6, 4) - 0.2, k(6, 4) + 0.6), a = t * 2.1 - 30, s = yay(t, k(6, 6), 0.45); hay = [1.2 + 0.62 * Math.cos(a), 2.25 + 0.12 * Math.sin(t * 5), 0.25 + 0.5 * Math.sin(a), 0.72];
    N.don = [0.42, vur * 0.07, -0.02 + 0.03 * n]; N.bakis = [0.35, -0.12]; N.kas = 0.02 + vur * 0.03; N.sag = [-0.30, 1.72 + vur * 0.1, 0.5]; N.ysag = [0.3, 0.8, 0.4]; N.sol = [0.52, 1.80 + vur * 0.14, 0.5]; N.ysol = [0.5, 0.75, 0.35];
    G.don = [-0.3 + 0.32 * s, 0.0, 0.05 * n2]; G.bakis = ar([-0.3, 0.05], [0.42 * Math.cos(a), 0.02], s); G.kapak = 0.5 + 0.45 * s; G.kas = 0.045 * s; G.agiz = 0.12 + 0.25 * s; G.sag = ar([-0.42, 1.02, 0.12], [-0.33, 1.12, 0.30], s); G.sol = ar([0.44, 1.02, 0.12], [0.33, 1.12, 0.30], s);
    kam = ar([0.4, 2.2, 6.2], [1.05, 2.4, 4.0], g); hedef = ar([0.55, 2.0, 0], [1.1, 2.2, 0], g); odak = ar([0.4, 2.6, 0.4], [1.2, 2.5, 0.3], g);
  } else if (c === 7) { // telefon da hayalet de kutuya girer
    const i = y(t, k(7, 1) - 0.1, k(7, 2) + 0.3), p = y(t, k(7, 4) - 0.1, k(7, 4) + 0.28), dal = y(t, k(7, 2) + 0.1, k(7, 3) + 0.1); kutu = [-0.12, 1.02, 0.95, 1 - 0.99 * p];
    N.sag = ar([-0.3, 1.95, 0.72], [-0.18, 1.5, 0.92], i); N.sag = ar(N.sag, [-0.42, 1.42, 0.84], y(t, k(7, 3) - 0.1, k(7, 4))); N.ysag = ar([0.25, 0.8, 0.4], [0.3, -0.9, 0.3], i); const dus = Math.pow(y(t, k(7, 2), k(7, 2) + 0.28), 2); tel = ar(ek(elTel(0), [0, -0.12 * i, 0]), [-0.1, 0.94, 0.95], dus); td = [0.2 + i * 0.4, -0.4 + i * 0.3, 0.1 + dus * 0.3];
    N.sol = ar([0.42, 1.35, 0.7], [0.2, 1.38, 0.9], p); N.ysol = [-0.6, -0.6, 0.2]; N.sag = ar(N.sag, [-0.42, 1.38, 0.9], p); N.don = [0.02, 0.3 - 0.1 * p, 0.05]; N.bakis = [0, -0.4]; N.kapak = 0.22; hay = ar([0.45, 1.55, 0.95, 0.6], [-0.12, 0.98, 0.95, 0.03], dal); if (dal > 0.97) hay[3] = 0; sars = p > 0.9 ? Math.exp(-(t - k(7, 4) - 0.25) * 9) * 0.03 : 0;
    kam = ar([0.3, 2.8, 5.3], [0.12, 2.65, 4.9], y(t, T0, T1)); hedef = [-0.1, 1.86 + sars, 0.3]; odak = [-0.1, 1.6, 0.7]; G.yer = [2.6, 0, -0.4, 0]; mer = 1.55;
  } else if (c === 8) { // kendi cebi titrer: sıçrar
    const z = tit(T0, T0 + 0.42) || tit(T0 + 0.58, T0 + 1.0), s = yay(t, T0 + 0.06, 0.4); N.zip = 0.16 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - T0 - 0.04) / 0.32))); N.don = [0.05, -0.08 + vur * 0.05, 0.05 + z * 0.012]; N.kapak = 0.1 + 0.75 * s; N.kas = 0.065 * s; const b = y(t, k(8, 3), k(8, 3) + 0.35); N.bakis = ar([0.02, 0.02], [-0.25, -0.5], b); N.sag = [-0.62 - 0.1 * s, 1.5 + 0.2 * s - 0.35 * b, 0.35]; N.ysag = [-0.3, 0.8, 0.4]; N.sol = [0.64 + 0.1 * s, 1.5 + 0.2 * s, 0.35]; N.ysol = [0.3, 0.8, 0.4]; N.dudak = 0.3;
    kam = [0.1 + z * 0.01, 2.6, 3.85 - 0.45 * q]; hedef = [-0.1, 2.42, 0]; G.yer = [2.6, 0, -0.4, 0];
  } else if (c === 9) { // bakar, kimse yok; hayalet omzunun üstünden bakar
    const a = yay(t, T0 - 0.05, 0.4), o = darbe(t, k(9, 2) + 0.1, T1 + 0.4, 0.3), h = yay(t, k(9, 1) - 0.1, 0.6); N.sag = ar([-0.5, 1.4, 0.4], [-0.36, 1.86, 0.54], a); N.ysag = [0.3, 0.9, 0.25]; tel = elTel(0); N.don = [-0.24 + 0.3 * o, 0.24 - 0.14 * o, 0.0 + 0.1 * o]; N.bakis = ar([-0.2, -0.5], [0.05, -0.1], o); N.kapak = 0.12 - 0.05 * o; N.kas = 0.02 * o; N.bas = [0, -0.03 * o, 0]; N.sol = ar([0.47, 1.14, 0.16], [0.68, 1.62, 0.4], o); N.ysol = ar([-0.35, -1, 0.1], [0.5, 0.8, 0.3], o);
    hay = [0.68, 1.25 + 0.95 * h + 0.03 * Math.sin(t * 5), -0.35, 0.8]; kam = ar([0.25, 2.4, 4.3], [0.4, 2.35, 5.1], y(t, T0, T1)); hedef = ar([-0.1, 2.3, 0], [0.05, 2.15, 0], y(t, T0, T1)); G.yer = [2.8, 0, -0.4, 0];
  } else { // izleyiciye döner; sonunda telefon gerçekten titrer
    const g = yay(t, k(10, 4) - 0.1, 0.5), r = y(t, k(10, 7) - 0.1, k(10, 7) + 0.4), z = tit(k(10, 11) + 0.1, k(10, 11) + 0.52) || tit(k(10, 11) + 0.68, SURE), son = y(t, k(10, 11), k(10, 11) + 0.25);
    N.don = [0.14 + 0.03 * n - 0.1 * r, 0.02 + vur * 0.06 - 0.05 * son, 0.08 + 0.03 * n2]; N.bakis = ar([0.03, -0.02], [-0.05, 0.0], r); N.kapak = 0.14 + 0.22 * son; N.kas = 0.025 * g + 0.03 * son; N.sol = ar(ar([0.47, 1.14, 0.16], [0.78, 2.02, 0.62], g), [0.47, 1.14, 0.16], r); N.ysol = ar(ar([-0.35, -1, 0.1], [0.35, 0.9, 0.35], g), [-0.35, -1, 0.1], r); N.dudak = 1 - ag * 0.35 - 1.5 * son;
    N.sag = ek(ar([-0.42, 1.34, 0.36], [-0.44, 2.0, 0.74], r), [z * 0.012, z * 0.008, 0]); N.ysag = ar([0.2, 0.7, 0.4], [0.2, 0.95, 0.25], r); tel = ek(elTel(0), [0, 0.07 * r, 0.08 * r]); td = [2.75 - 2.65 * r + z * 0.05, -0.35 + 0.3 * r, -0.12 + z * 0.07]; isik = son;
    kam = ar([0.3, 2.25, 5.4], [0.05, 2.45, 3.9], y(t, T0, T1)); hedef = ar([-0.08, 2.1, 0], [-0.18, 2.3, 0], y(t, T0, T1)); hay = [0.75, 2.15 + 0.05 * Math.sin(t * 4), -0.4, 0.8 * (1 - y(t, k(10, 11), k(10, 11) + 0.35))]; G.yer = [2.8, 0, -0.4, 0];
  }
  const kap = kirp(t, 3.4, 4.75, 7.5, 9.9, 11.9, 12.7, 15.4, 17.3, 19.2, 23.3, 24.35, 25.9, 27.3, 28.3), gk = kirp(t, 5.3, 8.1, 16.2), zp = [0, N.zip + n * 0.006, 0], O1 = [-0.325, 1.955, -0.09], O0 = [0.325, 1.955, -0.09];
  const [ds, es] = dirsek(O1, N.sag, 0.53, 0.49, N.ip[0]), [dl, el] = dirsek(O0, N.sol, 0.53, 0.49, N.ip[1]), [gs, ge] = dirsek([-0.335, 1.89, -0.05], G.sag, 0.5, 0.46, [-1, -0.4, -0.5]), [gl, gm] = dirsek([0.335, 1.89, -0.05], G.sol, 0.5, 0.46, [1, -0.4, -0.5]);
  const nk = [N.kok[0], N.zip, N.kok[2], N.kok[3]];
  return { sn: t, kok: nk, kutu, hayalet: hay, misafir: G.yer, tel: c === 7 || c === 0 || G.sag[1] > 1.3 ? tel : ek(tel, [0, N.zip, 0]), telDon: td, isik, kam: ek(kam, [0.012 * n2, 0.01 * n, 0]), hedef, mercek: mer, bulanik: bul, odakNokta: odak,
    bas: ek([0.012 * n, 2.77 - vur * 0.012, 0.1 + vur * 0.012], N.bas), basDon: ek(N.don, [0.015 * n2, 0, 0.012 * n]), bakis: N.bakis, kapak: N.kapak - kap * 1.0, kas: -0.012 + N.kas + vur * 0.01, agiz: N.agiz, dudak: N.dudak,
    dirsekSag: ds, elSag: es, yonSag: N.ysag, dirsekSol: dl, elSol: el, yonSol: N.ysol, nefes: n * 0.5, kuyruk: Math.sin(t * 2.6) * 1.0,
    mBasDon: G.don, mBakis: G.bakis, mKapak: G.kapak - gk * 1.1, mAgiz: G.agiz, mKas: G.kas, mDirsekSag: gs, mElSag: ge, mYonSag: G.ysag, mDirsekSol: gl, mElSol: gm, mYonSol: G.ysol };
}
