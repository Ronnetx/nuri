/** Hayalet titreşim bölümünün bütün ekranı kaplayan görselleri. hal: 0 veya 1, iki hâl sırayla görünür. */
import { cizgi, dikis, dolgu, elips, kalem, koy, koyu, kutuYolu, mekanKagidi, sekil, tara } from '../cizim/sahne.mjs';
import { telefon, titresim } from './parca-nuri.mjs';
export const cep = (hal) => { kalem('mekan', { renk: '#26304a' }); const K = '#5676a0', x = hal ? 556 : 524;
  return mekanKagidi([
    dolgu(kutuYolu(-20, -20, 1120, 1960), K), tara([0, 0, 1080, 1920], 420, 12, { boy: 40, kalin: 3, renk: koyu(K, 0.4), op: 0.35 }),
    sekil(kutuYolu(-40, 90, 1160, 150), koyu(K, 0.14), { kontur: 9 }), dikis([[-20, 116], [1100, 116]], '#e2a94e', 7), dikis([[-20, 214], [1100, 214]], '#e2a94e', 7),
    sekil(kutuYolu(760, 40, 90, 260, 8), K, { kontur: 9 }),
    koy(telefon({ renk: '#2f3346' }), x, 1230, 860, { don: hal ? 5 : -4 }),
    titresim(540, 560, 290, 15, '#fff0c9'),
    sekil([[190, 830, 1], [540, 868], [890, 830, 1], [876, 1420, 1], [540, 1640, 1], [204, 1420, 1]], K, { kontur: 12, ic: dolgu([[180, 800], [300, 800], [320, 1700], [180, 1700]], koyu(K, 0.3)) + tara([200, 860, 880, 1600], 150, 12, { boy: 36, kalin: 3, renk: koyu(K, 0.5), op: 0.4 }) }),
    dikis([[222, 868], [540, 902], [858, 868]], '#e2a94e', 8), dikis([[222, 868, 1], [234, 1402, 1], [540, 1602, 1], [846, 1402, 1], [858, 868, 1]], '#e2a94e', 8),
    sekil(elips(204, 846, 20, 20), '#c98a4a', { kontur: 6 }), sekil(elips(876, 846, 20, 20), '#c98a4a', { kontur: 6 }),
  ]); };
export const hayalet = (hal) => { kalem('mekan', { renk: '#1f1b36' }); const y = hal ? -34 : 0, k = hal ? 26 : -26;
  return mekanKagidi([
    dolgu(kutuYolu(-20, -20, 1120, 1960), '#3d3a63'), dolgu(elips(540, 700, 560, 620), '#5a568a', 0.7), dolgu(elips(540, 700, 400, 460), '#7d79b0', 0.6),
    ...[[130, 210], [900, 160], [970, 520], [90, 640], [250, 90], [820, 330]].map(([a, b], i) => dolgu(elips(a, b + (hal ? 8 : 0), 7 + (i % 3) * 3, 7 + (i % 3) * 3), '#ffe9a8')),
    sekil(kutuYolu(-40, 1440, 1160, 520), '#8a5a42', { kontur: 10, ic: dolgu(kutuYolu(-40, 1440, 1160, 40), '#b07a55') }),
    // telefondan çıkan hayalet
    `<g transform="translate(0 ${y})">` + sekil([[540, 1330], [450 + k, 1230], [360, 1130], [330 - k, 1010], [270, 940], [268, 640], [360, 400], [540, 330], [720, 400], [812, 640], [810, 940], [750 - k, 1010], [720, 1130], [630 + k, 1230]], '#eef0fa', { kontur: 12, ic: dolgu([[250, 380], [400, 360], [370, 900], [470, 1340], [250, 1200]], '#b9bde0') })
    + sekil([[276, 760], [190, 700 - k], [150, 760 - k], [220, 850], [280, 880]], '#eef0fa', { kontur: 11 }) + sekil([[804, 760], [890, 700 + k], [930, 760 + k], [860, 850], [800, 880]], '#eef0fa', { kontur: 11 })
    + [440, 640].map((x) => sekil(elips(x, 640, 58, 70), '#26233f', { kontur: 6 }) + dolgu(elips(x + 16, 616, 18, 22), '#ffffff')).join('') + sekil(elips(540, 800, hal ? 62 : 48, hal ? 74 : 30), '#26233f', { kontur: 6, ic: dolgu(elips(540, 846, 40, 26), '#d9736a') }) + [350, 730].map((x) => dolgu(elips(x, 750, 40, 22), '#e9a2a8', 0.7)).join('') + '</g>',
    koy(telefon({ isik: true }), 540, 1720, 440, { don: hal ? 4 : -4 }), titresim(540, 1540, 180, 12, '#ffe9a8'),
  ]); };
export const mesaj = (hal) => { kalem('mekan', { renk: '#4a2d2a' }); const y = hal ? -26 : 0;
  return mekanKagidi([
    dolgu(kutuYolu(-20, -20, 1120, 1960), '#e9a45a'), ...Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + (hal ? 0.12 : 0), b = a + 0.26; return dolgu([[540, 820, 1], [540 + Math.cos(a) * 1500, 820 + Math.sin(a) * 1500, 1], [540 + Math.cos(b) * 1500, 820 + Math.sin(b) * 1500, 1]], '#f3bf74'); }),
    koy(telefon({ isik: true, zil: true }), 540, 1280, 880, { don: hal ? 5 : -5 }), titresim(540, 860, 330, 17, '#b4402c'),
    `<g transform="translate(0 ${y})">` + sekil([[620, 260, 1], [960, 220, 1], [980, 440, 1], [640, 480, 1]], '#fff6e0', { kontur: 11 }) + cizgi([[624, 268], [806, 372, 1], [956, 228]], 10) + sekil([[806, 440], [770, 400], [776, 372], [800, 380], [806, 392], [814, 378], [840, 370], [846, 398]], '#c4402f', { kontur: 6 }) + '</g>',
  ]); };
