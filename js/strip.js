/* Komik 4 panel tiap habis nonton. Satu panel = 640 x 440.
   Cerita 'bioskop': berangkat, filmnya jalan, kredit, pamer. Cerita 'kamar': janji tidur, filmnya jalan, kredit, sudah pagi. */
(function () {
  'use strict';
  const PW = 640, PH = 440, KERTAS = '#fbfaf6', TENANG = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { derau, Rng, lentur, goyang, goresan } = Tinta, campur = Latar.campur;
  const buat = (w, h) => { const k = document.createElement('canvas'); k.width = Math.max(1, Math.ceil(w)); k.height = Math.max(1, Math.ceil(h)); return k; };
  const jepit = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---------- gambar film ----------
  const muat = {}, menunggu = new Set();
  function gambarFilm(f, nama, genga) {
    if (!f.gambar) return kosong(f, genga);
    const u = 'img/cut/' + (nama || f.gambar) + (genga ? '-sketsa' : '') + '.jpg'; let i = muat[u];
    if (!i) { i = muat[u] = new Image(); i.onload = () => { i.siap = true; latarSimpan.clear(); menunggu.forEach(h => h()); }; i.src = u; }
    return i.siap ? i : null;
  }
  // film titipan belum punya gambar: layar tarik kosong, judulnya ditulis tangan
  const kosongSimpan = {};
  function kosong(f, genga) {
    const kunci = f.id + (genga ? 'g' : ''); if (kosongSimpan[kunci]) return kosongSimpan[kunci];
    const k = buat(880, 495), c = k.getContext('2d'), P = Pena(c, genga ? 'genga' : 'warna', 0), w = f.cahaya;
    c.fillStyle = genga ? KERTAS : campur(w, '#20262c', .62); c.fillRect(0, 0, 880, 495);
    if (!genga) { const R = Rng(5); for (let i = 0; i < 40; i++) { const y = R() * 400; Latar.sapuan(c, [[R() * 300, y], [300 + R() * 200, y + 6], [700 + R() * 180, y - 4]], 30 + R() * 40, campur(w, '#20262c', .5 + R() * .3), { alpha: .2, R, bulu: 9 }); } c.fillStyle = campur(w, '#14181c', .75); c.fillRect(0, 418, 880, 80); }
    P.grs([0, 418, 440, 416, 880, 420], 2.4, 'rata');
    P.isi([170, 70, 170, 70, 712, 64, 712, 64, 708, 372, 708, 372, 174, 376, 174, 376], '#f1ead8'); P.grs([170, 70, 170, 70, 712, 64, 712, 64, 708, 372, 708, 372, 174, 376, 174, 376, 170, 70], 3.4, 'rata');
    P.isi([158, 50, 158, 50, 724, 44, 724, 44, 724, 70, 724, 70, 158, 76, 158, 76], '#5b4a38'); P.grs([158, 50, 158, 50, 724, 44, 724, 44, 724, 70, 724, 70, 158, 76, 158, 76, 158, 50], 3, 'rata');
    [[440, 374, 440, 452], [440, 404, 360, 470], [440, 404, 520, 470]].forEach(q => P.grs(q, 6, 'rata', '#2a241c')); P.grs([440, 372, 440, 392], 2, 'rata'); P.isi([434, 388, 446, 388, 448, 402, 432, 402], '#5b4a38');
    c.fillStyle = genga ? '#55555a' : '#2a2420'; c.font = '600 62px Klee'; c.textAlign = 'center'; c.textBaseline = 'middle'; const B = bungkus(c, f.judul, 480).slice(0, 3); B.forEach((b, i) => c.fillText(b, 441, 222 + (i - (B.length - 1) / 2) * 72, 500));
    return kosongSimpan[kunci] = k;
  }
  function bungkus(c, teks, lebar) { const o = ['']; teks.split(' ').forEach(w => { const j = o[o.length - 1], n = j ? j + ' ' + w : w; if (j && c.measureText(n).width > lebar) o.push(w); else o[o.length - 1] = n; }); return o; }

  // ---------- pena: perintah yang sama, hasilnya cat atau pensil ----------
  function Pena(c, mode, g) {
    const G = mode === 'genga';
    const P = {
      c, G, g, mode,
      isi(p, w, a) { const L = goyang(lentur(p, true), g, a == null ? 1 : a); Tinta.jalur(c, L); c.fillStyle = G ? KERTAS : w; c.fill(); return P; },
      tutup(p, w, al) { const L = goyang(lentur(p, true), g, 1); Tinta.jalur(c, L); c.globalAlpha = G ? .28 : al == null ? 1 : al; c.fillStyle = G ? '#a9cde8' : w; c.fill(); c.globalAlpha = 1; return P; },
      rata(x, y, w, h, warna) { c.fillStyle = G ? KERTAS : warna; c.fillRect(x, y, w, h); return P; },
      grs(p, w, prof, warna) { const L = goyang(lentur(p, false), g, 1); c.fillStyle = G ? '#4a4a4f' : warna || '#17131a'; c.globalAlpha = G ? .85 : 1; goresan(c, L, G ? Math.max(1.4, w * .6) : w, prof || 'dua', null, g); c.globalAlpha = 1; return P; },
      kotak(x, y, w, h, warna, tebal) { const p = [x, y, x, y, x + w, y, x + w, y, x + w, y + h, x + w, y + h, x, y + h, x, y + h]; P.isi(p, warna, .8); if (tebal) P.grs([...p, x, y], tebal, 'rata'); return P; },
      bundar(x, y, r, warna, tebal, ry) { const p = []; for (let i = 0; i < 12; i++) p.push(x + Math.cos(i / 12 * 6.2832) * r, y + Math.sin(i / 12 * 6.2832) * (ry || r)); P.isi(p, warna, .8); if (tebal) P.grs([...p, p[0], p[1]], tebal, 'rata'); return P; },
      kuas(p, w, warna, o) { if (!G) Latar.sapuan(c, lentur(p, false), w, warna, o); return P; },
      foto(f, nama, x, y, w, h, gelap) { const im = gambarFilm(f, nama, G), iw = im && (im.naturalWidth || im.width), ih = im && (im.naturalHeight || im.height); if (!im) { P.rata(x, y, w, h, f.cahaya); return P; } const s = Math.max(w / iw, h / ih), sw = w / s, sh = h / s; c.drawImage(im, (iw - sw) / 2, (ih - sh) / 2, sw, sh, x, y, w, h); if (gelap && !G) { c.fillStyle = 'rgba(10,12,14,' + gelap + ')'; c.fillRect(x, y, w, h); } return P; },
    };
    return P;
  }
  const opsi = (P, o) => ({ mode: P.mode, g: P.g, amp: P.G ? 2 : 1, tebal: .95, kertas: KERTAS, ...o });
  // sosok dari depan / dari belakang; x,y = tengah kepala
  function sosok(P, nama, x, y, s, o) {
    const c = P.c, q = opsi(P, o); c.save(); c.translate(x, y); c.scale(s, s); c.translate(-446, -512); Tokoh.badan.forEach(b => Tinta.bagian(c, b, q));
    const gr = o && o.gerak || [0, 0]; c.translate(446 + gr[0], 632 + gr[1]); c.rotate(o && o.miring || 0); c.translate(-446, -632); Tokoh.kepala(c, nama, q); c.restore();
  }
  function punggung(P, x, y, s, o) {
    const c = P.c, q = opsi(P, o); c.save(); c.translate(x, y); c.scale(s, s); c.translate(-415, -490); Belakang.badan.forEach(b => Tinta.bagian(c, b, q)); Tinta.bagian(c, Belakang.leher, q);
    c.save(); c.translate(415, 606); c.rotate(o && o.miring || 0); c.scale(1.09, 1.09); c.translate(-415, -606); Belakang.kepala(c, o && o.noleh || 0, q); c.restore(); Tinta.bagian(c, Belakang.kerah, q); c.restore();
  }
  let tmp = null;
  function lapis(c, gambar) { if (!tmp || tmp.width !== c.canvas.width || tmp.height !== c.canvas.height) tmp = buat(c.canvas.width, c.canvas.height); const k = tmp.getContext('2d'); k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'source-over'; k.globalAlpha = 1; k.clearRect(0, 0, tmp.width, tmp.height); k.setTransform(c.getTransform()); gambar(k); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(tmp, 0, 0); c.restore(); }

  // ---------- kotak teks dan balon ----------
  function narasi(P, teks, x, y) {
    const c = P.c; c.font = '600 33px Klee'; const w = c.measureText(teks).width + 30; x = x == null ? 14 : x; y = y == null ? 14 : y;
    c.fillStyle = '#fffefb'; c.fillRect(x, y, w, 50); const g = P.g; P.grs([x, y, x, y, x + w, y - 1, x + w, y - 1, x + w, y + 50, x + w, y + 50, x, y + 51, x, y + 51, x, y], 3, 'rata');
    c.fillStyle = P.G ? '#55555a' : '#1c1a1d'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(teks, x + 15, y + 26); void g;
  }
  function balon(P, teks, cx, cy, lebar, ekor) {
    const c = P.c; let uk = 37; c.font = '600 ' + uk + 'px Klee'; let B = bungkus(c, teks, lebar - 64); while (B.length > 4 && uk > 25) { uk -= 2; c.font = '600 ' + uk + 'px Klee'; B = bungkus(c, teks, lebar - 64); }
    const h = B.length * uk * 1.24 + 58, w = Math.min(lebar, Math.max(...B.map(b => c.measureText(b).width)) + 78), a = w / 2, b = h / 2, p = []; cy = Math.max(cy, b + 16);
    const n = 14; for (let i = 0; i < n; i++) { const t = i / n * 6.2832, e = .62; p.push(cx + Math.sign(Math.cos(t)) * Math.pow(Math.abs(Math.cos(t)), e) * a, cy + Math.sign(Math.sin(t)) * Math.pow(Math.abs(Math.sin(t)), e) * b); }
    const samping = Math.abs(ekor[0] - cx) > a * 1.15, sx = cx + (ekor[0] > cx ? 1 : -1) * a * .34, ek = samping ? (() => { const s = ekor[0] > cx ? 1 : -1, x = cx + s * (a - 12); return [x, cy - 16, x, cy - 16, (x + ekor[0]) / 2, (cy - 14 + ekor[1]) / 2 - 4, ekor[0], ekor[1], ekor[0], ekor[1], (x + ekor[0]) / 2, (cy + 24 + ekor[1]) / 2 + 2, x, cy + 24, x, cy + 24]; })() : [sx - 20, cy + b - 12, sx - 20, cy + b - 12, (sx + ekor[0]) / 2 - 10, (cy + b + ekor[1]) / 2, ekor[0], ekor[1], ekor[0], ekor[1], (sx + ekor[0]) / 2 + 12, (cy + b + ekor[1]) / 2 - 6, sx + 24, cy + b - 12, sx + 24, cy + b - 12];
    const putih = (q, w2) => { const L = goyang(lentur(q, true), P.g, 1.4); Tinta.jalur(c, L); c.fillStyle = '#fffefb'; c.fill(); if (w2) { c.fillStyle = P.G ? '#4a4a4f' : '#17131a'; goresan(c, [...L, L[0]], w2, 'rata', 1, P.g); } };
    putih(ek, 3.6); putih(p, 3.6); putih(ek); // ekor menyatu dengan balonnya
    c.fillStyle = P.G ? '#55555a' : '#1c1a1d'; c.textAlign = 'center'; c.textBaseline = 'middle'; B.forEach((s, i) => c.fillText(s, cx, cy + (i - (B.length - 1) / 2) * uk * 1.24 + 1));
  }
  const polos = f => f.judul.replace(/\s*\(.*\)/, '').trim();
  const bisaHuruf = s => /^[A-PR-WYZ ?]+$/.test(s);
  function papanJudul(P, f, x, y, w, h) {
    const c = P.c, s = polos(f).toUpperCase(); c.save();
    if (bisaHuruf(s)) { const k = s.split(' '), coba = baris => { const S = baris.map((b, i) => Huruf.susun(b, 13, 11 + i * 7)); return { baris, S, z: Math.min(w / Math.max(...S.map(q => q.lebar)), h / (baris.length * 164)) }; }; let p = coba([s]); for (let m = 1; m < k.length; m++) { const q = coba([k.slice(0, m).join(' '), k.slice(m).join(' ')]); if (q.z > p.z) p = q; } const { baris, S, z } = p; S.forEach((q, i) => { c.save(); c.translate(x + (w - q.lebar * z) / 2, y + h / 2 - baris.length * 82 * z + i * 164 * z + 6 * z); c.scale(z, z); Huruf.tulis(c, q, { warna: P.G ? '#55555a' : '#26262a', tebal: P.G ? 9 : 22, g: P.g, amp: 2 }); c.restore(); }); }
    else { c.fillStyle = P.G ? '#55555a' : '#26262a'; c.textAlign = 'center'; c.textBaseline = 'middle'; let u = 54; c.font = '900 ' + u + 'px Zen'; while (c.measureText(polos(f)).width > w && u > 22) { u -= 2; c.font = '900 ' + u + 'px Zen'; } c.fillText(polos(f), x + w / 2, y + h / 2); }
    c.restore();
  }
  const GERAK = { merinding: (t, g) => [(g - 1) * 1.8, 0], ketawa: t => [0, Math.abs(Math.sin(t * 9)) * -5], mewek: t => [0, Math.max(0, Math.sin(t * 6)) * 2.8] };
  const gerak = (nama, t, g) => (GERAK[nama] || (() => [0, Math.sin(t * 1.5) * 1.8]))(t, g);
  const kedip = t => (t % 3.1) < .16;

  // ---------- CERITA ----------
  // panel kredit dipakai dua cerita
  const kredit = {
    latar(P, l) { P.rata(0, 0, PW, PH, '#171c22'); if (!P.G) { const R = Rng(3); for (let i = 0; i < 22; i++) { const y = R() * PH; P.kuas([-20, y, 320, y + (R() - .5) * 40, 660, y], 40 + R() * 50, i % 3 ? '#1b2129' : '#12161b', { alpha: .3, R, bulu: 10 }); } } void l; },
    depan(P, l, t) {
      const c = P.c, R = Rng(12); c.fillStyle = P.G ? '#8a8a90' : '#cfd2cf'; c.globalAlpha = P.G ? .5 : .62;
      for (let i = 0; i < 18; i++) { const y = (((i * 30 - t * 24) % 540) + 540) % 540 - 40, a = 46 + R() * 60, b = 50 + R() * 70; c.fillRect(150 - a, y, a, 7); c.fillRect(492, y, b, 7); } c.globalAlpha = 1;
      const gambar = k => { const Q = Pena(k, P.mode, P.g), gr = gerak(l.muka, t, P.g); sosok(Q, l.muka, 322, 262, 1.16, { gerak: gr, lx: 0, ly: -.6, tebal: .9, kedip: l.muka !== 'mewek' && kedip(t + 1), miring: Math.sin(t * .8) * .012 });
        if (P.G) return; k.save(); k.globalCompositeOperation = 'source-atop'; const kuat = .82 + .18 * derau(t * 5, 1, 3);
        k.fillStyle = l.f.cahaya; k.globalAlpha = .24 * kuat; k.fillRect(0, 0, PW, PH);
        const B = goyang(lentur([372, -10, 366, 70, 374, 120, 356, 170, 350, 210, 362, 236, 346, 262, 356, 290, 330, 340, 300, 380, 268, 460], false), P.g, 3); k.globalAlpha = .62; k.fillStyle = '#161b28'; k.beginPath(); k.moveTo(PW + 20, -20); B.forEach(q => k.lineTo(q[0], q[1])); k.lineTo(PW + 20, 480); k.fill(); k.restore(); };
      lapis(c, gambar); narasi(P, 'Kredit jalan.');
    },
  };
  const CERITA = {
    bioskop: [
      { // berangkat
        latar(P, l) {
          P.rata(0, 0, PW, PH, '#8fa3b8'); const R = Rng(4);
          for (let i = 0; i < 34; i++) { const y = R() * 330, u = y / 330; P.kuas([-20, y, 130, y + (R() - .5) * 26, 280, y], 26 + R() * 40, campur('#6f89a8', '#f0c49a', jepit(u + (R() - .5) * .2, 0, 1)), { alpha: .34, R, bulu: 11 }); }
          P.isi([0, 250, 0, 250, 36, 248, 36, 248, 36, 226, 36, 226, 88, 224, 88, 224, 88, 262, 88, 262, 150, 260, 150, 260, 150, 380, 150, 380, 0, 380, 0, 380], '#5b6a80').grs([0, 250, 36, 248, 36, 248, 36, 226, 36, 226, 88, 224, 88, 224, 88, 262, 88, 262, 150, 260], 2, 'rata', '#3a4658');
          if (!P.G) { P.c.fillStyle = '#f2d18a'; [[12, 270], [50, 246], [66, 246], [50, 274], [104, 282], [122, 282], [104, 306]].forEach(q => P.c.fillRect(q[0], q[1], 9, 13)); }
          // gedung
          P.isi([196, -10, 196, -10, 660, -10, 660, -10, 660, 384, 660, 384, 196, 384, 196, 384], '#b98f63'); for (let i = 0; i < 16; i++) { const y = -4 + R() * 60; P.kuas([190, y, 420, y + 4, 660, y], 16 + R() * 18, ['#c79f74', '#a97f55', '#b98f63'][i % 3], { alpha: .3, R, bulu: 8 }); }
          P.tutup([196, 150, 196, 150, 660, 144, 660, 144, 660, 384, 660, 384, 196, 384, 196, 384], '#4a2f22', .62); P.grs([196, -10, 197, 384], 3.4, 'rata');
          // pintu kaca
          P.kotak(452, 186, 170, 198, '#2c2320', 3.4); [[462, 196, 70, 188], [542, 196, 70, 188]].forEach(q => { P.kotak(...q, '#e6c183', 2.4); if (!P.G) { P.c.fillStyle = 'rgba(255,246,220,.55)'; P.c.beginPath(); P.c.moveTo(q[0] + 8, q[1] + q[3]); P.c.lineTo(q[0] + 44, q[1]); P.c.lineTo(q[0] + 62, q[1]); P.c.lineTo(q[0] + 26, q[1] + q[3]); P.c.fill(); } }); P.grs([524, 288, 524, 330], 5, 'rata', '#2c2320').grs([550, 288, 550, 330], 5, 'rata', '#2c2320');
          // poster
          (l.gambar && l.gambar.length > 2 ? [[300, 64, l.gambar[1]], [376, 64, l.gambar[2]]] : [[308, 118, l.f.gambar]]).forEach(q => { P.kotak(q[0], 198, q[1], 104, '#2c2320', 2.6); P.foto(l.f, q[2], q[0] + 6, 204, q[1] - 12, 92); });
          // trotoar
          P.isi([-10, 382, -10, 382, 660, 380, 660, 380, 660, 460, 660, 460, -10, 460, -10, 460], '#8a7f77').grs([-10, 382, 320, 380, 660, 381], 3, 'rata'); for (let i = 0; i < 8; i++) P.kuas([0, 392 + i * 7, 320, 394 + i * 7, 640, 390 + i * 7], 12, i % 2 ? '#978c83' : '#7a7069', { alpha: .35, R, bulu: 7 });
          [[250, 384, 190, 450], [400, 383, 390, 450], [540, 382, 580, 450]].forEach(q => P.grs(q, 1.8, 'rata', '#5d544d')); P.tutup([446, 386, 628, 384, 660, 440, 420, 446], '#f3d59a', .5);
          // papan nama
          P.isi([206, 58, 206, 58, 186, 76, 186, 76, 188, 150, 188, 150, 208, 160, 208, 160], '#8d2415').grs([206, 58, 186, 76, 186, 76, 188, 150, 188, 150, 208, 160], 3.2, 'rata');
          P.isi([206, 56, 206, 56, 632, 42, 632, 42, 636, 150, 636, 150, 208, 160, 208, 160], '#c8341f').grs([206, 56, 206, 56, 632, 42, 632, 42, 636, 150, 636, 150, 208, 160, 208, 160, 206, 56], 3.8, 'rata');
          P.isi([228, 76, 228, 76, 612, 63, 612, 63, 615, 131, 615, 131, 230, 140, 230, 140], '#f6ecd2').grs([228, 76, 228, 76, 612, 63, 612, 63, 615, 131, 615, 131, 230, 140, 230, 140, 228, 76], 2.4, 'rata');
          P.c.save(); P.c.translate(236, 78); P.c.rotate(-.031); papanJudul(P, l.f, 6, 0, 356, 60); P.c.restore();
        },
        depan(P, l, t) {
          const c = P.c; for (let i = 0; i < 24; i++) { const u = i / 23, atas = i % 2 === 0, x = 220 + u * 400, y = atas ? 66 - u * 13 : 150 - u * 9; const nyala = P.G ? false : (i + Math.floor(t * 4)) % 3 !== 0; c.fillStyle = P.G ? KERTAS : nyala ? '#ffe9a6' : '#e09a5a'; c.beginPath(); c.arc(x, y, 4.6, 0, 7); c.fill(); c.lineWidth = 1.3; c.strokeStyle = P.G ? '#6a6a70' : '#6e1d10'; c.stroke(); }
          sosok(P, 'senyum', 132, 244, .66, { lx: 3.6, ly: -1.6, kedip: kedip(t), gerak: gerak('senyum', t, P.g), angin: Math.sin(t) * .5 }); narasi(P, 'Berangkat.');
        },
      },
      { // filmnya jalan
        latar(P) { P.rata(0, 0, PW, PH, '#151a1f'); const R = Rng(9); for (let i = 0; i < 26; i++) { const y = R() * PH; P.kuas([-20, y, 320, y + (R() - .5) * 30, 660, y], 34 + R() * 40, ['#1b2228', '#11161a', '#20282e'][i % 3], { alpha: .3, R, bulu: 9 }); } [[0, 0, 60], [640, 640, 580]].forEach(q => { P.isi([q[0], -10, q[0], -10, q[2], -10, q[2], -10, q[2] + (q[2] < 300 ? -8 : 8), 160, q[2], 330, q[2], 330, q[1], 340, q[1], 340], '#5a1d17').grs([q[2], -10, q[2] + (q[2] < 300 ? -8 : 8), 160, q[2], 330], 3, 'rata'); [.3, .6].forEach(u => P.grs([q[0] + (q[2] - q[0]) * u, -10, q[0] + (q[2] - q[0]) * u, 330], 2, 'rata', '#3a100c')); }); },
        depan(P, l, t) {
          const c = P.c, daftar = l.gambar && l.gambar.length ? l.gambar : [l.f.gambar], n = Math.floor(t / 2.6) % daftar.length; P.foto(l.f, daftar[n], 84, 34, 472, 266); if (!P.G) { c.fillStyle = 'rgba(255,255,255,' + (.04 + .04 * derau(t * 6, 1, 2)) + ')'; c.fillRect(84, 34, 472, 266); }
          P.grs([84, 34, 84, 34, 556, 34, 556, 34, 556, 300, 556, 300, 84, 300, 84, 300, 84, 34], 4, 'rata');
          for (let k = 0; k < 2; k++) for (let i = 0; i < 7; i++) { const x = 70 + i * 86 + k * 40, y = 322 + k * 24; P.bundar(x, y - 12, 13, k ? '#0b0f12' : '#11171b', 1.6, 15); P.isi([x - 34, y + 34, x - 32, y + 8, x - 12, y, x + 12, y, x + 32, y + 8, x + 34, y + 34], k ? '#0b0f12' : '#11171b'); }
          lapis(c, k => { const Q = Pena(k, P.mode, P.g); punggung(Q, 320, 322, .56, { miring: Math.sin(t * .7) * .02 }); if (!P.G) { k.globalCompositeOperation = 'source-atop'; const w = l.f.cahaya, gr = k.createLinearGradient(0, 230, 0, 420); gr.addColorStop(0, w + '4a'); gr.addColorStop(.4, w + '18'); gr.addColorStop(1, w + '00'); k.globalAlpha = .7 + .3 * derau(t * 5, 3, 2); k.fillStyle = gr; k.fillRect(0, 0, PW, PH); } });
          P.isi([176, 460, 176, 460, 182, 398, 206, 384, 320, 380, 434, 384, 458, 398, 464, 460, 464, 460], '#6b241b').tutup([176, 460, 182, 398, 206, 386, 226, 398, 220, 460], '#3d120d', .7).grs([176, 460, 182, 398, 206, 384, 320, 380, 434, 384, 458, 398, 464, 460], 3.6, 'rata'); narasi(P, 'Filmnya jalan.');
        },
      },
      kredit,
      { // pamer
        latar(P, l) {
          P.rata(0, 0, PW, PH, '#f7e08f'); const c = P.c, R = Rng(22); c.fillStyle = P.G ? '#b9b9bd' : '#e3c766'; // garis pusat seperti di komik
          for (let i = 0; i < 70; i++) { const a = i / 70 * 6.2832 + R() * .06, r0 = 250 + R() * 90, cx = 420, cy = 220; goresan(c, [[cx + Math.cos(a) * 620, cy + Math.sin(a) * 560], [cx + Math.cos(a) * (620 + r0) / 2, cy + Math.sin(a) * (560 + r0) / 2], [cx + Math.cos(a) * r0, cy + Math.sin(a) * r0 * .9]], 4 + R() * 7, 'keluar'); } void l;
        },
        depan(P, l, t) {
          const nama = l.muka === 'ketawa' ? 'ketawa' : 'senyum'; sosok(P, nama, 452, 214, .74, { lx: -3.8, ly: 1.8, kedip: kedip(t + .7), gerak: [0, Math.sin(t * 2.4) * 2] });
          const d = Math.sin(t * 7) * 1.4; P.c.save(); P.c.translate(0, d); tanganHp(P); P.c.restore();
          balon(P, l.kata || 'Barusan nonton ' + polos(l.f) + '!', 176, 122, 330, [206, 262]); narasi(P, 'Habis itu.', 448, 380);
        },
      },
    ],
    kamar: [
      { latar: P => kamar(P, false), depan(P, l, t) { jam(P, 22, 40, t); sosok(P, 'senyum', 150, 258, .7, { lx: 3, ly: -2, kedip: kedip(t), gerak: gerak('senyum', t, P.g) }); narasi(P, 'Satu film, habis itu tidur.'); } },
      { // filmnya jalan, di meja
        latar(P) {
          P.rata(0, 0, PW, PH, '#26303f'); const R = Rng(31); for (let i = 0; i < 24; i++) { const y = R() * 330; P.kuas([-20, y, 320, y + (R() - .5) * 30, 660, y], 30 + R() * 40, ['#2b3647', '#222b39', '#303c4e'][i % 3], { alpha: .34, R, bulu: 9 }); }
          P.kotak(36, 70, 150, 176, '#131c30', 4); if (!P.G) { P.c.fillStyle = '#dfe4ee'; [[60, 100], [96, 132], [150, 92], [132, 176], [70, 200], [164, 150]].forEach(q => P.c.fillRect(q[0], q[1], 2.6, 2.6)); } P.grs([111, 70, 111, 246], 4, 'rata').grs([36, 158, 186, 158], 4, 'rata').bundar(150, 118, 16, '#f0e4b8', 0);
          P.isi([22, 60, 22, 60, 60, 60, 60, 60, 52, 160, 64, 268, 64, 268, 18, 268, 18, 268], '#4a5a74').grs([60, 60, 52, 160, 64, 268], 2.6, 'rata');
          P.isi([-10, 332, -10, 332, 660, 328, 660, 328, 660, 460, 660, 460, -10, 460, -10, 460], '#4b3a2c').grs([-10, 332, 320, 330, 660, 329], 3.6, 'rata'); for (let i = 0; i < 9; i++) P.kuas([0, 342 + i * 11, 300, 346 + i * 11, 640, 340 + i * 11], 13, i % 2 ? '#56432f' : '#413225', { alpha: .4, R, bulu: 8 });
          [[548, 276, 18, 54, '#8d3a2a'], [568, 268, 22, 62, '#4f6f5a'], [592, 282, 16, 48, '#c19a4e'], [610, 272, 20, 58, '#5a6f92']].forEach(q => P.kotak(...q, 2.4));
          P.isi([214, 300, 214, 300, 246, 300, 246, 300, 242, 334, 218, 334], '#d8d2c2').grs([214, 300, 218, 334, 242, 334, 246, 300], 2.6, 'rata').grs([246, 306, 258, 312, 254, 324, 243, 326], 2.4, 'dua');
          P.kotak(262, 56, 290, 182, '#14171b', 4).isi([392, 238, 392, 238, 424, 238, 424, 238, 430, 318, 430, 318, 386, 318, 386, 318], '#1b1f24').grs([392, 238, 386, 318, 386, 318, 430, 318, 430, 318, 424, 238], 3, 'rata').isi([350, 318, 466, 318, 474, 330, 342, 330], '#1b1f24').grs([350, 318, 466, 318, 474, 330, 342, 330, 350, 318], 2.6, 'rata');
        },
        depan(P, l, t) {
          const c = P.c, daftar = l.gambar && l.gambar.length ? l.gambar : [l.f.gambar], n = Math.floor(t / 2.6 + .5) % daftar.length; P.foto(l.f, daftar[n], 272, 66, 270, 162); if (!P.G) { c.save(); c.beginPath(); c.rect(0, 331, PW, 120); c.clip(); c.globalAlpha = .2 + .05 * derau(t * 5, 2, 4); c.fillStyle = l.f.cahaya; c.beginPath(); c.moveTo(262, 331); c.lineTo(552, 329); c.lineTo(640, 450); c.lineTo(150, 450); c.fill(); c.restore(); }
          lapis(c, k => { const Q = Pena(k, P.mode, P.g); punggung(Q, 250, 300, .68, { miring: .03 + Math.sin(t * .7) * .02 }); if (!P.G) { k.globalCompositeOperation = 'source-atop'; const w = l.f.cahaya, gr = k.createLinearGradient(130, 340, 400, 250); gr.addColorStop(0, w + '00'); gr.addColorStop(.6, w + '22'); gr.addColorStop(1, w + '99'); k.globalAlpha = .75 + .25 * derau(t * 5, 3, 2); k.fillStyle = gr; k.fillRect(0, 0, PW, PH); } }); narasi(P, 'Filmnya jalan.');
        },
      },
      kredit,
      { latar: P => kamar(P, true), depan(P, l, t) { jam(P, 4, 10, t); sosok(P, 'bengong', 452, 262, .7, { lx: -2, ly: .6, kedip: (t % 2.2) < .5, gerak: [0, Math.sin(t) * 2], miring: .03 }); balon(P, l.kata || 'Satu film lagi.', 176, 318, 300, [372, 300]); narasi(P, 'Jam empat.'); } },
    ],
  };
  // kamar: dinding, jendela, jam
  function kamar(P, pagi) {
    P.rata(0, 0, PW, PH, pagi ? '#dcb690' : '#4d5a70'); const R = Rng(pagi ? 8 : 6); for (let i = 0; i < 30; i++) { const y = R() * PH; P.kuas([-20, y, 320, y + (R() - .5) * 30, 660, y], 34 + R() * 44, (pagi ? ['#e3c19c', '#d3aa82', '#e9cba9'] : ['#54627a', '#465267', '#5b6980'])[i % 3], { alpha: .32, R, bulu: 10 }); }
    const x = pagi ? 40 : 396; P.kotak(x, 92, 204, 190, pagi ? '#f6c79b' : '#17213a', 4.4);
    if (!P.G) { const c = P.c; if (pagi) { [['#f9dcae', 190], ['#f4b98d', 222], ['#e79a82', 250]].forEach(q => { c.fillStyle = q[0]; c.fillRect(x + 4, q[1], 196, 282 - q[1] - 3); }); c.fillStyle = '#fff3cf'; c.beginPath(); c.arc(x + 128, 250, 26, 0, 7); c.fill(); c.fillStyle = '#9b6f6a'; c.beginPath(); c.moveTo(x + 4, 279); c.lineTo(x + 4, 256); c.lineTo(x + 60, 240); c.lineTo(x + 120, 264); c.lineTo(x + 200, 250); c.lineTo(x + 200, 279); c.fill(); } else { c.fillStyle = '#e6ebf4';[[430, 130], [470, 170], [556, 120], [520, 210], [572, 236], [440, 240], [500, 140]].forEach(q => c.fillRect(q[0], q[1], 3, 3)); c.fillStyle = '#f2e8c4'; c.beginPath(); c.arc(548, 158, 22, 0, 7); c.fill(); c.fillStyle = '#17213a'; c.beginPath(); c.arc(538, 152, 19, 0, 7); c.fill(); } }
    P.grs([x + 102, 92, x + 102, 282], 4, 'rata').grs([x, 188, x + 204, 188], 4, 'rata').isi([x - 14, 280, x - 14, 280, x + 218, 278, x + 218, 278, x + 218, 296, x + 218, 296, x - 14, 298, x - 14, 298], pagi ? '#b98a64' : '#394356').grs([x - 14, 280, x - 14, 280, x + 218, 278, x + 218, 278, x + 218, 296, x + 218, 296, x - 14, 298, x - 14, 298, x - 14, 280], 3, 'rata');
    const g = pagi ? '#c7744a' : '#8a3a30'; [[x - 22, 1], [x + 226, -1]].forEach(q => { const s = q[1]; P.isi([q[0], 78, q[0], 78, q[0] + s * 50, 80, q[0] + s * 50, 80, q[0] + s * 36, 180, q[0] + s * 54, 320, q[0] + s * 54, 320, q[0] - s * 4, 322, q[0] - s * 4, 322], g).grs([q[0] + s * 50, 80, q[0] + s * 36, 180, q[0] + s * 54, 320, q[0] + s * 54, 320, q[0] - s * 4, 322], 3, 'rata').grs([q[0] + s * 20, 84, q[0] + s * 14, 200, q[0] + s * 24, 316], 2, 'rata'); }); P.grs([x - 44, 77, x + 102, 75, x + 248, 78], 6, 'rata', '#2c2320');
    if (pagi && !P.G) { P.c.fillStyle = 'rgba(255,240,205,.34)'; P.c.beginPath(); P.c.moveTo(x + 10, 298); P.c.lineTo(x + 200, 296); P.c.lineTo(x + 420, 450); P.c.lineTo(x + 130, 450); P.c.fill(); }
  }
  function jam(P, j, m, t) {
    const x = j < 12 ? 586 : 334, y = j < 12 ? 70 : 146, r = 44; P.bundar(x, y, r, '#f6efdd', 4); P.bundar(x, y, r - 8, '#fffaf0', 1.6); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; P.grs([x + Math.cos(a) * 30, y + Math.sin(a) * 30, x + Math.cos(a) * 33.5, y + Math.sin(a) * 33.5], i % 3 ? 1.6 : 3, 'rata'); }
    const tunjuk = (a, p, w, c) => P.grs([x - Math.sin(a) * 5, y + Math.cos(a) * 5, x + Math.sin(a) * p * .5, y - Math.cos(a) * p * .5, x + Math.sin(a) * p, y - Math.cos(a) * p], w, 'rata', c); tunjuk((j % 12 + m / 60) / 12 * 6.2832, 19, 5); tunjuk(m / 60 * 6.2832, 28, 3.6); tunjuk(Math.floor(t) % 60 / 60 * 6.2832, 29, 1.6, '#c8341f');
  }
  // tangan pegang HP, dilihat dari belakang HP-nya
  function tanganHp(P) {
    const K = Tokoh.K;
    P.isi([318, 470, 318, 470, 286, 418, 268, 384, 292, 360, 322, 350, 372, 392, 430, 440, 452, 470, 452, 470], K.jaket).tutup([318, 470, 286, 418, 268, 384, 284, 378, 316, 420, 360, 470], K.jaketB, 1).grs([318, 470, 286, 418, 268, 384, 292, 360, 322, 350, 372, 392, 430, 440], 3.6, 'rata');
    P.isi([276, 388, 250, 366, 238, 336, 244, 312, 262, 300, 296, 306, 316, 330, 320, 352, 300, 372], K.kulit).grs([276, 388, 250, 366, 238, 336, 244, 312, 262, 300, 296, 306, 316, 330, 320, 352, 300, 372], 3, 'rata', '#45251a');
    P.isi([206, 258, 214, 248, 286, 234, 298, 240, 328, 382, 320, 394, 248, 408, 236, 400], '#23262c').tutup([206, 258, 214, 248, 232, 245, 262, 405, 248, 408, 236, 400], '#3a3f48', 1).grs([206, 258, 214, 248, 286, 234, 298, 240, 328, 382, 320, 394, 248, 408, 236, 400, 206, 258], 3.4, 'rata');
    P.isi([222, 262, 226, 256, 250, 251, 256, 256, 261, 282, 257, 288, 233, 293, 228, 288], '#12151a').grs([222, 262, 226, 256, 250, 251, 256, 256, 261, 282, 257, 288, 233, 293, 228, 288, 222, 262], 2, 'rata'); P.bundar(236, 266, 5.6, '#4c5f6e', 1.6).bundar(247, 279, 5.6, '#4c5f6e', 1.6);
    [[342, 322, 300, 312, 262, 318, 252, 327, 262, 336, 300, 334, 340, 346], [348, 346, 306, 338, 266, 344, 257, 353, 267, 362, 306, 358, 346, 370], [350, 370, 312, 364, 274, 370, 266, 378, 275, 387, 312, 382, 346, 392]].forEach(p => { P.isi(p, K.kulit).tutup([p[12], p[13], p[10], p[11], p[8], p[9], p[8] + 30, p[9] - 6, p[0], (p[1] + p[13]) / 2], K.kulitB, .9).grs(p, 2.8, 'rata', '#45251a'); });
    P.isi([352, 316, 366, 340, 366, 372, 354, 398, 338, 396, 330, 366, 334, 330], K.kulit).grs([346, 314, 362, 336, 366, 366, 356, 396], 2.8, 'rata', '#45251a');
    // gelangnya
    [['#fbf7ec', 336, 404], ['#b8402f', 349, 408], ['#fbf7ec', 362, 407]].forEach(q => P.bundar(q[1], q[2], 8.4, q[0], 2));
  }

  // ---------- melukis satu panel ----------
  const latarSimpan = new Map();
  function lukis(cv, l, i, o) {
    const c = o.c || cv.getContext('2d'), k = cv.width / PW, mode = o.mode || 'warna', g = o.g || 0, isi = (CERITA[l.tempat] || CERITA.kamar)[i];
    const kunci = [l.id, l.tempat, i, mode, cv.width].join('|'); let b = latarSimpan.get(kunci);
    if (!b) { b = buat(cv.width, cv.height); const bc = b.getContext('2d'); bc.setTransform(k, 0, 0, k, 0, 0); isi.latar(Pena(bc, mode, 0), l); latarSimpan.set(kunci, b); }
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.drawImage(b, 0, 0); c.setTransform(k, 0, 0, k, 0, 0); const P = Pena(c, mode, g); isi.depan(P, l, o.t || 0, o); P.grs([2, 2, 2, 2, PW - 2, 3, PW - 2, 3, PW - 3, PH - 2, PW - 3, PH - 2, 3, PH - 3, 3, PH - 3, 2, 2], 9, 'rata'); c.setTransform(1, 0, 0, 1, 0, 0);
  }
  const SEBUT = { senyum: 'tersenyum', ketawa: 'tertawa', mewek: 'menangis', bengong: 'bengong', mikir: 'mikir', merinding: 'merinding' };
  function tulisan(l, i) {
    const f = l.f.judul; return l.tempat === 'bioskop' ? ['Gelang berdiri di depan bioskop yang memutar ' + f + '.', 'Dari belakang: Gelang menonton di kursi bioskop.', 'Kredit jalan. Muka Gelang ' + SEBUT[l.muka] + '.', 'Gelang mengetik di HP: ' + (l.kata || 'Barusan nonton ' + polos(l.f) + '!')][i]
      : ['Malam, jam sebelas kurang dua puluh. Satu film, habis itu tidur.', 'Dari belakang: Gelang menonton ' + f + ' di meja kamarnya.', 'Kredit jalan. Muka Gelang ' + SEBUT[l.muka] + '.', 'Jam empat pagi. Gelang: ' + (l.kata || 'Satu film lagi.')][i];
  }
  // pasang satu panel di halaman: pensil dulu, lalu dicat, lalu hidup
  function pasang(cv, l, i) {
    const d = Math.min(1.5, Math.max(1, (devicePixelRatio || 1) * .8)); cv.width = PW * d; cv.height = PH * d; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', tulisan(l, i));
    const c = cv.getContext('2d'), w = buat(cv.width, cv.height); let tampak = false, mulai = 0, tik = -1, selesai = false;
    function satu(ms) {
      if (!cv.isConnected) { tampak = false; return; } if (!tampak) return; requestAnimationFrame(satu); const t = ms / 1000, n = Math.floor(t * 12); if (n === tik) return; tik = n; if (selesai && n % 2) return; const g = Math.floor(n / 2) % 3;
      if (!mulai) mulai = t; const T = t - mulai, p1 = jepit(T / .75, 0, 1), p2 = jepit((T - .65) / .85, 0, 1);
      if (p2 >= 1) { selesai = true; lukis(cv, l, i, { t, g }); return; }
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = KERTAS; c.fillRect(0, 0, cv.width, cv.height);
      lukis(w, l, i, { t, g, mode: 'genga' }); c.save(); c.beginPath(); c.moveTo(0, 0); c.lineTo(cv.width, 0); for (let j = 12; j >= 0; j--) c.lineTo(cv.width * j / 12, cv.height * (p1 * 1.25 - .06) + derau(j * 1.3, n * .6, 2) * 26 * d); c.closePath(); c.clip(); c.drawImage(w, 0, 0); c.restore();
      if (p2 > 0) { lukis(w, l, i, { t, g }); c.save(); c.beginPath(); c.moveTo(0, 0); for (let j = 0; j <= 16; j++) { const y = cv.height * j / 16, x = cv.width * (p2 * 1.35 - .16) - y * .18 + (j % 2 ? 26 : -22) * d + derau(j * 2.1, 4, 7) * 30 * d; c.lineTo(x, y); } c.lineTo(0, cv.height); c.closePath(); c.clip(); c.drawImage(w, 0, 0); c.restore(); }
    }
    if (TENANG) { const diam = () => lukis(cv, l, i, { t: 1, g: 0 }); diam(); menunggu.add(diam); return; }
    new IntersectionObserver(e => { const b = e[e.length - 1].isIntersecting; if (b && !tampak) { tampak = true; tik = -1; requestAnimationFrame(satu); } tampak = b; }, { threshold: .3 }).observe(cv);
    if (l.gambar) l.gambar.forEach(q => gambarFilm(l.f, q)); else gambarFilm(l.f);
  }
  window.Strip = { PW, PH, lukis, pasang, gambarFilm, kosong, polos, bungkus, narasi, tulisan, siap: f => Promise.all((f.daftar || []).map(u => new Promise(b => { const i = gambarFilm(f.f, u); if (i) b(); else { const h = () => { if (gambarFilm(f.f, u)) { menunggu.delete(h); b(); } }; menunggu.add(h); setTimeout(b, 4000); } }))) };
})();
