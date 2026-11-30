/* Kartu pamer 1080 x 1920 buat story: komik 4 panel + gelang yang menggantung. */
(function () {
  'use strict';
  const { el } = Isi, W = 1080, H = 1920;
  const buat = (w, h) => { const k = document.createElement('canvas'); k.width = w; k.height = h; return k; };
  function lukis(l, tanpaFoto) {
    const k = buat(W, H), c = k.getContext('2d'); c.fillStyle = '#f7e08f'; c.fillRect(0, 0, W, H);
    // judul
    const S = DATA.judul.map((b, i) => Huruf.susun(b, 14, 31 + i * 17)), z = Math.min(.74, (W - 128 - 46 * (S.length - 1)) / S.reduce((a, s) => a + s.lebar, 0)); const jk = buat(W, 260), jc = jk.getContext('2d'); let jx = 64; S.forEach(s => { jc.save(); jc.translate(jx, 24); jx += s.lebar * z + 46; jc.scale(z, z); Huruf.tulis(jc, s, { warna: '#c8341f', tebal: 27, g: 0, amp: 1.4, kering: true }); jc.restore(); }); c.drawImage(jk, 0, 46);
    c.fillStyle = '#26262a'; c.textBaseline = 'alphabetic'; c.textAlign = 'left'; let u = 60; const nama = l.f.judul; c.font = '900 ' + u + 'px Zen'; while (c.measureText(nama).width > W - 128 && u > 30) { u -= 2; c.font = '900 ' + u + 'px Zen'; } c.fillText(nama, 64, 282);
    // komik
    const pw = 524, ph = pw * 440 / 640, px = W - 64 - pw - 34, py = 360, sela = 16, kt = { x: px - 34, y: py - 34, w: pw + 68, h: ph * 4 + sela * 3 + 68 };
    c.save(); c.fillStyle = '#fffefb'; c.fillRect(kt.x, kt.y, kt.w, kt.h); c.strokeStyle = '#26262a'; c.lineWidth = 3; c.strokeRect(kt.x, kt.y, kt.w, kt.h); c.strokeStyle = '#9cc3e2'; c.lineWidth = 2; c.strokeRect(kt.x + 14, kt.y + 14, kt.w - 28, kt.h - 28); c.restore();
    for (let i = 0; i < 4; i++) { const p = buat(960, 660); Strip.lukis(p, tanpaFoto ? { ...l, id: l.id + '-polos', f: { ...l.f, gambar: null }, gambar: null } : l, i, { t: 1.3, g: i % 3 }); c.drawImage(p, px, py + i * (ph + sela), pw, ph); }
    // gelang tegak di kiri
    const isi = [...DATA.nama.toUpperCase()].map((h, i) => ({ huruf: h, no: i })).concat(Isi.manik().filter(m => m.penuh)), n = isi.length, r = Math.min(64, (kt.h - 150) / n / 2.3), x0 = 64 + (kt.x - 64 - 30) / 2;
    const xy = i => [x0 + Math.sin(i * .62) * 16, kt.y + 74 + r + i * r * 2.3];
    c.lineCap = 'round'; const jalan = () => { c.beginPath(); c.moveTo(x0 - 8, kt.y - 6); for (let i = 0; i < n; i++) c.lineTo(...xy(i)); const z2 = xy(n - 1); c.quadraticCurveTo(z2[0] + 26, z2[1] + 150, z2[0] - 10, Math.min(H - 70, z2[1] + 330)); }; c.strokeStyle = '#7e1c10'; c.lineWidth = 11; jalan(); c.stroke(); c.strokeStyle = '#cf3a24'; c.lineWidth = 8; jalan(); c.stroke(); c.strokeStyle = '#f08a70'; c.lineWidth = 3; c.setLineDash([9, 12]); jalan(); c.stroke(); c.setLineDash([]);
    isi.forEach((m, i) => { const q = xy(i); c.save(); c.translate(q[0], q[1]); if (m.huruf) Manik.gambarHuruf(c, m.huruf, r, 0, m.no); else Manik.gambarManik(c, m.f.manik[0], m.f.manik[1], r, true, 0, Isi.acakDari(m.f.id) % 97); c.restore(); });
    if (/^https?:/.test(location.protocol)) { c.fillStyle = '#5e5326'; c.font = '600 32px Klee'; c.textAlign = 'right'; c.fillText(location.host + location.pathname.replace(/\/(index\.html)?$/, ''), W - 64, Math.min(H - 34, kt.y + kt.h + 52)); }
    return k;
  }
  const keBlob = k => new Promise((ok, ga) => { try { k.toBlob(b => b ? ok(b) : ga(new Error('kosong')), 'image/png'); } catch (e) { ga(e); } });
  async function bikin(l, tombol) {
    const asal = tombol.textContent; tombol.disabled = true; tombol.textContent = 'Sebentar, digambar';
    try {
      await Bingkai.hurufSiap; await Strip.siap({ f: l.f, daftar: l.gambar || (l.f.gambar ? [l.f.gambar] : []) });
      let b; try { b = await keBlob(lukis(l)); } catch (e) { b = await keBlob(lukis(l, true)); } // dibuka dari file: fotonya tidak boleh ikut
      const nama = 'gelang-nonton-' + l.f.judul.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.png', berkas = new File([b], nama, { type: 'image/png' });
      if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [berkas] })) { try { await navigator.share({ files: [berkas] }); tombol.textContent = asal; } catch (e) { tombol.textContent = asal; } }
      else { const a = el('a'); a.href = URL.createObjectURL(b); a.download = nama; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); tombol.textContent = 'Tersimpan'; setTimeout(() => { tombol.textContent = asal; }, 2200); }
    } catch (e) { tombol.textContent = 'Gagal, coba lagi'; setTimeout(() => { tombol.textContent = asal; }, 2600); }
    tombol.disabled = false;
  }
  window.Kartu = { buat: bikin, lukis };
})();
