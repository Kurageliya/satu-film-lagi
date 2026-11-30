/* Isi halaman = data.js + catatan di browser ini (centang, laporan, titipan sendiri). */
(function () {
  'use strict';
  const D = window.DATA, KUNCI = 'gelang-habis-nonton';
  const el = (t, k, isi) => { const e = document.createElement(t); if (k) e.className = k; if (isi != null) e.textContent = isi; return e; };
  const potong = (s, n) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, n);
  const acakDari = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const benda = o => o && typeof o === 'object' && !Array.isArray(o) ? o : {};

  let lokal = { lapor: {}, centang: {}, titip: [] };
  try { const j = benda(JSON.parse(localStorage.getItem(KUNCI))); lokal = { lapor: benda(j.lapor), centang: benda(j.centang), titip: Array.isArray(j.titip) ? j.titip : [] }; } catch (e) { /* catatan rusak: mulai dari kosong */ }
  const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(lokal)); } catch (e) { /* mode privat: tetap jalan sampai halaman ditutup */ } };

  const CAT = ['#c8553f', '#e3a63c', '#8fae4a', '#4f8f8a', '#5f86c4', '#9a6fa8', '#d9809a', '#7a5a44'], CORAK = ['tartan', 'empat', 'titik', 'ombak', 'belang', 'silang', 'surya'];
  const RAUT = ['senyum', 'ketawa', 'mewek', 'bengong', 'mikir', 'merinding'];

  // film titipan pengunjung belum punya gambar, jadi layarnya kosong dengan judul ditulis tangan
  function filmTitip(q) {
    const judul = potong(q.judul, 60), h = acakDari(judul.toLowerCase());
    return { id: 't' + h.toString(36), judul, asli: '', cahaya: CAT[h % CAT.length], manik: [CAT[h % CAT.length], CORAK[(h >>> 8) % CORAK.length]], isi: '', sendiri: true, dari: potong(q.dari, 24), alasan: potong(q.alasan, 90), muka: RAUT[(h >>> 4) % RAUT.length] };
  }
  const film = {}; D.film.forEach(f => { film[f.id] = f; });
  const laporan = D.laporan.filter(l => film[l.id]).map(l => ({ ...l, f: film[l.id] }));
  const titipan = D.titipan.filter(t => film[t.id]).map(t => Object.assign(film[t.id], { dari: t.dari, alasan: t.alasan, muka: t.muka }));
  lokal.titip.forEach(q => { const f = filmTitip(benda(q)); if (f.judul && !film[f.id]) { film[f.id] = f; titipan.push(f); } });
  // laporan yang dibuat di browser ini, yang terbaru paling atas
  Object.entries(lokal.lapor).sort((a, b) => (benda(a[1]).kapan || 0) - (benda(b[1]).kapan || 0)).forEach(([id, l]) => {
    if (film[id] && !laporan.some(x => x.id === id)) laporan.unshift({ id, f: film[id], tempat: l.tempat === 'bioskop' ? 'bioskop' : 'kamar', muka: RAUT.includes(l.muka) ? l.muka : 'senyum', kata: potong(l.kata, 70), lokal: true });
  });

  const kabar = n => { simpan(); document.dispatchEvent(new CustomEvent('isi-berubah', { detail: n })); };
  const Isi = window.Isi = {
    el, potong, acakDari, film, laporan, titipan, RAUT,
    sudah: id => laporan.some(l => l.id === id) || !!lokal.centang[id],
    adaLokal: () => Object.keys(lokal.lapor).length + Object.keys(lokal.centang).length + lokal.titip.length > 0,
    // urutan manik: yang sudah ditonton (lama ke baru), lalu titipan yang belum
    manik: () => [...laporan].reverse().map(l => ({ f: l.f, penuh: true }))
      .concat(titipan.filter(f => lokal.centang[f.id] && !laporan.some(l => l.id === f.id)).map(f => ({ f, penuh: true })))
      .concat(titipan.filter(f => !Isi.sudah(f.id)).map(f => ({ f, penuh: false }))),
    centang(id, ya) { if (ya) lokal.centang[id] = 1; else { delete lokal.centang[id]; delete lokal.lapor[id]; const i = laporan.findIndex(x => x.id === id && x.lokal); if (i >= 0) laporan.splice(i, 1); } kabar({ jenis: ya ? 'centang' : 'batal', id }); },
    lapor(id, l) {
      const i = laporan.findIndex(x => x.id === id), baru = { id, f: film[id], tempat: l.tempat, muka: l.muka, kata: potong(l.kata, 70), lokal: true };
      if (i >= 0) laporan.splice(i, 1);
      laporan.unshift(baru); lokal.centang[id] = 1; lokal.lapor[id] = { tempat: baru.tempat, muka: baru.muka, kata: baru.kata, kapan: Date.now() }; kabar({ jenis: 'lapor', id, l: baru }); return baru;
    },
    titip(q) {
      const f = filmTitip(q); if (!f.judul) return null;
      const ada = Object.values(film).find(x => x.judul.toLowerCase() === f.judul.toLowerCase()); if (ada) return { f: ada, lama: true };
      film[f.id] = f; titipan.push(f); lokal.titip.push({ judul: f.judul, alasan: f.alasan, dari: f.dari }); kabar({ jenis: 'titip', id: f.id }); return { f };
    },
    cabut(id) { const i = titipan.findIndex(f => f.id === id && f.sendiri); if (i < 0) return; const f = titipan.splice(i, 1)[0]; lokal.titip = lokal.titip.filter(q => potong(benda(q).judul, 60) !== f.judul); delete lokal.centang[id]; delete lokal.lapor[id]; const j = laporan.findIndex(x => x.id === id); if (j >= 0) laporan.splice(j, 1); delete film[id]; kabar({ jenis: 'cabut', id }); },
    // titipan di dalam tautan: judul, alasan, dari. Dibaca sebagai teks biasa.
    kode: q => btoa(unescape(encodeURIComponent(JSON.stringify([q.judul, q.alasan || '', q.dari || ''])))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''),
    baca(s) { try { const a = JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))))); return Array.isArray(a) && potong(a[0], 60) ? { judul: potong(a[0], 60), alasan: potong(a[1], 90), dari: potong(a[2], 24) } : null; } catch (e) { return null; } },
    contoh: filmTitip,
    lama: f => f.episode ? f.episode + ' eps' : f.menit ? f.menit + ' mnt' : '',
    totalMenit: f => (f.menit || 0) * (f.episode || 1),
    jamMenit: m => { const j = Math.floor(m / 60), s = m % 60; return [j ? j + ' jam' : '', s ? s + ' menit' : ''].filter(Boolean).join(' '); },
  };
})();
