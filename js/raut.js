/* Kepala dan enam raut. Kepala dasar + raut dari js/gambar.js; bola mata digambar terpisah supaya bisa melirik. */
(function () {
  'use strict';
  const { WARNA, jalur, titik } = Rupa, GR = '#3a221d', KULIT = WARNA.S, KERTAS = '#fbfaf6';
  const RAUT = Gambar.raut, kep = Gambar.kepala, dasar = kep.filter(l => l[1] !== 'garis' && l[0] !== 'R'), atas = kep.filter(l => l[1] === 'garis' || l[0] === 'R');
  // mata: ['kontur', x, y, r] jadi lapis supaya jalurnya ikut tersimpan
  Object.values(RAUT).forEach(r => { r.mata = (r.mata || []).map(m => ({ l: ['Put', 'isi', m[0]], x: m[1], y: m[2], r: m[3] })); r.mata.forEach(m => { const t = []; titik(m.l).p.forEach(a => { for (let i = 0; i < a.length; i += 2) t.push([a[i], a[i + 1]]); }); m.ki = t.reduce((a, b) => b[0] < a[0] ? b : a); m.ka = t.reduce((a, b) => b[0] > a[0] ? b : a); m.ba = t.reduce((a, b) => b[1] > a[1] ? b : a); }); });
  // kilap rambut dan helai lepas
  const kilap = [[3, [404,392, 420,374, 446,362, 474,360], 'dua'], [2.2, [400,404, 414,388, 438,376, 462,372], 'dua'], [3, [496,364, 522,366, 542,378, 550,396], 'dua'], [2, [490,374, 514,376, 532,388, 538,402], 'dua'], [2.4, [560,410, 572,430, 576,456], 'dua'], [2, [374,436, 376,456, 380,480], 'dua'], [1.8, [430,420, 452,426, 480,424, 502,414], 'dua'], [1.6, [520,420, 536,426, 552,424], 'dua']].map(g => [g[0], g[1], g[2], '#3c3f4d']);
  const helai = [[1.6, [474,352, 466,344, 466,332, 474,324], 'keluar'], [1.5, [556,384, 572,380, 586,390, 592,404], 'keluar'], [1.3, [546,372, 562,364, 578,368], 'keluar'], [1.4, [366,414, 354,416, 346,424], 'keluar'], [1.2, [432,356, 424,348, 412,350], 'keluar']];

  function bolaMata(c, m, o, genga) {
    const g = o.g || 0, amp = Math.round((o.amp == null ? 1 : o.amp) * 10) / 10, P = jalur(m.l, g, amp), x = m.x + (o.lx || 0) * .8, y = m.y + (o.ly || 0) * .8, r = m.r, lingkar = (a, b, q, w) => { c.fillStyle = w; c.beginPath(); c.arc(a, b, q, 0, 7); c.fill(); };
    c.save(); c.fillStyle = genga ? KERTAS : WARNA.Put; c.fill(P); c.clip(P);
    if (genga) { c.strokeStyle = '#3a3a3f'; c.lineWidth = 1.3; c.globalAlpha = .9; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.globalAlpha = .4; lingkar(x, y, r * .46, '#6aa5d4'); c.globalAlpha = 1; }
    else { lingkar(x, y, r, '#1d1719'); lingkar(x, y, r * .86, '#4d3a35'); lingkar(x, y + r * .34, r * .5, '#6d5045'); lingkar(x - r * .05, y, r * .45, '#140f11'); lingkar(x + r * .36, y - r * .1, r * .25, '#fff'); }
    c.restore();
  }
  function pejam(c, m, o, genga) { // kelopak menutup: kulit menutupi mata, lalu satu lengkung
    const P = jalur(m.l, o.g || 0, Math.round((o.amp == null ? 1 : o.amp) * 10) / 10); c.save(); c.fillStyle = c.strokeStyle = genga ? KERTAS : KULIT; c.lineWidth = 5; c.lineJoin = 'round'; c.fill(P); c.stroke(P); c.restore();
    const a = m.ki, b = m.ka, t = m.ba, L = [a[0] - 1, a[1] + 4, (a[0] * 2 + t[0]) / 3, (a[1] + t[1] * 2) / 3 + 1, t[0], t[1], (b[0] * 2 + t[0]) / 3, (b[1] + t[1] * 2) / 3 + 1, b[0] + 1, b[1] + 3];
    Tinta.bagian(c, { garis: [[3.4, L, 'dua', GR]] }, o);
  }
  // merinding: teduh jatuh dari dahi sampai mata
  const teduh = { isi: ['#6a6c90', [374,470, 384,446, 404,432, 440,428, 480,432, 516,426, 534,440, 542,470, 546,502, 530,512, 512,500, 498,516, 478,506, 462,520, 446,502, 428,508, 414,494, 398,502, 384,490]], tembus: .32, garis: [] };
  // gambar kepala lengkap; helai rambut dibelokkan angin
  function kepala(c, nama, o) {
    const r = RAUT[nama] || RAUT.senyum, genga = o.mode === 'genga';
    Rupa.lukis(c, dasar, o); if (nama === 'merinding') Tinta.bagian(c, teduh, o); r.mata.forEach(m => bolaMata(c, m, o, genga)); Rupa.lukis(c, r.lapis, o, GR);
    if (o.kedip && r.mata.length) r.mata.forEach(m => pejam(c, m, o, genga));
    Rupa.lukis(c, atas, o); Tinta.bagian(c, { garis: genga ? [] : kilap }, o);
    const a = o.angin || 0;
    helai.forEach((h, i) => {
      const p = h[1], q = p.slice(), n = p.length / 2;
      for (let j = 0; j < n; j++) { const t = j / (n - 1); q[j * 2] += a * (5 + i) * t * t; q[j * 2 + 1] += Math.abs(a) * -1.6 * t * t; }
      Tinta.bagian(c, { garis: [[h[0], q, h[2], '#15161e']] }, o);
    });
  }
  Object.assign(Tokoh, { namaRaut: Object.keys(RAUT), kepala });
})();
