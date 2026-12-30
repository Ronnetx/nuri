/** 1. bölüm: Nuri'nin tamir dükkânı. Rafta eski telefonlar, duvarda aletler, solda ışıklı tamir tezgâhı. */
import { bardak, dolgu, duvar, elips, kalem, kasa, kavanoz, koy, koyu, kutu, kutuYolu, lamba, lambri, mekanKagidi, pencere, raf, saksi, sekil, tabure, tahtaZemin, tezgah, saat, televizyon } from '../cizim/sahne.mjs';
import { buyutecLamba, cevirmeli, pano, radyo, telefon, tuslu } from './parca-nuri.mjs';
kalem('mekan', { hava: '#e9dcc4', renk: '#46343a' });
const AHSAP = '#9a6240';
export default mekanKagidi([
  duvar('#7fa39c', { catlak: 2, leke: 4 }), lambri(880, 304, '#4f7470'),
  sekil(kutuYolu(-40, -40, 1160, 100, 2), AHSAP, { ic: dolgu(kutuYolu(-40, 34, 1160, 40), koyu(AHSAP, 0.34)) }),
  dolgu(elips(560, 520, 330, 300), '#f3e0a8', 0.2), lamba(560, 250, '#dba545'), koy(saat({ saat: 40, dakika: 300 }), 560, 480, 116),
  tahtaZemin(1180, '#b98058', { tohum: 6 }), dolgu(elips(560, 1360, 420, 110), '#f3d9a4', 0.25),
  koy(pencere({ en: 260, boy: 400, renk: AHSAP, perde: '' }), 930, 850),
  raf(780, 380, 320, [[tuslu(), 836, 96], [tuslu({ renk: '#c8604a' }), 898, 96], [cevirmeli(), 1000, 84]], AHSAP),
  koy(tezgah({ en: 300, renk: '#5b647e' }), 960, 1240, 200), koy(televizyon(), 910, 1044, 150), koy(radyo({ renk: '#dba545' }), 1030, 1044, 84),
  raf(-30, 380, 330, [[radyo(), 90, 92], [cevirmeli({ renk: '#3f5a78' }), 226, 82]], AHSAP),
  koy(pano(), 140, 820, 370),
  koy(tezgah({ en: 370, renk: AHSAP }), 110, 1240, 280), koy(buyutecLamba(), 50, 964, 190), koy(telefon(), 196, 964, 84), koy(kavanoz({ icinde: '#8b949c', kapak: '#c4664f' }), 254, 964, 70),
  koy(kasa({ en: 290 }), 60, 1850, 190), koy(tuslu({ renk: '#8a8a5c' }), 30, 1700, 120), koy(cevirmeli({ renk: '#5f7f8a' }), 120, 1700, 96), koy(saksi({ cicek: '' }), 1010, 1850, 260),
]);
