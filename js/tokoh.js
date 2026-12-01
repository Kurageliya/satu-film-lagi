/* Tokoh utama. Badannya jiplakan (js/gambar.js), ruang 738 x 1600. */
(function () {
  'use strict';
  const W = Rupa.WARNA, K = { kulit: W.S, kulitB: W.Sb, kulitT: '#f9dcc3', rambut: W.R, rambutT: '#464a5a', jaket: W.J, jaketB: W.Jb, jaketT: '#566bb5' };
  // leher di balik dagu, supaya tidak bolong waktu kepala bergerak
  const leher = { isi: [K.kulitB, [384,612, 392,570, 404,548, 498,548, 506,580, 506,634, 490,668, 448,680, 412,664]], garis: [] };
  Object.assign(Tinta.jejak, { [K.kulit]: '#4a2a20', [K.kulitB]: '#4a2a20', [K.rambut]: '#101118', [K.jaket]: '#161b38' });
  window.Tokoh = { K, badan: [leher, { rupa: Gambar.badan }], tangan: [], poros: [446, 632] };
})();
