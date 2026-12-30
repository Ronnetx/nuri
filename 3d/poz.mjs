/** Duruş: karakterin bir andaki hâli. Verilmeyen değer dinlenme hâlinden gelir. */
const mat = (y, x, z) => { // sütun sıralı: Y * X * Z dönüşü
  const [a, b, c, d, e, f] = [Math.cos(y), Math.sin(y), Math.cos(x), Math.sin(x), Math.cos(z), Math.sin(z)];
  return [a * e + b * d * f, c * f, -b * e + a * d * f, -a * f + b * d * e, c * e, b * f + a * d * e, b * c, -d, a * c];
};
const birim = (v) => { const n = Math.hypot(...v); return v.map((x) => x / n); };
export const DINLENME = {
  kam: [0.55, 2.05, 6.4], hedef: [-0.02, 1.86, 0], mercek: 1.62, bulanik: 0.055,
  bas: [0, 2.77, 0.1], basDon: [0.16, 0.1, 0.09], bakis: [0.12, -0.1], kapak: 0.05, kas: -0.012, agiz: 0, dudak: 1,
  dirsekSol: [0.6, 1.5, -0.12], elSol: [0.5, 1.09, 0.17], yonSol: [-0.35, -1, 0.1],
  dirsekSag: [-0.56, 1.47, 0.02], elSag: [-0.36, 1.78, 0.42], yonSag: [0.3, 0.85, 0.3],
  tel: [-0.27, 1.9, 0.45], telDon: [2.75, -0.35, -0.12], nefes: 0, kuyruk: 0, isik: 0, kok: [0, 0, 0, 0], kutu: [0, 0, 0, -1], hayalet: [0, 0, 0, 0], sn: 0,
  misafir: [0, -10, 0, 0], mBasDon: [0, 0, 0], mBakis: [0, 0], mKapak: 0.25, mAgiz: 0, mKas: 0, odakNokta: null,
  mDirsekSol: [0.5, 1.42, -0.1], mElSol: [0.45, 1.0, 0.1], mYonSol: [-0.1, -1, 0.1], mDirsekSag: [-0.5, 1.42, -0.1], mElSag: [-0.45, 1.0, 0.1], mYonSag: [0.1, -1, 0.1],
};
export function duzen(p = {}) {
  const d = { ...DINLENME, ...p };
  const od = d.odakNokta ?? [d.bas[0] + d.kok[0], d.bas[1] + d.kok[1], d.kok[2] + 0.45];
  return { uKok: d.kok, uKutu: d.kutu, uGhost: d.hayalet, uGuest: d.misafir, uGHead: mat(...d.mBasDon), uGLook: d.mBakis, uGLid: d.mKapak, uGMouth: d.mAgiz, uGBrow: d.mKas, uGElb: [...d.mDirsekSol, ...d.mDirsekSag], uGHand: [...d.mElSol, ...d.mElSag], uGHdir: [...birim(d.mYonSol), ...birim(d.mYonSag)], uCam: d.kam, uTgt: d.hedef, uFov: d.mercek, uFocus: Math.hypot(...d.kam.map((v, i) => v - od[i])), uAper: d.bulanik, uHeadPos: d.bas, uHeadRot: mat(...d.basDon), uLook: d.bakis, uLid: d.kapak, uBrow: d.kas, uMouth: d.agiz, uFrown: d.dudak,
    uElb: [...d.dirsekSol, ...d.dirsekSag], uHand: [...d.elSol, ...d.elSag], uHdir: [...birim(d.yonSol), ...birim(d.yonSag)], uPhPos: d.tel, uPhRot: mat(...d.telDon), uBreath: d.nefes, uTail: d.kuyruk, uRing: d.isik, uTime: d.sn };
}
