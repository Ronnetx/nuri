/** Hayalet titreşim: telefon ve kutu (kapalı, açık). */
import { cizgi, dolgu, kagit2x2, kalem, koseli, koyu, kutuYolu, sekil } from '../cizim/sahne.mjs';
import { telefon } from './parca-nuri.mjs';
kalem('esya');
const R = '#c8804a';
const govde = () => sekil(kutuYolu(-190, -210, 380, 210, 4), R, { ic: dolgu(kutuYolu(-194, -214, 80, 220), koyu(R, 0.35)) + dolgu(kutuYolu(-24, -214, 48, 220), '#e9d9b0', 0.8) });
const kapali = { boy: 330, ciz: () => govde() + sekil(koseli([[-204, -206], [-204, -252], [204, -252], [204, -206]]), koyu(R, 0.12)) };
const acik = { boy: 330, ciz: () => sekil(koseli([[-190, -210], [-160, -250], [160, -250], [190, -210]]), koyu(R, 0.7)) + sekil(koseli([[-190, -210], [-232, -300], [-196, -322], [-160, -250]]), koyu(R, 0.1)) + sekil(koseli([[190, -210], [232, -300], [196, -322], [160, -250]]), koyu(R, 0.2)) + govde() };
export default kagit2x2([{ parca: telefon(), boy: 400, ekran: 14 }, { parca: telefon({ isik: true, zil: true }), boy: 400, ekran: 14 }, { parca: kapali, boy: 330, ekran: 26 }, { parca: acik, boy: 330, ekran: 26 }]);
