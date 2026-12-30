/** Nuri: otuzlarının sonunda, uykusuz tamirci kedi. Koyu füme tüy, beyaz ağız çevresi, mor göz altı. Ütü görmemiş açık mavi gömlek, haki kargo pantolon, eski kırmızı spor ayakkabı. Hevesle atılır, sonra yorulduğunu hatırlar. */
import { cizgi, leke, sekil, serit } from '../../cizim/ortak.mjs';
export const ad = 'Nuri';
export const stil = { tarz: 'murekkep', doku: 0.8, tuy: 1.2 };
export const renk = { ten: '#5d5866', tenG: '#403b4a', tenA: '#7a7484', tuyC: '#2c2834', goz: '#d99a2b', gozAki: '#f3e3b0', tirnak: '#d9cbb8' };
export const oran = { bas: 1.12, omuz: 0.96, bel: 1.02, etek: 1.06, bacak: 0.86, bacakEn: 1.14, boyunBoy: 0.85 };
export const bas = { tip: 'kisa-burun', yanak: 'tuylu', burun: 'ucgen', burunRenk: '#c98088', agizCevre: '#efe8dc', biyik: 'kedi' };
export const goz = { kapak: 0.5, boy: 1.1, torba: true };
export const kas = { tip: 'gur', renk: '#2a2630', egim: 0.75 };
export const agiz = { durus: -0.25 };
export const kulak = { tip: 'sivri', ic: '#b98790', boy: 1.08 };
const G = '#a9c3cc', K = '#6f8d99', H = '#8c7c50', HK = '#5f5232';
export const govde = { tip: 'gomlek', renk: G, cep: true };
export const kol = { tip: 'kivrik' };
export const bacak = { tip: 'pantolon', renk: H };
export const ayak = { tip: 'spor', renk: '#b8473a', taban: '#efe6d3' };
export const ek = {
  // Kırışıklar: göğüste, karında ve etekte dağınık kıvrımlar
  govde: [
    ...[[[128, 214], [160, 232], [186, 226]], [[122, 300], [158, 312], [204, 300]], [[136, 352], [172, 340], [206, 356]], [[118, 402], [160, 396], [198, 410]], [[140, 480], [176, 466], [212, 478]], [[258, 246], [286, 262], [318, 254]], [[250, 382], [288, 372], [322, 388]], [[256, 450], [290, 462], [320, 448]], [[262, 512], [288, 498], [314, 506]], [[150, 520], [160, 546], [156, 566]], [[196, 512], [190, 540], [198, 562]]].map((p) => cizgi(p, 4.4)),
  ],
  kolYakin: [[[-34, 90], [-8, 104], [22, 96]], [[-30, 150], [0, 140], [30, 154]], [[-32, 206], [-4, 220], [24, 210]]].map((p) => cizgi(p, 4)),
  // Kargo cebi: kapaklı, düğmeli, iki yanda da durur
  bacak: [
    sekil([[-52, 172, 1], [40, 168, 1], [44, 286, 1], [-50, 292, 1]], H, { kontur: 5, golge: [[-60, 160], [-28, 160], [-26, 300], [-60, 300]] }),
    serit([[-6, 186], [-3, 288]], 5, HK, 0),
    sekil([[-58, 158, 1], [46, 154, 1], [46, 196, 1], [-4, 208], [-58, 200, 1]], '#a08f60', { kontur: 5 }),
    sekil([[-10, 184], [-4, 178], [2, 184], [-4, 190]], '#3a3222', { kontur: 2 }),
    cizgi([[-40, 402], [-6, 414], [36, 404]], 4), cizgi([[-44, 470], [-10, 460], [30, 474]], 4),
  ],
};
