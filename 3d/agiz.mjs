/** Ağız açıklığı: sözcüğün harfleri süresine dağıtılır, sesin şiddetiyle çarpılır. Dudak kapanan harflerde ağız kapanır. */
const A = { a: 1, e: 0.8, o: 0.75, ö: 0.65, ı: 0.5, i: 0.42, u: 0.4, ü: 0.38, m: 0, b: 0, p: 0, f: 0.12, v: 0.12 };
export function agizlar(z, fps) {
  const K = Math.ceil(z.sure * fps), h = new Array(K).fill(0.25);
  for (const s of z.satirlar) for (const w of s.kelime) { const l = [...w.k.toLocaleLowerCase('tr')].filter((c) => /\p{L}/u.test(c)); for (let i = Math.floor(w.a * fps); i <= w.z * fps && i < K; i++) if (i >= 0) h[i] = A[l[Math.min(l.length - 1, Math.max(0, Math.floor((i / fps - w.a) / (w.z - w.a) * l.length)))]] ?? 0.28; }
  const r = h.map((v, i) => { const g = z.agiz[i] ?? 0; return g < 0.04 ? 0 : v * Math.min(1, 0.35 + g * 0.9); });
  return r.map((v, i) => 0.25 * (r[i - 1] ?? 0) + 0.5 * v + 0.25 * (r[i + 1] ?? 0));
}
