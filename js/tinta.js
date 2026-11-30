/* Tinta: mesin gambar kecil.
   Satu kumpulan titik bisa digambar sebagai cel berwarna atau sebagai genga (pensil di kertas). */
(function () {
  'use strict';

  // ---------- derau ----------
  const acak = new Uint8Array(512);
  (function () {
    let s = 20240628; // tanggal rilis Look Back
    const p = [...Array(256).keys()];
    for (let i = 255; i > 0; i--) { s = (s * 1103515245 + 12345) & 0x7fffffff; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; }
    for (let i = 0; i < 512; i++) acak[i] = p[i & 255];
  })();
  function grid(ix, iy, b) { return acak[(acak[(acak[ix & 255] + iy) & 255] + b) & 255] / 127.5 - 1; }
  function derau(x, y, b) {
    const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const a = grid(ix, iy, b), c = grid(ix + 1, iy, b), d = grid(ix, iy + 1, b), e = grid(ix + 1, iy + 1, b);
    return a + (c - a) * u + (d - a) * v + (a - c - d + e) * u * v;
  }
  function Rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  // ---------- kurva ----------
  // Titik kembar berurutan = sudut tajam.
  const simpan = new WeakMap();
  function lentur(p, tutup) {
    const k = simpan.get(p); if (k) return k;
    const P = []; for (let i = 0; i < p.length; i += 2) P.push([p[i], p[i + 1]]);
    const ruas = [[]];
    P.forEach((q, i) => {
      const r = ruas[ruas.length - 1];
      if (i && q[0] === P[i - 1][0] && q[1] === P[i - 1][1]) ruas.push([q]); else r.push(q);
    });
    if (tutup) {
      const awal = ruas[0][0];
      if (ruas.length === 1) ruas[0].tutup = true;
      else ruas[ruas.length - 1].push(awal);
    }
    const out = [];
    ruas.forEach(r => {
      const n = r.length; if (n < 2) return;
      const at = i => r.tutup ? r[(i + n) % n] : r[Math.max(0, Math.min(n - 1, i))];
      const akhir = r.tutup ? n : n - 1;
      for (let i = 0; i < akhir; i++) {
        const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2);
        const len = Math.hypot(c[0] - b[0], c[1] - b[1]);
        const m = Math.max(2, Math.min(24, Math.ceil(len / 3.2)));
        for (let j = 0; j < m; j++) {
          const t = j / m, t2 = t * t, t3 = t2 * t, w = .5;
          out.push([
            b[0] + w * ((c[0] - a[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * t2 + (3 * b[0] - a[0] - 3 * c[0] + d[0]) * t3),
            b[1] + w * ((c[1] - a[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * t2 + (3 * b[1] - a[1] - 3 * c[1] + d[1]) * t3)
          ]);
        }
      }
      if (!r.tutup) out.push(r[n - 1].slice());
    });
    simpan.set(p, out);
    return out;
  }
  // geser bersama: titik yang berdekatan ikut bergeser ke arah yang sama
  function goyang(L, g, amp) {
    if (!amp) return L;
    return L.map(q => [q[0] + derau(q[0] * .021, q[1] * .021, 11 + g * 37) * amp, q[1] + derau(q[0] * .021, q[1] * .021, 71 + g * 53) * amp]);
  }

  const tekanan = {
    dua: t => .18 + .82 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, t))), .55),
    masuk: t => .15 + .85 * Math.min(1, t / .55),
    keluar: t => .12 + .88 * Math.min(1, (1 - t) / .6),
    rata: t => .55 + .45 * Math.min(1, Math.min(t, 1 - t) / .06),
  };
  // bentuk poligon goresan dengan tekanan
  function goresan(ctx, L, w, prof, sampai, g) {
    const n0 = L.length; if (n0 < 2) return;
    const n = Math.max(2, Math.ceil(n0 * (sampai == null ? 1 : sampai)));
    const f = tekanan[prof] || tekanan.dua;
    const ki = [], ka = [];
    for (let i = 0; i < n; i++) {
      const a = L[Math.max(0, i - 1)], b = L[Math.min(n0 - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      const t = i / (n0 - 1);
      const h = w * .5 * f(t) * (prof === 'kuas' ? 1 + .05 * derau(L[i][0] * .014, L[i][1] * .014, 5 + (g || 0) * 19) : 1 + .16 * derau(L[i][0] * .06, L[i][1] * .06, 5 + (g || 0) * 19));
      ki.push([L[i][0] - dy * h, L[i][1] + dx * h]); ka.push([L[i][0] + dy * h, L[i][1] - dx * h]);
    }
    ctx.beginPath(); ctx.moveTo(ki[0][0], ki[0][1]);
    for (let i = 1; i < n; i++) ctx.lineTo(ki[i][0], ki[i][1]);
    for (let i = n - 1; i >= 0; i--) ctx.lineTo(ka[i][0], ka[i][1]);
    ctx.closePath(); ctx.fill();
  }
  function jalur(ctx, L) { ctx.beginPath(); ctx.moveTo(L[0][0], L[0][1]); for (let i = 1; i < L.length; i++) ctx.lineTo(L[i][0], L[i][1]); ctx.closePath(); }

  // warna garis mengikuti warna isi (iro-tore), jadi tidak semua garis hitam
  const jejak = {};
  // ---------- melukis satu bagian ----------
  /* bagian: { isi:[warna, titik], bayang:[[warna, titik, jenis, tembus],...], garis:[[tebal, titik, profil, warna],...] } */
  function bagian(ctx, b, o) {
    const g = o.g || 0, amp = o.amp == null ? 1 : o.amp, genga = o.mode === 'genga';
    if (b.isi) {
      const L = goyang(lentur(b.isi[1], true), g, amp);
      if (b.tembus) { // selimut bayangan tembus pandang
        jalur(ctx, L); ctx.globalAlpha = genga ? .25 : b.tembus; ctx.fillStyle = genga ? '#a9cde8' : b.isi[0]; ctx.fill(); ctx.globalAlpha = 1;
      } else {
        jalur(ctx, L);
        ctx.fillStyle = genga ? (o.kertas || "#fbfaf6") : b.isi[0]; ctx.fill();
        if (b.bayang && b.bayang.length && !o.datar) {
          ctx.save(); jalur(ctx, L); ctx.clip();
          b.bayang.forEach(s => {
            const M = goyang(lentur(s[1], true), g, amp);
            jalur(ctx, M);
            if (genga) {
              const merah = s[2] === 'terang';
              ctx.globalAlpha = merah ? .16 : .3; ctx.fillStyle = merah ? '#f0a46a' : '#a9cde8'; ctx.fill();
              ctx.globalAlpha = .75; ctx.lineWidth = 1.3; ctx.strokeStyle = merah ? '#e2603f' : '#6aa5d4'; ctx.stroke();
            } else { ctx.globalAlpha = s[3] || 1; ctx.fillStyle = s[0]; ctx.fill(); }
            ctx.globalAlpha = 1;
          });
          ctx.restore();
        }
      }
    }
    (b.garis || []).forEach(r => {
      if (o.tanpaGaris) return;
      const L = goyang(lentur(r[1], false), g, amp);
      if (genga) {
        ctx.fillStyle = r[3] ? '#55555a' : '#38383c';
        ctx.globalAlpha = .9; goresan(ctx, L, Math.max(1.5, r[0] * .62), r[2], null, g);
        // goresan kedua yang meleset sedikit, seperti pensil diulang
        ctx.globalAlpha = .32;
        const M = L.map(q => [q[0] + derau(q[0] * .012, q[1] * .012, 201) * 4.2, q[1] + derau(q[0] * .012, q[1] * .012, 233) * 4.2]);
        goresan(ctx, M, 1.3, 'dua', null, g); ctx.globalAlpha = 1;
      } else { ctx.fillStyle = r[3] || (b.isi && jejak[b.isi[0]]) || o.tinta || '#17131a'; goresan(ctx, L, r[0] * (o.tebal || .7), r[2], null, g); }
    });
  }

  window.Tinta = { jejak, derau, Rng, lentur, goyang, goresan, jalur, bagian, tekanan };
})();
