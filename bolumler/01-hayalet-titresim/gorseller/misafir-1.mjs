/** 1. bölümün misafiri: izleyicinin kendisi. Uykusuz, pijama altlı, kapüşonlu genç; telefonunu bekleyen biri. */
import { kisi, kisiKagidi } from '../cizim/sahne.mjs';
export default kisiKagidi([kisi({
  renk: { ten: '#e3ae88', goz: '#4a6b52' }, oran: { bas: 1.08, omuz: 0.95, bel: 0.95, bacak: 0.92 },
  bas: { tip: 'insan', yuz: 'oval', burun: 'normal', allik: '#d98a72' }, goz: { kapak: 0.35, torba: true, boy: 1.1 }, kas: { tip: 'normal', renk: '#4a2c20', egim: 0.6 }, agiz: { durus: -0.2 },
  sac: { tip: 'kivircik', renk: '#5a3324' }, govde: { tip: 'mont', renk: '#d9694a', ic: '#f1e6d2' }, bacak: { tip: 'esofman', renk: '#6b7898', desen: 'kareli', desenRenk: '#8e9ab8' }, ayak: { tip: 'terlik', renk: '#dba545' },
})]);
