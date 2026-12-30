/** Kısa deneme: telefon titrer gibi olur, Nuri bakar, kimse yazmamıştır. */
export const SURE = 6.5, FPS = 24;
const y = (t, a, b) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const ar = (a, b, k) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k);
const kirp = (t, an) => Math.max(0, 1 - Math.abs(t - an) / 0.11);
export function poz(t) {
  const bak = y(t, 1.55, 2.0) * (1 - y(t, 4.0, 4.6)), irkil = y(t, 1.15, 1.27) * (1 - y(t, 1.6, 2.1)), tit = t > 1.1 && t < 1.75 ? Math.sin(t * 95) : 0, ic = y(t, 4.1, 4.7) * (1 - y(t, 5.0, 5.9)), of = y(t, 4.75, 4.95) * (1 - y(t, 5.4, 5.8)), son = y(t, 5.2, 5.9);
  const n = Math.sin(t * 1.9) * 0.5, kapali = Math.max(kirp(t, 0.55), kirp(t, 2.0), kirp(t, 3.35), kirp(t, 4.35), of * 0.7);
  const el = ar([-0.4, 1.62, 0.44], [-0.33, 1.86, 0.5], bak), kay = [tit * 0.011, Math.cos(t * 80) * (tit ? 0.007 : 0), 0], d = [0, (n * 0.008 + ic * 0.03 - of * 0.03), 0], ek = (a, ...b) => a.map((v, i) => v + b.reduce((x, k) => x + k[i], 0));
  const p = y(t, 0, SURE);
  return {
    kam: ar([0.6, 2.1, 6.5], [0.32, 2.36, 4.95], p), hedef: ar([-0.02, 1.86, 0], [-0.04, 2.3, 0], p),
    bas: ek([0.01 * n, 2.77 + irkil * 0.05 - bak * 0.03, 0.1 + bak * 0.03], d), basDon: [0.16 - bak * 0.42 - irkil * 0.08 + 0.02 * n, 0.08 + bak * 0.22 - irkil * 0.08 + of * 0.08, 0.09 - bak * 0.1 + son * 0.05 + 0.012 * n],
    bakis: ar([0.05, -0.06], [-0.2, -0.52], Math.max(bak, y(t, 1.38, 1.5) * (1 - y(t, 3.9, 4.1)))), kapak: 0.05 + irkil * 0.75 + n * 0.02 - son * 0.08 - bak * 0.02 - kapali * 0.95, kas: -0.012 + irkil * 0.06 + ic * 0.02 - son * 0.01,
    agiz: irkil * 0.4 + of * 0.6, dudak: 1 - irkil * 0.8,
    dirsekSag: ek([-0.58, 1.44, -0.02], d), elSag: ek(el, kay, d), yonSag: ar([0.35, 0.75, 0.45], [0.3, 0.9, 0.25], bak), tel: ek(el, [0.09, 0.12, 0.03], kay, d), telDon: [2.75 + tit * 0.03, -0.45 + bak * 0.15, -0.12 + tit * 0.05],
    dirsekSol: ek([0.6, 1.5, -0.12], d), nefes: ic * 1.4 + n * 0.5, kuyruk: Math.sin(t * 1.6) * 0.9 + irkil * 0.8,
  };
}
