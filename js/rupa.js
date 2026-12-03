/* Rupa: gambar jiplakan (js/gambar.js) dilukis sebagai cel atau sebagai pensil.
   Satu lapis = [nama warna, jenis, titik]. Jenis: dasar | isi | bayang | terang | garis. */
(function () {
  'use strict';
  const { derau } = Tinta;
  const WARNA = {
    siluet: '#1a1b28', P: '#2c2e38', Pb: '#1c1e26', T: '#f5f3ef', Tb: '#bcc5d4', S: '#f0c3a0', Sb: '#cc9576', J: '#3b4b8f', Jb: '#27346a',
    Ba: '#bdd2e0', Bp: '#ecdfd5', Bk: '#f6fafc', Bl: '#3f71c6', Bt: '#72afd9', Bu: '#5894c2', R: '#22242c', Rb: '#181a20',
    Gl: '#d3a688', Gt: '#a98f84', Bib: '#e3a78d', Put: '#f9f5f0', Abu: '#cbd1dc', Iris: '#46373a', Mul: '#7f4047', Lid: '#d4777b', garis: '#191a26',
    Hp: '#24262c', Hpt: '#8e939c', Lyr: '#c3c9d0', Mk: '#f3e6cf', Mkb: '#d6c09f', Mm: '#c8402f', Mmb: '#8f2a20', Mh: '#4d8f5a', Mhb: '#2f6a3d',
  };
  function baca(s) { return s ? s.split(',').map(k => { const a = k.split(' '), n = a.length, o = new Float32Array(n); let x = 0, y = 0; for (let i = 0; i < n; i += 2) { x += +a[i]; y += +a[i + 1]; o[i] = x / 10; o[i + 1] = y / 10; } return o; }) : []; }
  // jalur disimpan per pose goyang, jadi melukisnya murah
  const simpan = new Map();
  function titik(l) { let k = simpan.get(l); if (!k) { k = { p: baca(l[2]), j: {} }; simpan.set(l, k); } return k; }
  function jalur(l, g, amp) {
    const k = titik(l), kunci = g + '|' + amp; if (k.j[kunci]) return k.j[kunci];
    const P = new Path2D(); k.p.forEach(a => {
      for (let i = 0; i < a.length; i += 2) { const x = a[i], y = a[i + 1], u = amp ? x + derau(x * .021, y * .021, 11 + g * 37) * amp : x, v = amp ? y + derau(x * .021, y * .021, 71 + g * 53) * amp : y; if (i) P.lineTo(u, v); else P.moveTo(u, v); }
      P.closePath();
    });
    return k.j[kunci] = P;
  }
  function lukis(c, lapis, o, warnaGaris, palet) {
    const g = o.g || 0, amp = Math.round((o.amp == null ? 1 : o.amp) * 10) / 10, genga = o.mode === 'genga';
    lapis.forEach(l => {
      const P = jalur(l, g, amp), j = l[1];
      if (!genga) { c.fillStyle = j === 'garis' && warnaGaris || palet && palet[l[0]] || WARNA[l[0]]; c.fill(P, 'evenodd'); return; }
      if (j === 'dasar') { c.fillStyle = o.kertas || '#fbfaf6'; c.fill(P, 'evenodd'); }
      else if (j === 'bayang') { c.fillStyle = '#a9cde8'; c.globalAlpha = .3; c.fill(P, 'evenodd'); c.globalAlpha = .75; c.strokeStyle = '#6aa5d4'; c.lineWidth = 1.2; c.stroke(P); c.globalAlpha = 1; }
      else if (j === 'terang') { c.fillStyle = '#f0a46a'; c.globalAlpha = .13; c.fill(P, 'evenodd'); c.globalAlpha = 1; }
      else if (j === 'garis') { c.fillStyle = '#3a3a3f'; c.globalAlpha = .9; c.fill(P, 'evenodd'); c.globalAlpha = .22; c.fill(jalur(l, (g + 1) % 3, amp + 1.6), 'evenodd'); c.globalAlpha = 1; } // goresan kedua yang meleset
    });
  }
  // Tinta.bagian tahu cara melukis rupa, jadi bagian lain tidak perlu berubah
  const lama = Tinta.bagian;
  Tinta.bagian = function (c, b, o) { if (b.rupa) lukis(c, b.rupa, o, b.warnaGaris, b.palet); else lama(c, b, o); };
  window.Rupa = { lukis, jalur, titik, WARNA };
})();
