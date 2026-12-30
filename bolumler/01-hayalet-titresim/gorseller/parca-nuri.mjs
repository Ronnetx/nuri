/** Nuri'nin videolarında yeniden kullanılacak parçalar. */
import { cizgi, dolgu, elips, koseli, koyu, kulp, kutuYolu, sekil } from '../cizim/sahne.mjs';
/** Akıllı telefon. isik: ekran yanık. */
export const telefon = ({ renk = '#2f3346', isik = false, zil = false } = {}) => ({ boy: 400, ciz: () =>
  sekil(kutuYolu(-100, -400, 200, 400, 30), renk, { ic: dolgu(kutuYolu(-104, -404, 40, 410), koyu(renk, 0.4)) })
  + sekil(kutuYolu(-82, -376, 164, 340, 14), isik ? '#f6d98a' : '#56607c', { kontur: 4, agir: 0, ic: dolgu([[-90, -380], [-10, -380], [-70, -30], [-90, -30]], isik ? '#fff0bd' : '#6d7896', 0.8) })
  + cizgi([[-20, -388], [20, -388]], 5, '#141622')
  + (zil ? sekil([[-44, -170, 1], [-34, -196], [-30, -250], [0, -276], [30, -250], [34, -196], [44, -170, 1]], '#c4553c', { kontur: 5 }) + sekil(elips(0, -156, 12, 11), '#8a3526', { kontur: 4, agir: 0 }) : '') });
/** Tuşlu eski telefon. */
export const tuslu = ({ renk = '#5f7f8a' } = {}) => ({ boy: 170, ciz: () => cizgi([[26, -166], [26, -196]], 9) + sekil(kutuYolu(-38, -170, 76, 170, 14), renk, { ic: dolgu(kutuYolu(-40, -172, 18, 176), koyu(renk, 0.35)) }) + sekil(kutuYolu(-26, -154, 52, 46, 4), '#c7cf9a', { kontur: 3.4, agir: 0 }) + [0, 1, 2, 3].flatMap((j) => [-18, 0, 18].map((x) => dolgu(kutuYolu(x - 6, -92 + j * 21, 12, 12, 3), '#f1e6d2'))).join('') });
/** Çevirmeli telefon. */
export const cevirmeli = ({ renk = '#b9523f' } = {}) => ({ boy: 150, ciz: () => sekil([[-80, 0, 1], [-62, -70], [-40, -100], [40, -100], [62, -70], [80, 0, 1]], renk, { ic: dolgu([[-90, 4], [-70, -110], [-40, -110], [-52, 4]], koyu(renk, 0.35)) }) + sekil(elips(0, -48, 36, 36), '#f1e6d2', { kontur: 4 }) + Array.from({ length: 8 }, (_, i) => dolgu(elips(Math.cos(i * 0.78) * 24, -48 + Math.sin(i * 0.78) * 24, 5, 5), '#4a3038')).join('') + kulp([[-74, -112], [-60, -138], [0, -144], [60, -138], [74, -112]], 22, renk) });
/** Eski radyo. */
export const radyo = ({ renk = '#a8623c' } = {}) => ({ boy: 150, ciz: () => cizgi([[60, -120], [110, -210]], 5) + sekil(kutuYolu(-110, -130, 220, 130, 16), renk, { ic: dolgu(kutuYolu(-114, -134, 40, 140), koyu(renk, 0.35)) }) + sekil(elips(-48, -64, 42, 42), '#e8d3a8', { kontur: 4 }) + [-20, -6, 8, 22].map((y) => cizgi([[-78, -64 + y], [-18, -64 + y]], 3)).join('') + sekil(kutuYolu(14, -106, 80, 34, 4), '#f4e4c1', { kontur: 4, agir: 0 }) + cizgi([[58, -104], [58, -74]], 3.4, '#b4452f') + [34, 74].map((x) => sekil(elips(x, -36, 14, 14), '#dcab45', { kontur: 4, agir: 0 })).join('') });
/** Duvardaki alet panosu. */
export const pano = () => ({ boy: 330, ciz: () => { const asili = (x, c) => `<g transform="translate(${x} -290)">${c}</g>`; const ahsap = '#c8513a', demir = '#aab2b8';
  return sekil(kutuYolu(-160, -330, 320, 330, 6), '#c9a878', { ic: Array.from({ length: 60 }, (_, i) => dolgu(elips(-135 + (i % 10) * 30, -300 + Math.floor(i / 10) * 54, 3.4, 3.4), '#8f6f48')).join('') })
    + asili(-115, sekil(kutuYolu(-12, 0, 24, 84, 8), ahsap, { kontur: 4 }) + sekil(kutuYolu(-5, 84, 10, 96, 2), demir, { kontur: 4 }))
    + asili(-58, sekil(kutuYolu(-10, 0, 20, 66, 8), '#dcab45', { kontur: 4 }) + sekil(kutuYolu(-4, 66, 8, 70, 2), demir, { kontur: 4 }))
    + asili(14, kulp([[-6, 40], [-28, 110], [-22, 190]], 14, '#2f6f86') + kulp([[6, 40], [28, 110], [22, 190]], 14, '#2f6f86') + sekil([[-16, 50, 1], [-12, 0], [0, -14], [12, 0], [16, 50, 1]], demir, { kontur: 4 }))
    + asili(104, cizgi([[0, 86], [0, 200]], 18) + cizgi([[0, 90], [0, 196]], 10, '#8a5a3c') + sekil(elips(0, 42, 42, 42), '#cfe3ea', { kontur: 9, ic: dolgu(elips(-14, 28, 12, 18), '#ffffff', 0.8) })); } });
/** Esnek kollu, büyüteçli masa lambası. */
export const buyutecLamba = () => ({ boy: 300, ciz: () => sekil([[-50, 0, 1], [-40, -20], [40, -20], [50, 0, 1]], '#3b4468') + kulp([[0, -20], [-46, -130], [10, -230]], 9, '#8b949c') + kulp([[10, -230], [70, -262]], 9, '#8b949c') + sekil(elips(104, -230, 52, 40), '#e8c479', { kontur: 8, ic: dolgu(elips(104, -230, 36, 26), '#fff3c9') }) });
export const titresim = (x, y, g, w = 11, renk = '') => [-1, 1].flatMap((s) => [0, 1, 2].map((i) => cizgi([[x + s * (g + i * 46), y - 60 - i * 26], [x + s * (g + 26 + i * 46), y], [x + s * (g + i * 46), y + 60 + i * 26]], w, renk))).join('');
