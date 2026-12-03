/* Gelang manik + laporan nonton (komik 4 panel). */
(function () {
  'use strict';
  const D = window.DATA, { el, laporan } = Isi, TENANG = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('kalimat').textContent = D.kalimat;

  // ---------- gelang ----------
  const huruf = [...D.nama.toUpperCase()].map((h, i) => ({ huruf: h, no: i, penuh: true, kunci: 'h' + i }));
  const label = document.getElementById('label-manik'), ul = document.getElementById('daftar-manik'); let baru = null;
  const alamat = f => '#f-' + f.id;
  const ket = m => m.penuh ? (() => { const l = laporan.find(x => x.id === m.f.id); return l ? l.muka : 'sudah ditonton'; })() : 'titipan ' + (m.f.dari || 'orang');
  const tali = Manik.Tali(document.getElementById('tali'), {
    isi: () => huruf.concat(Isi.manik().map(m => ({ ...m, kunci: m.f.id, baru: baru === m.f.id ? performance.now() / 1000 : 0 }))),
    r: (W, n) => W < 1080 ? Math.max(11, Math.min(24, W * 1.36 / n / 2.5, 17 + W * .006)) : Math.max(17, Math.min(31, W * .86 / n / 2.4)),
    ujung: W => [[Math.max(22, W * .045), 24], [W - Math.max(22, W * .045), 24]],
    kendur: 1.2, tebal: innerWidth < 760 ? 3 : 4.4, angin: 1, label,
    tulis(e, m) { e.textContent = ''; e.href = alamat(m.f); e.append(el('b', '', m.f.judul), el('span', '', ket(m))); },
    pilih(m) { location.hash = alamat(m.f); },
  });
  function daftar() { ul.textContent = ''; Isi.manik().forEach(m => { const li = el('li'), a = el('a', '', m.f.judul + ', ' + ket(m)); a.href = alamat(m.f); li.append(a); ul.append(li); }); }
  daftar();

  // ---------- laporan ----------
  const wadah = document.getElementById('laporan');
  function artikel(l) {
    const f = l.f, a = el('article', 'lembar lapor'); a.id = 'f-' + l.id; a.dataset.id = l.id;
    const dalam = el('div', 'dalam'), naskah = el('div', 'naskah'), kertas = el('div', 'kertas-komik');
    const kk = el('p', 'judul-komik'); kk.append(el('span', '', D.nama + ' nonton ' + Strip.polos(f)), el('span', 'nomor', '')); kertas.append(kk);
    const ol = el('ol'); [0, 1, 2, 3].forEach(n => { const li = el('li'), cv = el('canvas'); li.append(cv); ol.append(li); Bingkai.hurufSiap.then(() => Strip.pasang(cv, l, n)); }); kertas.append(ol); naskah.append(kertas);
    const kt = el('div', 'ket'); kt.append(Bingkai.stiker(l.muka, 'muka', ['mewek', 'merinding'].includes(l.muka) ? '#e8432e' : '#ffc72c'));
    const j = el('h3', 'nama-film', f.judul.replace(/\(.*\)/, k => k.replace(/ /g, String.fromCharCode(160)))); if (f.asli) j.append(Bingkai.asli(f.asli)); kt.append(j);
    const isian = [['Sutradara', f.sutradara], ['Studio', f.studio], ['Rilis', f.tahun], ['Durasi', f.menit ? Isi.jamMenit(Isi.totalMenit(f)) : '']].filter(q => q[1]);
    if (isian.length) { const dl = el('dl', 'data'); isian.forEach(q => { const d = el('div'); d.append(el('dt', '', q[0]), el('dd', '', q[1])); dl.append(d); }); kt.append(dl); }
    if (f.isi) kt.append(el('p', 'isi', f.isi));
    if (f.dari) kt.append(el('p', 'isi titipan-dari', 'Titipan dari ' + f.dari + '.'));
    if (l.catatan) kt.append(el('p', 'merah', l.catatan));
    const aksi = el('p', 'aksi'); const kartu = el('button', 'tombol', 'Bikin kartu buat story'); kartu.type = 'button'; kartu.onclick = () => Kartu.buat(l, kartu); aksi.append(kartu);
    if (f.trailer) aksi.append(Bingkai.tautan('', 'Tonton trailernya', 'https://www.youtube.com/watch?v=' + f.trailer)); kt.append(aksi);
    const gb = l.gambar && l.gambar.length ? l.gambar : [f.gambar || null], tp = el('div', 'tumpuk n' + gb.length); gb.forEach((g, n) => { const b = Bingkai.gambar(f, g, n ? '' : 'Adegan dari ' + f.judul, true); tp.append(b); Bingkai.amati(b); }); kt.append(tp);
    dalam.append(naskah, kt); a.append(dalam); return a;
  }
  let kutipan = null; if (D.kutipan) { kutipan = el('figure', 'kutipan balon'); const b = el('blockquote'); D.kutipan.split(' ').forEach((w, i) => { const sp = el('span', '', w); sp.style.setProperty('--i', i); b.append(sp, ' '); }); kutipan.append(b, el('figcaption', '', D.kutipanDari)); kutipan.dataset.habis = D.laporan[0].id; Bingkai.amati(kutipan); }
  const punya = {};
  function susun() {
    const ada = new Set(laporan.map(l => l.id)); Object.keys(punya).forEach(id => { if (!ada.has(id) || punya[id].l !== laporan.find(l => l.id === id)) { punya[id].a.remove(); delete punya[id]; } });
    laporan.forEach(l => { if (!punya[l.id]) punya[l.id] = { l, a: artikel(l) }; });
    laporan.forEach((l, i) => { const a = punya[l.id].a; a.classList.toggle('kuning', i === 0); a.classList.toggle('balik', i % 2 === 1); a.querySelector('.nomor').textContent = 'no. ' + (laporan.length - i); });
    // yang baru disisipkan di atas, yang lama tidak dipasang ulang
    const urut = []; laporan.forEach(l => { urut.push(punya[l.id].a); if (kutipan && l.id === kutipan.dataset.habis) urut.push(kutipan); }); urut.forEach((e, i) => { if (wadah.children[i] !== e) wadah.insertBefore(e, wadah.children[i] || null); });
    const tamat = Isi.manik().filter(m => m.penuh).length, belum = Isi.titipan.filter(f => !Isi.sudah(f.id)).length, dua = n => String(n).padStart(2, '0');
    document.getElementById('jumlah-tamat').textContent = dua(tamat); document.getElementById('chip-tamat').textContent = dua(tamat); document.getElementById('chip-titip').textContent = dua(belum);
    document.getElementById('chip-tamat').title = tamat + ' film sudah ditonton'; document.getElementById('chip-titip').title = belum + ' titipan belum ditonton';
  }
  susun();
  document.addEventListener('isi-berubah', e => {
    const q = e.detail; baru = q.jenis === 'batal' || q.jenis === 'cabut' ? null : q.id; daftar(); susun(); tali.segar(); if (baru) tali.dorong(6); baru = null;
    if (q.jenis === 'lapor') requestAnimationFrame(() => punya[q.id].a.scrollIntoView({ behavior: TENANG ? 'auto' : 'smooth' }));
  });
})();
