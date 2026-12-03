/* Huruf judul, digambar tangan sebagai rangka goresan. Kotak 100 x 150, tanpa font. */
(function () {
  'use strict';
  const H = {
    A: [94, [4,148, 24,74, 44,6], [40,10, 66,70, 90,149], [22,102, 78,97]],
    B: [86, [14,4, 12,147], [12,8, 52,4, 76,24, 66,56, 16,70], [16,70, 62,72, 84,100, 74,134, 46,146, 10,145]],
    C: [86, [84,24, 60,5, 28,14, 10,58, 13,108, 38,146, 68,142, 86,120]],
    D: [90, [14,4, 12,146], [10,8, 48,8, 78,36, 86,80, 72,126, 44,145, 10,144]],
    E: [78, [14,4, 12,146], [12,9, 78,4], [13,74, 64,70], [12,143, 80,140]],
    F: [78, [15,4, 12,149], [13,9, 80,3], [14,74, 66,69]],
    G: [92, [84,26, 60,5, 28,13, 10,58, 12,108, 38,146, 68,140, 85,114, 86,86], [54,87, 94,83]],
    H: [92, [14,3, 11,149], [82,2, 85,147], [13,76, 84,71]],
    I: [34, [18,3, 16,148]],
    J: [70, [56,4, 58,104, 44,142, 18,142, 6,116]],
    K: [88, [14,3, 12,148], [80,4, 16,84], [34,66, 86,149]],
    L: [76, [16,3, 13,142], [11,142, 78,138]],
    M: [112, [10,149, 18,4], [18,6, 38,52, 55,96], [55,96, 74,48, 94,3], [94,4, 104,148]],
    N: [94, [12,148, 14,4], [14,6, 82,146], [82,146, 84,2]],
    O: [94, [48,5, 22,18, 8,70, 16,124, 46,146, 76,130, 88,78, 76,22, 46,5]],
    P: [84, [14,4, 12,149], [12,9, 54,4, 78,30, 70,68, 44,82, 14,82]],
    R: [90, [14,4, 12,148], [12,9, 54,4, 78,28, 70,62, 44,76, 14,78], [44,78, 88,149]],
    S: [84, [80,24, 58,5, 28,11, 14,38, 28,62, 60,82, 78,108, 66,138, 36,147, 8,128]],
    T: [88, [3,11, 88,4], [47,8, 44,149]],
    U: [92, [13,3, 11,92, 24,134, 48,147, 72,134, 83,90, 85,2]],
    V: [90, [4,3, 44,148], [44,148, 88,2]],
    W: [118, [4,3, 28,146], [28,146, 58,40], [58,40, 86,147], [86,147, 114,2]],
    Y: [86, [4,3, 42,74], [84,2, 42,74, 40,149]],
    Z: [84, [8,9, 80,5], [80,5, 8,142], [8,143, 84,139]],
    '?': [72, [10,34, 22,9, 50,5, 66,30, 54,62, 36,82, 35,104], [34,140, 36,146]],
    ' ': [44],
  };
  // susun kata jadi goresan; tiap huruf sedikit beda supaya tidak seperti font
  function susun(teks, spasi, benih) {
    const R = Tinta.Rng(benih || 7), out = []; let x = 0;
    [...teks].forEach(c => {
      const h = H[c] || H[' ']; const dy = (R() - .5) * 9, sk = .96 + R() * .09, mir = (R() - .5) * .06;
      h.slice(1).forEach(g => {
        const p = [];
        for (let i = 0; i < g.length; i += 2) {
          const u = g[i] + (R() - .5) * 3.4, v = g[i + 1] + (R() - .5) * 3.4;
          p.push(x + u + (75 - v) * mir, v * sk + dy);
        }
        out.push(p);
      });
      x += h[0] + (spasi == null ? 16 : spasi);
    });
    return { goresan: out, lebar: x - (spasi == null ? 16 : spasi) };
  }
  // kuas poster: ujung pipih, akhir goresan agak kering
  function tulis(ctx, S, o) {
    const n = S.goresan.length, maju = o.maju == null ? 1 : o.maju, tebal = o.tebal || 22;
    S.goresan.forEach((p, i) => {
      const t = Math.max(0, Math.min(1, maju * n - i)); if (t <= 0) return;
      const L = Tinta.goyang(Tinta.lentur(p, false), o.g || 0, o.amp == null ? 1.2 : o.amp);
      ctx.fillStyle = o.warna; Tinta.goresan(ctx, L, tebal, 'kuas', t, i);
      if (!o.kering) return;
      const R = Tinta.Rng(i * 31 + 5); ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000';
      for (let k = 0; k < 4; k++) {
        const d = (R() - .5) * tebal * .86, a = Math.floor(L.length * (.5 + R() * .4)), b = Math.min(L.length, a + Math.floor(L.length * (.12 + R() * .3)));
        const M = L.slice(a, b).map((q, j) => { const u = L[Math.max(0, a + j - 1)], v = L[Math.min(L.length - 1, a + j + 1)], m = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1; return [q[0] - (v[1] - u[1]) / m * d, q[1] + (v[0] - u[0]) / m * d]; });
        if (M.length > 2 && t > a / L.length) { ctx.globalAlpha = .5 + R() * .5; Tinta.goresan(ctx, M, 1 + R() * 1.9, 'dua', 1, k); }
      }
      ctx.restore();
    });
  }
  Tinta.tekanan.kuas = t => 1 - .1 * Math.max(0, (t - .7) / .3);

  // judul bagian: <canvas data-judul="...">
  function pasang(cv) {
    const baris = cv.dataset.judul.split('|'), S = baris.map((b, i) => susun(b, 14, 31 + i * 17));
    const lebar = Math.max(...S.map(s => s.lebar)) + 40, tinggi = baris.length * 172 + 20;
    const warna = cv.dataset.warna || '#222', tebal = +cv.dataset.tebal || 22;
    let maju = 0, g = 0, mulai = null;
    function ukur() { const w = cv.clientWidth, d = Math.min(2, devicePixelRatio || 1); cv.width = w * d; cv.height = w * d * tinggi / lebar; gambar(); }
    function gambar() {
      const c = cv.getContext('2d'), s = cv.width / lebar; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, lebar, tinggi);
      S.forEach((b, i) => { c.save(); c.translate(20, 18 + i * 172); tulis(c, b, { warna, tebal, g, maju: Math.max(0, Math.min(1, maju * baris.length - i)), kering: true, amp: 1 }); c.restore(); });
    }
    cv.style.aspectRatio = lebar + ' / ' + tinggi;
    ukur(); addEventListener('resize', ukur);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { maju = 1; gambar(); return; }
    let akhir = 0;
    function jalan(t) {
      if (!mulai) mulai = t;
      if (t - akhir > 82) { akhir = t; maju = Math.min(1, (t - mulai) / (420 + S.reduce((a, b) => a + b.goresan.length, 0) * 46)); g = maju < 1 ? (g + 1) % 3 : 0; gambar(); }
      if (maju < 1) requestAnimationFrame(jalan);
    }
    new IntersectionObserver((e, ob) => { if (e.some(x => x.isIntersecting)) { ob.disconnect(); requestAnimationFrame(jalan); } }, { threshold: .4 }).observe(cv);
  }
  // huruf stiker: isi putih, garis hitam tebal, bayangan hitam bergeser
  function stiker(ctx, S, o) {
    const n = S.goresan.length, maju = o.maju == null ? 1 : o.maju, tebal = o.tebal || 26, L = S.goresan.map((p, i) => Tinta.goyang(Tinta.lentur(p, false), o.g || 0, o.amp == null ? 1 : o.amp)), t = i => Math.max(0, Math.min(1, maju * n - i));
    [[o.geser || 9, '#141414', tebal + (o.tepi || 15)], [0, '#141414', tebal + (o.tepi || 15)], [0, o.warna || '#fff', tebal]].forEach(q => { ctx.save(); ctx.translate(q[0], q[0]); ctx.fillStyle = q[1]; L.forEach((l, i) => { if (t(i) > 0) Tinta.goresan(ctx, l, q[2], 'rata', t(i), i); }); ctx.restore(); });
  }
  // cap besar di kartu kuning
  function cap(cv, baris, o) {
    o = o || {}; const S = baris.map((b, i) => susun(b, 18, 51 + i * 23)), lebar = Math.max(...S.map(s => s.lebar)) + 80, tinggi = baris.length * 168 + 60;
    let maju = 0, g = 0, mulai = 0;
    function ukur() { const w = cv.clientWidth || 400, d = Math.min(2, devicePixelRatio || 1); cv.width = w * d; cv.height = w * d * tinggi / lebar; gambar(); }
    function gambar() { const c = cv.getContext('2d'), s = cv.width / lebar; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, lebar, tinggi); S.forEach((b, i) => { c.save(); c.translate(30 + (lebar - 80 - b.lebar) / 2, 22 + i * 168); c.rotate(-.035); stiker(c, b, { g, amp: 1.4, maju: Math.max(0, Math.min(1, maju * baris.length - i)), tebal: 28 }); c.restore(); }); }
    cv.style.aspectRatio = lebar + ' / ' + tinggi; ukur(); addEventListener('resize', ukur);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { maju = 1; gambar(); return; }
    let akhir = 0; const jalan = t => { if (!mulai) mulai = t; if (t - akhir > 82) { akhir = t; maju = Math.min(1, (t - mulai) / 1500); g = (g + 1) % 3; gambar(); } if (maju < 1) requestAnimationFrame(jalan); else { g = 0; gambar(); } };
    new IntersectionObserver((e, ob) => { if (e.some(x => x.isIntersecting)) { ob.disconnect(); requestAnimationFrame(jalan); } }, { threshold: .3 }).observe(cv);
  }
  window.Huruf = { susun, tulis, pasang, stiker, cap };
})();
