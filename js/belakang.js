/* Tokoh dilihat dari belakang, dan menoleh ke kanan. Jiplakan (js/gambar-belakang.js), warna malam, cahaya datang dari layar di kanan depan. */
(function () {
  'use strict';
  const G = GambarBelakang, N = { siluet: '#070911', P: '#12131a', J: '#222d5e', Jb: '#151d40', S: '#b58a6c', Sb: '#7d5642', R: '#15171e', Rb: '#0c0e13', Put: '#ddd5cc', garis: '#070911' };
  const rupa = l => ({ rupa: l, palet: N }), RIM = '#566bb8';
  const badan = [rupa(G.badan),
    { isi: [N.J, [318,676, 340,656, 415,648, 492,656, 512,676, 500,690, 415,680, 330,690]], garis: [] }, // di balik kerah
    { garis: [[6, [520,690, 572,710, 622,730, 650,754, 664,800, 678,868, 694,940, 708,1010, 716,1070], 'dua', RIM], [4, [716,1086, 712,1110, 698,1140, 676,1172], 'dua', RIM], [3, [584,800, 580,880, 586,960], 'dua', '#334283']] }];
  const leher = { isi: [N.Sb, [380,590, 452,590, 458,630, 452,654, 380,654, 374,630]], garis: [] };
  const kilap0 = { garis: [[4, [462,356, 494,374, 510,408, 516,444], 'dua', '#3b4156'], [3, [452,372, 482,386, 498,414], 'dua', '#2c313f'], [5, [522,456, 524,478, 518,498], 'dua', '#5a6488']] };
  const kilap2 = { garis: [[4.4, [470,350, 508,362, 540,386, 556,414], 'dua', '#434a62'], [3, [420,352, 456,356, 490,374], 'dua', '#2c313f'], [3.4, [552,392, 566,404, 572,424], 'dua', '#6c77a0']] };
  const pejam = [{ isi: [N.S, [520,507, 540,503, 560,505, 561,522, 548,531, 530,526]], garis: [] }, { garis: [[2.8, [523,512, 533,520, 546,523, 557,518], 'dua', '#120b0d']] }];
  const lukis = (c, a, o) => a.forEach(b => Tinta.bagian(c, b, o));
  // tahap 0 lurus, 1 mulai bergerak, 2 menoleh
  function kepala(c, tahap, o) {
    if (tahap === 2) { lukis(c, [rupa(G.kepala2), kilap2], o); if (o.kedip && o.mode !== 'genga') lukis(c, pejam, o); return; }
    c.save(); if (tahap === 1) { c.translate(415, 600); c.transform(.97, .012, .05, 1, 9, 2); c.translate(-415, -600); }
    lukis(c, [rupa(G.kepala0), kilap0], o); c.restore();
  }
  const kerah = (c, tahap, o) => Tinta.bagian(c, rupa(tahap === 2 ? G.kerah2 : G.kerah0), o);
  window.Belakang = { badan, leher, kerah, kepala, N };
})();
